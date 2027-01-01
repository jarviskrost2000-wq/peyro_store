from fastapi import FastAPI
from .routers import asset, product, dashboard
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://peyro-admin.onrender.com",
        "https://peyro.onrender.com",
        "https://peyro-store.onrender.com",
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],  # Allows the custom 'auth' header
)

app.include_router(asset.router)
app.include_router(product.router)
app.include_router(dashboard.router)

@app.get("/")
async def root():
    return {"status": "ok"}