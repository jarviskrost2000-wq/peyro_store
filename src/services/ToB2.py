import asyncio
import boto3
from utils.config import BUCKET, BOTO_URL

#async def main():
    #key = await asyncio.to_thread(upload_file)

  #  await asyncio.to_thread(download_file, key)
  #  print("Downloaded")

#asyncio.run(main())


class ToB2:
    __init__():
        self.s3 = boto3.client(
            "s3",
            endpoint_url=BOTO_URL#https://s3.us-west-004.backblazeb2.com  # your region
            aws_access_key_id="YOUR_KEY_ID", #env
            aws_secret_access_key="YOUR_APPLICATION_KEY", #env
        )
    
    def upload_file(key, file):
        self.s3.upload_fileobj(file, BUCKET, key)
    
    async def get_download_url(key: str):
        url = s3.generate_presigned_url(
            "get_object",
            Params={"Bucket": BUCKET, "Key": key},
            ExpiresIn=3600,
        )
        return url