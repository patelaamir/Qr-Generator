import { useEffect, useState } from "react";
import QRCode from "qrcode";

export default function App() {
  const [text, setText] = useState("https://google.com");
  const [size, setSize] = useState(256);
  const [fgColor, setFgColor] = useState("#111827"); // dark
  const [bgColor, setBgColor] = useState("#ffffff"); // white
  const [dataUrl, setDataUrl] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function generate() {
      try {
        setLoading(true);
        const opts = {
          width: size,
          margin: 2,
          color: {
            dark: fgColor,
            light: bgColor,
          },
        };
        const url = await QRCode.toDataURL(text || " ", opts);
        if (mounted) setDataUrl(url);
      } catch (err) {
        console.error("QR generation failed", err);
        if (mounted) setDataUrl("");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    generate();
    return () => {
      mounted = false;
    };
  }, [text, size, fgColor, bgColor]);

  const download = () => {
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "qr-code.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">QR Code Generator</h1>

          <label className="block">
            <span className="text-sm text-gray-600">Text / URL</span>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://example.com or any text"
              className="mt-1 block w-full border rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>

          <label className="block">
            <span className="text-sm text-gray-600">Size (px)</span>
            <input
              type="range"
              min={128}
              max={1024}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-sm text-gray-500 mt-1">{size}px</div>
          </label>

          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-sm text-gray-600">Foreground</label>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="mt-1 h-10 w-full p-0 border rounded"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm text-gray-600">Background</label>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="mt-1 h-10 w-full p-0 border rounded"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={download}
              disabled={!dataUrl || loading}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
              Download PNG
            </button>
            <button
              onClick={() => navigator.clipboard?.writeText(text)}
              className="bg-gray-100 px-4 py-2 rounded"
            >
              Copy Text
            </button>
          </div>

          <p className="text-sm text-gray-500">
            Tip: use a URL to make QR code open a website.
          </p>
        </div>

        {/* Preview */}
        <div className="flex flex-col items-center justify-center">
          <div className="bg-white p-4 rounded border">
            {loading ? (
              <div className="w-64 h-64 flex items-center justify-center">
                Generating...
              </div>
            ) : dataUrl ? (
              <img
                src={dataUrl}
                alt="QR code"
                width={size}
                height={size}
                className="block"
              />
            ) : (
              <div className="w-64 h-64 flex items-center justify-center text-gray-400">
                No QR
              </div>
            )}
          </div>
          <div className="mt-4 text-sm text-gray-600">Preview</div>
        </div>
      </div>
    </div>
  );
}
