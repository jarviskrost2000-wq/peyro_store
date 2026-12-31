from fastapi import APIRouter, HTTPException
from services.ToB2 import ToB2
from models.dashboardModel import updateDashboardData
from models.addAssets import addAssetService
from pydantic import BaseModel

class Asset(BaseModel):
    downloadUrl:str,
    version:str,
    key:str,
    desc:str,
    auth:str

router = APIRouter(
    prefix="/peyro",
    tags=["asset"],
)

@router.get("/admin/uploadtob2")
async def uploadAPK():
    pass


@router.get("/product/download/{key}")
async def download_apk(key:str):
    if not key:
        return{"message": "Feild not nullable", "success":false}
    b2 = ToB2()
    url = await b2.get_download_url(key)
    await updateDasboardData(_id, _type="update downloads")
    return url


@router.post("/admin/product/{product_id}/asset")
async def add_asset(product_id:str, payload:Asset):
    if payload.auth != AUTH:
        #AUTH from .env on github
        return{"message": "Auth Failed", "success":false}
    if not product_id:
        return{"message": "Feild not nullable", "success":fasle}
    res = await addAssetService(productId=product_id, downloadUrl=payload.downloadUrl, key=payload.key, version=payload.version, desc=payload.desc)
    return res