export interface ShowcaseScreen {
  src: string;
  alt: string;
}

interface FloatingMobileShowcaseProps {
  gradient: string;
  screens: ShowcaseScreen[];
  className?: string;
}

const SCREEN_SLOTS = [
  {
    left: '4.5%',
    top: '15%',
    width: '22%',
    rotate: '-6deg',
    zIndex: 10,
  },
  {
    left: '27.5%',
    top: '7%',
    width: '22.5%',
    rotate: '-1.5deg',
    zIndex: 30,
  },
  {
    left: '51%',
    top: '15.5%',
    width: '22%',
    rotate: '2deg',
    zIndex: 20,
  },
  {
    left: '73.5%',
    top: '8.5%',
    width: '22%',
    rotate: '5deg',
    zIndex: 10,
  },
] as const;

export function FloatingMobileShowcase({
  gradient,
  screens,
  className = '',
}: FloatingMobileShowcaseProps) {
  return (
    <div
      style={{ background: gradient }}
      className={`relative h-full w-full overflow-hidden select-none ${className}`.trim()}
    >
      {/* Subtle studio top-left softbox sheen & soft depth vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0) 52%), radial-gradient(circle at 88% 90%, rgba(0, 0, 0, 0.14) 0%, rgba(0, 0, 0, 0) 56%)',
        }}
      />

      {screens.slice(0, 4).map((screen, index) => {
        const slot = SCREEN_SLOTS[index];
        return (
          <div
            key={screen.src}
            style={{
              left: slot.left,
              top: slot.top,
              width: slot.width,
              zIndex: slot.zIndex,
              transform: `rotate(${slot.rotate})`,
            }}
            className="absolute aspect-[9/19.5] overflow-hidden rounded-[11%] bg-[#FBF8F4] ring-1 ring-black/10 shadow-[0_18px_34px_-10px_rgba(45,14,4,0.34),0_6px_14px_-4px_rgba(0,0,0,0.16)]"
          >
            <img
              src={screen.src}
              alt={screen.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover scale-[1.035]"
            />
          </div>
        );
      })}
    </div>
  );
}
