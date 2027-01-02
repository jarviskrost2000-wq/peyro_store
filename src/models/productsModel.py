from ..utils.config import supabase, D_ID
from postgrest.exceptions import APIError

async def addProduct(blob):
    try:
        res = (
            supabase.table("Product")
            .insert(blob)
            .execute()
        )
        app = res.data
        return{"success":True, "data":app}

    except APIError as e:
        error = f"${e.message}\n ${e.details}\n ${e.hint}"
        response = (
                supabase.table("Dashboard")
                .update({"error": error})
                .eq("d_id", D_ID)
                .execute()
            )
        return{"message": "Failed", "success":False}
    
async def deleteProduct(_id):
    try:
        res = (
            supabase.table("Product")
            .delete()
            .eq("id",_id)
            .execute()
        )
        return{"message": "Successful", "success":True}
        #app = response.data[0]

    except APIError as e:
        error = f"${e.message}\n ${e.details}\n ${e.hint}"
        response = (
                supabase.table("Dashboard")
                .update({"error": error})
                .eq("d_id", D_ID)
                .execute()
            )
        return{"message": "Failed", "success":False}

async def getProducts():
    try:
        res = (
            supabase.table("Product")
            .select("productName", "imgUrl", "id")
            .execute()
        )
        app = response.data
        return{"data": app, "success":True}

    except APIError as e:
        error = f"${e.message}\n ${e.details}\n ${e.hint}"
        response = (
                supabase.table("Dashboard")
                .update({"error": error})
                .eq("d_id", D_ID)
                .execute()
            )
        return{"message": "Failed", "success":False}

async def getProduct(_id):
    try:
        res = (
            supabase.table("Product")
            .select("*")
            .eq("id",_id)
            .execute()
        )
        app = response.data
        return{"data": app , "success":True}

    except APIError as e:
        error = f"${e.message}\n ${e.details}\n ${e.hint}"
        response = (
                supabase.table("Dashboard")
                .update({"error": error})
                .eq("d_id", D_ID)
                .execute()
            )
        return{"message": "Failed", "success":False}