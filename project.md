Peyro Store
- stores assets on b2 cloud storage
- supabase stores metadata

Endpoints
- Get /peyro/products
- Get /peyro/product/{product_id}
- Get /peyro/product/download/{key}
- Get /peyro/ping
- Post /peyro/admin/product
- Post /peyro/admin/product/{product_id}/asset
- Delete /peyro/admin/product/{product_id}/auth/{auth}
- Get /peyro/admin/dashboard
- Post /peyro/admin/uploadtob2
- Post /peyro/admin/uploadtosb

same ping setup on supabase

Structure
- b2 cloud storage bucket stores the assets, egrees download is free
- boto3 pkg will be used (bucket + key(path: images/peyro_files.png))
- rate limit handled by cloudfare
- product image would be saved on supabase bucket
- when user hits get ome product by id, it also queries the asset table and get latest asset

Columns
- Asset:version, key, downloadUrl, ProductId, desc 
- Product:productName, imgUrl, desc
- Dashboard:totalDownloads, pingTime, pingActive, msg, error

Returns
{
    "message":"...",
    "success":bool,
    "data":"[]"
}

Uri
- project uri: https://fpgscgjxsvcebhclsicp.supabase.co