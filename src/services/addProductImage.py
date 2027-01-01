import uuid
from ..utils.config import supabase, SB_BUCKET

async def uploadImg(filebytes, ext, filetype):
    if not filebytes or not ext or not filetype:
        return{"message": "Feild not nullable", "success":False, "data":None}
    path = f"{uuid.uuid4()}.{ext}"
    supabase.storage.from_(SB_BUCKET).upload(
        path=path,
        file=filebytes,
        file_options={"content-type": filetype}
    )

    url = supabase.storage.from_(SB_BUCKET).get_public_url(path)
    return{"message": "Success", "success":True, "data":url}