from fastapi.responses import JSONResponse
from fastapi import APIRouter, HTTPException, Header
from ..services.getDashboardDetails import getDetails
import os

router = APIRouter(
    prefix="/peyro",
    tags=["dashboard"],
)

@router.get("/admin/dashboard")
async def getDashboard(auth:str=Header(None)):
    if not auth:
        return{"message": "Authorization Failed", "success":False}
    if auth != os.getenv("AUTH"):
        return{"message": "Authorization Failed", "success":False}
    res = await getDetails()
    return res

@router.get("/ping")
async def self():
    return JSONResponse(status_code=200, content={"message": "ok"})