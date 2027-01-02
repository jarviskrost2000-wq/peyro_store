import { useEffect, useState } from "react";
import {
  fetchProducts,
  fetchProductDetail,
  getAssetDownloadUrl,
} from "../api/peyroApi";
import ProductCard from "../components/ProductCard";
import ProductDetailModal from "../components/ProductDetailModal";

export default function Storefront() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloadingKey, setDownloadingKey] = useState(null);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((items) => {
        if (active) setProducts(items);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSelectProduct(product) {
    setDetailError("");
    setSelectedProduct(product);
    if (!product.id) return;

    setDetailLoading(true);
    try {
      const detail = await fetchProductDetail(product.id);
      if (detail) {
        setSelectedProduct((prev) => ({
          ...(prev || {}),
          ...detail,
          key: detail.key ?? prev?.key ?? null,
        }));
      }
    } catch (err) {
      setDetailError(err.message);
    } finally {
      setDetailLoading(false);
    }
  }

  async function handleDownload(key) {
    if (!key) return;
    setError("");
    setDetailError("");
    setDownloadingKey(key);
    try {
      const result = await getAssetDownloadUrl(key);
      const url =
        typeof result === "string"
          ? result
          : result?.url || result?.downloadUrl;
      if (!url) {
        throw new Error("Download link was empty");
      }
      // Trigger direct browser download/redirect without an extra click
      window.location.assign(url);
    } catch (err) {
      setError(err.message);
      setDetailError(err.message);
    } finally {
      setDownloadingKey(null);
    }
  }

  return (
    <main className="container">
      <section className="hero">
        <h1>PEYRO</h1>
        <p>
          We build innovative, reliable, and practical software designed to solve real-world problems. Explore our collection of applications, tools, and digital solutions built to make technology work better for you.
        </p>
      </section>

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <div className="empty-state">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="empty-state">No peyro products available yet.</div>
      ) : (
        <section className="grid">
          {products.map((product, idx) => (
            <ProductCard
              key={product.id || idx}
              product={product}
              onSelect={handleSelectProduct}
              onDownload={handleDownload}
              downloadingKey={downloadingKey}
            />
          ))}
        </section>
      )}

      <ProductDetailModal
        product={selectedProduct}
        loading={detailLoading}
        error={detailError}
        onClose={() => {
          setSelectedProduct(null);
          setDetailError("");
        }}
        onDownload={handleDownload}
        downloadingKey={downloadingKey}
      />
    </main>
  );
}
