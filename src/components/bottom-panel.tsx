"use client";

export function BottomPanel({
  open,
  title,
  description,
  children,
}: {
  open: boolean;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end bg-[#2a2118]/40">
      <div className="max-h-[90%] overflow-y-auto rounded-t-3xl bg-[#f7f1e8] px-5 pb-6 pt-4 shadow-[0_-12px_40px_rgba(0,0,0,0.18)]">
        <h2 className="font-heading text-xl">{title}</h2>
        {description ? (
          <p className="mb-4 text-sm text-[#8a7462]">{description}</p>
        ) : (
          <div className="mb-3" />
        )}
        {children}
      </div>
    </div>
  );
}
