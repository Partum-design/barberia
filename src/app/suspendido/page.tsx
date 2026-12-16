import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { sitioSuspendido } from "@/lib/suspension";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Servicio suspendido temporalmente",
  robots: { index: false, follow: false },
};

export default function Suspendido() {
  // Pasada la fecha, quien tenga esta dirección guardada vuelve a la portada.
  if (!sitioSuspendido()) redirect("/");

  return (
    <main
      role="main"
      aria-labelledby="titulo-suspendido"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483647,
        display: "grid",
        placeItems: "center",
        padding: "max(24px, env(safe-area-inset-top)) 24px max(24px, env(safe-area-inset-bottom))",
        background: "var(--bg, #0c0806)",
        color: "#f5ede4",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 480,
          textAlign: "center",
          padding: "40px 28px",
          borderRadius: 20,
          background: "var(--card, #150d08)",
          border: "1px solid var(--line-strong, rgba(247,147,30,0.24))",
        }}
      >
        <div
          aria-hidden
          style={{
            width: 64,
            height: 64,
            margin: "0 auto 20px",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            background: "rgba(247,147,30,0.12)",
            color: "var(--cm-orange, #f7931e)",
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        </div>
        <p
          style={{
            fontFamily: "var(--font-bebas), sans-serif",
            letterSpacing: "0.14em",
            fontSize: 15,
            color: "var(--cm-orange, #f7931e)",
            margin: "0 0 8px",
          }}
        >
          Aviso
        </p>
        <h1
          id="titulo-suspendido"
          style={{
            fontFamily: "var(--font-cm), var(--font-bebas), Impact, sans-serif",
            fontSize: "clamp(30px, 8vw, 40px)",
            lineHeight: 1.05,
            margin: "0 0 16px",
            textTransform: "uppercase",
          }}
        >
          Servicio suspendido temporalmente
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.6, margin: "0 0 12px", opacity: 0.85 }}>
          Por el momento este sitio no está disponible.
        </p>
        <p style={{ fontSize: 16, lineHeight: 1.6, margin: 0, opacity: 0.85 }}>
          Para agendar tu cita o cualquier duda, <strong>comunícate directamente con tu barbero</strong>.
        </p>
      </div>
    </main>
  );
}
