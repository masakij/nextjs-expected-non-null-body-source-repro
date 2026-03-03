import { NextResponse } from "next/server";

export async function POST() {
  const req = new Request("http://localhost:3001/error", {
    method: "POST",
    body: JSON.stringify({ test: "test" }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  const res = await fetch(req);
  console.log("Response:", res.status);
  const d = await res.json();
  console.log("Response:", d);
  return NextResponse.json({ message: "ok!" });
}
