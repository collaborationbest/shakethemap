import type React from "react";

const FeatureCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`z-20 rounded-lg bg-white/20 p-4 shadow-[0_4px_20px_rgba(0,0,0,0.08)] ${className}`}
    >
      <div className="space-y-2">{children}</div>
    </div>
  );
};

export default FeatureCard;
