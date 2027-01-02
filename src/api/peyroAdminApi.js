const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://peyro-store.onrender.com";

function authHeaders(token, extra = {}) {
  return {
    ...(token ? { auth: token } : {}),
    ...extra,
  };
}

async function parseJson(res, fallback) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.success === false) {
    throw new Error(data?.message || fallback);
  }
  return data;
}

export async function getDashboard(token) {
  const res = await fetch(`${API_BASE}/peyro/admin/dashboard`, {
    headers: authHeaders(token),
  });
  return parseJson(res, "Failed to fetch dashboard");
}

export async function getProducts() {
  const res = await fetch(`${API_BASE}/peyro/products`);
  return parseJson(res, "Failed to fetch products");
}

export async function uploadProductImage(token, file) {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${API_BASE}/peyro/admin/uploadtosb`, {
    method: "POST",
    headers: authHeaders(token),
    body: form,
  });
  return parseJson(res, "Image upload failed");
}

export async function addProduct(token, payload) {
  const res = await fetch(`${API_BASE}/peyro/admin/product`, {
    method: "POST",
    headers: authHeaders(token, { "Content-Type": "application/json" }),
    body: JSON.stringify(payload),
  });
  return parseJson(res, "Failed to add product");
}

export async function uploadToB2(token, key, file) {
  const form = new FormData();
  form.append("key", key);
  form.append("file", file);
  const res = await fetch(`${API_BASE}/peyro/admin/uploadtob2`, {
    method: "POST",
    headers: authHeaders(token),
    body: form,
  });
  return parseJson(res, "B2 upload failed");
}

export async function addAsset(token, productId, payload) {
  const res = await fetch(
    `${API_BASE}/peyro/admin/product/${encodeURIComponent(productId)}/asset`,
    {
      method: "POST",
      headers: authHeaders(token, { "Content-Type": "application/json" }),
      body: JSON.stringify(payload),
    }
  );
  return parseJson(res, "Failed to attach asset");
}

export async function deleteProduct(token, productId) {
  const res = await fetch(
    `${API_BASE}/peyro/admin/product/${encodeURIComponent(productId)}`,
    {
      method: "DELETE",
      headers: authHeaders(token),
    }
  );
  return parseJson(res, "Failed to delete product");
}
