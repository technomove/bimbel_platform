import React from "react";

export default function Home({ appName }) {
  return (
    <div style={{ padding: 32, fontFamily: "sans-serif" }}>
      <h1>{appName}</h1>
      <p>Inertia is working 🎉</p>
      <p>This page is rendered from Node.js + React.</p>
    </div>
  );
}
