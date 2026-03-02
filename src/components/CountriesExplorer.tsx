"use client";

import { useMemo, useState } from "react";
import type { CountrySummary } from "../types/country";
import CountryCard from "./CountryCard";
import styles from "./CountriesExplorer.module.css";

export default function CountriesExplorer({ countries }: { countries: CountrySummary[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;

    return countries.filter((c) =>
      c.name.common.toLowerCase().includes(q)
    );
  }, [countries, query]);

  return (
    <section className={styles.wrap}>
      <div className={styles.controls}>
        <input
          className={styles.search}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar país por nombre..."
          aria-label="Buscar país por nombre"
        />
        <div className={styles.counter}>
          Mostrando <b>{filtered.length}</b> de <b>{countries.length}</b>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className={styles.empty}>No se han encontrado países con ese nombre.</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map((c) => (
            <CountryCard key={c.name.official} country={c} />
          ))}
        </div>
      )}
    </section>
  );
}