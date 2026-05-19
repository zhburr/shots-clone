import React from "react";

interface Props {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export const Section: React.FC<Props> = ({ title, icon, children, action }) => {
  return (
    <section className="p-4 border-b border-white/[0.06]">
      <header className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon && <span className="text-white/60">{icon}</span>}
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
            {title}
          </h3>
        </div>
        {action}
      </header>
      <div className="space-y-4">{children}</div>
    </section>
  );
};
