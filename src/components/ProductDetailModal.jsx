export default function ProductDetailModal({
  product,
  loading,
  error,
  onClose,
  onDownload,
  downloadingKey,
}) {
  if (!product && !loading) return null;

  const assetKey = product?.key || null;
  const isDownloading = Boolean(assetKey && downloadingKey === assetKey);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{loading ? "Loading product..." : product?.productName}</h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close details"
          >
            ×
          </button>
        </div>

        {error && <div className="alert-error">{error}</div>}

        {!loading && product && (
          <>
            {product.imgUrl && (
              <img
                src={product.imgUrl}
                alt={product.productName}
                className="card-image"
                style={{ marginBottom: "16px" }}
              />
            )}

            <p className="card-desc">
              {product.desc || "No description provided for this product."}
            </p>

            {assetKey && (
              <p className="card-desc" style={{ marginTop: "10px" }}>
                <strong>Asset key:</strong> {assetKey}
              </p>
            )}

            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={onClose}>
                Close
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={!assetKey || isDownloading}
                onClick={() => onDownload(assetKey)}
              >
                {isDownloading
                  ? "Starting download..."
                  : assetKey
                  ? "Download Release"
                  : "No Release Available"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
