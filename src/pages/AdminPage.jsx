import { useEffect, useState } from "react";
import {
  addAsset,
  addProduct,
  deleteProduct,
  getDashboard,
  getProducts,
  uploadProductImage,
  uploadToB2,
} from "../api/peyroAdminApi";
import ActionSection from "../components/ActionSection";
import ResultBox from "../components/ResultBox";

const STORAGE_KEY = "peyro_admin_auth";

export default function AdminPage() {
  const [token, setToken] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) || ""
  );
  const [openSection, setOpenSection] = useState("uploadImg");
  const [products, setProducts] = useState([]);

  // 1. Upload Product Image
  const [imgFile, setImgFile] = useState(null);
  const [imgResult, setImgResult] = useState(null);
  const [imgErr, setImgErr] = useState("");
  const [imgBusy, setImgBusy] = useState(false);

  // 2. Add Product
  const [productName, setProductName] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [prodResult, setProdResult] = useState(null);
  const [prodErr, setProdErr] = useState("");
  const [prodBusy, setProdBusy] = useState(false);

  // 3. Upload Artifact to B2
  const [b2Key, setB2Key] = useState("");
  const [b2File, setB2File] = useState(null);
  const [b2Result, setB2Result] = useState(null);
  const [b2Err, setB2Err] = useState("");
  const [b2Busy, setB2Busy] = useState(false);

  // 4. Add Asset Metadata
  const [assetProductId, setAssetProductId] = useState("");
  const [assetKey, setAssetKey] = useState("");
  const [assetVersion, setAssetVersion] = useState("");
  const [assetDownloadUrl, setAssetDownloadUrl] = useState("");
  const [assetDesc, setAssetDesc] = useState("");
  const [assetResult, setAssetResult] = useState(null);
  const [assetErr, setAssetErr] = useState("");
  const [assetBusy, setAssetBusy] = useState(false);

  // 5. Delete Product
  const [delId, setDelId] = useState("");
  const [delResult, setDelResult] = useState(null);
  const [delErr, setDelErr] = useState("");
  const [delBusy, setDelBusy] = useState(false);

  // 6. Dashboard
  const [dashResult, setDashResult] = useState(null);
  const [dashErr, setDashErr] = useState("");
  const [dashBusy, setDashBusy] = useState(false);

  function toggle(id) {
    setOpenSection((prev) => (prev === id ? "" : id));
  }

  function updateToken(value) {
    setToken(value);
    sessionStorage.setItem(STORAGE_KEY, value);
  }

  async function refreshProducts() {
    try {
      const res = await getProducts();
      const list = Array.isArray(res?.data) ? res.data : res?.data ? [res.data] : [];
      setProducts(list);
      if (!assetProductId && list[0]?.id) {
        setAssetProductId(String(list[0].id));
      }
    } catch {
      // Keep UI usable even if products list cannot load yet
    }
  }

  useEffect(() => {
    refreshProducts();
  }, []);

  async function handleUploadImage(e) {
    e.preventDefault();
    if (!imgFile) return setImgErr("Choose an image file first.");
    setImgErr("");
    setImgResult(null);
    setImgBusy(true);
    try {
      const res = await uploadProductImage(token, imgFile);
      const url = typeof res?.data === "string" ? res.data : res?.url || "";
      setImgResult({ value: url, raw: res });
      if (url) setImgUrl(url); // Auto-fills Add Product too
    } catch (err) {
      setImgErr(err.message);
    } finally {
      setImgBusy(false);
    }
  }

  async function handleAddProduct(e) {
    e.preventDefault();
    setProdErr("");
    setProdResult(null);
    setProdBusy(true);
    try {
      const res = await addProduct(token, {
        productName,
        desc: productDesc,
        imgUrl,
      });
      setProdResult({ raw: res });
      setProductName("");
      setProductDesc("");
      await refreshProducts();
    } catch (err) {
      setProdErr(err.message);
    } finally {
      setProdBusy(false);
    }
  }

  async function handleUploadB2(e) {
    e.preventDefault();
    if (!b2Key || !b2File) return setB2Err("Enter a key and choose a file.");
    setB2Err("");
    setB2Result(null);
    setB2Busy(true);
    try {
      const res = await uploadToB2(token, b2Key, b2File);
      setB2Result({ value: b2Key, raw: res });
      setAssetKey(b2Key); // Auto-fills Attach Asset too
    } catch (err) {
      setB2Err(err.message);
    } finally {
      setB2Busy(false);
    }
  }

  async function handleAddAsset(e) {
    e.preventDefault();
    if (!assetProductId) return setAssetErr("Select or enter a product ID.");
    setAssetErr("");
    setAssetResult(null);
    setAssetBusy(true);
    try {
      const res = await addAsset(token, assetProductId, {
        downloadUrl: assetDownloadUrl,
        version: assetVersion,
        key: assetKey,
        desc: assetDesc,
      });
      setAssetResult({ value: assetKey, raw: res });
      setAssetVersion("");
      setAssetDownloadUrl("");
      setAssetDesc("");
    } catch (err) {
      setAssetErr(err.message);
    } finally {
      setAssetBusy(false);
    }
  }

  async function handleDeleteProduct(e) {
    e.preventDefault();
    if (!delId) return;
    setDelErr("");
    setDelResult(null);
    setDelBusy(true);
    try {
      const res = await deleteProduct(token, delId);
      setDelResult({ raw: res });
      setDelId("");
      await refreshProducts();
    } catch (err) {
      setDelErr(err.message);
    } finally {
      setDelBusy(false);
    }
  }

  async function handleDashboard() {
    setDashErr("");
    setDashResult(null);
    setDashBusy(true);
    try {
      const res = await getDashboard(token);
      setDashResult({ raw: res?.data ?? res });
    } catch (err) {
      setDashErr(err.message);
    } finally {
      setDashBusy(false);
    }
  }

  return (
    <>
      <header className="navbar">
        <div className="brand">
          <span className="brand-mark">P</span>
          <span>Peyro Admin</span>
        </div>
        <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
          Single-Page Console
        </span>
      </header>

      <main className="container">
        <section className="top-card">
          <h1>Admin Actions</h1>
          <p>
            Enter your admin token once (sent as the <code>auth</code> header), then
            open any dropdown below. Returned URLs and payloads can be copied directly.
          </p>
          <input
            type="password"
            className="input"
            placeholder="Admin auth token"
            value={token}
            onChange={(e) => updateToken(e.target.value)}
          />
        </section>

        {/* 1. Upload Product Image */}
        <ActionSection
          title="Upload Product Image"
          subtitle="POST /peyro/admin/uploadtosb → returns copyable Supabase URL"
          isOpen={openSection === "uploadImg"}
          onToggle={() => toggle("uploadImg")}
        >
          <form className="stack" onSubmit={handleUploadImage}>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImgFile(e.target.files?.[0] || null)}
            />
            <button type="submit" className="btn-primary" disabled={imgBusy}>
              {imgBusy ? "Uploading..." : "Upload Image"}
            </button>
          </form>
          {imgErr && <div className="alert-error">{imgErr}</div>}
          {imgResult && (
            <ResultBox
              label="Returned Image URL"
              value={imgResult.value}
              raw={imgResult.raw}
            />
          )}
        </ActionSection>

        {/* 2. Add Product */}
        <ActionSection
          title="Add Product"
          subtitle="POST /peyro/admin/product"
          isOpen={openSection === "addProduct"}
          onToggle={() => toggle("addProduct")}
        >
          <form className="stack" onSubmit={handleAddProduct}>
            <input
              className="input"
              placeholder="Product name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              required
            />
            <textarea
              className="textarea"
              rows={3}
              placeholder="Product description"
              value={productDesc}
              onChange={(e) => setProductDesc(e.target.value)}
              required
            />
            <input
              className="input"
              placeholder="Image URL (auto-filled after image upload)"
              value={imgUrl}
              onChange={(e) => setImgUrl(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary" disabled={prodBusy}>
              {prodBusy ? "Saving..." : "Create Product"}
            </button>
          </form>
          {prodErr && <div className="alert-error">{prodErr}</div>}
          {prodResult && <ResultBox label="Response" raw={prodResult.raw} />}
        </ActionSection>

        {/* 3. Upload Artifact to B2 */}
        <ActionSection
          title="Upload Release File to B2"
          subtitle="POST /peyro/admin/uploadtob2"
          isOpen={openSection === "uploadB2"}
          onToggle={() => toggle("uploadB2")}
        >
          <form className="stack" onSubmit={handleUploadB2}>
            <input
              className="input"
              placeholder="Key (e.g. releases/v1.0.0/peyro.apk)"
              value={b2Key}
              onChange={(e) => setB2Key(e.target.value)}
              required
            />
            <input
              type="file"
              onChange={(e) => setB2File(e.target.files?.[0] || null)}
            />
            <button type="submit" className="btn-primary" disabled={b2Busy}>
              {b2Busy ? "Uploading..." : "Upload to B2"}
            </button>
          </form>
          {b2Err && <div className="alert-error">{b2Err}</div>}
          {b2Result && (
            <ResultBox
              label="Uploaded Key"
              value={b2Result.value}
              raw={b2Result.raw}
            />
          )}
        </ActionSection>

        {/* 4. Add Asset Metadata */}
        <ActionSection
          title="Attach Asset Release"
          subtitle="POST /peyro/admin/product/{product_id}/asset"
          isOpen={openSection === "addAsset"}
          onToggle={() => toggle("addAsset")}
        >
          <form className="stack" onSubmit={handleAddAsset}>
            <select
              className="select"
              value={assetProductId}
              onChange={(e) => setAssetProductId(e.target.value)}
            >
              <option value="">Select product...</option>
              {products.map((p, i) => (
                <option key={p.id || i} value={p.id}>
                  {p.productName} ({p.id})
                </option>
              ))}
            </select>
            <input
              className="input"
              placeholder="B2 key (auto-filled after B2 upload)"
              value={assetKey}
              onChange={(e) => setAssetKey(e.target.value)}
              required
            />
            <input
              className="input"
              placeholder="Version (e.g. 1.0.0)"
              value={assetVersion}
              onChange={(e) => setAssetVersion(e.target.value)}
              required
            />
            <input
              className="input"
              placeholder="Download URL / label"
              value={assetDownloadUrl}
              onChange={(e) => setAssetDownloadUrl(e.target.value)}
              required
            />
            <textarea
              className="textarea"
              rows={2}
              placeholder="Release description"
              value={assetDesc}
              onChange={(e) => setAssetDesc(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary" disabled={assetBusy}>
              {assetBusy ? "Saving..." : "Save Asset"}
            </button>
          </form>
          {assetErr && <div className="alert-error">{assetErr}</div>}
          {assetResult && (
            <ResultBox
              label="Saved Asset Key"
              value={assetResult.value}
              raw={assetResult.raw}
            />
          )}
        </ActionSection>

        {/* 5. Delete Product */}
        <ActionSection
          title="Delete Product"
          subtitle="DELETE /peyro/admin/product/{product_id}"
          isOpen={openSection === "deleteProduct"}
          onToggle={() => toggle("deleteProduct")}
        >
          <form className="stack" onSubmit={handleDeleteProduct}>
            <input
              className="input"
              placeholder="Product ID to delete"
              value={delId}
              onChange={(e) => setDelId(e.target.value)}
              required
            />
            <button type="submit" className="btn-danger" disabled={delBusy}>
              {delBusy ? "Deleting..." : "Delete Product"}
            </button>
          </form>
          {delErr && <div className="alert-error">{delErr}</div>}
          {delResult && <ResultBox label="Response" raw={delResult.raw} />}
        </ActionSection>

        {/* 6. Dashboard */}
        <ActionSection
          title="Dashboard Details"
          subtitle="GET /peyro/admin/dashboard"
          isOpen={openSection === "dashboard"}
          onToggle={() => toggle("dashboard")}
        >
          <button
            type="button"
            className="btn-primary"
            onClick={handleDashboard}
            disabled={dashBusy}
          >
            {dashBusy ? "Loading..." : "Load Dashboard"}
          </button>
          {dashErr && <div className="alert-error">{dashErr}</div>}
          {dashResult && <ResultBox label="Dashboard Data" raw={dashResult.raw} />}
        </ActionSection>
      </main>
    </>
  );
}
