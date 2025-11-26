"use client";

import { useEffect, useRef } from "react";

interface StaticMapPreviewProps {
  lat: number;
  lng: number;
  zoom?: number;
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
  sectorId?: string; // ID du secteur pour afficher l'octoid correspondant (1-10)
  alwaysShowButton?: boolean; // Si true, le bouton est toujours visible (pas seulement au survol)
}

export function StaticMapPreview({
  lat,
  lng,
  zoom = 13,
  width = 400,
  height = 200,
  className = "",
  style = {},
  sectorId,
}: StaticMapPreviewProps) {
  console.log("[StaticMapPreview] Sector ID:", sectorId);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Configuration avec support haute résolution
    const dpr = window.devicePixelRatio || 1;
    const tileSize = 256;

    // Définir la taille physique du canvas en tenant compte du DPR
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    // Mettre à l'échelle le contexte pour dessiner correctement
    ctx.scale(dpr, dpr);

    // Nettoyer le canvas (transparent pendant le chargement)
    ctx.clearRect(0, 0, width, height);

    // Calculer les coordonnées de tuile pour le centre
    const scale = 1 << zoom; // 2^zoom
    const worldCoordX = ((lng + 180) / 360) * scale;
    const worldCoordY =
      ((1 -
        Math.log(Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180)) / Math.PI) /
        2) *
      scale;

    // Coordonnées du centre en pixels
    const centerPixelX = worldCoordX * tileSize;
    const centerPixelY = worldCoordY * tileSize;

    // Calculer les tuiles nécessaires
    const startX = Math.floor((centerPixelX - width / 2) / tileSize);
    const startY = Math.floor((centerPixelY - height / 2) / tileSize);
    const endX = Math.ceil((centerPixelX + width / 2) / tileSize);
    const endY = Math.ceil((centerPixelY + height / 2) / tileSize);

    // Offset pour centrer l'image
    const offsetX = centerPixelX - width / 2 - startX * tileSize;
    const offsetY = centerPixelY - height / 2 - startY * tileSize;

    // Charger et dessiner les tuiles
    let loadedTiles = 0;
    const totalTiles = (endX - startX) * (endY - startY);
    let cancelled = false;

    // Fonction pour dessiner l'icône octoid après que toutes les tuiles sont chargées
    const drawOctoidMarker = () => {
      console.log("[StaticMapPreview] Draw Octoid Marker");
      if (!sectorId || cancelled) return;
      console.log("[StaticMapPreview] Sector ID:", sectorId);

      const markerImg = new Image();
      markerImg.src = `/octo-map/octo-${sectorId}.png`;
      console.log("[StaticMapPreview] Marker Image:", markerImg.src);

      markerImg.onload = () => {
        if (cancelled) return;
        // Dessiner le marqueur au centre de la carte
        const markerSize = 32; // Taille du marqueur
        const markerX = width / 2 - markerSize / 2;
        const markerY = height / 2 - markerSize / 2;
        ctx.drawImage(markerImg, markerX, markerY, markerSize, markerSize);
      };
    };

    for (let x = startX; x < endX; x++) {
      for (let y = startY; y < endY; y++) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          if (cancelled) return; // Ne pas dessiner si le composant a changé
          const drawX = (x - startX) * tileSize - offsetX;
          const drawY = (y - startY) * tileSize - offsetY;
          ctx.drawImage(img, drawX, drawY);

          loadedTiles++;

          // Dessiner le marqueur quand toutes les tuiles sont chargées
          if (loadedTiles === totalTiles) {
            drawOctoidMarker();
          }
        };
        img.onerror = () => {
          console.error(`[StaticMapPreview] Failed to load tile: ${zoom}/${x}/${y}`);
        };
        img.src = `https://tiles.stadiamaps.com/tiles/stamen_toner_lite/${zoom}/${x}/${y}.png`;
      }
    }

    // Cleanup: annuler le chargement si les coordonnées changent
    return () => {
      cancelled = true;
    };
  }, [lat, lng, zoom, width, height]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        ...style,
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  );
}
