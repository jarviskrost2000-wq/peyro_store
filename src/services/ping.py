# a seperate worker that keeps supabase alive
# via supabase edge functions i will expose a ping endpoint on my project

import asyncio, httpx
from datetime import datetime, timezone, timedelta
from ..utils.config import SUPABASE_PING_URL, SLEEP
from ..models.dashboardModel import updateDashboardData

async def ping():
    async with httpx.AsyncClient() as client:
        while True:
            try:  
                res = await client.get(SUPABASE_PING_URL)
                res.raise_for_status()
                data = res.json()
                blob = {
                    "isActive": data.get("isActive"),
                    "time": datetime.now(timezone(timedelta(hours=1))).replace(tzinfo=None).isoformat()
                }
                await updataDashboardData(blob, _type="update ping")
            except Exception as e:
                blob ={
                    "msg":"Failed: ${e}"
                }
                await updateDashboardData(blob, _type="update msg")
            await asyncio.sleep(SLEEP)

if __name__ == "__main__":
    asyncio.run(ping())