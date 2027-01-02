from fastapi import APIRouter, HTTPException, UploadFile, File, Header
from ..services.ToB2 import ToB2
from ..models.dashboardModel import updateDashboardData
from ..services.addAssets import addAssetService
from pydantic import BaseModel
import asyncio, os
from dotenv import load_dotenv
from ..utils.config import D_ID

load_dotenv()

class Asset(BaseModel):
    downloadUrl:str
    version:str
    key:str
    desc:str

class Upload(BaseModel):
    key:str

router = APIRouter(
    prefix="/peyro",
    tags=["asset"],
)

@router.post("/admin/uploadtob2")
async def uploadAPK(payload:Upload, file:UploadFile=File(...), auth:str=Header(None)):
    if not auth:
        return{"message": "Authorization Failed", "success":False}
    if auth != os.getenv("AUTH"):
        return{"message": "Authorization Failed", "success":False}
    b2 = ToB2()
    await asyncio.to_thread(b2.upload_file, key=payload.key, file=file.file)
    return{"message": "Successful", "success":True, "key":payload.key}

@router.get("/product/download/{key}")
async def download_apk(key:str):
    if not key:
        return{"message": "Feild not nullable", "success":False}
    b2 = ToB2()
    url = await b2.get_download_url(key)
    await updateDasboardData(D_ID, _type="update downloads")
    return url


@router.post("/admin/product/{product_id}/asset")
async def add_asset(product_id:str, payload:Asset, auth:str=Header(None)):
    if not auth:
        return{"message": "Authorization Failed", "success":False}
    if auth != os.getenv("AUTH"):
        return{"message": "Authorization Failed", "success":False}
    if not product_id:
        return{"message": "Feild not nullable", "success":Fasle}
    res = await addAssetService(productId=product_id, downloadUrl=payload.downloadUrl, key=payload.key, version=payload.version, desc=payload.desc)
    return res