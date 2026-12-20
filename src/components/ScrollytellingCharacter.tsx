import { useEffect, useRef } from 'react';
import { characterConfig, images } from '../data/images';
import { WALK_FRAME_COUNT, WalkCycleSprite } from './WalkCycleSprite';

export type CharacterPose =
  | 'walk'
  | 'stand'
  | 'gesture-left'
  | 'gesture-right'
  | 'smile';

interface ScrollytellingCharacterProps {
  /** Current visual pose of the subject */
  pose?: CharacterPose;
  /** Normalized 0..1 walk progress used to scrub PNG sequences or stride cadence */
  walkProgress?: number;
  /** Compact miniature size for the horizontal Journey timeline */
  size?: 'hero' | 'medium' | 'mini';
  className?: string;
}

/**
 * Reusable Scrollytelling Character Component
 * ---------------------------------------------------------------------------
 * Uses the real transparent PNG cutout (`/assets/avatar-walk.png`) for walking
 * choreography with zero border or shadow box, and clean framed portraits for
 * editorial standing/gesturing poses (with full support for custom cutouts/PNG sequences).
 */
export function ScrollytellingCharacter({
  pose = 'stand',
  walkProgress = 0,
  size = 'hero',
  className = '',
}: ScrollytellingCharacterProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedFramesRef = useRef<HTMLImageElement[]>([]);

  const { mode, transparentCutoutSrc, poses, walkFrames } = characterConfig;

  useEffect(() => {
    if (mode !== 'png-sequence' || walkFrames.length === 0) return;

    let cancelled = false;
    const imgs = walkFrames.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    loadedFramesRef.current = imgs;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const clamped = Math.max(0, Math.min(1, walkProgress));
    const idx = Math.min(imgs.length - 1, Math.floor(clamped * imgs.length));
    const frame = imgs[idx];

    const draw = () => {
      if (cancelled || !frame.complete || frame.naturalWidth === 0) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(frame, 0, 0, canvas.width, canvas.height);
    };

    if (frame.complete) {
      draw();
    } else {
      frame.onload = draw;
    }

    return () => {
      cancelled = true;
    };
  }, [mode, walkFrames, walkProgress]);

  const sizeClasses =
    size === 'mini'
      ? 'h-[115px] sm:h-[125px] w-auto'
      : size === 'medium'
        ? 'w-44 sm:w-56 lg:w-64'
        : 'w-52 sm:w-60 lg:w-68';

  // Mode 1: Canvas PNG sequence scrubbing
  if (mode === 'png-sequence' && walkFrames.length > 0) {
    return (
      <div className={`relative select-none ${sizeClasses} ${className}`}>
        <canvas
          ref={canvasRef}
          width={540}
          height={820}
          aria-label="Scroll-animated subject"
          className="h-full w-auto object-contain"
        />
      </div>
    );
  }

  // Mode 2: Single transparent PNG cutout everywhere
  if (mode === 'cutout' && transparentCutoutSrc) {
    return (
      <div className={`relative select-none ${sizeClasses} ${className}`}>
        <img
          src={transparentCutoutSrc}
          alt={images.featuredPortrait.alt}
          className={`h-full w-auto object-contain transition-transform duration-500 ${
            pose === 'gesture-left' ? '-scale-x-100' : ''
          }`}
        />
      </div>
    );
  }

  // Mode 3: Multi-pose transparent PNG crossfade
  if (mode === 'poses') {
    const poseMap: Record<CharacterPose, string> = {
      walk: poses.walk,
      stand: poses.stand,
      'gesture-left': poses.gestureLeft,
      'gesture-right': poses.gestureRight,
      smile: poses.smile,
    };
    return (
      <div className={`relative select-none ${sizeClasses} ${className}`}>
        <img
          src={poseMap[pose]}
          alt={images.featuredPortrait.alt}
          className="h-full w-auto object-contain transition-opacity duration-300"
        />
      </div>
    );
  }

  // 8-frame transparent sprite sheet for walk poses
  if (pose === 'walk') {
    const frameIndex = Math.floor(
      Math.max(0, Math.min(1, walkProgress)) * (WALK_FRAME_COUNT * 2)
    );
    return (
      <WalkCycleSprite
        frameIndex={frameIndex}
        alt="Walking portrait"
        className={`${sizeClasses} ${className}`}
      />
    );
  }

  // Facing / Gesturing Editorial Portrait Card for non-walk sections (My World, About, What I Do)
  const activePhoto =
    pose === 'gesture-right' ? images.aboutPhoto : images.featuredPortrait;

  const isGestureLeft = pose === 'gesture-left';
  const isGestureRight = pose === 'gesture-right';

  return (
    <div className={`relative select-none ${sizeClasses} ${className}`}>
      <div
        aria-hidden="true"
        className="absolute -inset-2 translate-x-2 translate-y-2 rounded-[2rem] border border-[#C5A46D]/45 bg-[#F4D5C4]/50"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] border-2 border-[#FFFFFF] bg-[#EDE2D4] shadow-[0_20px_45px_-20px_rgba(84,32,46,0.35)]">
        <div className="aspect-[4/5] w-full overflow-hidden">
          <img
            src={activePhoto.src}
            alt={activePhoto.alt}
            style={{ objectPosition: activePhoto.objectPosition }}
            className="h-full w-full object-cover transition-transform duration-700"
          />
        </div>

        {(isGestureLeft || isGestureRight) && (
          <div
            className={`absolute bottom-3 ${
              isGestureLeft ? 'left-3' : 'right-3'
            } inline-flex items-center gap-1.5 rounded-full border border-[#C5A46D]/60 bg-[#FFF8EE]/95 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#702C3B] uppercase shadow-xs backdrop-blur-sm`}
          >
            {isGestureLeft ? '← Profile' : 'About →'}
          </div>
        )}
      </div>
    </div>
  );
}
