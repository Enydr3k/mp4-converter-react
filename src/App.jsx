import { useState } from "react";

export default function App() {
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

 const handleDownload = async () => {
  if (!url) return;

  setLoading(true);
  setMessage("");

  try {
    const res = await fetch("http://localhost:8080/convert/youtube", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    if (!res.ok) throw new Error("Download fehlgeschlagen");

    const blob = await res.blob();

    // Name aus Header auslesen
    const disposition = res.headers.get("Content-Disposition");
    let filename = "video.mp4"; // Default
    if (disposition && disposition.includes("filename=")) {
      filename = disposition.split("filename=")[1].replace(/"/g, "");
    }

    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = filename;
    link.click();


    setMessage("Download gestartet!");
  } catch (err) {
    setMessage(err.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center">YouTube Downloader</h1>
        <input
          type="text"
          placeholder="YouTube URL eingeben"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleDownload}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Lädt..." : "Download starten"}
        </button>
        {message && <p className="text-center mt-2 text-gray-700">{message}</p>}
      </div>

      {/* Werbebanner */}
      <div className="w-full max-w-md mt-6 bg-yellow-100 border border-yellow-300 p-4 rounded-lg text-center text-gray-800">
        Hier könnte Ihre Werbung stehen!
      </div>
    </div>
  );
}
