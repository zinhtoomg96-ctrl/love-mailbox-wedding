"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { weddingConfig } from "@/config/weddingConfig";

type Phase = "locked" | "revealing" | "open";

function silenceVideo(video: HTMLVideoElement | null) {
  if (!video) return;
  video.muted = true;
  video.defaultMuted = true;
  video.loop = false;
  video.playsInline = true;
  video.setAttribute("playsinline", "true");
  video.setAttribute("webkit-playsinline", "true");
  video.setAttribute("disablepictureinpicture", "true");
  video.removeAttribute("loop");
  video.controls = false;
  video.preload = "auto";
}

export function OpeningGate({
  phase,
  onUnlock,
  onOpen,
}: {
  phase: Phase;
  onUnlock: () => void;
  onOpen: () => void;
}) {
  const FADE_MS = weddingConfig.opening.crossfadeMs;
  const LEAD_S = FADE_MS / 1000;
  const PLAYBACK_RATE = weddingConfig.opening.playbackRate;
  const reduce = useReducedMotion() === true;
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasStartedPlayRef = useRef(false);
  const hasStartedFadeRef = useRef(false);
  const openedRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);

  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isOpeningDone, setIsOpeningDone] = useState(false);
  const [stage, setStage] = useState<"cover" | "video">("cover");
  const [overlayOpacity, setOverlayOpacity] = useState(1);
  const [textOpacity, setTextOpacity] = useState(1);

  useEffect(() => {
    const video = videoRef.current;
    silenceVideo(video);
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };
  }, []);

  function finishOpening() {
    if (openedRef.current) return;
    openedRef.current = true;
    setIsOpeningDone(true);
    onOpen();
  }

  function beginHeroDissolve() {
    if (hasStartedFadeRef.current || isOpeningDone) return;
    hasStartedFadeRef.current = true;
    setIsFadingOut(true);
    onOpen();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setOverlayOpacity(0);
      });
    });

    if (fadeTimerRef.current !== null) window.clearTimeout(fadeTimerRef.current);
    fadeTimerRef.current = window.setTimeout(() => {
      fadeTimerRef.current = null;
      const video = videoRef.current;
      if (video) {
        try {
          video.pause();
        } catch {
          // Ignore.
        }
      }
      finishOpening();
    }, FADE_MS + 50);
  }

  function onTimeUpdate() {
    if (hasStartedFadeRef.current || !hasStartedPlayRef.current) return;
    const video = videoRef.current;
    if (!video || !(video.duration > 0)) return;
    if (video.currentTime >= video.duration - LEAD_S) {
      beginHeroDissolve();
    }
  }

  function onEnded() {
    if (!hasStartedFadeRef.current) beginHeroDissolve();
  }

  function tap() {
    if (hasStartedPlayRef.current) return;
    if (phase !== "locked") return;
    hasStartedPlayRef.current = true;
    setTextOpacity(0);
    onUnlock();

    if (reduce) {
      onOpen();
      finishOpening();
      return;
    }

    setStage("video");
    const video = videoRef.current;
    if (!video) {
      beginHeroDissolve();
      return;
    }
    silenceVideo(video);
    try {
      video.currentTime = 0;
      video.playbackRate = PLAYBACK_RATE;
    } catch {
      // Ignore seek / rate before metadata.
    }
    void video.play().catch(() => {
      beginHeroDissolve();
    });
  }

  if (phase === "open" && isOpeningDone) return null;
  if (isOpeningDone && phase !== "locked") return null;

  const locked = phase === "locked" && !hasStartedPlayRef.current;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-50 mx-auto h-[100dvh] w-full max-w-[480px] overflow-hidden"
      style={{
        opacity: overlayOpacity,
        transition: isFadingOut ? `opacity ${FADE_MS}ms ease-out` : "none",
        backgroundColor: "transparent",
      }}
    >
      {locked ? (
        <button
          type="button"
          className="pointer-events-auto absolute inset-0 z-40 cursor-pointer bg-transparent"
          aria-label="Open it!"
          onClick={tap}
        />
      ) : null}

      {!isOpeningDone ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={weddingConfig.assets.opening}
            alt=""
            className="pointer-events-none z-[4] h-[100dvh] w-full object-cover"
            style={{
              position: "relative",
              opacity: stage === "cover" ? 1 : 0,
              transition: stage === "video" ? "opacity 0.25s ease-out" : "none",
            }}
          />
          <video
            ref={videoRef}
            src={weddingConfig.assets.envelopeOpen}
            muted
            playsInline
            preload="auto"
            controls={false}
            loop={false}
            disablePictureInPicture
            className="envelope-video pointer-events-none absolute inset-0 z-[5] h-[100dvh] w-full object-cover object-center"
            style={{
              opacity: stage === "video" ? 1 : 0,
              transition: "opacity 0.2s ease-out",
            }}
            onTimeUpdate={onTimeUpdate}
            onEnded={onEnded}
            aria-hidden
          />
        </>
      ) : null}

      {textOpacity > 0 && !isOpeningDone && stage === "cover" ? (
        <div
          className="pointer-events-none absolute inset-0 z-[35]"
          style={{
            opacity: textOpacity,
            transition: "opacity 280ms ease-out",
          }}
          aria-hidden
        >
          <span
            className="font-script m-0 text-[clamp(2.15rem,10.5vw,3.05rem)] leading-none text-[#6E1D2A]"
            style={{
              position: "absolute",
              top: "56.8%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              whiteSpace: "nowrap",
              textShadow:
                "0 0 12px rgba(255, 214, 170, 0.95), 0 1px 8px rgba(176, 137, 72, 0.45)",
            }}
          >
            {weddingConfig.groomName} & {weddingConfig.brideName}
          </span>
        </div>
      ) : null}
    </div>
  );
}
