"use client";

import { useEffect } from "react";

const TILE_SIZE = 180;

// Paints noise directly onto document.body's own background-image rather
// than a separately z-indexed layer: a stacking-context-based overlay div
// can end up buried below normal in-flow page content (negative z-index
// paints in a layer beneath static content per the CSS stacking spec), but
// an element's own background is always beneath 100% of its children.
export default function NoiseBackground() {
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = TILE_SIZE;
    canvas.height = TILE_SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imageData = ctx.createImageData(TILE_SIZE, TILE_SIZE);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const value = Math.random() < 0.5 ? 0 : 255;
      data[i] = value;
      data[i + 1] = value;
      data[i + 2] = value;
      data[i + 3] = Math.random() * 30;
    }
    ctx.putImageData(imageData, 0, 0);

    document.body.style.backgroundImage = `url(${canvas.toDataURL()})`;
    document.body.style.backgroundSize = `${TILE_SIZE}px ${TILE_SIZE}px`;
    document.body.classList.add("animate-grain-bg");

    return () => {
      document.body.style.backgroundImage = "";
      document.body.style.backgroundSize = "";
      document.body.classList.remove("animate-grain-bg");
    };
  }, []);

  return null;
}
