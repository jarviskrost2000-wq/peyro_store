from fastapi import APIRouter, HTTPException, UploadFile, File, Header
from ..services.ToB2 import ToB2
from ..services.addProduct import addProductService
from pydantic import BaseModel
from ..services.addProductImage import uploadImg
from ..models.productsModel import getProducts
from ..services.getOneProduct import get1
from ..services.deleteProduct import deleteProductService
import os

class Product(BaseModel):
    productName:str
    desc:str
    imgUrl:str

router = APIRouter(
    prefix="/peyro",
    tags=["product"],
)

@router.post("/admin/uploadtosb")
async def uploadProductImg(file:UploadFile=File(...), auth:str=Header(None)):
    if not auth:
        return{"message": "Authorization Failed", "success":False}
    if auth != os.getenv("AUTH"):
        return{"message": "Authorization Failed", "success":False}
    if not file:
        return{"message": "Feild not nullable", "success":False}
    filebytes = await file.read()
    filetype = file.content_type
    ext = file.filename.rsplit(".", 1)[-1]
    res = await uploadImg(filebytes, ext, filetype)
    return res


@router.get("/products")
async def getAll():
    res = await getProducts()
    return res

@router.get("/product/{product_id}")
async def getOne(product_id:str):
    if not product_id:
        return{"message": "Feild not nullable", "success":False}
    res = await get1(product_id)
    return res

@router.post("/admin/product")
async def addProduct(payload:Product, auth:str=Header(None)):
    if not auth:
        return{"message": "Authorization Failed", "success":False}
    if auth != os.getenv("AUTH"):
        return{"message": "Authorization Failed", "success":False}
    blob = {
        "productName": payload.productName,
        "desc": payload.desc,
        "imgUrl": payload.imgUrl
    }
    res = await addProductService(productName=blob.get("productName"), desc=blob.get("desc"), imgUrl=blob.get("imgUrl"))
    return res

@router.delete("/admin/product/{product_id}")
async def delProduct(product_id, auth:str=Header(None)):
    if not auth:
        return{"message": "Authorization Failed", "success":False}
    if auth != os.getenv("AUTH"):
        return{"message": "Authorization Failed", "success":False}
    if not product_id:
        return{"message": "Feild not nullable", "success":False}
    res = await deleteProductService(product_id)
    return res
    