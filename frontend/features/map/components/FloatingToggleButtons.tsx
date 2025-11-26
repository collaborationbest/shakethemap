"use client";

import { Button } from "@/components/ui/button";

interface FloatingToggleButtonsProps {
  viewMode: "map" | "list";
  onToggleView: (mode: "map" | "list") => void;
}

export function FloatingToggleButtons({ viewMode, onToggleView }: FloatingToggleButtonsProps) {
  return (
    <>
      {/* Show List Button - Only visible when in map view */}
      {viewMode === "map" && (
        <div
          className="-translate-x-1/2 fixed bottom-6 left-1/2 z-[9999] transform"
          style={{
            position: "fixed",
            bottom: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
          }}
        >
          <Button
            onClick={() => onToggleView("list")}
            variant="default"
            size="lg"
            className="shadow-2xl"
            style={{
              boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
            }}
          >
            Show List
          </Button>
        </div>
      )}

      {/* Show Map Button - Only visible when in list view */}
      {viewMode === "list" && (
        <div
          className="-translate-x-1/2 fixed bottom-6 left-1/2 z-[9999] transform"
          style={{
            position: "fixed",
            bottom: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
          }}
        >
          <Button
            onClick={() => onToggleView("map")}
            variant="default"
            size="lg"
            className="shadow-2xl"
            style={{
              boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
            }}
          >
            Show Map
          </Button>
        </div>
      )}
    </>
  );
}
