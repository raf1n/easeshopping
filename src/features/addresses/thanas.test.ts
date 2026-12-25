import { allDistricts } from '@bangladeshi/bangladesh-address';
import { describe, expect, it } from 'vitest';
import { CITY_THANAS, thanasOf } from './thanas';

describe('thanasOf', () => {
  it('lists the thanas of a city beside the upazilas around it', () => {
    expect(thanasOf('Dhaka')).toEqual(expect.arrayContaining(['Dhanmondi', 'Gulshan', 'Savar', 'Dohar']));
    expect(thanasOf('Chattogram')).toEqual(expect.arrayContaining(['Halishahar', 'Sitakunda']));
  });

  it('lists the upazilas where there are no city thanas', () => {
    expect(thanasOf('Magura')).toHaveLength(4);
  });

  it('is sorted and names every place once', () => {
    for (const district of allDistricts()) {
      const names = thanasOf(district);
      expect(names).toEqual([...new Set(names)].sort((a, b) => a.localeCompare(b)));
    }
  });

  it('spells every district with city thanas like the address package', () => {
    expect(allDistricts()).toEqual(expect.arrayContaining(Object.keys(CITY_THANAS)));
  });
});
