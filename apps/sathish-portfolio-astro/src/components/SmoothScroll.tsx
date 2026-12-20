// Lenis smooth scroll + global SplitType text reveal (data-reveal attribute)
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // ── Lenis smooth scroll ──────────────────────────────────────────────────
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.8,
    });

    // Expose Lenis globally so other components can call lenis.scrollTo()
    (window as any).__lenis = lenis;

    // Wire Lenis → GSAP ticker so ScrollTrigger follows smooth scroll position
    const rafCb = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(rafCb);
    gsap.ticker.lagSmoothing(0);

    // ── Global text reveal ───────────────────────────────────────────────────
    // Waits two frames so all client:load React components have hydrated
    let revealCtx: ReturnType<typeof gsap.context> | null = null;

    const initReveal = () => {
      revealCtx = gsap.context(() => {
        // [data-reveal]        → word-by-word slide up
        // [data-reveal="chars"] → char-by-char slide up
        // [data-reveal="lines"] → line-by-line slide up
        document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
          const mode = (el.dataset.reveal || 'words') as 'chars' | 'words' | 'lines';
          const staggerMap = { chars: 0.022, words: 0.065, lines: 0.1 };
          const delayAttr = parseFloat(el.dataset.revealDelay || '0');

          const split = new SplitType(el, {
            types: mode === 'lines' ? 'lines' : `lines,${mode}`,
          } as any);

          const units =
            mode === 'chars'
              ? split.chars
              : mode === 'lines'
              ? split.lines
              : split.words;

          if (!units?.length) return;

          // Clip each line with overflow:hidden so the text slides up "from behind"
          split.lines?.forEach((line) => {
            (line as HTMLElement).style.overflow = 'hidden';
            (line as HTMLElement).style.paddingBottom = '0.12em'; // prevent descender clip
          });

          // If no line wrappers (mode=chars on a single word), wrap the container
          if (!split.lines?.length) {
            el.style.overflow = 'hidden';
          }

          gsap.from(units, {
            y: '115%',
            duration: 0.9,
            delay: delayAttr,
            stagger: staggerMap[mode],
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          });
        });

        // [data-reveal-fade] → simple fade + slide (for cards, images, etc.)
        document.querySelectorAll<HTMLElement>('[data-reveal-fade]').forEach((el) => {
          const dir = el.dataset.revealFade || 'up';
          const delayAttr = parseFloat(el.dataset.revealDelay || '0');
          const from: gsap.TweenVars = { opacity: 0, duration: 0.8, delay: delayAttr, ease: 'power3.out' };
          if (dir === 'up') from.y = 50;
          if (dir === 'left') from.x = -50;
          if (dir === 'right') from.x = 50;

          gsap.from(el, {
            ...from,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });
      });
    };

    // Two-frame delay ensures React islands are hydrated
    requestAnimationFrame(() => requestAnimationFrame(initReveal));

    return () => {
      lenis.destroy();
      gsap.ticker.remove(rafCb);
      revealCtx?.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return null;
}
