import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Hero 3D Tilt Card
 * Mouse-tracked rotateX / rotateY with spring smoothing, lift, dynamic shine/glare.
 * Strict white/black theme — glare is plain white/gray, no accent colors.
 */
export default function TiltCard({ children, className = "", maxTilt = 12, delay = 0 }) {
  const ref = useRef(null);

  // Raw mouse motion values (-0.5 .. 0.5)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Spring-smoothed rotation
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 250,
    damping: 20,
    mass: 0.4,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 250,
    damping: 20,
    mass: 0.4,
  });

  // Glare position (percent)
  const glareX = useTransform(mx, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(my, [-0.5, 0.5], [0, 100]);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.22), rgba(255,255,255,0) 55%)`
  );

  // Soft shadow that shifts opposite the tilt
  const shadowX = useTransform(mx, [-0.5, 0.5], [14, -14]);
  const shadowY = useTransform(my, [-0.5, 0.5], [14, -14]);
  const boxShadow = useTransform(
    [shadowX, shadowY],
    ([x, y]) => `${x}px ${30 + Math.abs(y)}px 45px rgba(0,0,0,0.18), ${x / 2}px ${y}px 12px rgba(0,0,0,0.10)`
  );

  // Glow opacity follows cursor activity
  const glareOpacity = useTransform(my, [-0.5, 0.5], [0.7, 1]);

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div style={{ perspective: 1200 }} className="w-full relative">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ delay, duration: 0.55, ease: "easeOut" }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          boxShadow,
        }}
        whileHover={{ scale: 1.02, z: 30 }}
        className={`relative ${className}`}
      >
        {/* Moving shine / glare */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
          style={{ background: glareBackground, opacity: glareOpacity }}
        />
        {/* Edge highlight */}
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-10 border border-white/60"
          style={{ opacity: glareOpacity }}
        />
        {children}
      </motion.div>
    </div>
  );
}