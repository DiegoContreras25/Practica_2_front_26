import Link from "next/link";
import styles from "./CountryCard.module.css";
import type { CountrySummary } from "../types/country";
import { toCountrySlug } from "../lib/slug";

export default function CountryCard({ country }: { country: CountrySummary }) {
  const href = `/country/${toCountrySlug(country.name.common)}`;
  const flagSrc = country.flags.svg ?? country.flags.png ?? "";
  const alt = country.flags.alt ?? `Bandera de ${country.name.common}`;

  return (
    <Link href={href} className={styles.card}>
      <div className={styles.flagWrap}>
        {flagSrc ? (

          <img className={styles.flag} src={flagSrc} alt={alt} />
        ) : (
          <div className={styles.flagPlaceholder} aria-hidden="true" />
        )}
      </div>

      <h2 className={styles.name}>{country.name.common}</h2>
    </Link>
  );
}