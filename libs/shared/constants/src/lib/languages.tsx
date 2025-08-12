import { countries, languages } from 'countries-list';
import { sortBy, uniqBy } from 'lodash';

export const euLanguages = sortBy(
  uniqBy(
    Object.keys(countries)
      .filter((key) => (countries as any)[key].continent === 'EU')
      .map((key) => ({
        value: (countries as any)[key].languages[0].toUpperCase(),
        label: (languages as any)[(countries as any)[key].languages[0]].name
      })),
    (lang) => lang.label
  ),
  (lang) => lang.label
);
