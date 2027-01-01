from ..models.assetsModel import addAssets

async def addAssetService(downloadUrl, version, productId, desc, key):
    if not downloadUrl or not version or not productId or not desc or not key:
        return{"message": "Feild not nullable", "success":False}
    blob = {
        "downloadUrl":downloadUrl,
        "version":version,
        "productId":productId,
        "desc":desc,
        "key":key
    }
    res = await addAssets(blob)
    return res
    