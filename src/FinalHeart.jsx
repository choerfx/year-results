import React from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function FinalHeart({ scrollRef }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll({ container: scrollRef });
  const progress = useTransform(scrollY, [0, 240], [0, 1]);
  const distance = Math.min(window.innerWidth * .45, 220);
  const x = useTransform(progress, t => reduce ? 0 : distance * (.18 * t + .82 * t * t));
  const y = useTransform(progress, t => reduce ? 0 : -95 * t - 105 * t * t);
  const rotate = useTransform(progress, t => reduce ? 0 : 32 * t);
  const opacity = useTransform(progress, [0, .65, 1], reduce ? [1, 1, 1] : [1, 1, 0]);

  return <div className="final-heart" aria-hidden="true">
    <m.svg viewBox="0 0 120 108" style={{ x, y, rotate, opacity }} className="final-heart__art">
      <path d="M60 99C49 89 9 63 9 34C9 10 39 3 60 25C81 3 111 10 111 34C111 63 71 89 60 99Z"
        fill="#c69e5033" stroke="#e5c27b" strokeWidth="2.5"/>
      <path d="M60 90C46 78 17 58 17 35C17 17 39 12 60 34C81 12 103 17 103 35C103 58 74 78 60 90Z"
        fill="none" stroke="#e5c27b" strokeWidth="1.2"/>
      <path d="M25 35C25 23 40 21 51 31M69 31C80 21 95 23 95 35M32 52C40 65 51 74 60 81C69 74 80 65 88 52"
        fill="none" stroke="#e5c27b" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M60 41L63 48L70 51L63 54L60 61L57 54L50 51L57 48Z" fill="#e5c27b"/>
    </m.svg>
  </div>;
}
