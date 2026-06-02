from fastapi import APIRouter, HTTPException, UploadFile, File
from fastapi.responses import FileResponse
from app.models.schemas import ExcelGenerationRequest, PopulateResponse
from app.services.excel_service import excel_service
from app.services.populate_service import populate_service
import tempfile
import os
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/excel", tags=["excel"])


@router.post("/generate")
async def generate_excel(request: ExcelGenerationRequest):
    """Generate Excel file from EQ data"""
    try:
        temp_file_path, filename = excel_service.generate_excel_file(
            request.customer_engineering_approval_id
        )
        
        return FileResponse(
            path=temp_file_path,
            filename=filename,
            media_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        )
        
    except ValueError as e:
        logger.error(f"EQ not found: {e}")
        raise HTTPException(status_code=404, detail="EQ not found")
    except Exception as e:
        logger.error(f"Error generating Excel file: {e}")
        raise HTTPException(status_code=500, detail=f"Error generating Excel file: {str(e)}")


@router.post("/populate", response_model=PopulateResponse)
async def populate_from_excel(file: UploadFile = File(...)):
    """
    Process an Excel file and populate the database with EQ data
    
    Accepts Excel files (.xlsx, .xls) and:
    1. Identifies the template type (CEA, EQ, or starteam)
    2. Extracts metadata and questions
    3. Uploads images and original file to S3
    4. Inserts data into the database
    5. Returns the created EQ ID
    """
    try:
        # Validate file type
        if not file.filename or not (file.filename.endswith('.xlsx') or file.filename.endswith('.xls')):
            raise HTTPException(
                status_code=400, 
                detail="Invalid file type. Only Excel files (.xlsx, .xls) are supported."
            )
        
        # Create temporary file to store the uploaded Excel file
        with tempfile.NamedTemporaryFile(delete=False, suffix='.xlsx') as temp_file:
            # Read and write the uploaded file content
            content = await file.read()
            temp_file.write(content)
            temp_file_path = temp_file.name
        
        try:
            # Process the Excel file using the populate service
            eq_id = populate_service.process_excel_file(temp_file_path, file.filename)
            
            if not eq_id:
                raise HTTPException(
                    status_code=400,
                    detail="Failed to process Excel file. File may not match any supported template (CEA, EQ, starteam) or contain invalid data."
                )
            
            # Get additional information about the processed file
            from openpyxl import load_workbook
            workbook = load_workbook(temp_file_path, data_only=True)
            template_type = populate_service.identify_template_type(workbook)
            
            # Count questions by checking the template structure
            questions_count = 0
            if template_type:
                cell_to_images, _ = populate_service.extract_images(workbook, tempfile.gettempdir())
                questions = populate_service.extract_questions(workbook, template_type, cell_to_images)
                questions_count = len(questions)
            
            logger.info(f"Successfully processed Excel file {file.filename} -> EQ ID: {eq_id}")
            
            return PopulateResponse(
                eq_id=eq_id,
                message=f"Successfully processed {file.filename}",
                template_type=template_type or "unknown",
                questions_count=questions_count
            )
            
        finally:
            # Clean up temporary file
            if os.path.exists(temp_file_path):
                os.unlink(temp_file_path)
        
    except HTTPException:
        # Re-raise HTTP exceptions as-is
        raise
    except Exception as e:
        logger.error(f"Error processing Excel file {file.filename}: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error while processing file: {str(e)}"
        )


@router.post("/replace/{eq_id}", response_model=PopulateResponse)
async def replace_eq_from_excel(eq_id: str, file: UploadFile = File(...)):
    """
    Replace an existing EQ with new data from an Excel file
    
    This endpoint:
    1. Validates that the EQ exists
    2. Deletes all associated files and questions
    3. Processes the new Excel file
    4. Updates the existing EQ with new data
    5. Returns the updated EQ ID
    """
    try:
        # Validate file type
        if not file.filename or not (file.filename.endswith('.xlsx') or file.filename.endswith('.xls')):
            raise HTTPException(
                status_code=400, 
                detail="Invalid file type. Only Excel files (.xlsx, .xls) are supported."
            )
        
        # Create temporary file to store the uploaded Excel file
        with tempfile.NamedTemporaryFile(delete=False, suffix='.xlsx') as temp_file:
            # Read and write the uploaded file content
            content = await file.read()
            temp_file.write(content)
            temp_file_path = temp_file.name
        
        try:
            # Process replacement using the populate service
            success = populate_service.replace_eq_from_excel(eq_id, temp_file_path, file.filename)
            
            if not success:
                raise HTTPException(
                    status_code=400,
                    detail="Failed to replace EQ. EQ may not exist or file may not match any supported template."
                )
            
            # Get additional information about the processed file
            from openpyxl import load_workbook
            workbook = load_workbook(temp_file_path, data_only=True)
            template_type = populate_service.identify_template_type(workbook)
            
            # Count questions by checking the template structure
            questions_count = 0
            if template_type:
                cell_to_images, _ = populate_service.extract_images(workbook, tempfile.gettempdir())
                questions = populate_service.extract_questions(workbook, template_type, cell_to_images)
                questions_count = len(questions)
            
            logger.info(f"Successfully replaced EQ {eq_id} with Excel file {file.filename}")
            
            return PopulateResponse(
                eq_id=eq_id,
                message=f"Successfully replaced EQ with {file.filename}",
                template_type=template_type or "unknown",
                questions_count=questions_count
            )
            
        finally:
            # Clean up temporary file
            if os.path.exists(temp_file_path):
                os.unlink(temp_file_path)
        
    except HTTPException:
        # Re-raise HTTP exceptions as-is
        raise
    except Exception as e:
        logger.error(f"Error replacing EQ {eq_id} with Excel file {file.filename}: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error while replacing EQ: {str(e)}"
        )