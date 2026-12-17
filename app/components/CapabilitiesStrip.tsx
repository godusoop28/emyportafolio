"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const strip = [
  { label: "Web", icon: <path d="M12 2l9 4.5v11L12 22l-9-4.5v-11L12 2z" /> },
  { label: "APIs", icon: <path d="M8 3l-5 9 5 9M16 3l5 9-5 9" strokeLinecap="round" strokeLinejoin="round" /> },
  { label: "Código", icon: <path d="M9 6L3 12l6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /> },
  { label: "Datos", icon: <path d="M4 6c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3zM4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" /> },
  { label: "Automatización", icon: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" strokeLinecap="round" /></> },
  { label: "Integraciones", icon: <><circle cx="6" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="M8.1 8.1l7.8 7.8" strokeLinecap="round" /></> },
  { label: "IA", icon: <path d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6L12 2z" /> },
];

const capabilities = [
  {
    title: "Desarrollo Web",
    description: "Sitios y plataformas a medida, rápidos, responsivos y con SEO desde el diseño.",
    href: "/servicios",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18" />
        <circle cx="6" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Automatización",
    description: "Flujos con Make, n8n y ManyChat que conectan WhatsApp y CRMs sin trabajo manual.",
    href: "/servicios",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="3.2" />
        <path d="M12 2.5v2.4M12 19.1v2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Integraciones API",
    description: "Pipelines que ingieren, transforman y sincronizan datos entre CRMs y sistemas externos.",
    href: "/sobre-mi",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="7" cy="7" r="3.4" />
        <circle cx="17" cy="17" r="3.4" />
        <path d="M9.4 9.4l5.2 5.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Inteligencia Artificial",
    description: "Agentes y asistentes de IA que califican leads, responden y dan seguimiento 24/7.",
    href: "/proyectos",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3l2.2 6.6L21 12l-6.8 2.4L12 21l-2.2-6.6L3 12l6.8-2.4L12 3z" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function CapabilitiesStrip() {
  return (
    <section style={{ padding: "0 0 100px", position: "relative", zIndex: 1 }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Icon strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 24,
            padding: "22px 8px",
            borderTop: "1px solid rgba(245,243,255,0.07)",
            borderBottom: "1px solid rgba(245,243,255,0.07)",
            marginBottom: 40,
          }}
        >
          {strip.map((item) => (
            <div
              key={item.label}
              style={{ display: "flex", alignItems: "center", gap: 8, color: "#635A7D" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                {item.icon}
              </svg>
              <span
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
                className="hidden sm:inline"
              >
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* 4 capability cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 18,
          }}
        >
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={cap.href}
                className="glass-card glass-card-hover"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  borderRadius: 18,
                  padding: "26px 22px",
                  textDecoration: "none",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "10%",
                    right: "10%",
                    height: 1,
                    background: "linear-gradient(to right, transparent, rgba(192,132,252,0.5), transparent)",
                  }}
                />
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: "rgba(124,58,237,0.1)",
                    border: "1px solid rgba(124,58,237,0.28)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#C084FC",
                    marginBottom: 16,
                    boxShadow: "0 0 22px rgba(124,58,237,0.15)",
                  }}
                >
                  {cap.icon}
                </div>
                <h3
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    color: "#F5F3FF",
                    letterSpacing: "-0.01em",
                    margin: "0 0 8px",
                    textAlign: "center",
                  }}
                >
                  {cap.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "#A79BC9",
                    lineHeight: 1.6,
                    margin: 0,
                    textAlign: "center",
                  }}
                >
                  {cap.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
