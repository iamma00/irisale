"use client";

import React, { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { LinearProgress } from "@/components/ui/M3Progress";
import { M3Slider } from "@/components/ui/M3Inputs";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Gauge,
} from "lucide-react";

const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

export function AudioPlayer({ audioUrl }: { audioUrl: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => {
      setDuration(audio.duration);
      setIsLoading(false);
    };
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("canplay", () => setIsLoading(false));
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume / 100;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;
      switch (e.key) {
        case " ":
          e.preventDefault();
          togglePlay();
          break;
        case "ArrowLeft":
          seekTo(Math.max(0, currentTime - 10));
          break;
        case "ArrowRight":
          seekTo(Math.min(duration, currentTime + 10));
          break;
        case "m":
        case "M":
          setIsMuted((prev) => !prev);
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentTime, duration]);

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const seekTo = (val: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <Card cardVariant="filled" className="overflow-hidden">
      <CardBody className="space-y-4">
        <audio ref={audioRef} src={audioUrl} preload="metadata" />

        {/* Progress */}
        {isLoading ? (
          <LinearProgress variant="sapphire" size="sm" />
        ) : (
          <div className="space-y-1">
            <LinearProgress value={progress} variant="sapphire" size="sm" />
            <div className="flex justify-between text-xs text-muted tabular-nums">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => seekTo(Math.max(0, currentTime - 10))}
              aria-label="Skip back 10 seconds"
            >
              <SkipBack className="w-5 h-5" />
            </Button>
            <Button
              variant="primary"
              size="icon"
              onClick={togglePlay}
              className="w-12 h-12 rounded-full"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => seekTo(Math.min(duration, currentTime + 10))}
              aria-label="Skip forward 10 seconds"
            >
              <SkipForward className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex items-center gap-3">
            {/* Playback Speed */}
            <div className="relative">
              <button
                onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold tabular-nums bg-surface-container hover:bg-surface-container-high text-text transition-colors"
                aria-label="Playback speed"
                title="Playback speed"
              >
                <Gauge className="w-3.5 h-3.5" />
                {playbackRate}x
              </button>
              {showSpeedMenu && (
                <div className="absolute bottom-full right-0 mb-2 py-1 bg-surface border border-border rounded-xl shadow-lg min-w-[80px] z-20">
                  {PLAYBACK_SPEEDS.map((speed) => (
                    <button
                      key={speed}
                      onClick={() => {
                        setPlaybackRate(speed);
                        setShowSpeedMenu(false);
                      }}
                      className={`w-full px-3 py-1.5 text-xs font-medium text-left hover:bg-surface-container transition-colors ${playbackRate === speed ? "text-primary bg-primary/5" : "text-text"}`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Volume */}
            <div className="flex items-center gap-2 w-28">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-1 text-muted hover:text-text transition-colors"
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <M3Slider
                value={isMuted ? 0 : volume}
                onChange={(v) => {
                  setVolume(v);
                  setIsMuted(false);
                }}
                min={0}
                max={100}
                gemstone="sapphire"
              />
            </div>
          </div>
        </div>

        {/* Keyboard shortcut hint */}
        <p className="text-[10px] text-muted text-center opacity-60">
          Space = Play/Pause · ← → = Skip 10s · M = Mute
        </p>
      </CardBody>
    </Card>
  );
}
