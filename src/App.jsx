import { useState } from "react";
import "./App.css";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { QRCodeCanvas } from "qrcode.react";

export default function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const isValidUrl = (value) => {
    try {
      const urlObj = new URL(value);
      return urlObj.protocol === "http:" || urlObj.protocol === "https:";
    } catch {
      return false;
    }
  };

  const handleShorten = async () => {
    setError("");
    setShortUrl("");
    setCopied(false);
    setShowQR(false);

    if (!url.trim()) {
      setError("URL is required");
      return;
    }

    if (!isValidUrl(url)) {
      setError("Enter a valid URL (http or https)");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:3000/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Something went wrong");
        return;
      }

      setShortUrl(data.shortUrl);
    } catch {
      setError("Cannot connect to server");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Failed to copy");
    }
  };

  return (
    <div className="app">
      <section id="home" className="card">
        <h1 style={{ fontSize: "30px" }}>URL Shortener</h1>
        <p className="subtitle">Paste a long link to generate a short one</p>

        <div className="input-group">
          <input
            type="text"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button onClick={handleShorten} disabled={loading}>
            {loading ? "Working..." : "Shorten"}
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {shortUrl && (
          <div className="result-card">
            <div className={`result ${copied ? "clicked" : ""}`} onClick={handleCopy}>
              <span className="link">{shortUrl}</span>

              <button
                className="copy-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopy();
                }}
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <button
              className="see-qr-btn"
              onClick={() => setShowQR(!showQR)}
            >
              {showQR ? "Hide QR" : "See QR"}
            </button>

            {showQR && (
              <div className="qr-card">
                <QRCodeCanvas value={url} size={120} />
              </div>
            )}
          </div>
        )}
      </section>

      <About />
      <Contact />
    </div>
  );
}
