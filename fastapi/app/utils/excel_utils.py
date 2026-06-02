import tempfile
import os
from openpyxl import load_workbook
from openpyxl.drawing.image import Image as OpenpyxlImage
from openpyxl.styles import Alignment
from PIL import Image
from typing import List, Optional
import logging

logger = logging.getLogger(__name__)


def safe_write_cell(worksheet, row: int, col: int, value: str):
    """Safely write to a cell, handling merged cells by writing to the top-left cell"""
    try:
        cell = worksheet.cell(row=row, column=col)
        
        # Set text wrapping and alignment to prevent overlap
        cell.alignment = Alignment(wrap_text=True, vertical='top', horizontal='left')
        
        # Check if this cell is part of a merged range
        for merged_range in worksheet.merged_cells.ranges:
            if cell.coordinate in merged_range:
                # Write to the top-left cell of the merged range
                top_left_cell = worksheet.cell(row=merged_range.min_row, column=merged_range.min_col)
                top_left_cell.value = value
                top_left_cell.alignment = Alignment(wrap_text=True, vertical='top', horizontal='left')
                return
        # If not merged, write normally
        cell.value = value
    except Exception as e:
        logger.warning(f"Could not write to cell {chr(ord('A') + col - 1)}{row}: {e}")


def insert_images_into_cell(worksheet, row: int, col: int, images: List[Image.Image], 
                          preserve_quality: bool = True, max_display_size: int = 150, max_width: int = None, max_height: int = None):
    """Insert multiple images into a cell, stacking them vertically with small offsets"""
    if not images:
        return
    
    # Filter out None images
    valid_images = [img for img in images if img is not None]
    if not valid_images:
        return
    
    # Keep track of temp files to clean up later
    temp_files = []
    
    try:
        # Calculate total height needed for all stacked images
        total_display_height = 0
        image_display_sizes = []
        
        # Pre-calculate display sizes for all images
        for pil_image in valid_images:
            if preserve_quality:
                original_width = pil_image.width
                original_height = pil_image.height
                
                # Calculate scale factor to fit within max_display_size
                scale_factor = min(max_display_size / original_width, max_display_size / original_height)
                
                # Only scale down if the image is larger than max_display_size
                if scale_factor < 1:
                    display_width = int(original_width * scale_factor)
                    display_height = int(original_height * scale_factor)
                else:
                    # Keep original size if it's already smaller than max_display_size
                    display_width = original_width
                    display_height = original_height
            else:
                display_width = max_width if max_width else pil_image.width
                display_height = max_height if max_height else pil_image.height
            
            image_display_sizes.append((display_width, display_height))
            total_display_height += display_height
        
        # Add spacing between images (5px per gap)
        if len(valid_images) > 1:
            total_display_height += (len(valid_images) - 1) * 5
        
        # Set row height to accommodate all stacked images
        worksheet.row_dimensions[row].height = min(total_display_height * 0.75, 500)  # Cap at 500 points
        
        # Set column width to accommodate the widest image
        max_display_width = max(size[0] for size in image_display_sizes)
        col_letter = chr(ord('A') + col - 1)
        current_width = worksheet.column_dimensions[col_letter].width or 8.43
        min_width_needed = max_display_width / 7.5  # Approximate conversion from pixels to Excel width units
        worksheet.column_dimensions[col_letter].width = max(current_width, min_width_needed)
        
        # Set the cell to handle text wrapping and prevent overlap
        cell = worksheet.cell(row=row, column=col)
        cell.alignment = Alignment(wrap_text=True, vertical='top', horizontal='left')
        
        # Insert images stacked vertically with small offsets
        vertical_offset = 0
        
        for i, pil_image in enumerate(valid_images):
            # Create a copy to avoid modifying the original
            img_copy = pil_image.copy()
            
            # Only resize if preserve_quality is False and dimensions are specified
            if not preserve_quality and (max_width or max_height):
                resize_width = max_width if max_width else img_copy.width
                resize_height = max_height if max_height else img_copy.height
                
                # Use high-quality resampling
                img_copy.thumbnail((resize_width, resize_height), Image.Resampling.LANCZOS)
                logger.debug(f"Resized image from {pil_image.width}x{pil_image.height} to {img_copy.width}x{img_copy.height}")
            else:
                logger.debug(f"Preserving original image quality: {img_copy.width}x{img_copy.height}")
            
            # Save to temporary file with high quality settings
            temp_file = tempfile.NamedTemporaryFile(suffix='.png', delete=False)
            temp_file.close()  # Close the file handle but keep the file
            temp_files.append(temp_file.name)
            
            # Save with maximum quality settings
            if img_copy.mode == 'RGBA':
                # Preserve transparency for PNG
                img_copy.save(temp_file.name, 'PNG', optimize=False, compress_level=1)
            elif img_copy.mode in ['RGB', 'L']:
                # For RGB or grayscale images, save as PNG with minimal compression
                img_copy.save(temp_file.name, 'PNG', optimize=False, compress_level=1)
            else:
                # Convert other modes to RGB and save
                img_copy = img_copy.convert('RGB')
                img_copy.save(temp_file.name, 'PNG', optimize=False, compress_level=1)
            
            # Create openpyxl image object
            excel_img = OpenpyxlImage(temp_file.name)
            
            # Use pre-calculated display dimensions
            display_width, display_height = image_display_sizes[i]
            
            # Set the display size in Excel (this doesn't affect image quality, just display)
            excel_img.width = display_width
            excel_img.height = display_height
            
            # Position the image in the cell with vertical stacking
            # Add small horizontal offset (2px) for each subsequent image to create a subtle stack effect
            horizontal_offset = i * 2
            
            # Create anchor with pixel offsets
            from openpyxl.drawing.spreadsheet_drawing import AnchorMarker, TwoCellAnchor
            
            # Calculate position within the cell
            start_col = col - 1  # Convert to 0-based
            start_row = row - 1  # Convert to 0-based
            
            # Create anchor with pixel offsets
            from_marker = AnchorMarker(col=start_col, row=start_row, colOff=horizontal_offset * 9525, rowOff=vertical_offset * 9525)  # 9525 EMUs per pixel
            to_marker = AnchorMarker(col=start_col, row=start_row, 
                                   colOff=(horizontal_offset + display_width) * 9525, 
                                   rowOff=(vertical_offset + display_height) * 9525)
            
            excel_img.anchor = TwoCellAnchor(editAs='oneCell', _from=from_marker, to=to_marker)
            
            worksheet.add_image(excel_img)
            
            # Update vertical offset for next image (add current image height + 5px spacing)
            vertical_offset += display_height + 5
            
            if preserve_quality:
                original_width = pil_image.width
                original_height = pil_image.height
                logger.info(f"Inserted high-quality image {i+1} into cell {col_letter}{row} - Original: {original_width}x{original_height}, Display: {display_width}x{display_height}, Offset: ({horizontal_offset}, {vertical_offset-display_height-5})")
            else:
                logger.info(f"Inserted image {i+1} into cell {col_letter}{row} with dimensions {img_copy.width}x{img_copy.height}")
            
        # Store temp files for later cleanup in worksheet metadata
        if not hasattr(worksheet, '_temp_image_files'):
            worksheet._temp_image_files = []
        worksheet._temp_image_files.extend(temp_files)
        
        logger.info(f"Successfully inserted {len(valid_images)} high-quality images stacked in cell {col_letter}{row}")
        
    except Exception as e:
        logger.error(f"Error inserting images into cell {chr(ord('A') + col - 1)}{row}: {e}")
        # Clean up temp files on error
        for temp_file in temp_files:
            try:
                if os.path.exists(temp_file):
                    os.unlink(temp_file)
            except:
                pass


def cleanup_temp_image_files(worksheet):
    """Clean up temporary image files created during image insertion"""
    if hasattr(worksheet, '_temp_image_files'):
        for temp_file in worksheet._temp_image_files:
            try:
                if os.path.exists(temp_file):
                    os.unlink(temp_file)
                    logger.debug(f"Cleaned up temp image file: {temp_file}")
            except Exception as e:
                logger.warning(f"Could not clean up temp file {temp_file}: {e}")
        worksheet._temp_image_files = [] 