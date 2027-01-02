from ..models.productsModel import deleteProduct

async def deleteProductService(_id):
    if not _id:
        return{"message": "Feild not nullable", "success":False}
    res = await deleteProduct(_id)
    return res