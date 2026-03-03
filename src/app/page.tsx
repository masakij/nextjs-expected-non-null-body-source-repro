"use client";

import { useCallback, useState } from "react";

/** Add your relevant code here for the issue to reproduce */
export default function Home() {
  const [res, setRes] = useState<{ readonly status: number; readonly data: object } | null>(null);
  const onClick = useCallback(() => {
    fetch("/api/error", {
      method: "POST",
      body: JSON.stringify({ test: "test" }),
      headers: {
        "Content-Type": "application/json",
      },
    }).then((r) => {
      console.log("Response:", r.status);
      const data = r.json();
      setRes({ status: r.status, data });
    }).catch((err) => {
      console.error("Error:", err);
    });
  }, []);
  return (
    <div>
      <button type="button" onClick={onClick}>
        Error!!
      </button>
      {res && (
        <div>
          <p>Status: {res.status}</p>
          <pre>{JSON.stringify(res.data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
