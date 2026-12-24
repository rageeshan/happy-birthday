"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { resolveAssetPath } from "@/lib/assets";

export function MusicControl() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!siteConfig.showMusic) return;

    const audio = new Audio(resolveAssetPath(siteConfig.audioSrc));
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;

    const onError = () => {
      setHasError(true);
      setIsPlaying(false);
    };

    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("error", onError);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("error", onError);
      audio.removeEventListener("ended", onEnded);
      audioRef.current = null;
    };
  }, []);

  if (!siteConfig.showMusic || hasError) {
    return null;
  }

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      sessionStorage.setItem("oli-music-playing", "false");
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
        sessionStorage.setItem("oli-music-playing", "true");
      } catch {
        setHasError(true);
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="flex items-center gap-1.5 rounded-full border border-[#E9D5B5]/20 bg-[#160F13]/75 px-2.5 py-1 text-xs text-[#E9D5B5] backdrop-blur-md">
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause background song" : "Play background song"}
        className="flex items-center gap-1.5 rounded-full px-1.5 py-0.5 transition-colors hover:text-[#FFF7F0]"
      >
        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        <span className="hidden max-w-[110px] truncate sm:inline">
          {isPlaying ? siteConfig.audioTitle : "Music"}
        </span>
      </button>
      {isPlaying && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute song" : "Mute song"}
          className="rounded-full p-0.5 text-[#B8A5AA] transition-colors hover:text-[#FFF7F0]"
        >
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
      )}
    </div>
  );
}
