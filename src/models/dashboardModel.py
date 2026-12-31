from utils.config import D_ID

#manually run add code
#patch update
async def updateDashboardData(blob, _type):
    try:
        if _type == "update ping":
            response = (
                supabase.table("Dashboard")
                .update({"pingTime": blob.get("time")})
                .update({"pingActive": blob.get("isActive")})
                .eq("id", D_ID)
                .execute()
            )
        if _type == "update msg":
            response = (
                supabase.table("Dashboard")
                .update({"msg": blob.get("msg")})
                .eq("id", D_ID)
                .execute()
            )
        if _type == "update downloads":
            response = (
                supabase.table("Dashboard")
                .update({"totalDownloads": })
                .eq("id", D_ID)
                .execute()
            )

    except APIError as e:
        error = f"${e.message}\n ${e.details}\n ${e.hint}"
        response = (
                supabase.table("Dashboard")
                .update({"error": error})
                .eq("id", D_ID)
                .execute()
            )
        return{"message": "Failed", "success":false}

async def getDashboardData():
    try:
        response = (
            supabase.table("Dashboard")
            .select("*")
            .eq("id", D_ID)
            .execute()
        )
        app = response.data[0]
        return{"data": app, "success":true}
    except APIError as e:
        error = f"${e.message}\n ${e.details}\n ${e.hint}"
        response = (
                supabase.table("Dashboard")
                .update({"error": error})
                .eq("id", D_ID)
                .execute()
            )
        return{"message": "Failed", "success":false}