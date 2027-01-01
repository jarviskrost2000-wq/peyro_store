from fastapi import APIRouter, HTTPException, UploadFile, File, Headers
from services.ToB2 import ToB2
from models.dashboardModel import updateDashboardData
from models.addAssets import addAssetService
from pydantic import BaseModel
import asyncio, os
from dotenv import load_dotenv

load_dotenv()

class Asset(BaseModel):
    downloadUrl:str,
    version:str,
    key:str,
    desc:str,

class Upload(BaseModel):
    key:str

router = APIRouter(
    prefix="/peyro",
    tags=["asset"],
)

@router.post("/admin/uploadtob2")
async def uploadAPK(file:UploadFile=File(...), payload:Upload, auth:str=Headers(None)):
    if not auth:
        return{"message": "Authorization Failed", "success":false}
    if auth != os.getenv("AUTH"):
        return{"message": "Authorization Failed", "success":false}
    b2 = ToB2()
    b2.upload_file(key=payload.key,file=file)
    await asyncio.to_thread(upload_file)

@router.get("/product/download/{key}")
async def download_apk(key:str):
    if not key:
        return{"message": "Feild not nullable", "success":false}
    b2 = ToB2()
    url = await b2.get_download_url(key)
    await updateDasboardData(_id, _type="update downloads")
    return url


@router.post("/admin/product/{product_id}/asset")
async def add_asset(product_id:str, payload:Asset, auth:str=Headers(None)):
    if not auth:
        return{"message": "Authorization Failed", "success":false}
    if auth != os.getenv("AUTH"):
        return{"message": "Authorization Failed", "success":false}
    if not product_id:
        return{"message": "Feild not nullable", "success":fasle}
    res = await addAssetService(productId=product_id, downloadUrl=payload.downloadUrl, key=payload.key, version=payload.version, desc=payload.desc)
    return res