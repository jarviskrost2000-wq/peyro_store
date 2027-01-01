from ..models.dashboardModel import getDashboardData

async def getDetails():
    data = await getDashboardData()
    return data