import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Pause } from "lucide-react";

interface VideoCardProps {
  /** MP4 video source (imported or URL) */
  src: string;
  /** WebP poster image for initial display */
  poster?: string;
  /** Optional caption below the video */
  caption?: string;
  /** Additional CSS classes for the outer card */
  className?: string;
  /** Aspect ratio class — defaults to 16:9 (landscape video) */
  aspectRatio?: "video" | "square" | "portrait";
}

/**
 * Looping muted video inside a card — behaves like an animated GIF
 * but at a fraction of the file size.
 *
 * Autoplays when scrolled into view using IntersectionObserver,
 * pauses when scrolled away. Tap/click toggles play/pause.
 */
export function VideoCard({
  src,
  poster,
  caption,
  className,
  aspectRatio = "video",
}: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Autoplay when visible via IntersectionObserver
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Respect prefers-reduced-motion — don't autoplay
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // Keep state in sync with actual video play state
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const aspectClass = {
    video: "aspect-video",
    square: "aspect-square",
    portrait: "aspect-[4/5]",
  }[aspectRatio];

  return (
    <Card className={cn("overflow-hidden p-0 transition-shadow hover:shadow-md", className)}>
      <button
        type="button"
        className={cn("relative w-full cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-[inherit]", aspectClass)}
        onClick={togglePlay}
        aria-label={`${isPlaying ? "Pause" : "Play"} ${caption ?? "video"}`}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />

        {/* Play/Pause overlay */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity",
            isPlaying
              ? "opacity-0 group-hover:opacity-100"
              : "opacity-100"
          )}
        >
          {isPlaying ? (
            <Pause className="h-10 w-10 text-white drop-shadow-lg" />
          ) : (
            <Play className="h-10 w-10 text-white drop-shadow-lg" />
          )}
        </div>
      </button>

      {caption && (
        <CardContent className="py-3">
          <p className="text-muted-foreground text-sm text-center">{caption}</p>
        </CardContent>
      )}
    </Card>
  );
}
