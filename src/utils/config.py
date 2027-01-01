from supabase import create_client, client
import os
from dotenv import load_dotenv

load_dotenv()

BUCKET = "PeyroBucket"
SB_BUCKET = "Peyro_Bucket"
BOTO_URL = "https://s3.us-east-005.backblazeb2.com"
SUPABASE_PING_URL = "https://fpgscgjxsvcebhclsicp.supabase.co/functions/v1/ping"
PROJECT_URL = "https://fpgscgjxsvcebhclsicp.supabase.co"
KEY = os.getenv("SB_KEY")#env variable
SLEEP = 60*60*24*6
D_ID = "1"

supabase:client = create_client(supabase_url=PROJECT_URL, supabase_key =KEY )