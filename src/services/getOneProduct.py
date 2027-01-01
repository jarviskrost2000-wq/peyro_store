from ..models.productsModel import getProduct
from ..models.assetsModel import getLatestAssets

async def get1(_id):
    res = await getProduct(_id)
    if res.get("success"):
        data = await getLatestAssets(_id)
        if key.get("success"):
            key = data.get("data").key
            return{"key": key, "data":res.get("data"), "success":True}