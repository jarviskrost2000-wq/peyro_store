from ..models.productsModel import addProduct

async def addProductService(imgUrl, fileId, desc, productName):
    if not imgUrl or not desc or not key or not productName:
        return{"message": "Feild not nullable", "success":False}
    blob = {
        "imgUrl":imgUrl,
        "desc":desc,
        "key":key,
        "productName":productName
    }
    res = await addProduct(blob)
    return res
    