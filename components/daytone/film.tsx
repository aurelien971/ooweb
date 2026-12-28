"use client";

import { useRef, useState } from "react";

// The screen recording. Put the file in public/daytone/ and name it here (for example "/daytone/film.mp4").
// While it is empty only the picture shows, with nothing to press, so the page never offers a film it hasn't got.
const FILM = "";
const CAPTIONS = "";

export function Film() {
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  const cover = (
    <picture>
      {/* the panel is black on a white page and white on a black one, so the picture is the other way round */}
      <source media="(prefers-color-scheme: dark)" srcSet="/daytone/cover-on-light.svg" />
      <img src="/daytone/cover-on-dark.svg" width="408" height="408" alt="" />
    </picture>
  );

  if (!FILM) return <div className="film">{cover}</div>;

  return (
    <div className="film">
      <video ref={video} src={FILM} controls={playing} playsInline preload="metadata" aria-label="Aurelien uses Daytone on his Mac" onEnded={() => setPlaying(false)}>
        {CAPTIONS && <track kind="captions" src={CAPTIONS} srcLang="en" label="English" default />}
      </video>
      {!playing && (
        <button type="button" aria-label="Play the film" onClick={() => { setPlaying(true); video.current?.play().catch(() => {}); }}>
          {cover}
        </button>
      )}
    </div>
  );
}
