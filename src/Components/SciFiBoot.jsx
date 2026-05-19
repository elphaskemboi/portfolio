import React, { useEffect, useRef, useState } from 'react';
import { playSciFiBootSound, unlockBootAudio } from '../utils/scifiBootSound';
import '../styles/scifi-theme.css';

const BOOT_DURATION_MS = 2800;

export default function SciFiBoot({ children }) {
  const [phase, setPhase] = useState('init');
  const soundPlayed = useRef(false);

  const playSound = () => {
    if (soundPlayed.current) return;
    soundPlayed.current = true;
    playSciFiBootSound();
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setPhase('done');
      return undefined;
    }

    document.body.classList.add('boot-lock');

    const startId = requestAnimationFrame(() => {
      setPhase('opening');
      playSound();
    });

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      document.body.classList.remove('boot-lock');
    }, BOOT_DURATION_MS);

    const unlockOnGesture = () => {
      unlockBootAudio();
      playSound();
    };
    window.addEventListener('pointerdown', unlockOnGesture, { once: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true });

    return () => {
      cancelAnimationFrame(startId);
      clearTimeout(doneTimer);
      document.body.classList.remove('boot-lock');
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };
  }, []);

  return (
    <div className={`scifi-boot scifi-boot--${phase}`}>
      {phase !== 'done' && (
        <div className="scifi-boot__stage" aria-hidden="true">
          <div className="scifi-boot__frame" />
          <div className="scifi-boot__core">
            <div className="scifi-boot__ring scifi-boot__ring--1" />
            <div className="scifi-boot__ring scifi-boot__ring--2" />
            <div className="scifi-boot__crosshair" />
            <p className="scifi-boot__label">INTERFACE INITIALIZING</p>
            <div className="scifi-boot__progress">
              <span />
            </div>
          </div>
        </div>
      )}
      <div className="scifi-boot__viewport">{children}</div>
    </div>
  );
}
