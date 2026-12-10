/**
 * Schema.org places for the cities Husker Grill Cleaning serves.
 *
 * Each city points at its Wikidata item and its English Wikipedia article
 * so a page about Lincoln, Nebraska is not confused with another Lincoln.
 * QIDs were checked on Wikidata: English label, located in Nebraska (Q1553),
 * English Wikipedia sitelink, and coordinates. Nebraska itself is Q1553.
 * No Iowa places are included.
 */

export type StatePlace = {
  "@type": "State";
  name: "Nebraska";
  sameAs: string[];
};

export type CityPlace = {
  "@type": "City";
  name: string;
  sameAs: string[];
  containedInPlace: StatePlace;
};

type CityRecord = {
  name: string;
  wikidata: string;
  wikipedia: string;
};

const NEBRASKA_SAME_AS = [
  "https://www.wikidata.org/wiki/Q1553",
  "https://en.wikipedia.org/wiki/Nebraska",
] as const;

/** Cities keyed by the name used in areaServed and page copy. */
const CITIES = {
  Omaha: {
    name: "Omaha",
    wikidata: "https://www.wikidata.org/wiki/Q43199",
    wikipedia: "https://en.wikipedia.org/wiki/Omaha,_Nebraska",
  },
  Lincoln: {
    name: "Lincoln",
    wikidata: "https://www.wikidata.org/wiki/Q28260",
    wikipedia: "https://en.wikipedia.org/wiki/Lincoln,_Nebraska",
  },
  Bellevue: {
    name: "Bellevue",
    wikidata: "https://www.wikidata.org/wiki/Q643040",
    wikipedia: "https://en.wikipedia.org/wiki/Bellevue,_Nebraska",
  },
  Papillion: {
    name: "Papillion",
    wikidata: "https://www.wikidata.org/wiki/Q960468",
    wikipedia: "https://en.wikipedia.org/wiki/Papillion,_Nebraska",
  },
  "La Vista": {
    name: "La Vista",
    wikidata: "https://www.wikidata.org/wiki/Q959456",
    wikipedia: "https://en.wikipedia.org/wiki/La_Vista,_Nebraska",
  },
  Elkhorn: {
    name: "Elkhorn",
    wikidata: "https://www.wikidata.org/wiki/Q967547",
    wikipedia: "https://en.wikipedia.org/wiki/Elkhorn,_Omaha,_Nebraska",
  },
  Gretna: {
    name: "Gretna",
    wikidata: "https://www.wikidata.org/wiki/Q954341",
    wikipedia: "https://en.wikipedia.org/wiki/Gretna,_Nebraska",
  },
  Valley: {
    name: "Valley",
    wikidata: "https://www.wikidata.org/wiki/Q964005",
    wikipedia: "https://en.wikipedia.org/wiki/Valley,_Nebraska",
  },
  Ashland: {
    name: "Ashland",
    wikidata: "https://www.wikidata.org/wiki/Q960877",
    wikipedia: "https://en.wikipedia.org/wiki/Ashland,_Nebraska",
  },
  Greenwood: {
    name: "Greenwood",
    wikidata: "https://www.wikidata.org/wiki/Q2079327",
    wikipedia: "https://en.wikipedia.org/wiki/Greenwood,_Nebraska",
  },
  Waverly: {
    name: "Waverly",
    wikidata: "https://www.wikidata.org/wiki/Q965100",
    wikipedia: "https://en.wikipedia.org/wiki/Waverly,_Nebraska",
  },
  Hickman: {
    name: "Hickman",
    wikidata: "https://www.wikidata.org/wiki/Q963980",
    wikipedia: "https://en.wikipedia.org/wiki/Hickman,_Nebraska",
  },
  Roca: {
    name: "Roca",
    wikidata: "https://www.wikidata.org/wiki/Q2052169",
    wikipedia: "https://en.wikipedia.org/wiki/Roca,_Nebraska",
  },
  Raymond: {
    name: "Raymond",
    wikidata: "https://www.wikidata.org/wiki/Q2119039",
    wikipedia: "https://en.wikipedia.org/wiki/Raymond,_Nebraska",
  },
} as const satisfies Record<string, CityRecord>;

export type MappedCityName = keyof typeof CITIES;

const ASHLAND_GREENWOOD = "Ashland-Greenwood";

export function nebraskaPlace(): StatePlace {
  return {
    "@type": "State",
    name: "Nebraska",
    sameAs: [...NEBRASKA_SAME_AS],
  };
}

/** City entity with Wikidata, English Wikipedia, and Nebraska as its state. */
export function cityPlace(name: string): CityPlace {
  const record = CITIES[name as MappedCityName];
  if (!record) {
    throw new Error(
      `No Wikidata mapping for "${name}". Add the Nebraska city in src/lib/places.ts.`,
    );
  }
  return {
    "@type": "City",
    name: record.name,
    sameAs: [record.wikidata, record.wikipedia],
    containedInPlace: nebraskaPlace(),
  };
}

/**
 * The city or cities a location page is about.
 * Ashland and Greenwood share one page but are separate cities.
 */
export function aboutCityPlace(city: string): CityPlace | CityPlace[] {
  if (city === ASHLAND_GREENWOOD) {
    return [cityPlace("Ashland"), cityPlace("Greenwood")];
  }
  return cityPlace(city);
}

/**
 * Cities named in a location page's areaServed: the page city (or cities)
 * plus the metro city when it is a different place.
 */
export function areaServedPlaces(city: string, metro: string): CityPlace[] {
  const names = city === ASHLAND_GREENWOOD ? ["Ashland", "Greenwood"] : [city];
  if (!names.includes(metro)) names.push(metro);
  return names.map((name) => cityPlace(name));
}

/** Omaha and Lincoln, the pair named on combined omaha-lincoln pages. */
export function omahaAndLincolnPlaces(): CityPlace[] {
  return [cityPlace("Omaha"), cityPlace("Lincoln")];
}
