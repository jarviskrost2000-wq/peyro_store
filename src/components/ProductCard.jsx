export default function ProductCard({
  product,
  onSelect,
  onDownload,
  downloadingKey
}) {
  const assetKey = product.latestAsset?.key || product.key || null;
  const version = product.latestAsset?.version || product.version || null;
  const isDownloading = Boolean(assetKey && downloadingKey === assetKey);

  return (
    <article className="card">
      <div>
        {product.imgUrl ? (
          <img
            src={product.imgUrl}
            alt={product.productName || "Payroll product"}
            className="card-image"
          />
        ) : (
          <div className="card-placeholder">
            {(product.productName || "Peyro").slice(0, 1).toUpperCase()}
          </div>
        )}

        <h3 className="card-title">{product.productName}</h3>
        {product.desc && <p className="card-desc">{product.desc}</p>}
      </div>

      <div className="card-footer">
        {version ? (
          <span className="version-pill">v{version}</span>
        ) : (
          <span className="version-pill">View Details</span>
        )}

        <div style={{ display: "flex", gap: "8px" }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onSelect(product)}
          >
            Details
          </button>

          {assetKey && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => onDownload(assetKey)}
              disabled={isDownloading}
            >
              {isDownloading ? "Preparing..." : "Download"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
