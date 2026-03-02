export function toCountrySlug(name: string) {
 
  return encodeURIComponent(name.toLowerCase());
}

export function fromCountrySlug(slug: string) {
  return decodeURIComponent(slug);
}