'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrolling({ children }) {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false });
    const update = (time) => lenis.raf(time * 1000);
    // Advance scroll before GSAP renders the scrubbed timelines.
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(update, false, true);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return children;
}
