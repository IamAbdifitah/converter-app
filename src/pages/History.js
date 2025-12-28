import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function History({ user }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    supabase
      .from("conversions")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => setHistory(data || []));
  }, []);

  return (
    <div>
      <h3>Conversion History</h3>
      <ul>
        {history.map((h) => (
          <li key={h.id}>
            {h.original_name} → {h.converted_name}
          </li>
        ))}
      </ul>
    </div>
  );
}
