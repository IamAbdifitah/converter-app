import { useEffect, useState } from "react";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("converter_history") || "[]");
    setHistory(data);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h3>Conversion History</h3>
      {history.length === 0 ? (
        <p>No conversion history found.</p>
      ) : (
        <ul>
          {history.map((h, i) => (
            <li key={i}>
              {h.original_name} → {h.converted_name} ({new Date(h.date).toLocaleTimeString()})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
