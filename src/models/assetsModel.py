from utils.config import supabase

async def addAssets(blob):
    try:
        res = (
            supabase.table("Asset")
            .insert(blob)
            .execute()
        )
        app = res.data[0]
        return{"success":true}

    except APIError as e:
        error = f"${e.message}\n ${e.details}\n ${e.hint}"
        response = (
                supabase.table("Dashboard")
                .update({"error": error})
                .eq("id", _id)
                .execute()
            )
        return{"message": "Failed", "success":false}

async def getLatestAssets(product_id):
    try:
        res = (
            supabase.table("Asset")
            .select("key")
            .eq("productId", product_id)
            .order("created_at", desc=true)
            .limit(1)
            .execute()
        )
        app = res.data[0]
        return{"success":true, "data":app}

    except APIError as e:
        error = f"${e.message}\n ${e.details}\n ${e.hint}"
        response = (
                supabase.table("Dashboard")
                .update({"error": error})
                .eq("id", _id)
                .execute()
            )
        return{"message": "Failed", "success":false}