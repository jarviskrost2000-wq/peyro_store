from ..models.productsModel import getProduct
from ..models.assetsModel import getLatestAssets

async def get1(_id):
    res = await getProduct(_id)
    if res.get("success"):
        data = await getLatestAssets(_id)
        if data.get("success"):               # was key.get
            rows = data.get("data")           # this is a list
            key = rows[0]["key"] if rows else None
            return{"key": key, "data":res.get("data"), "success":True}
    return{"message": "Failed", "success":False}