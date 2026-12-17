"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import OrbitVisual from "./OrbitVisual";

const floatingBadges = [
  { label: "React", color: "#61DAFB", bg: "rgba(97,218,251,0.1)", delay: 0 },
  { label: "Next.js", color: "#E5E5E5", bg: "rgba(255,255,255,0.07)", delay: 0.8 },
  { label: "Spring Boot", color: "#6DB33F", bg: "rgba(109,179,63,0.1)", delay: 1.4 },
  { label: "React Native", color: "#61DAFB", bg: "rgba(97,218,251,0.07)", delay: 2 },
  { label: "n8n / Make", color: "#C084FC", bg: "rgba(192,132,252,0.1)", delay: 0.4 },
  { label: "IA", color: "#A855F7", bg: "rgba(168,85,247,0.1)", delay: 1.2 },
];

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "92vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 100,
        paddingBottom: 60,
      }}
    >
      {/* Background orbs */}
      <div
        className="orb"
        style={{
          width: 700,
          height: 700,
          background: "radial-gradient(circle, rgba(124,58,237,0.14) 0%, transparent 70%)",
          top: "0%",
          right: "-15%",
        }}
      />
      <div
        className="orb"
        style={{
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(76,29,149,0.16) 0%, transparent 70%)",
          bottom: "0%",
          left: "-15%",
        }}
      />

      {/* Grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(245,243,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,243,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          mask: "radial-gradient(ellipse at center, transparent 20%, black 80%)",
          WebkitMask: "radial-gradient(ellipse at center, transparent 20%, black 80%)",
          zIndex: 0,
        }}
      />

      <div
        className="max-w-6xl mx-auto px-6 w-full"
        style={{ position: "relative", zIndex: 1 }}
      >
        <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-8">

          {/* Left: Text content */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-7">

            {/* Available badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="available-badge">
                <span className="available-dot" />
                Disponible para proyectos
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1
                style={{
                  fontSize: "clamp(2.4rem, 6vw, 4.6rem)",
                  fontWeight: 800,
                  lineHeight: 1.06,
                  letterSpacing: "-0.03em",
                  color: "#F5F3FF",
                  margin: 0,
                }}
              >
                Diseñamos lo que{" "}
                <span className="gradient-text-violet">otros aún imaginan</span>
              </h1>
            </motion.div>

            {/* Role badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 20px",
                  background: "rgba(245,243,255,0.03)",
                  border: "1px solid rgba(245,243,255,0.08)",
                  borderRadius: 50,
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  color: "#A79BC9",
                  letterSpacing: "0.02em",
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #7C3AED, #C084FC)",
                    flexShrink: 0,
                  }}
                />
                NEXA WEB — Web, automatización, APIs e IA
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
                color: "#8B7FA8",
                maxWidth: 480,
                lineHeight: 1.7,
                fontWeight: 400,
                margin: 0,
              }}
            >
              Lleva tu negocio al{" "}
              <span style={{ color: "#C4B8E0", fontWeight: 600 }}>
                siguiente nivel
              </span>{" "}
              — sitios rápidos y modernos, automatización con IA e integraciones que hacen crecer tu operación.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}
              className="md:justify-start"
            >
              <Link href="/contacto" className="btn-primary" style={{ textDecoration: "none" }}>
                Iniciar un proyecto
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link href="/proyectos" className="btn-secondary" style={{ textDecoration: "none" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
                Ver proyectos
              </Link>
            </motion.div>

            {/* Tech badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                justifyContent: "center",
                marginTop: 4,
              }}
              className="md:justify-start"
            >
              {floatingBadges.map((badge) => (
                <motion.span
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + badge.delay * 0.15, duration: 0.4 }}
                  style={{
                    padding: "5px 12px",
                    background: badge.bg,
                    border: `1px solid ${badge.color}22`,
                    borderRadius: 8,
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: badge.color,
                    backdropFilter: "blur(10px)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {badge.label}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Right: Orbit visual */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              flexShrink: 0,
              width: "100%",
              maxWidth: 480,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "10%",
                background: "radial-gradient(circle, rgba(124,58,237,0.22) 0%, rgba(76,29,149,0.14) 50%, transparent 80%)",
                filter: "blur(40px)",
                zIndex: 0,
              }}
            />
            <div style={{ position: "relative", zIndex: 1, aspectRatio: "1 / 1" }}>
              <OrbitVisual />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          color: "#5C5277",
          fontSize: "0.7rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          style={{
            width: 20,
            height: 32,
            border: "1.5px solid rgba(245,243,255,0.1)",
            borderRadius: 10,
            display: "flex",
            justifyContent: "center",
            paddingTop: 6,
          }}
        >
          <div
            style={{
              width: 4,
              height: 8,
              background: "linear-gradient(to bottom, #7C3AED, transparent)",
              borderRadius: 2,
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
