import React, { useRef, useEffect } from 'react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4';

const FADE = 0.5;

const VideoBackground: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef   = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.style.opacity = '0';

    const tick = () => {
      if (!video.duration || isNaN(video.duration)) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      const cur = video.currentTime;
      const dur = video.duration;
      const rem = dur - cur;

      if (cur < FADE)       video.style.opacity = String(cur / FADE);
      else if (rem < FADE)  video.style.opacity = String(rem / FADE);
      else                  video.style.opacity = '1';

      rafRef.current = requestAnimationFrame(tick);
    };

    const onEnded = () => {
      video.style.opacity = '0';
      setTimeout(() => { video.currentTime = 0; video.play().catch(() => {}); }, 100);
    };
    const onCanPlay = () => video.play().catch(() => {});

    video.addEventListener('ended', onEnded);
    video.addEventListener('canplay', onCanPlay);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('canplay', onCanPlay);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    /* Absolute — sits in the DOM flow at the top and scrolls away naturally */
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        height: '100vh',
      }}
    >
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        style={{
          position: 'absolute',
          top: '30%',
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '70%',
          objectFit: 'cover',
          opacity: 0,
          transition: 'opacity 0.05s linear',
        }}
      />
      {/* Gradient overlay — blends top/bottom into white */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to bottom, #fff 0%, #fff 18%, transparent 42%, transparent 58%, #fff 82%, #fff 100%)',
      }} />
    </div>
  );
};

export default VideoBackground;
