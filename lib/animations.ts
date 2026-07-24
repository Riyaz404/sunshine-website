import { Variants } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Framer Motion Variants for common animations
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: 'easeOut',
    },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: {
      delay: i * 0.05,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

export const scaleIn: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

export const slideInLeft: Variants = {
  hidden: { x: -50, opacity: 0 },
  visible: (i: number) => ({
    x: 0,
    opacity: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: 'easeOut',
    },
  }),
};

export const slideInRight: Variants = {
  hidden: { x: 50, opacity: 0 },
  visible: (i: number) => ({
    x: 0,
    opacity: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: 'easeOut',
    },
  }),
};

export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// GSAP scroll trigger animations
export const setupScrollReveal = (element: HTMLElement | null, options: any = {}) => {
  if (!element) return;

  gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 50,
      ...options.from,
    },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'top 50%',
        scrub: false,
        markers: false,
        ...options.scrollTrigger,
      },
      ...options.to,
    }
  );
};

export const setupParallax = (element: HTMLElement | null, speed: number = 0.5) => {
  if (!element) return;

  gsap.to(element, {
    y: (index, target) => {
      return gsap.getProperty(target, 'offsetHeight') as number * speed;
    },
    scrollTrigger: {
      trigger: element,
      scrub: 1,
      markers: false,
    },
    ease: 'none',
  });
};

// Counter animation utilities
export const animateCounter = (
  element: HTMLElement | null,
  targetValue: number,
  duration: number = 2,
  suffix: string = ''
) => {
  if (!element) return;

  const obj = { value: 0 };
  gsap.to(obj, {
    value: targetValue,
    duration,
    ease: 'power1.inOut',
    onUpdate: () => {
      element.textContent = Math.floor(obj.value).toLocaleString() + suffix;
    },
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      once: true,
    },
  });
};

// Tilt effect (client-side mouse tracking)
export const setupTiltEffect = (element: HTMLElement | null) => {
  if (!element) return;

  element.addEventListener('mousemove', (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    gsap.to(element, {
      rotationX: rotateX,
      rotationY: rotateY,
      transformPerspective: 1000,
      duration: 0.5,
      overwrite: 'auto',
    });
  });

  element.addEventListener('mouseleave', () => {
    gsap.to(element, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.5,
      overwrite: 'auto',
    });
  });
};

// Glow effect
export const setupGlowEffect = (element: HTMLElement | null) => {
  if (!element) return;

  element.addEventListener('mousemove', (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    gsap.to(element, {
      '--glow-x': `${x}px`,
      '--glow-y': `${y}px`,
      duration: 0.3,
      overwrite: 'auto',
    } as any);
  });
};

// Staggered text animation
export const animateText = (element: HTMLElement | null) => {
  if (!element) return;

  const text = element.textContent || '';
  element.innerHTML = text
    .split('')
    .map((char) => `<span class="inline-block">${char}</span>`)
    .join('');

  const chars = element.querySelectorAll('span');
  gsap.fromTo(
    chars,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.05,
      duration: 0.6,
      ease: 'back.out',
    }
  );
};

// Magnetic button effect
export const setupMagneticButton = (button: HTMLElement | null) => {
  if (!button) return;

  button.addEventListener('mousemove', (e: MouseEvent) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(button, {
      x: x * 0.2,
      y: y * 0.2,
      duration: 0.3,
      overwrite: 'auto',
    });
  });

  button.addEventListener('mouseleave', () => {
    gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.3,
      overwrite: 'auto',
    });
  });
};

// Gradient animation
export const setupGradientAnimation = (element: HTMLElement | null) => {
  if (!element) return;

  const angle = { value: 0 };
  gsap.to(angle, {
    value: 360,
    duration: 8,
    repeat: -1,
    ease: 'none',
    onUpdate: () => {
      element.style.setProperty(
        '--gradient-angle',
        `${angle.value}deg`
      );
    },
  });
};

// Cleanup function
export const cleanupScrollTriggers = () => {
  ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
};
