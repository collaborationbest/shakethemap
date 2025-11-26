import type React from "react";

interface SpeechBubbleProps {
  children: React.ReactNode;
  className?: string;
  tailPosition?: "left" | "center" | "right";
  tailOffset?: string;
  withTail?: boolean;
}

export default function SpeechBubble({
  children,
  className = "",
  tailPosition = "left",
  tailOffset = "8",
  withTail = true,
}: SpeechBubbleProps) {
  const getTailClasses = () => {
    const offset = tailOffset;
    switch (tailPosition) {
      case "center":
        return `left-1/2 transform -translate-x-1/2`;
      case "right":
        return `right-${offset}`;
      default:
        return `left-${offset}`;
    }
  };

  return (
    <div
      className={`relative inline-block rounded-3xl border-4 border-black bg-white px-8 py-4 shadow-lg ${className}`}
    >
      {children}

      {withTail && (
        <>
          {/* Queue de la bulle - bordure noire */}
          <div
            className={`absolute bottom-[-12px] h-0 w-0 ${getTailClasses()}`}
            style={{
              borderLeft: "15px solid transparent",
              borderRight: "15px solid transparent",
              borderTop: "12px solid black",
            }}
          />

          {/* Queue de la bulle - fond blanc */}
          <div
            className={`absolute bottom-[-8px] h-0 w-0 ${getTailClasses()}`}
            style={{
              borderLeft: "15px solid transparent",
              borderRight: "15px solid transparent",
              borderTop: "12px solid white",
            }}
          />
        </>
      )}
    </div>
  );
}
