import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Music, Pause, Play, Upload, Volume2, VolumeX } from 'lucide-react';

// Official "Wham! - Topic" studio recording of "Last Christmas"
// with official remastered Topic audio as automatic fallback
const PRIMARY_YOUTUBE_ID = 'QoCBCI6lX1w';
const FALLBACK_YOUTUBE_ID = 'kmkqReBgDvo';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  loadVideoById?: (videoId: string) => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    config: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: (event: { target: YTPlayer }) => void;
      };
    },
  ) => YTPlayer;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve) => {
    const existingCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      existingCallback?.();
      if (window.YT) {
        resolve(window.YT);
      }
    };

    if (
      !document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]',
      )
    ) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export function HolidayMusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [customSong, setCustomSong] = useState<{
    name: string;
    url: string;
  } | null>(null);

  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);
  const isMutedRef = useRef(false);
  const usingCustomRef = useRef(false);
  const triedFallbackRef = useRef(false);

  useEffect(() => {
    isMutedRef.current = isMuted;
    if (ytPlayerRef.current) {
      if (isMuted) {
        ytPlayerRef.current.mute();
      } else {
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.setVolume(80);
      }
    }
    if (htmlAudioRef.current) {
      htmlAudioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const triggerPlay = () => {
    const player = ytPlayerRef.current;
    if (!player || usingCustomRef.current) return;
    try {
      if (isMutedRef.current) {
        player.mute();
      } else {
        player.unMute();
        player.setVolume(80);
      }
      player.playVideo();
    } catch {
      // Ignore if player not ready yet
    }
  };

  useEffect(() => {
    let mounted = true;
    let gestureUnlocked = false;
    let pendingPlayAfterReady = false;

    const removeGestureListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };

    const handleFirstInteraction = (event: Event) => {
      if (gestureUnlocked || userPausedRef.current || usingCustomRef.current) {
        removeGestureListeners();
        return;
      }

      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-music-player="true"]')) {
        gestureUnlocked = true;
        removeGestureListeners();
        return;
      }

      gestureUnlocked = true;
      removeGestureListeners();

      if (ytPlayerRef.current) {
        triggerPlay();
      } else {
        pendingPlayAfterReady = true;
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, true);
    window.addEventListener('touchstart', handleFirstInteraction, true);
    window.addEventListener('keydown', handleFirstInteraction, true);

    void loadYouTubeIframeApi()
      .then((YT) => {
        if (!mounted || !ytHostRef.current) return;

        ytPlayerRef.current = new YT.Player(ytHostRef.current, {
          height: 200,
          width: 200,
          videoId: PRIMARY_YOUTUBE_ID,
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            loop: 1,
            modestbranding: 1,
            playlist: PRIMARY_YOUTUBE_ID,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (!mounted) return;
              setIsReady(true);
              const player = event.target;
              player.setVolume(80);

              if (!userPausedRef.current && !usingCustomRef.current) {
                player.playVideo();
                // Check shortly after whether browser allowed automatic unmuted playback
                window.setTimeout(() => {
                  if (!mounted || userPausedRef.current || usingCustomRef.current)
                    return;
                  try {
                    const state = player.getPlayerState();
                    if (
                      state !== YT.PlayerState.PLAYING &&
                      state !== YT.PlayerState.BUFFERING
                    ) {
                      setAwaitingGesture(true);
                    }
                  } catch {
                    setAwaitingGesture(true);
                  }
                }, 900);
              }

              if (pendingPlayAfterReady && !userPausedRef.current) {
                pendingPlayAfterReady = false;
                triggerPlay();
              }
            },
            onStateChange: (event) => {
              if (!mounted || usingCustomRef.current) return;

              if (event.data === YT.PlayerState.PLAYING) {
                gestureUnlocked = true;
                removeGestureListeners();
                setIsPlaying(true);
                setAwaitingGesture(false);
              } else if (event.data === YT.PlayerState.PAUSED) {
                setIsPlaying(false);
              } else if (event.data === YT.PlayerState.ENDED) {
                event.target.seekTo(0, true);
                event.target.playVideo();
              }
            },
            onError: (event) => {
              if (!mounted) return;
              if (!triedFallbackRef.current && event.target.loadVideoById) {
                triedFallbackRef.current = true;
                event.target.loadVideoById(FALLBACK_YOUTUBE_ID);
                if (!userPausedRef.current && !usingCustomRef.current) {
                  event.target.playVideo();
                }
                return;
              }
              setIsPlaying(false);
              setAwaitingGesture(false);
            },
          },
        });
      })
      .catch(() => {
        // Ignore API load failure; user can still upload an audio file
      });

    return () => {
      mounted = false;
      removeGestureListeners();
      try {
        ytPlayerRef.current?.destroy();
      } catch {
        // Ignore cleanup error
      }
      ytPlayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTogglePlay = () => {
    if (customSong && htmlAudioRef.current) {
      if (isPlaying) {
        userPausedRef.current = true;
        htmlAudioRef.current.pause();
        setIsPlaying(false);
      } else {
        userPausedRef.current = false;
        void htmlAudioRef.current.play();
        setIsPlaying(true);
        setAwaitingGesture(false);
      }
      return;
    }

    const player = ytPlayerRef.current;
    if (!player) return;

    if (isPlaying) {
      userPausedRef.current = true;
      player.pauseVideo();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      triggerPlay();
    }
  };

  const handleUploadSong = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      ytPlayerRef.current?.pauseVideo();
    } catch {
      // Ignore
    }

    usingCustomRef.current = true;
    userPausedRef.current = false;

    if (customSong) {
      URL.revokeObjectURL(customSong.url);
    }

    const url = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^.]+$/, '');
    setCustomSong({ name: cleanName, url });

    window.setTimeout(() => {
      if (htmlAudioRef.current) {
        htmlAudioRef.current.src = url;
        htmlAudioRef.current.loop = true;
        htmlAudioRef.current.muted = isMutedRef.current;
        void htmlAudioRef.current.play();
        setIsPlaying(true);
        setAwaitingGesture(false);
      }
    }, 30);

    event.target.value = '';
  };

  const trackTitle = customSong ? customSong.name : 'Last Christmas';
  const statusLabel = customSong
    ? 'Custom Audio'
    : isPlaying
      ? 'Wham!'
      : awaitingGesture
        ? 'Tap anywhere to play'
        : isReady
          ? 'Wham!'
          : 'Loading song…';

  return (
    <>
      {/* Hidden YouTube Player Host (kept off-screen at 200x200 so browser allows playback) */}
      <div
        aria-hidden="true"
        className="fixed -left-[9999px] -top-[9999px] w-[200px] h-[200px] opacity-0 pointer-events-none overflow-hidden"
      >
        <div ref={ytHostRef} />
      </div>

      <audio ref={htmlAudioRef} className="hidden" />

      {/* Compact Floating Music Control */}
      <div
        data-music-player="true"
        aria-label="Holiday music player"
        className="fixed left-4 sm:left-5 bottom-6 z-40 flex items-center gap-1.5 pl-1.5 pr-2.5 py-1.5 rounded-full bg-[#FFFDF9]/95 backdrop-blur-sm border border-[#D8B77A]/80 shadow-[0_8px_24px_rgba(78,57,37,0.16)]"
      >
        {/* Play / Pause Button */}
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pause Last Christmas' : 'Play Last Christmas'}
          className="w-9 h-9 rounded-full bg-[#783F43] text-[#FFFDF9] hover:bg-[#5E2F33] transition-colors flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#783F43]"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
          )}
        </button>

        {/* Track Title */}
        <div className="hidden sm:flex flex-col min-w-0 max-w-[220px] px-1">
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.08em] uppercase text-[#78866B] leading-none truncate">
            <Music className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{statusLabel}</span>
          </span>
          <span className="text-xs font-medium text-[#4E3925] truncate mt-0.5">
            {trackTitle}
          </span>
        </div>

        {/* Mute Toggle */}
        <button
          type="button"
          onClick={() => setIsMuted((prev) => !prev)}
          title={isMuted ? 'Unmute song' : 'Mute song'}
          aria-label={isMuted ? 'Unmute song' : 'Mute song'}
          className="w-8 h-8 rounded-full text-[#765F49] hover:text-[#783F43] hover:bg-[#F5EBDD] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>

        {/* Optional Custom Audio Upload */}
        <label
          title="Upload your own MP3 file"
          aria-label="Upload your own MP3 file"
          className="w-8 h-8 rounded-full text-[#765F49] hover:text-[#783F43] hover:bg-[#F5EBDD] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <input
            type="file"
            accept="audio/*"
            onChange={handleUploadSong}
            className="sr-only"
          />
        </label>
      </div>
    </>
  );
}
