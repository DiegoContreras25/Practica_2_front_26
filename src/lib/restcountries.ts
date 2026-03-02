import type { CountryDetail, CountrySummary } from "../types/country";
import { fromCountrySlug } from "./slug";

const BASE = "https://restcountries.com/v3.1";

export async function getAllCountries(): Promise<CountrySummary[]> {

  const url = `${BASE}/all?fields=name,flags`;
  const res = await fetch(url, { next: { revalidate: 60 * 60 * 24 } }); // 1 día

  if (!res.ok) throw new Error("No se pudo cargar la lista de países");
  return res.json();
}

export async function getCountryBySlug(slug: string): Promise<CountryDetail | null> {
  const query = fromCountrySlug(slug); 

  const fields = [
    "name",
    "flags",
    "capital",
    "region",
    "subregion",
    "population",
    "languages",
  ].join(",");

  const url = `${BASE}/name/${encodeURIComponent(query)}?fields=${fields}`;
  const res = await fetch(url, { next: { revalidate: 60 * 60 * 24 } });

  if (!res.ok) return null;

  const data: CountryDetail[] = await res.json();

  
  const exact = data.find(
    (c) => c.name?.common?.toLowerCase() === query.toLowerCase()
  );

  return exact ?? data[0] ?? null;
}