from supabase import create_client, client
import os
from dotenv import load_dotenv

load_dotenv()

BUCKET = "Peyro_Bucket"
SB_BUCKET = "Peyro_Bucket"
BOTO_URL = "https://s3.us-east-005.backblazeb2.com"
SUPABASE_PING_URL = "https://fpgscgjxsvcebhclsicp.supabase.co/functions/v1/ping"
PROJECT_URL = "https://fpgscgjxsvcebhclsicp.supabase.co"
KEY = os.getenv("SB_KEY")#env variable
SLEEP = 60*60*24*6
D_ID = "a1e8805b-0eca-49a5-afc2-1f80e10d849c"

supabase:client = create_client(url=PROJECT_URL, key =KEY )