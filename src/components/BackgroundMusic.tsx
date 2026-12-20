import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, VolumeX } from 'lucide-react';
import { biodataConfig } from '../data/biodataConfig';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

interface YTEvent {
  data: number;
  target: YTPlayer;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          height?: string | number;
          width?: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: YTEvent) => void;
            onStateChange?: (event: YTEvent) => void;
            onError?: (event: YTEvent) => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function BackgroundMusic() {
  const { backgroundMusic } = biodataConfig;
  const containerRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [userDisabled, setUserDisabled] = useState(false);
  const [ytReady, setYtReady] = useState(false);
  const [embedBlocked, setEmbedBlocked] = useState(false);

  const useLocalAudio = Boolean(backgroundMusic.localAudioSrc.trim());

  // Initialize local <audio> or official YouTube IFrame Player API
  useEffect(() => {
    if (!backgroundMusic.enabled) return;

    if (useLocalAudio) {
      const audio = audioRef.current;
      if (audio) {
        audio.volume = Math.max(0, Math.min(1, backgroundMusic.volume / 100));
      }
      return;
    }

    let destroyed = false;

    const initPlayer = () => {
      if (destroyed || !containerRef.current || !window.YT?.Player) return;

      ytPlayerRef.current = new window.YT.Player(containerRef.current, {
        height: '1',
        width: '1',
        videoId: backgroundMusic.youtubeVideoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          playsinline: 1,
          playlist: backgroundMusic.youtubeVideoId,
        },
        events: {
          onReady: (event) => {
            if (destroyed) return;
            event.target.setVolume(backgroundMusic.volume);
            setYtReady(true);
            try {
              event.target.playVideo();
            } catch {
              // Browser autoplay policy waits for first user gesture
            }
          },
          onStateChange: (event) => {
            if (destroyed) return;
            const YTState = window.YT?.PlayerState;
            if (YTState && event.data === YTState.PLAYING) {
              setIsPlaying(true);
            } else if (YTState && event.data === YTState.PAUSED) {
              setIsPlaying(false);
            } else if (YTState && event.data === YTState.ENDED) {
              event.target.playVideo();
            }
          },
          onError: () => {
            if (destroyed) return;
            setEmbedBlocked(true);
            setIsPlaying(false);
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        initPlayer();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.body.appendChild(script);
      }
    }

    return () => {
      destroyed = true;
      ytPlayerRef.current?.destroy();
      ytPlayerRef.current = null;
    };
  }, [
    backgroundMusic.enabled,
    backgroundMusic.volume,
    backgroundMusic.youtubeVideoId,
    useLocalAudio,
  ]);

  // Auto-start playback seamlessly on the visitor's first tap/click/key gesture
  // (browsers block unmuted audio before user interaction)
  useEffect(() => {
    if (!backgroundMusic.enabled || userDisabled || isPlaying || embedBlocked) {
      return;
    }

    const startOnGesture = () => {
      if (userDisabled || isPlaying || embedBlocked) return;

      if (useLocalAudio && audioRef.current) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      } else if (ytPlayerRef.current && ytReady) {
        try {
          ytPlayerRef.current.setVolume(backgroundMusic.volume);
          ytPlayerRef.current.playVideo();
        } catch {
          // Ignore until user clicks toggle
        }
      }
    };

    window.addEventListener('pointerdown', startOnGesture, { passive: true });
    window.addEventListener('keydown', startOnGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', startOnGesture);
      window.removeEventListener('keydown', startOnGesture);
    };
  }, [
    backgroundMusic.enabled,
    backgroundMusic.volume,
    embedBlocked,
    isPlaying,
    useLocalAudio,
    userDisabled,
    ytReady,
  ]);

  if (!backgroundMusic.enabled) return null;

  const togglePlayback = () => {
    if (embedBlocked && !useLocalAudio) {
      window.open(
        `https://youtu.be/${backgroundMusic.youtubeVideoId}`,
        '_blank',
        'noopener,noreferrer'
      );
      return;
    }

    if (useLocalAudio && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
        setUserDisabled(true);
      } else {
        setUserDisabled(false);
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
      return;
    }

    if (ytPlayerRef.current) {
      if (isPlaying) {
        ytPlayerRef.current.pauseVideo();
        setIsPlaying(false);
        setUserDisabled(true);
      } else {
        setUserDisabled(false);
        ytPlayerRef.current.setVolume(backgroundMusic.volume);
        ytPlayerRef.current.playVideo();
      }
    }
  };

  return (
    <>
      {useLocalAudio ? (
        <audio
          ref={audioRef}
          src={backgroundMusic.localAudioSrc}
          loop
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -bottom-10 -left-10 h-px w-px overflow-hidden opacity-0"
        >
          <div ref={containerRef} />
        </div>
      )}

      <button
        type="button"
        onClick={togglePlayback}
        aria-label={
          embedBlocked
            ? `Open ${backgroundMusic.title} on YouTube`
            : isPlaying
              ? `Pause background song: ${backgroundMusic.title}`
              : `Play background song: ${backgroundMusic.title}`
        }
        title={backgroundMusic.title}
        className="pointer-events-auto inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#C5A46D]/65 bg-[#54202E]/95 px-4 py-2.5 text-xs font-medium tracking-[0.1em] text-[#FFF8EE] uppercase shadow-[0_12px_30px_-8px_rgba(84,32,46,0.55)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#702C3B] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] sm:text-sm"
      >
        {embedBlocked ? (
          <VolumeX className="h-4 w-4 shrink-0 text-[#C5A46D]" />
        ) : isPlaying ? (
          <Pause className="h-4 w-4 shrink-0 text-[#C5A46D]" />
        ) : (
          <Play className="h-4 w-4 shrink-0 text-[#C5A46D]" />
        )}
        <Music className={`h-3.5 w-3.5 shrink-0 ${isPlaying ? 'animate-pulse text-[#F4D5C4]' : 'text-[#C5A46D]'}`} />
        <span className="max-w-[115px] truncate sm:max-w-[170px]">
          {isPlaying ? 'Playing' : 'Music'}
        </span>
      </button>
    </>
  );
}
