import CountriesExplorer from "@/components/CountriesExplorer";
import { getAllCountries } from "@/lib/restcountries";

export default async function Home() {
  const countries = await getAllCountries();

  return (
    <>
      <CountriesExplorer countries={countries} />
    </>
  );
}