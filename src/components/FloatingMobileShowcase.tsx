export interface ShowcaseScreen {
  src: string;
  alt: string;
  topCapColor?: string;
  cropTop?: boolean;
}

export interface ShowcaseSplash {
  title: string;
  background: string;
  imageSrc?: string;
  imageAlt?: string;
}

interface FloatingMobileShowcaseProps {
  gradient: string;
  splash?: ShowcaseSplash;
  screens: ShowcaseScreen[];
  className?: string;
}

const FOUR_CARD_SLOTS = [
  {
    left: '6.5%',
    top: '22%',
    width: '19.5%',
    rotate: '-8deg',
    zIndex: 10,
  },
  {
    left: '29.5%',
    top: '10%',
    width: '20.5%',
    rotate: '0deg',
    zIndex: 30,
  },
  {
    left: '52%',
    top: '23%',
    width: '20.5%',
    rotate: '0deg',
    zIndex: 20,
  },
  {
    left: '74%',
    top: '14%',
    width: '20%',
    rotate: '6deg',
    zIndex: 10,
  },
] as const;

export function FloatingMobileShowcase({
  gradient,
  splash,
  screens,
  className = '',
}: FloatingMobileShowcaseProps) {
  const displayScreens = splash ? screens.slice(0, 3) : screens.slice(0, 4);

  return (
    <div
      style={{ background: gradient, containerType: 'inline-size' }}
      className={`relative h-full w-full overflow-hidden select-none ${className}`.trim()}
    >
      {/* Subtle top-left studio softbox highlight & gentle depth falloff */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 16% 12%, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0) 50%), radial-gradient(circle at 90% 88%, rgba(0, 0, 0, 0.16) 0%, rgba(0, 0, 0, 0) 54%)',
        }}
      />

      {/* Optional Slot 1 Brand Splash Screen matching Careem / Saku / StuntZilla composition */}
      {splash && (
        <div
          style={{
            left: FOUR_CARD_SLOTS[0].left,
            top: FOUR_CARD_SLOTS[0].top,
            width: FOUR_CARD_SLOTS[0].width,
            zIndex: FOUR_CARD_SLOTS[0].zIndex,
            transform: `rotate(${FOUR_CARD_SLOTS[0].rotate})`,
            background: splash.background,
            borderRadius: '2.4cqw',
          }}
          className="absolute aspect-[9/19.2] flex flex-col items-center justify-center overflow-hidden ring-1 ring-white/15 shadow-[0_22px_40px_-12px_rgba(45,12,4,0.42),0_6px_16px_-4px_rgba(0,0,0,0.22)]"
        >
          {splash.imageSrc ? (
            <>
              <div
                aria-hidden="true"
                style={{ background: splash.background }}
                className="h-[4%] w-full shrink-0"
              />
              <div className="relative flex-1 w-full overflow-hidden">
                <img
                  src={splash.imageSrc}
                  alt={splash.imageAlt ?? `${splash.title} splash screen`}
                  referrerPolicy="no-referrer"
                  className="w-full h-[109%] -mt-[5.2%] object-cover object-top"
                />
              </div>
              <div
                aria-hidden="true"
                style={{ background: splash.background }}
                className="h-[2.4%] w-full shrink-0"
              />
            </>
          ) : (
            <div className="flex flex-col items-center justify-center gap-[2.2cqw] px-[2cqw]">
              <svg
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
                className="w-[7.2cqw] h-[7.2cqw] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.16)]"
              >
                <circle cx="24" cy="26" r="15" stroke="currentColor" strokeWidth="4" />
                <path d="M19 6h10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                <path
                  d="M17.5 26.5L22 31L31.5 20.5"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                style={{ fontSize: '2.25cqw', letterSpacing: '0.06em' }}
                className="font-display font-extrabold text-white text-center leading-tight uppercase"
              >
                {splash.title}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Real App Screenshot Cards with Uniform Circular Radius & Clean Top-Edge Crop */}
      {displayScreens.map((screen, idx) => {
        const slotIndex = splash ? idx + 1 : idx;
        const slot = FOUR_CARD_SLOTS[slotIndex];
        const capColor = screen.topCapColor ?? '#FAF8F5';
        const shouldCropTop = screen.cropTop !== false;

        return (
          <div
            key={screen.src}
            style={{
              left: slot.left,
              top: slot.top,
              width: slot.width,
              zIndex: slot.zIndex,
              transform: `rotate(${slot.rotate})`,
              backgroundColor: capColor,
              borderRadius: '2.4cqw',
            }}
            className="absolute aspect-[9/19.2] flex flex-col overflow-hidden ring-1 ring-black/10 shadow-[0_22px_40px_-12px_rgba(45,12,4,0.36),0_6px_16px_-4px_rgba(0,0,0,0.16)]"
          >
            {shouldCropTop && (
              <div
                aria-hidden="true"
                style={{ backgroundColor: capColor }}
                className="h-[3.6%] w-full shrink-0"
              />
            )}
            <div className="relative flex-1 w-full overflow-hidden">
              <img
                src={screen.src}
                alt={screen.alt}
                referrerPolicy="no-referrer"
                className={
                  shouldCropTop
                    ? 'w-[103.4%] max-w-none -ml-[1.7%] h-[104.8%] -mt-[4.8%] object-cover object-bottom'
                    : 'h-full w-full object-cover object-top'
                }
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
