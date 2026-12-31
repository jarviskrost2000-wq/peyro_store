from models.productsModel import deleteProduct

async def deleteProductService(_id):
    if not id:
        return{"message": "Feild not nullable", "success":false}
    res = await deleteProduct(_id)
    return res