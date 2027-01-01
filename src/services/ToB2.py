import asyncio
import boto3
from botocore.config import Config
import os
from dotenv import load_dotenv
from utils.config import BUCKET, BOTO_URL

load_dotenv()

class ToB2:
    def __init__(self):
        self.s3 = boto3.client(
            "s3",
            endpoint_url=BOTO_URL#https://s3.us-west-004.backblazeb2.com  # your region
            aws_access_key_id=os.getenv("KEY_ID"), #env
            aws_secret_access_key=os.getenv("APPLICATION_KEY"), #env
            config=Config(signature_version="s3v4"),
        )
    
    def upload_file(self, key, file):
        self.s3.upload_fileobj(file, BUCKET, key)
    
    async def get_download_url(self, key: str):
        url = self.s3.generate_presigned_url(
            "get_object",
            Params={"Bucket": BUCKET, "Key": key},
            ExpiresIn=3600,
        )
        return url