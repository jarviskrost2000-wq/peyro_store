import { useState } from "react";

export default function ResultBox({ label = "Returned Data", value, raw }) {
  const [copiedKey, setCopiedKey] = useState("");

  if (!value && !raw) return null;

  async function handleCopy(text, id) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(id);
      setTimeout(() => setCopiedKey(""), 1600);
    } catch {
      setCopiedKey("fail");
    }
  }

  const rawString = raw ? JSON.stringify(raw, null, 2) : "";

  return (
    <div className="result-box">
      <div className="result-header">
        <span>{label}</span>
        {rawString && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => handleCopy(rawString, "json")}
          >
            {copiedKey === "json" ? "Copied JSON" : "Copy JSON"}
          </button>
        )}
      </div>

      {value && (
        <div className="result-row">
          <div className="result-value">{value}</div>
          <button
            type="button"
            className="btn-primary"
            onClick={() => handleCopy(value, "value")}
          >
            {copiedKey === "value" ? "Copied!" : "Copy"}
          </button>
        </div>
      )}

      {rawString && <pre className="result-json">{rawString}</pre>}
    </div>
  );
}
