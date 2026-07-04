import { motion } from "motion/react";

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Drifting radial glowing spots (GPU accelerated) */}
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -20, 30, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] left-[15%] w-[40vw] h-[40vw] rounded-full bg-radial from-sky-500/8 via-sky-500/2 to-transparent blur-[110px]"
      />
      <motion.div
        animate={{
          x: [0, -40, 20, 0],
          y: [0, 30, -20, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[15%] right-[15%] w-[45vw] h-[45vw] rounded-full bg-radial from-indigo-500/8 via-indigo-500/2 to-transparent blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, 20, -30, 0],
          y: [0, 40, -10, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[40%] right-[25%] w-[30vw] h-[30vw] rounded-full bg-radial from-emerald-500/5 via-emerald-500/1 to-transparent blur-[90px]"
      />

      {/* Elegant minimalist grid pattern */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(14,165,233,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,165,233,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" 
      />

      {/* Floating stardust nodes */}
      <div className="absolute inset-0 opacity-40">
        {[...Array(6)].map((_, i) => {
          const size = Math.random() * 6 + 3;
          return (
            <motion.div
              key={i}
              initial={{
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 80 + 10}%`,
                opacity: Math.random() * 0.4 + 0.1,
              }}
              animate={{
                y: ["100%", "-20%"],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: Math.random() * 12 + 12,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * -10,
              }}
              className="absolute bg-sky-400 dark:bg-sky-300 rounded-full"
              style={{
                width: size,
                height: size,
                filter: "blur(1.5px)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
