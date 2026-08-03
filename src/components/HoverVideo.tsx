'use client';

import { useRef, useState } from 'react';

export default function HoverVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      {/* 1. The normal inline video */}
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        onMouseEnter={() => videoRef.current?.play()}
        onMouseLeave={() => videoRef.current?.pause()}
        onClick={() => setIsExpanded(true)}
        style={{ 
          width: '100%', 
          borderRadius: '12px', 
          cursor: 'pointer', 
          border: '1px solid #333',
          transition: 'transform 0.2s ease-in-out'
        }}
      />

      {/* 2. The Expanded "Lightbox" Overlay */}
      {isExpanded && (
        <div 
          onClick={() => setIsExpanded(false)} // Closes when clicking the background
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.4)', // Darkens the background slightly
            backdropFilter: 'blur(12px)', // The blur effect!
            WebkitBackdropFilter: 'blur(12px)', // Safari support
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            cursor: 'zoom-out'
          }}
        >
          {/* Close Button (X) */}
          <button
            onClick={() => setIsExpanded(false)}
            style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              cursor: 'pointer',
              fontSize: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10000,
            }}
          >
            ✕
          </button>

          {/* The Expanded Video */}
          <video
            src={src}
            autoPlay
            controls // Adds pause/play/timeline controls when big
            loop
            playsInline
            onClick={(e) => e.stopPropagation()} // Prevents closing if they click the video itself
            style={{
              width: '100%',
              maxWidth: '1200px', // Prevents it from getting too huge on massive screens
              maxHeight: '85vh',  // Keeps it from overflowing vertically
              borderRadius: '16px',
              boxShadow: '0 24px 48px rgba(0,0,0,0.5)', // Nice drop shadow
              border: '1px solid rgba(255,255,255,0.1)',
              cursor: 'default'
            }}
          />
        </div>
      )}
    </>
  );
}