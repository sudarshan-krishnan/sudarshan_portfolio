'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

type CursorVariant = 'default' | 'link' | 'text' | 'view' | 'play' | 'hidden';

export function CustomCursor() {
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);
  const isTouchDevice = useRef(false);

  // Dot follows exact mouse position
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Ring lags behind with spring physics
  const ringX = useSpring(cursorX, { damping: 25, stiffness: 300, mass: 0.5 });
  const ringY = useSpring(cursorY, { damping: 25, stiffness: 300, mass: 0.5 });

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      isTouchDevice.current = true;
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Detect hover targets via event delegation
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Walk up the tree looking for cursor hints
      let el: HTMLElement | null = target;
      while (el && el !== document.body) {
        const cursorAttr = el.getAttribute('data-cursor');
        if (cursorAttr) {
          setVariant(cursorAttr as CursorVariant);
          setLabel(el.getAttribute('data-cursor-label') || '');
          return;
        }
        // Auto-detect by tag
        if (el.tagName === 'A' || el.tagName === 'BUTTON' || el.getAttribute('role') === 'button') {
          setVariant('link');
          setLabel('');
          return;
        }
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          setVariant('text');
          setLabel('');
          return;
        }
        el = el.parentElement;
      }
      setVariant('default');
      setLabel('');
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  if (isTouchDevice.current) return null;

  // Variant -> ring size + style
  const ringSize = (() => {
    switch (variant) {
      case 'link': return 48;
      case 'view': return 80;
      case 'play': return 80;
      case 'text': return 4;
      case 'hidden': return 0;
      default: return 32;
    }
  })();

  return (
    <>
      {/* Dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{
          x: cursorX,
          y: cursorY,
          opacity: isVisible && variant !== 'hidden' ? 1 : 0,
        }}
      >
        <div
          className="relative -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone"
          style={{
            width: variant === 'text' ? 2 : 6,
            height: variant === 'text' ? 18 : 6,
            mixBlendMode: 'difference',
          }}
        />
      </motion.div>

      {/* Ring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998]"
        style={{
          x: ringX,
          y: ringY,
          opacity: isVisible && variant !== 'hidden' && variant !== 'text' ? 1 : 0,
        }}
      >
        <motion.div
          className="relative -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet"
          animate={{
            width: ringSize,
            height: ringSize,
            backgroundColor:
              variant === 'view' || variant === 'play'
                ? 'rgba(124, 92, 255, 0.95)'
                : 'rgba(124, 92, 255, 0.05)',
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 250 }}
        >
          <AnimatePresence>
            {label && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 flex items-center justify-center font-mono text-[10px] uppercase tracking-wider text-void"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </>
  );
}
