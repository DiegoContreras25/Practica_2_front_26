"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div style={{ marginTop: 18 }}>
      <p>Ha ocurrido un error cargando el país.</p>
      <button onClick={reset} style={{ padding: "10px 12px", borderRadius: 10 }}>
        Reintentar
      </button>
    </div>
  );
}