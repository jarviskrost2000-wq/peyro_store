from fastapi.responses import JSONResponse
from fastapi import APIRouter, HTTPException
from services.getDashboardDetails import getDetails

router.get("/admin/dashboard")
async def getDashboard():
    res = getDetails()
    return res

router.get("/ping")
async def self():
    return JSONResponse(status_code=200, content={"message": "ok"})