import os
import uuid
import tempfile
import shutil
import mimetypes
from datetime import datetime
from openpyxl import load_workbook
import io
from PIL import Image as PILImage
import boto3
from app.core.config import settings
from app.database.connection import get_db_cursor
import logging

logger = logging.getLogger(__name__)


class PopulateService:
    def __init__(self):
        self.s3_client = boto3.client(
            "s3",
            aws_access_key_id=settings.aws_s3_access_key,
            aws_secret_access_key=settings.aws_s3_secret_key,
            region_name=settings.aws_s3_region,
        )
        self.bucket_name = settings.aws_s3_bucket

    def generate_uuid(self):
        """Generate a UUID for entity IDs"""
        return str(uuid.uuid4())

    def identify_template_type(self, workbook):
        """
        Determine which template type the Excel file matches
        Returns: "CEA", "EQ", "starteam", or None if no match
        """
        sheet_names = workbook.sheetnames
        sheet = workbook[sheet_names[0]]
        
        # Sample data from first few rows to look for indicators
        sample_data = []
        for r in range(1, min(20, sheet.max_row + 1)):
            row_data = []
            for c in range(1, min(15, sheet.max_column + 1)):
                cell_value = sheet.cell(row=r, column=c).value
                if cell_value:
                    row_data.append(str(cell_value))
            sample_data.append(" ".join([str(x) for x in row_data if x]))
        
        sample_text = " ".join(sample_data)
        
        # Check for template indicators
        if "CEA" in sample_text and "Customer Engineering Approval" in sample_text:
            if sheet_names[0] == "CEA":
                return "CEA"
                
        if "Engineering Questionnaire" in sample_text or "EQ" in sample_text:
            if "STG Proposal" in sample_text and "Customer Decision" in sample_text:
                return "starteam"
            else:
                return "EQ"
        
        # If no clear match, try to determine by structure
        if sheet_names[0] == "CEA" and sheet.max_column <= 6:
            return "CEA"
        
        if sheet_names[0] == "EQ Template":
            if sheet.max_column >= 10:  # starteam has more columns
                return "starteam"
            else:
                return "EQ"
        
        return None

    def extract_metadata(self, workbook, template_type):
        """Extract metadata fields based on template type"""
        metadata = {
            "customerName": "",
            "engineerName": None,
            "customerPN": [],
            "factoryPN": [],
            "stgPN": [],
            "baseMaterial": None,
            "solderMask": None,
            "viaPluggingType": None,
            "panelSize": None,
            "status": None,
            "stgSignatureDate": None,
            "stgSignatures": [],
            "customerSignatureDate": None,
            "customerSignatures": [],
            "createdAt": None
        }
        
        sheet = workbook[workbook.sheetnames[0]]
        
        # Customer Name (row 1)
        if sheet.cell(row=1, column=3).value:
            metadata["customerName"] = str(sheet.cell(row=1, column=3).value)
        
        # Engineer Name (row 1)
        if sheet.cell(row=1, column=5).value:
            metadata["engineerName"] = str(sheet.cell(row=1, column=5).value)
        
        # Customer P/N (row 2)
        if sheet.cell(row=2, column=3).value:
            pn_value = str(sheet.cell(row=2, column=3).value)
            metadata["customerPN"] = [pn.strip() for pn in pn_value.split('\n') if pn.strip()]
        
        # Factory P/N (row 2)
        if sheet.cell(row=2, column=5).value:
            pn_value = str(sheet.cell(row=2, column=5).value)
            metadata["factoryPN"] = [pn.strip() for pn in pn_value.split('\n') if pn.strip()]
        
        # STG P/N (row 3)
        if sheet.cell(row=3, column=3).value:
            pn_value = str(sheet.cell(row=3, column=3).value)
            metadata["stgPN"] = [pn.strip() for pn in pn_value.split('\n') if pn.strip()]
        
        # Date (row 3, column 5) - This is the top date that should go to createdAt
        if sheet.cell(row=3, column=5).value:
            date_value = sheet.cell(row=3, column=5).value
            if hasattr(date_value, 'isoformat'):
                metadata["createdAt"] = date_value.isoformat()
        
        # Base Material and Solder Mask (row 7)
        if sheet.cell(row=7, column=3).value:
            metadata["baseMaterial"] = str(sheet.cell(row=7, column=3).value)
        
        if sheet.cell(row=7, column=5).value:
            metadata["solderMask"] = str(sheet.cell(row=7, column=5).value)
        
        # Template-specific extraction
        if template_type == "CEA":
            # Look for signature date and signatures at the bottom
            for row in range(15, min(25, sheet.max_row + 1)):
                # Check for Date label
                if sheet.cell(row=row, column=1).value and "Date" in str(sheet.cell(row=row, column=1).value):
                    # Check next row for actual date
                    if sheet.cell(row=row+1, column=1).value:
                        try:
                            date_value = sheet.cell(row=row+1, column=1).value
                            if hasattr(date_value, 'isoformat'):
                                metadata["customerSignatureDate"] = date_value.isoformat()
                        except:
                            pass
                
                # Check for Customer's Signature label
                if sheet.cell(row=row, column=4).value and "Signature" in str(sheet.cell(row=row, column=4).value):
                    # Check next row for actual signature
                    if sheet.cell(row=row+1, column=4).value:
                        metadata["customerSignatures"] = [str(sheet.cell(row=row+1, column=4).value)]
        
        elif template_type == "EQ":
            # Look for signature info at the bottom
            for row in range(sheet.max_row - 10, sheet.max_row):
                # Check for signature related text
                if sheet.cell(row=row, column=1).value and ("Date" in str(sheet.cell(row=row, column=1).value) or "Signature" in str(sheet.cell(row=row, column=1).value)):
                    # Check for date in next row
                    if sheet.cell(row=row+1, column=1).value:
                        try:
                            date_value = sheet.cell(row=row+1, column=1).value
                            if hasattr(date_value, 'isoformat'):
                                metadata["customerSignatureDate"] = date_value.isoformat()
                        except:
                            pass
                    
                    # Check for signature in next row
                    if sheet.cell(row=row+1, column=4).value:
                        metadata["customerSignatures"] = [str(sheet.cell(row=row+1, column=4).value)]
        
        elif template_type == "starteam":
            # Additional fields for starteam
            if sheet.cell(row=8, column=3).value:
                metadata["viaPluggingType"] = str(sheet.cell(row=8, column=3).value)
            
            if sheet.cell(row=8, column=5).value:
                metadata["panelSize"] = str(sheet.cell(row=8, column=5).value)
            
            # Look for signature info at the bottom
            for row in range(sheet.max_row - 10, sheet.max_row):
                cell_value = sheet.cell(row=row, column=4).value
                if cell_value and "Signature" in str(cell_value):
                    # Check next row for actual signatures
                    if sheet.cell(row=row+1, column=4).value:
                        stg_signature_text = str(sheet.cell(row=row+1, column=4).value)
                        # Split by newline to separate date and signature
                        lines = stg_signature_text.split('\n')
                        if len(lines) >= 2:
                            # First line is date, rest is signature
                            try:
                                date_str = lines[0].strip()
                                # Try to parse the date
                                parsed_date = datetime.strptime(date_str, "%d.%m.%Y")
                                metadata["stgSignatureDate"] = parsed_date.isoformat()
                                metadata["stgSignatures"] = ['\n'.join(lines[1:]).strip()]
                            except:
                                # If date parsing fails, treat entire text as signature
                                metadata["stgSignatures"] = [stg_signature_text]
                        else:
                            metadata["stgSignatures"] = [stg_signature_text]
                    
                    if sheet.cell(row=row+1, column=5).value:
                        customer_signature_text = str(sheet.cell(row=row+1, column=5).value)
                        # Split by newline to separate date and signature
                        lines = customer_signature_text.split('\n')
                        if len(lines) >= 2:
                            # First line is date, rest is signature
                            try:
                                date_str = lines[0].strip()
                                # Try to parse the date
                                parsed_date = datetime.strptime(date_str, "%d.%m.%Y")
                                metadata["customerSignatureDate"] = parsed_date.isoformat()
                                metadata["customerSignatures"] = ['\n'.join(lines[1:]).strip()]
                            except:
                                # If date parsing fails, treat entire text as signature
                                metadata["customerSignatures"] = [customer_signature_text]
                        else:
                            metadata["customerSignatures"] = [customer_signature_text]
        
        return metadata

    def extract_images(self, workbook, temp_dir):
        """Extract images from the workbook and save to temp directory"""
        images_dir = os.path.join(temp_dir, "images")
        os.makedirs(images_dir, exist_ok=True)
        
        cell_to_images = {}
        image_counter = 1
        
        for sheet_name in workbook.sheetnames:
            sheet = workbook[sheet_name]
            
            # Extract all images from the sheet
            for image in sheet._images:
                # Get the anchor information to determine which cell the image is in
                if hasattr(image, 'anchor') and hasattr(image.anchor, '_from'):
                    # Get the cell coordinates where the image is anchored
                    col = image.anchor._from.col
                    row = image.anchor._from.row + 1  # openpyxl uses 0-based indexing, convert to 1-based
                    
                    # Convert column number to letter
                    col_letter = chr(ord('A') + col)
                    cell_coord = f"{col_letter}{row}"
                    
                    # Save the image
                    image_filename = f"image_{image_counter}.png"
                    image_path = os.path.join(images_dir, image_filename)
                    
                    try:
                        # Get image data
                        if hasattr(image, '_data'):
                            image_data = image._data()
                        else:
                            # Alternative method for getting image data
                            image_data = image.ref
                        
                        # Save image using PIL
                        pil_image = PILImage.open(io.BytesIO(image_data))
                        pil_image.save(image_path, 'PNG')
                        
                        # Store mapping with more precise positioning
                        if cell_coord not in cell_to_images:
                            cell_to_images[cell_coord] = []
                        cell_to_images[cell_coord].append(image_filename)
                        
                        image_counter += 1
                        logger.info(f"Extracted image: {image_filename} from cell {cell_coord}")
                        
                    except Exception as e:
                        logger.error(f"Error extracting image {image_counter}: {e}")
                        image_counter += 1
        
        return cell_to_images, images_dir

    def get_cell_value_with_images(self, worksheet, row, col, cell_to_images):
        """Gets the cell value and associated images for a given row and column"""
        cell = worksheet.cell(row=row, column=col)
        cell_value = str(cell.value) if cell.value is not None else ""
        
        # Convert to cell coordinate
        col_letter = chr(ord('A') + col - 1)
        cell_coord = f"{col_letter}{row}"
        
        # Get images ONLY directly in this cell
        images = cell_to_images.get(cell_coord, []).copy()
        
        return cell_value, images

    def extract_questions(self, workbook, template_type, cell_to_images):
        """Extract questions based on template type"""
        questions = []
        sheet = workbook[workbook.sheetnames[0]]
        
        # Get the created date from metadata for questions
        created_at = None
        if sheet.cell(row=3, column=5).value:
            date_value = sheet.cell(row=3, column=5).value
            if hasattr(date_value, 'isoformat'):
                created_at = date_value.isoformat()
        
        # Determine where questions start based on template type
        start_row = 9  # Default for CEA and EQ
        if template_type == "starteam":
            start_row = 10
        
        # Find the column indices for question data
        no_col, desc_col, sugg_col, resp_col = 1, 2, 3, 4  # Default for CEA
        
        if template_type == "EQ":
            no_col, desc_col, sugg_col, resp_col = 1, 2, 3, 4
        
        elif template_type == "starteam":
            no_col, desc_col, sugg_col, resp_col = 1, 2, 3, 5  # Customer Decision is in column 5
        
        # Extract questions
        current_row = start_row + 1  # Skip header row
        while current_row <= sheet.max_row:
            # Check if this is a question row (has a number in the first column)
            no_value = sheet.cell(row=current_row, column=no_col).value
            
            if no_value is not None and (isinstance(no_value, int) or (isinstance(no_value, str) and no_value.isdigit())):
                question = {
                    "no": str(no_value),
                    "description": None,
                    "suggestion": None,
                    "customerResponse": None,
                    "descriptionImages": [],
                    "suggestionImages": [],
                    "customerResponseImages": [],
                    "createdAt": created_at
                }
                
                # Extract description with images
                desc_text, desc_images = self.get_cell_value_with_images(sheet, current_row, desc_col, cell_to_images)
                if desc_text and desc_text.strip():
                    question["description"] = desc_text.strip()
                question["descriptionImages"] = desc_images
                
                # Extract suggestion with images
                sugg_text, sugg_images = self.get_cell_value_with_images(sheet, current_row, sugg_col, cell_to_images)
                if sugg_text and sugg_text.strip():
                    question["suggestion"] = sugg_text.strip()
                question["suggestionImages"] = sugg_images
                
                # Extract customer response with images
                resp_text, resp_images = self.get_cell_value_with_images(sheet, current_row, resp_col, cell_to_images)
                if resp_text and resp_text.strip():
                    question["customerResponse"] = resp_text.strip()
                question["customerResponseImages"] = resp_images
                
                questions.append(question)
            
            current_row += 1
        
        return questions

    def upload_file_to_s3(self, file_path, is_image=True):
        """Upload file to S3 and return file ID and metadata"""
        if not os.path.exists(file_path):
            logger.warning(f"File not found: {file_path}")
            return None, None
        
        base_file_name = os.path.basename(file_path)
        file_id = self.generate_uuid()
        
        if is_image:
            file_type = mimetypes.guess_type(file_path)[0] or 'image/png'
        else:
            file_type = mimetypes.guess_type(file_path)[0] or 'application/octet-stream'
            if base_file_name.endswith('.xlsx'):
                file_type = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

        # Extract file extension and include it in the S3 key
        file_extension = os.path.splitext(base_file_name)[1]
        key = f"{file_id}{file_extension}"
        
        try:
            with open(file_path, 'rb') as file_data:
                self.s3_client.upload_fileobj(file_data, self.bucket_name, key)
            
            upload_url = f"https://{self.bucket_name}.s3.{settings.aws_s3_region}.amazonaws.com/{key}"
            
            return file_id, {
                "id": file_id,
                "createdAt": datetime.now().isoformat(),
                "name": base_file_name,
                "type": file_type,
                "key": key,
                "uploadUrl": upload_url
            }
            
        except Exception as e:
            logger.error(f"Error uploading {base_file_name}: {e}")
            return None, None

    def get_valid_enum_values(self, cursor, enum_name):
        """Get valid values for an enum type from the database"""
        try:
            cursor.execute("""
                SELECT unnest(enum_range(NULL::%s)) as enum_value;
            """ % enum_name)
            values = [row[0] for row in cursor.fetchall()]
            logger.info(f"Valid values for {enum_name}: {values}")
            return values
        except Exception as e:
            logger.warning(f"Could not fetch enum values for {enum_name}: {e}")
            return []

    def clean_status_value(self, value, cursor=None):
        """Clean status value and ensure it's a valid enum value"""
        if value is None or str(value).strip() == "":
            logger.debug("Status value is None or empty, defaulting to 'Pending'")
            return "Reviewing"  # Default status
        
        cleaned = str(value).strip()
        logger.debug(f"Cleaning status value: '{value}' -> '{cleaned}'")
        
        # Get valid enum values from database if cursor is provided
        valid_enum_values = []
        if cursor:
            valid_enum_values = self.get_valid_enum_values(cursor, '"EQStatus"')
        
        # If we have valid enum values, check against them first
        if valid_enum_values:
            # Check exact match (case-sensitive)
            if cleaned in valid_enum_values:
                logger.debug(f"Status '{cleaned}' is valid enum value")
                return cleaned
            
            # Check case-insensitive match
            for valid_value in valid_enum_values:
                if cleaned.lower() == valid_value.lower():
                    logger.debug(f"Mapped status '{cleaned}' to '{valid_value}' (case-insensitive)")
                    return valid_value
        
        # Map common status values to valid enum values
        # Common enum values based on typical EQ workflows
        status_mapping = {
            "closed": "Closed",
            "pending": "Pending", 
            "open": "Open",
            "in_progress": "InProgress",
            "in progress": "InProgress",
            "completed": "Closed",
            "approved": "Approved",
            "rejected": "Rejected",
            "draft": "Draft",
            "submitted": "Submitted",
            "under_review": "UnderReview",
            "under review": "UnderReview"
        }
        
        # Check if it's already a valid status (case-insensitive)
        for key, valid_status in status_mapping.items():
            if cleaned.lower() == key.lower():
                logger.debug(f"Mapped status '{cleaned}' to '{valid_status}'")
                return valid_status
        
        # Try common enum patterns (PascalCase, UPPER_CASE, etc.)
        potential_statuses = [
            cleaned,  # As-is
            cleaned.title(),  # Title case
            cleaned.upper(),  # Upper case
            cleaned.lower(),  # Lower case
            ''.join(word.capitalize() for word in cleaned.split()),  # PascalCase
            ''.join(word.capitalize() for word in cleaned.split('_')),  # Handle underscore separation
        ]
        
        # For now, use the cleaned value or default to Pending
        # You may need to adjust this based on your actual enum values
        result = cleaned if cleaned else "Pending"
        logger.debug(f"Final status value: '{result}'")
        return result

    def clean_value(self, value):
        """Convert None to empty string and clean strings"""
        if value is None:
            return ""
        if isinstance(value, (int, float)):
            return str(value)
        return str(value).strip()

    def parse_date(self, date_str):
        """Parse date string to datetime object"""
        if not date_str or str(date_str).strip() == "":
            return None
        
        try:
            # Clean the date string first
            cleaned_date = str(date_str).strip()
            
            # Convert full-width characters to half-width
            full_width_chars = "０１２３４５６７８９／"
            half_width_chars = "0123456789/"
            translation_table = str.maketrans(full_width_chars, half_width_chars)
            cleaned_date = cleaned_date.translate(translation_table)
            
            # Handle date ranges - take the first date if there's a range
            if " / " in cleaned_date:
                cleaned_date = cleaned_date.split(" / ")[0].strip()
            elif "/" in cleaned_date and len(cleaned_date.split("/")) > 3:
                # Handle cases like "04/09/2023/29/09/2023" - take first complete date
                parts = cleaned_date.split("/")
                if len(parts) >= 3:
                    cleaned_date = "/".join(parts[:3])
            
            # Try parsing different date formats
            date_formats = [
                "%Y-%m-%dT%H:%M:%S",
                "%Y-%m-%dT%H:%M:%S.%f",
                "%Y-%m-%d %H:%M:%S",
                "%Y-%m-%d",
                "%m/%d/%Y",
                "%d/%m/%Y",
                "%Y.%m.%d",
                "%d.%m.%Y",
            ]
            
            for fmt in date_formats:
                try:
                    return datetime.strptime(cleaned_date, fmt)
                except ValueError:
                    continue
            
            logger.warning(f"Could not parse date: {date_str} (cleaned: {cleaned_date})")
            return None
        except Exception as e:
            logger.error(f"Error parsing date {date_str}: {e}")
            return None

    def ensure_list(self, value):
        """Ensure value is properly formatted as a list"""
        if isinstance(value, str):
            return [value.strip()] if value.strip() else []
        elif isinstance(value, list):
            return [str(v).strip() for v in value if str(v).strip()]
        return []

    def process_excel_file(self, file_path, file_name):
        """
        Process Excel file and insert into database
        Returns: EQ ID on success, None on failure
        """
        try:
            # Load workbook
            workbook = load_workbook(file_path, data_only=True)
            
            # Identify template type
            template_type = self.identify_template_type(workbook)
            if not template_type:
                logger.error(f"File {file_name} does not match any supported template")
                return None
            
            logger.info(f"Processing {file_name} as {template_type} template")
            
            # Create temporary directory for images
            with tempfile.TemporaryDirectory() as temp_dir:
                # Extract data
                metadata = self.extract_metadata(workbook, template_type)
                cell_to_images, images_dir = self.extract_images(workbook, temp_dir)
                questions = self.extract_questions(workbook, template_type, cell_to_images)
                
                # Check if EQ with this fileName already exists
                file_name_to_check = self.clean_value(file_name)
                with get_db_cursor() as cursor:
                    cursor.execute('SELECT id FROM "EQ" WHERE "fileName" = %s', (file_name_to_check,))
                    existing_eq = cursor.fetchone()
                    
                    if existing_eq:
                        logger.warning(f"EQ with fileName '{file_name_to_check}' already exists (ID: {existing_eq['id']})")
                        return existing_eq['id']
                    
                    # Upload original Excel file to S3
                    original_file_id, original_file_metadata = self.upload_file_to_s3(file_path, is_image=False)
                    if not original_file_id:
                        logger.error("Failed to upload original Excel file")
                        return None
                    
                    # Insert file record into database
                    cursor.execute("""
                        INSERT INTO "File" (id, "createdAt", name, type, key, "uploadUrl")
                        VALUES (%s, %s, %s, %s, %s, %s)
                    """, (
                        original_file_metadata["id"],
                        original_file_metadata["createdAt"],
                        original_file_metadata["name"],
                        original_file_metadata["type"],
                        original_file_metadata["key"],
                        original_file_metadata["uploadUrl"]
                    ))
                    
                    # Generate EQ ID
                    eq_id = self.generate_uuid()
                    
                    # Parse dates
                    stg_signature_date_parsed = self.parse_date(metadata.get('stgSignatureDate'))
                    customer_signature_date_parsed = self.parse_date(metadata.get('customerSignatureDate'))
                    
                    # Ensure arrays are properly formatted
                    customer_pn_list = self.ensure_list(metadata.get('customerPN', []))
                    factory_pn_list = self.ensure_list(metadata.get('factoryPN', []))
                    stg_pn_list = self.ensure_list(metadata.get('stgPN', []))
                    stg_signatures_list = self.ensure_list(metadata.get('stgSignatures', []))
                    customer_signatures_list = self.ensure_list(metadata.get('customerSignatures', []))
                    
                    # Insert EQ record
                    cursor.execute("""
                        INSERT INTO "EQ" (
                            id, "createdAt", "customerName", "engineerName",
                            "customerPN", "factoryPN", "stgPN", 
                            "baseMaterial", "solderMask", "viaPluggingType", "panelSize", "status",
                            "stgSignatureDate", "stgSignatures", 
                            "customerSignatureDate", "customerSignatures",
                            "fileName", "originalFileId"
                        ) VALUES (
                            %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s
                        )
                    """, (
                        eq_id,
                        metadata.get('createdAt') or datetime.now().isoformat(),
                        self.clean_value(metadata.get('customerName')),
                        self.clean_value(metadata.get('engineerName')),
                        customer_pn_list,
                        factory_pn_list,
                        stg_pn_list,
                        self.clean_value(metadata.get('baseMaterial')),
                        self.clean_value(metadata.get('solderMask')),
                        self.clean_value(metadata.get('viaPluggingType')),
                        self.clean_value(metadata.get('panelSize')),
                        self.clean_status_value(metadata.get('status'), cursor),
                        stg_signature_date_parsed,
                        stg_signatures_list,
                        customer_signature_date_parsed,
                        customer_signatures_list,
                        file_name,
                        original_file_id
                    ))
                    
                    # Process questions
                    for question_data in questions:
                        question_id = self.generate_uuid()
                        
                        cursor.execute("""
                            INSERT INTO "Question" (
                                id, "createdAt", no, description, suggestion,
                                "customerResponse", "EQId"
                            ) VALUES (
                                %s, %s, %s, %s, %s, %s, %s
                            )
                        """, (
                            question_id,
                            question_data.get('createdAt') or datetime.now().isoformat(),
                            self.clean_value(question_data.get('no')),
                            self.clean_value(question_data.get('description')),
                            self.clean_value(question_data.get('suggestion')),
                            self.clean_value(question_data.get('customerResponse')),
                            eq_id
                        ))
                        
                        # Handle images for each question
                        self.create_image_question_relations(cursor, question_id, question_data.get('descriptionImages', []), images_dir, "description")
                        self.create_image_question_relations(cursor, question_id, question_data.get('suggestionImages', []), images_dir, "suggestion")
                        self.create_image_question_relations(cursor, question_id, question_data.get('customerResponseImages', []), images_dir, "customer_response")
                    
                    logger.info(f"Successfully processed {file_name} with {len(questions)} questions, EQ ID: {eq_id}")
                    return eq_id
        
        except Exception as e:
            logger.error(f"Error processing {file_name}: {e}")
            import traceback
            traceback.print_exc()
            return None

    def create_image_question_relations(self, cursor, question_id, image_filenames, images_dir, relation_type):
        """Create relations between question and images"""
        for image_filename in image_filenames:
            if image_filename:
                image_path = os.path.join(images_dir, image_filename)
                file_id, file_metadata = self.upload_file_to_s3(image_path, is_image=True)
                if file_id:
                    try:
                        # Insert file record
                        cursor.execute("""
                            INSERT INTO "File" (id, "createdAt", name, type, key, "uploadUrl")
                            VALUES (%s, %s, %s, %s, %s, %s)
                        """, (
                            file_metadata["id"],
                            file_metadata["createdAt"],
                            file_metadata["name"],
                            file_metadata["type"],
                            file_metadata["key"],
                            file_metadata["uploadUrl"]
                        ))
                        
                        # Create relation
                        if relation_type == "description":
                            cursor.execute("""
                                INSERT INTO "_QuestionDescriptionImages" ("A", "B")
                                VALUES (%s, %s)
                            """, (file_id, question_id))
                        elif relation_type == "suggestion":
                            cursor.execute("""
                                INSERT INTO "_QuestionSuggestionImages" ("A", "B")
                                VALUES (%s, %s)
                            """, (file_id, question_id))
                        elif relation_type == "customer_response":
                            cursor.execute("""
                                INSERT INTO "_QuestionCustomerResponseImages" ("A", "B")
                                VALUES (%s, %s)
                            """, (file_id, question_id))
                        
                    except Exception as e:
                        logger.error(f"Error creating image relation for file {file_id}: {e}")
                        raise

    def delete_eq_files_and_questions(self, cursor, eq_id):
        """Delete all files and questions associated with an EQ"""
        try:
            # Get all file IDs associated with this EQ (questions' images and original file)
            cursor.execute("""
                SELECT DISTINCT f.id, f.key 
                FROM "File" f
                LEFT JOIN "_QuestionDescriptionImages" qdi ON f.id = qdi."A"
                LEFT JOIN "_QuestionSuggestionImages" qsi ON f.id = qsi."A"
                LEFT JOIN "_QuestionCustomerResponseImages" qci ON f.id = qci."A"
                LEFT JOIN "Question" q ON (q.id = qdi."B" OR q.id = qsi."B" OR q.id = qci."B")
                LEFT JOIN "EQ" eq ON f.id = eq."originalFileId"
                WHERE q."EQId" = %s OR eq.id = %s
            """, (eq_id, eq_id))
            
            files_to_delete = cursor.fetchall()
            
            # Delete questions (this will cascade to image relations due to foreign key constraints)
            cursor.execute('DELETE FROM "Question" WHERE "EQId" = %s', (eq_id,))
            deleted_questions = cursor.rowcount
            logger.info(f"Deleted {deleted_questions} questions for EQ {eq_id}")
            
            # Delete files from database and S3
            for file_record in files_to_delete:
                file_id = file_record['id']
                file_key = file_record['key']
                
                # Delete from S3
                try:
                    self.s3_client.delete_object(Bucket=self.bucket_name, Key=file_key)
                    logger.info(f"Deleted file from S3: {file_key}")
                except Exception as e:
                    logger.warning(f"Failed to delete file from S3 {file_key}: {e}")
                
                # Delete from database
                cursor.execute('DELETE FROM "File" WHERE id = %s', (file_id,))
            
            logger.info(f"Deleted {len(files_to_delete)} files for EQ {eq_id}")
            return True
            
        except Exception as e:
            logger.error(f"Error deleting files and questions for EQ {eq_id}: {e}")
            raise

    def replace_eq_from_excel(self, eq_id, file_path, file_name):
        """
        Replace an existing EQ with new data from Excel file
        Returns: True on success, False on failure
        """
        try:
            # Load workbook
            workbook = load_workbook(file_path, data_only=True)
            
            # Identify template type
            template_type = self.identify_template_type(workbook)
            if not template_type:
                logger.error(f"File {file_name} does not match any supported template")
                return False
            
            logger.info(f"Replacing EQ {eq_id} with {file_name} as {template_type} template")
            
            # Create temporary directory for images
            with tempfile.TemporaryDirectory() as temp_dir:
                # Extract data
                metadata = self.extract_metadata(workbook, template_type)
                cell_to_images, images_dir = self.extract_images(workbook, temp_dir)
                questions = self.extract_questions(workbook, template_type, cell_to_images)
                
                with get_db_cursor() as cursor:
                    # Check if EQ exists
                    cursor.execute('SELECT id FROM "EQ" WHERE id = %s', (eq_id,))
                    existing_eq = cursor.fetchone()
                    
                    if not existing_eq:
                        logger.error(f"EQ with ID '{eq_id}' does not exist")
                        return False
                    
                    # Delete all associated files and questions
                    self.delete_eq_files_and_questions(cursor, eq_id)
                    
                    # Upload new original Excel file to S3
                    original_file_id, original_file_metadata = self.upload_file_to_s3(file_path, is_image=False)
                    if not original_file_id:
                        logger.error("Failed to upload original Excel file")
                        return False
                    
                    # Insert new file record into database
                    cursor.execute("""
                        INSERT INTO "File" (id, "createdAt", name, type, key, "uploadUrl")
                        VALUES (%s, %s, %s, %s, %s, %s)
                    """, (
                        original_file_metadata["id"],
                        original_file_metadata["createdAt"],
                        original_file_metadata["name"],
                        original_file_metadata["type"],
                        original_file_metadata["key"],
                        original_file_metadata["uploadUrl"]
                    ))
                    
                    # Parse dates
                    stg_signature_date_parsed = self.parse_date(metadata.get('stgSignatureDate'))
                    customer_signature_date_parsed = self.parse_date(metadata.get('customerSignatureDate'))
                    
                    # Ensure arrays are properly formatted
                    customer_pn_list = self.ensure_list(metadata.get('customerPN', []))
                    factory_pn_list = self.ensure_list(metadata.get('factoryPN', []))
                    stg_pn_list = self.ensure_list(metadata.get('stgPN', []))
                    stg_signatures_list = self.ensure_list(metadata.get('stgSignatures', []))
                    customer_signatures_list = self.ensure_list(metadata.get('customerSignatures', []))
                    
                    # Update EQ record with new data
                    cursor.execute("""
                        UPDATE "EQ" SET
                            "customerName" = %s,
                            "engineerName" = %s,
                            "customerPN" = %s,
                            "factoryPN" = %s,
                            "stgPN" = %s,
                            "baseMaterial" = %s,
                            "solderMask" = %s,
                            "viaPluggingType" = %s,
                            "panelSize" = %s,
                            "status" = %s,
                            "stgSignatureDate" = %s,
                            "stgSignatures" = %s,
                            "customerSignatureDate" = %s,
                            "customerSignatures" = %s,
                            "fileName" = %s,
                            "originalFileId" = %s
                        WHERE id = %s
                    """, (
                        self.clean_value(metadata.get('customerName')),
                        self.clean_value(metadata.get('engineerName')),
                        customer_pn_list,
                        factory_pn_list,
                        stg_pn_list,
                        self.clean_value(metadata.get('baseMaterial')),
                        self.clean_value(metadata.get('solderMask')),
                        self.clean_value(metadata.get('viaPluggingType')),
                        self.clean_value(metadata.get('panelSize')),
                        self.clean_status_value(metadata.get('status'), cursor),
                        stg_signature_date_parsed,
                        stg_signatures_list,
                        customer_signature_date_parsed,
                        customer_signatures_list,
                        file_name,
                        original_file_id,
                        eq_id
                    ))
                    
                    # Process new questions
                    for question_data in questions:
                        question_id = self.generate_uuid()
                        
                        cursor.execute("""
                            INSERT INTO "Question" (
                                id, "createdAt", no, description, suggestion,
                                "customerResponse", "EQId"
                            ) VALUES (
                                %s, %s, %s, %s, %s, %s, %s
                            )
                        """, (
                            question_id,
                            question_data.get('createdAt') or datetime.now().isoformat(),
                            self.clean_value(question_data.get('no')),
                            self.clean_value(question_data.get('description')),
                            self.clean_value(question_data.get('suggestion')),
                            self.clean_value(question_data.get('customerResponse')),
                            eq_id
                        ))
                        
                        # Handle images for each question
                        self.create_image_question_relations(cursor, question_id, question_data.get('descriptionImages', []), images_dir, "description")
                        self.create_image_question_relations(cursor, question_id, question_data.get('suggestionImages', []), images_dir, "suggestion")
                        self.create_image_question_relations(cursor, question_id, question_data.get('customerResponseImages', []), images_dir, "customer_response")
                    
                    logger.info(f"Successfully replaced EQ {eq_id} with {file_name} containing {len(questions)} questions")
                    return True
        
        except Exception as e:
            logger.error(f"Error replacing EQ {eq_id} with {file_name}: {e}")
            import traceback
            traceback.print_exc()
            return False


# Global service instance
populate_service = PopulateService() 