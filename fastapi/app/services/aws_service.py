import boto3
import io
from PIL import Image
from app.core.config import settings
import logging

logger = logging.getLogger(__name__)


class AWSService:
    def __init__(self):
        self.s3_client = boto3.client(
            "s3",
            aws_access_key_id=settings.aws_s3_access_key,
            aws_secret_access_key=settings.aws_s3_secret_key,
            region_name=settings.aws_s3_region,
        )
        self.bucket_name = settings.aws_s3_bucket
    
    def download_image(self, file_key: str) -> Image.Image:
        """Download image from S3 and return as PIL Image"""
        try:
            response = self.s3_client.get_object(Bucket=self.bucket_name, Key=file_key)
            image_data = response['Body'].read()
            return Image.open(io.BytesIO(image_data))
        except Exception as e:
            logger.error(f"Error downloading image {file_key}: {e}")
            return None


# Global AWS service instance
aws_service = AWSService() 