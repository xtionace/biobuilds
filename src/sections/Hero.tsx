import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { heroFireTestPoster, videos } from "@/assets"

/** Max seconds of the hero clip before it loops back to start. */
const LOOP_DURATION = 5

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // If the user prefers reduced motion, pause the video and show the poster
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause()
      return
    }

    video.playbackRate = 0.5

    const onTimeUpdate = () => {
      if (video.currentTime >= LOOP_DURATION) {
        video.currentTime = 0
      }
    }
    video.addEventListener("timeupdate", onTimeUpdate)
    return () => video.removeEventListener("timeupdate", onTimeUpdate)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-700 text-white"
    >
      {/* Background Video — scaled up to crop edges and reduce visible shake */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        poster={heroFireTestPoster}
        className="absolute inset-0 size-full scale-125 object-cover blur-[0.5px]"
      >
        <source src={videos.heroFireTest} type="video/mp4" />
      </video>

      {/* Dot-grid texture — masks video softness */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle, white 0.8px, transparent 0.8px)",
          backgroundSize: "4px 4px",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-[2] bg-black/60" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center md:px-8">
        <Badge
          variant="secondary"
          className="mb-6 bg-white/10 text-white hover:bg-white/20"
        >
          Natural Building · Complete Homes · Philippine-Made
        </Badge>

        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          Natural Home Building Systems from the Philippines
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-300 md:text-xl">
          BioBuilds designs and builds comfortable, naturally cool homes
          using bamboo, ecocrete, and rice-husk eco blocks — turning
          Philippine agricultural waste into complete, high-performance
          building systems.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <Link to="/learn">Courses</Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            asChild
            className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <a href="#benefits">Learn More</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
