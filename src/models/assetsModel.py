from ..utils.config import supabase, D_ID
from postgrest.exceptions import APIError

async def addAssets(blob):
    try:
        res = (
            supabase.table("Asset")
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

async def getLatestAssets(product_id):
    try:
        res = (
            supabase.table("Asset")
            .select("key")
            .eq("productId", product_id)
            .order("created_at", desc=True)
            .limit(1)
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