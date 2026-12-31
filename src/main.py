from fastapi import FastAPI
from app.routers import asset, product, dashboard

app = FastAPI()

app.include_router(asset.router)
app.include_router(product.router)
app.include_router(dashboard.router)

@app.get("/")
async def root():
    return {"status": "ok"}