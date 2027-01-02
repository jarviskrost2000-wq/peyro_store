const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://peyro-store.onrender.com";

export async function checkApiHealth() {
  const res = await fetch(`${API_BASE}/`);
  if (!res.ok) throw new Error("Unable to reach Peyro API");
  return res.json();
}

export async function fetchProducts() {
  const res = await fetch(`${API_BASE}/peyro/products`);
  if (!res.ok) throw new Error("Failed to load peyro products");
  const json = await res.json();
  if (json.success === false) {
    throw new Error(json.message || "Failed to load peyro products");
  }
  return Array.isArray(json.data) ? json.data : json.data ? [json.data] : [];
}

export async function fetchProductDetail(productId) {
  const res = await fetch(
    `${API_BASE}/peyro/product/${encodeURIComponent(productId)}`
  );
  if (!res.ok) throw new Error("Failed to load product details");
  const json = await res.json();
  if (json.success === false) {
    throw new Error(json.message || "Failed to load product details");
  }

  const rawRow = Array.isArray(json.data) ? json.data[0] : json.data;
  const latestRow = Array.isArray(json.latestAsset)
    ? json.latestAsset[0]
    : json.latestAsset;

  const key =
    json.key ||
    rawRow?.key ||
    latestRow?.key ||
    null;

  return {
    ...(rawRow || {}),
    key,
  };
}

export async function getAssetDownloadUrl(assetKey) {
  const res = await fetch(
    `${API_BASE}/peyro/product/download/${encodeURIComponent(assetKey)}`
  );
  if (!res.ok) throw new Error("Failed to generate download link");
  return res.json();
}

