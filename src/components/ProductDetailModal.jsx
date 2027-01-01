export default function ProductDetailModal({
  product,
  loading,
  error,
  onClose,
  onDownload,
  downloadingKey
}) {
  if (!product && !loading) return null;

  const assetKey = product?.latestAsset?.key || product?.key || null;
  const version = product?.latestAsset?.version || product?.version || null;
  const releaseDesc = product?.latestAsset?.desc || null;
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

            {version && (
              <span className="version-pill" style={{ display: "inline-block", marginBottom: "12px" }}>
                Version {version}
              </span>
            )}

            <p className="card-desc">
              {product.desc || "No description provided for this product."}
            </p>

            {releaseDesc && (
              <p className="card-desc" style={{ marginTop: "10px" }}>
                <strong>Release notes:</strong> {releaseDesc}
              </p>
            )}

            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={onClose}>
                Close
              </button>
              {assetKey && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onDownload(assetKey)}
                  disabled={isDownloading}
                >
                  {isDownloading ? "Preparing..." : "Download Release"}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
