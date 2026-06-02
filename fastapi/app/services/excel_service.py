import tempfile
import os
from openpyxl import load_workbook
from openpyxl.styles import Alignment
from datetime import datetime
from typing import List, Optional
from app.database.connection import get_db_cursor
from app.services.aws_service import aws_service
from app.utils.excel_utils import safe_write_cell, insert_images_into_cell, cleanup_temp_image_files
import logging

logger = logging.getLogger(__name__)


class ExcelService:
    def __init__(self):
        self.template_path = os.path.join(os.path.dirname(__file__), '..', '..', 'template.xlsx')
        # Verify template exists
        if not os.path.exists(self.template_path):
            logger.error(f"Template file not found at: {self.template_path}")
            raise FileNotFoundError(f"Template file not found at: {self.template_path}")
    
    def configure_cell_text_wrapping(self, worksheet, row: int, col: int):
        """Configure cell to wrap text and prevent overlap"""
        cell = worksheet.cell(row=row, column=col)
        cell.alignment = Alignment(wrap_text=True, vertical='top', horizontal='left')
        return cell
    
    def get_eq_data(self, approval_id: str) -> Optional[dict]:
        """Get EQ data from database"""
        try:
            with get_db_cursor() as cursor:
                cursor.execute("""
                    SELECT 
                        "customerName", "engineerName", "customerPN", 
                        "factoryPN", "stgPN", "createdAt", "baseMaterial", 
                        "solderMask", "viaPluggingType", "panelSize", "status",
                        "stgSignatureDate", "stgSignatures", "customerSignatureDate", 
                        "customerSignatures", "fileName"
                    FROM "EQ" 
                    WHERE id = %s
                """, (approval_id,))
                
                result = cursor.fetchone()
                if not result:
                    logger.warning(f"No EQ found with id: {approval_id}")
                    return None
                
                logger.info(f"Retrieved EQ data for id: {approval_id}")
                return {
                    'customer_name': result['customerName'],
                    'engineer_name': result['engineerName'],
                    'customer_pn': result['customerPN'],
                    'factory_pn': result['factoryPN'],
                    'stg_pn': result['stgPN'],
                    'created_at': result['createdAt'],
                    'base_material': result['baseMaterial'],
                    'solder_mask': result['solderMask'],
                    'via_plugging_type': result['viaPluggingType'],
                    'panel_size': result['panelSize'],
                    'status': result['status'],
                    'stg_signature_date': result['stgSignatureDate'],
                    'stg_signatures': result['stgSignatures'],
                    'customer_signature_date': result['customerSignatureDate'],
                    'customer_signatures': result['customerSignatures'],
                    'file_name': result['fileName']
                }
        except Exception as e:
            logger.error(f"Error getting EQ data for id {approval_id}: {e}")
            raise
    
    def get_questions_data(self, approval_id: str) -> List[dict]:
        """Get questions and their images from database"""
        try:
            with get_db_cursor() as cursor:
                cursor.execute("""
                    SELECT 
                        q.no, q.description, q.suggestion, q."customerResponse",
                        array_agg(DISTINCT df.key) FILTER (WHERE df.key IS NOT NULL) as description_images,
                        array_agg(DISTINCT sf.key) FILTER (WHERE sf.key IS NOT NULL) as suggestion_images,
                        array_agg(DISTINCT cf.key) FILTER (WHERE cf.key IS NOT NULL) as customer_response_images
                    FROM "Question" q
                    LEFT JOIN "_QuestionDescriptionImages" qdi ON q.id = qdi."B"
                    LEFT JOIN "File" df ON qdi."A" = df.id
                    LEFT JOIN "_QuestionSuggestionImages" qsi ON q.id = qsi."B"
                    LEFT JOIN "File" sf ON qsi."A" = sf.id
                    LEFT JOIN "_QuestionCustomerResponseImages" qci ON q.id = qci."B"
                    LEFT JOIN "File" cf ON qci."A" = cf.id
                    WHERE q."EQId" = %s
                    GROUP BY q.id, q.no, q.description, q.suggestion, q."customerResponse"
                    ORDER BY CAST(q.no AS INTEGER)
                """, (approval_id,))
                
                questions = cursor.fetchall()
                logger.info(f"Retrieved {len(questions)} questions for EQ id: {approval_id}")
                return [dict(question) for question in questions]
        except Exception as e:
            logger.error(f"Error getting questions data for EQ id {approval_id}: {e}")
            raise
    
    def format_date(self, date_value) -> str:
        """Format date value to string"""
        if not date_value:
            return ""
        if isinstance(date_value, datetime):
            return date_value.strftime("%m/%d/%Y")
        return str(date_value)
    
    def format_array_field(self, field_value) -> str:
        """Format array field to newline-separated string"""
        if not field_value:
            return ""
        if isinstance(field_value, list):
            return '\n'.join(str(item) for item in field_value if item)
        return str(field_value)
    
    def populate_starteam_metadata(self, worksheet, eq_data: dict):
        """Populate Excel metadata section for starteam template"""
        logger.debug("Populating starteam metadata")
        
        # Based on actual template analysis:
        # Row 1: C1='STG Customer's Name', E1='Issued by'
        safe_write_cell(worksheet, 1, 3, eq_data.get('customer_name', '') or "")  # C1
        safe_write_cell(worksheet, 1, 5, eq_data.get('engineer_name', '') or "")  # E1
        
        # Row 2: C2='STG Customer's P/N', E2='Factory P/N'
        safe_write_cell(worksheet, 2, 3, self.format_array_field(eq_data.get('customer_pn')))  # C2
        safe_write_cell(worksheet, 2, 5, self.format_array_field(eq_data.get('factory_pn')))  # E2
        
        # Row 3: C3='STG P/N', E3='Date'
        safe_write_cell(worksheet, 3, 3, self.format_array_field(eq_data.get('stg_pn')))  # C3
        safe_write_cell(worksheet, 3, 5, self.format_date(eq_data.get('created_at')))  # E3
        
        # Row 7: C7='Choosen Base Material', E7='Choosen Solder Mask'
        safe_write_cell(worksheet, 7, 3, eq_data.get('base_material', '') or "")  # C7
        safe_write_cell(worksheet, 7, 5, eq_data.get('solder_mask', '') or "")  # E7
        
        # Row 8: C8='Via Plugging Type', E8='Delivery Panel Size(mm*mm)'
        safe_write_cell(worksheet, 8, 3, eq_data.get('via_plugging_type', '') or "")  # C8
        safe_write_cell(worksheet, 8, 5, eq_data.get('panel_size', '') or "")  # E8
        
        logger.debug("Starteam metadata populated successfully")
    
    def download_images_safely(self, image_keys: List[str], field_name: str) -> List:
        """Safely download images from S3 with error handling"""
        if not image_keys:
            return []
        
        images = []
        for key in image_keys:
            if not key:
                continue
            try:
                pil_image = aws_service.download_image(key)
                if pil_image:
                    images.append(pil_image)
                    logger.debug(f"Successfully downloaded image: {key}")
                else:
                    logger.warning(f"Failed to download image: {key}")
            except Exception as e:
                logger.error(f"Error downloading image {key} for {field_name}: {e}")
                continue
        
        logger.info(f"Downloaded {len(images)} images for {field_name}")
        return images
    
    def insert_rows_for_questions(self, worksheet, num_questions: int):
        """Insert additional rows for questions if needed"""
        # From template exploration: 
        # - Row 10 has question headers
        # - Row 11 has the first question (number "1")  
        # - Row 12 has signature headers
        # We need to insert (num_questions - 1) rows after row 11 if we have more than 1 question
        if num_questions <= 1:
            return  # No need to insert rows
        
        rows_to_insert = num_questions - 1
        insert_position = 12  # Insert before the signature headers at row 12
        
        logger.info(f"Inserting {rows_to_insert} rows at position {insert_position} for {num_questions} questions")
        
        # Insert rows - openpyxl will handle basic formatting and shift the signature section down
        worksheet.insert_rows(insert_position, rows_to_insert)
        
        # Clear merged cells from the inserted rows to prevent unwanted merging
        inserted_rows = list(range(insert_position, insert_position + rows_to_insert))
        logger.debug(f"Successfully inserted {rows_to_insert} rows and cleared {len(inserted_rows)} merged ranges")
    
    def populate_starteam_questions(self, worksheet, questions_data: List[dict], eq_data: dict) -> int:
        """Populate questions section for starteam template and return the last row used"""
        logger.debug(f"Populating {len(questions_data)} questions for starteam template")
        
        # Insert additional rows if needed
        self.insert_rows_for_questions(worksheet, len(questions_data))
        
        # Questions start from row 11 (first question row)
        # Column layout: A: No | B: Description | D: Suggestion | E: Customer Response | F: EQ Status
        current_row = 11
        
        for i, question_data in enumerate(questions_data):
            logger.debug(f"Processing question {i+1}: {question_data.get('no', 'N/A')}")
            
            # Populate question data in the correct columns with text wrapping
            safe_write_cell(worksheet, current_row, 1, question_data.get('no', '') or "")  # A: Question Number
            safe_write_cell(worksheet, current_row, 2, question_data.get('description', '') or "")  # B: Description  
            safe_write_cell(worksheet, current_row, 3, question_data.get('suggestion', '') or "")  # C: Suggestion
            safe_write_cell(worksheet, current_row, 5, question_data.get('customerResponse', '') or "")  # E: Customer Response
            safe_write_cell(worksheet, current_row, 6, eq_data.get('status', '') or "")  # F: EQ Status
            
            # Configure additional text wrapping for cells that might have long content
            self.configure_cell_text_wrapping(worksheet, current_row, 2)  # Description
            self.configure_cell_text_wrapping(worksheet, current_row, 3)  # Suggestion  
            self.configure_cell_text_wrapping(worksheet, current_row, 5)  # Customer Response
            
            # Adjust row height to accommodate wrapped text (minimum height)
            min_row_height = 60  # Minimum height in points for text readability
            current_height = worksheet.row_dimensions[current_row].height or 15  # Default Excel row height
            worksheet.row_dimensions[current_row].height = max(current_height, min_row_height)
            
            # Download and insert images with error handling - images will stack vertically
            desc_images = self.download_images_safely(
                question_data.get('description_images', []), 
                f"question {question_data.get('no', 'N/A')} description"
            )
            if desc_images:
                insert_images_into_cell(worksheet, current_row, 2, desc_images, preserve_quality=True, max_display_size=150)
            
            sugg_images = self.download_images_safely(
                question_data.get('suggestion_images', []), 
                f"question {question_data.get('no', 'N/A')} suggestion"
            )
            if sugg_images:
                insert_images_into_cell(worksheet, current_row, 4, sugg_images, preserve_quality=True, max_display_size=150)
            
            resp_images = self.download_images_safely(
                question_data.get('customer_response_images', []), 
                f"question {question_data.get('no', 'N/A')} customer response"
            )
            if resp_images:
                insert_images_into_cell(worksheet, current_row, 5, resp_images, preserve_quality=True, max_display_size=150)
            
            current_row += 1
        
        logger.info(f"Populated {len(questions_data)} questions, last row: {current_row - 1}")
        return current_row
    
    def populate_starteam_signature_section(self, worksheet, eq_data: dict, last_question_row: int):
        """Populate signature section for starteam template"""
        logger.debug("Populating starteam signature section")
        
        # The signature headers are now at last_question_row + 1 due to potential row insertion
        # Based on template exploration: D12='STG Date/ Signature' | E12='Customer's Date/ Signature'
        signature_header_row = last_question_row + 1
        signature_data_row = signature_header_row + 1
        
        # Write signature data in the row below the headers
        # STG Signature (column D) - Note: A12:C12 is merged, so D is actually column 4
        if eq_data.get('stg_signature_date') or eq_data.get('stg_signatures'):
            stg_signature_content = []
            if eq_data.get('stg_signature_date'):
                stg_signature_content.append(self.format_date(eq_data['stg_signature_date']))
            if eq_data.get('stg_signatures'):
                stg_signature_content.extend(eq_data['stg_signatures'])
            safe_write_cell(worksheet, signature_data_row, 4, '\n'.join(stg_signature_content))  # D: STG Signature
            logger.debug(f"Added STG signature at row {signature_data_row}")
        
        # Customer Signature (column E) - Note: E13:F13 will be merged, so we write to E
        if eq_data.get('customer_signature_date') or eq_data.get('customer_signatures'):
            customer_signature_content = []
            if eq_data.get('customer_signature_date'):
                customer_signature_content.append(self.format_date(eq_data['customer_signature_date']))
            if eq_data.get('customer_signatures'):
                customer_signature_content.extend(eq_data['customer_signatures'])
            safe_write_cell(worksheet, signature_data_row, 5, '\n'.join(customer_signature_content))  # E: Customer Signature
            logger.debug(f"Added customer signature at row {signature_data_row}")
        
        logger.debug("Starteam signature section populated successfully")
    
    def generate_excel_file(self, approval_id: str) -> tuple[str, str]:
        """Generate Excel file and return (temp_file_path, filename)"""
        logger.info(f"Starting Excel generation for EQ id: {approval_id}")
        
        try:
            # Get data
            eq_data = self.get_eq_data(approval_id)
            if not eq_data:
                raise ValueError(f"EQ not found with id: {approval_id}")
            
            questions_data = self.get_questions_data(approval_id)
            
            # Load template
            logger.debug(f"Loading template from: {self.template_path}")
            workbook = load_workbook(self.template_path)
            worksheet = workbook.active
            
            # Populate sections for starteam template
            self.populate_starteam_metadata(worksheet, eq_data)
            last_question_row = self.populate_starteam_questions(worksheet, questions_data, eq_data)
            self.populate_starteam_signature_section(worksheet, eq_data, last_question_row)
            
            # Set worksheet view to Page Break Preview mode
            worksheet.sheet_view.view = 'pageBreakPreview'
            
            # Save to temporary file
            with tempfile.NamedTemporaryFile(suffix='.xlsx', delete=False) as tmp_file:
                workbook.save(tmp_file.name)
                temp_file_path = tmp_file.name
            
            # Clean up temporary image files
            cleanup_temp_image_files(worksheet)
            
            workbook.close()
            logger.debug(f"Saved Excel file to: {temp_file_path}")
            
            # Generate safe filename
            customer_name = eq_data.get('customer_name', 'approval') or 'approval'
            safe_filename = f"{customer_name}_{approval_id[:8]}.xlsx"
            safe_filename = "".join(c for c in safe_filename if c.isalnum() or c in (' ', '-', '_', '.')).rstrip()
            
            # Use original filename if available
            filename = eq_data.get('file_name') or safe_filename
            
            logger.info(f"Successfully generated Excel file: {filename}")
            return temp_file_path, filename
            
        except Exception as e:
            logger.error(f"Error generating Excel file for EQ id {approval_id}: {e}")
            raise


# Global Excel service instance
excel_service = ExcelService()