import React from "react";

export default function Example({ width, height, children }) {
  return (
    <div className="container" style={{ height }}>
  {children}
  </div>)
}
