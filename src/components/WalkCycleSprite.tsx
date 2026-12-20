import { walkSprite } from '../data/images';

export const WALK_FRAME_COUNT = 8;

interface WalkCycleSpriteProps {
  /** Active frame index from 0 to 7 */
  frameIndex: number;
  /** Accessible label */
  alt?: string;
  /** Height / sizing classes (aspect ratio 150:304 is preserved automatically) */
  className?: string;
}

/**
 * 8-Frame Scroll-Scrubbed Sprite Component
 * ---------------------------------------------------------------------------
 * Renders a single 150x304 frame from `/assets/walk-sprite.png` (1200x304 strip)
 * using zero-flicker CSS `background-position` stepping with a transparent
 * background and no borders/shadows.
 */
export function WalkCycleSprite({
  frameIndex,
  alt = 'Walking character animation frame',
  className = 'h-[230px] sm:h-[290px] lg:h-[320px]',
}: WalkCycleSpriteProps) {
  const safeFrame =
    ((Math.floor(frameIndex) % WALK_FRAME_COUNT) + WALK_FRAME_COUNT) %
    WALK_FRAME_COUNT;
  const posX = (safeFrame / (WALK_FRAME_COUNT - 1)) * 100;

  return (
    <div
      role="img"
      aria-label={alt}
      style={{
        backgroundImage: `url('${walkSprite}')`,
        backgroundSize: `${WALK_FRAME_COUNT * 100}% 100%`,
        backgroundPosition: `${posX}% 0%`,
        backgroundRepeat: 'no-repeat',
      }}
      className={`aspect-[150/304] w-auto shrink-0 select-none border-0 bg-transparent shadow-none ${className}`}
    />
  );
}
