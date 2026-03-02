export type CountryName = {
  common: string;
  official: string;
};

export type CountryFlags = {
  png?: string;
  svg?: string;
  alt?: string;
};

export type CountrySummary = {
  name: CountryName;
  flags: CountryFlags;
};

export type CountryDetail = CountrySummary & {
  capital?: string[];
  region?: string;
  subregion?: string;
  population?: number;
  languages?: Record<string, string>;
};