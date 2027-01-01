from ..utils.config import D_ID, supabase

#manually run add code
#patch update
async def updateDashboardData(blob, _type):
    try:
        if _type == "update ping":
            response = (
                supabase.table("Dashboard")
                .update({"pingTime": blob.get("time")})
                .update({"pingActive": blob.get("isActive")})
                .eq("d_id", D_ID)
                .execute()
            )
        if _type == "update msg":
            response = (
                supabase.table("Dashboard")
                .update({"msg": blob.get("msg")})
                .eq("d_id", D_ID)
                .execute()
            )
        if _type == "update downloads":
            result = supabase.rpc("increment_total_downloads").execute()

    except APIError as e:
        error = f"${e.message}\n ${e.details}\n ${e.hint}"
        response = (
                supabase.table("Dashboard")
                .update({"error": error})
                .eq("id", D_ID)
                .execute()
            )
        return{"message": "Failed", "success":False}

async def getDashboardData():
    try:
        response = (
            supabase.table("Dashboard")
            .select("*")
            .eq("d_id", D_ID)
            .execute()
        )
        app = response.data[0]
        return{"data": app, "success":True}
    except APIError as e:
        error = f"${e.message}\n ${e.details}\n ${e.hint}"
        response = (
                supabase.table("Dashboard")
                .update({"error": error})
                .eq("id", D_ID)
                .execute()
            )
        return{"message": "Failed", "success":False}