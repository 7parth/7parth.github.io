import React from "react";

export interface CodexHeroProps {
  label: string;
  title: string;
  loreSummary: string;
  runes: readonly string[];
  iconImg?: string;
  icon?: string;
  style?: React.CSSProperties;
  className?: string;
}

export default function CodexHero({ label, title, loreSummary, runes, iconImg, icon, style, className }: CodexHeroProps) {
  return (
    <div className={`text-left pt-0 mb-1 relative flex-shrink-0 flex flex-col items-start ${className || ""}`} style={style}>
      <p className="font-[family-name:var(--font-cinzel)] text-muted-gold uppercase text-xs mb-1 font-semibold engraved-text pr-14 md:pr-24">
        {label}
      </p>

      <h2 className="font-[family-name:var(--font-cinzel)] text-2xl lg:text-4xl text-rune-glow codex-title-animate uppercase mb-2 font-bold engraved-text pr-14 md:pr-24">
        {title}
      </h2>

      <p className="text-on-surface text-sm text-left leading-relaxed mb-3 italic max-w-xl engraved-text md:pr-24 lg:pr-0">
        {loreSummary}
      </p>

      <div aria-hidden="true" className="w-full flex items-center justify-start gap-3 text-icy-cyan/55 text-xs tracking-[0.5em] relative">
        <div className="flex items-center gap-2">
          {runes.map((r, i) => (
            <span key={i} className="text-icy-cyan/60">{r}</span>
          ))}
          <span className="material-symbols-outlined text-sm text-icy-cyan/35">remove</span>
        </div>

        <div className="h-[1px] flex-1 bg-gradient-to-r from-faded-bronze/40 to-transparent"></div>
      </div>

      <div aria-hidden="true" className="absolute top-0 right-0 lg:right-4 size-12 md:size-20 flex items-center justify-center pointer-events-none">
        {iconImg ? (
          <img src={iconImg} alt="" aria-hidden="true" className="w-full h-full object-contain" />
        ) : icon ? (
          <span className="material-symbols-outlined text-[40px] lg:text-[52px] text-icy-cyan" style={{ textShadow: "0 0 8px rgba(72,202,228,0.8)" }}>
            {icon}
          </span>
        ) : null}
      </div>
    </div>
  );
}
