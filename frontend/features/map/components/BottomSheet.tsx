"use client";

interface BottomSheetProps {
  children: React.ReactNode;
  isVisible: boolean;
}

export function BottomSheet({ children, isVisible }: BottomSheetProps) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9998] flex flex-col bg-white md:hidden">
      {/* Content */}
      <div className="flex h-full flex-col overflow-y-auto">{children}</div>
    </div>
  );
}
