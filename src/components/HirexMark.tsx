/** The Hirex mark: a liquid, connected "H" in volt green on a dark rounded tile (as in the Hirex app). */
export function HirexMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Hirex logo"
      className={`relative inline-grid shrink-0 place-items-center rounded-[28%] border border-[#c8ff2e]/50 bg-[#0c0c0e] ${className}`}
    >
      <span
        aria-hidden="true"
        className="block h-[72%] w-[72%] bg-gradient-to-br from-[#e4ff8a] via-[#c8ff2e] to-[#8fbf0f]"
        style={{
          WebkitMaskImage: "url(/images/hirex/hirex-mark.png)",
          maskImage: "url(/images/hirex/hirex-mark.png)",
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
      />
    </span>
  );
}

/** "Hirex" wordmark with the serif italic x. */
export function HirexWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-sans font-semibold tracking-[-0.04em] ${className}`}>
      Hire<span className="font-serif font-normal italic text-[#c8ff2e]">x</span>
    </span>
  );
}
