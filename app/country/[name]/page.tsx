import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllCountries, getCountryBySlug } from "@/lib/restcountries";
import { toCountrySlug } from "@/lib/slug";
import styles from "./CountryDetail.module.css";

export async function generateStaticParams() {
  const all = await getAllCountries();
  return all.map((c) => ({ name: toCountrySlug(c.name.common) }));
}

type PageProps = {
  params: Promise<{ name: string }>;
};

export default async function CountryPage({ params }: PageProps) {
  const { name } = await params;             
  const country = await getCountryBySlug(name);
  if (!country) notFound();

  const flagSrc = country.flags.svg ?? country.flags.png ?? "";
  const languages = country.languages ? Object.values(country.languages) : [];

  return (
    <div className={styles.page}>
      <Link href="/" className={styles.backButton}>
        ← Volver a la página principal
      </Link>

      <div className={styles.card}>
        <div className={styles.flagWrap}>
          {flagSrc ? (
            <img className={styles.flag} src={flagSrc} alt={country.flags.alt ?? ""} />
          ) : null}
        </div>

        <div className={styles.info}>
          <h2 className={styles.common}>{country.name.common}</h2>
          <p className={styles.official}>{country.name.official}</p>

          <ul className={styles.list}>
            <li><b>Capital:</b> {country.capital?.join(", ") ?? "—"}</li>
            <li><b>Región:</b> {country.region ?? "—"}</li>
            <li><b>Subregión:</b> {country.subregion ?? "—"}</li>
            <li><b>Población:</b> {typeof country.population === "number" ? country.population.toLocaleString("es-ES") : "—"}</li>
            <li><b>Idiomas:</b> {languages.length ? languages.join(", ") : "—"}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}