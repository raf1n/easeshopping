import { upazilaNamesOf } from '@bangladeshi/bangladesh-address';

/**
 * The police thanas inside the big cities, by district. The address package has the upazilas, which lie outside
 * the cities, but only a few of these. Names that are an upazila too are left out.
 */
export const CITY_THANAS: Record<string, string[]> = {
  Dhaka: [
    'Adabor', 'Airport', 'Ashulia', 'Badda', 'Banani', 'Bangshal', 'Bhashantek', 'Cantonment', 'Chawkbazar',
    'Dakshinkhan', 'Darus Salam', 'Demra', 'Dhanmondi', 'Gendaria', 'Gulshan', 'Hatirjheel', 'Hazaribagh', 'Jatrabari',
    'Kadamtali', 'Kafrul', 'Kalabagan', 'Kamrangirchar', 'Khilgaon', 'Khilkhet', 'Kotwali', 'Lalbagh', 'Mirpur',
    'Mohammadpur', 'Motijheel', 'Mugda', 'New Market', 'Pallabi', 'Paltan', 'Ramna', 'Rampura', 'Rupnagar', 'Sabujbagh',
    'Shah Ali', 'Shahbagh', 'Shahjahanpur', 'Sher-e-Bangla Nagar', 'Shyampur', 'Sutrapur', 'Tejgaon',
    'Tejgaon Industrial', 'Turag', 'Uttara East', 'Uttara West', 'Uttarkhan', 'Vatara', 'Wari',
  ],
  Chattogram: [
    'Akbarshah', 'Bakoliya', 'Bandar', 'Bayazid', 'Chandgaon', 'Chawkbazar', 'Double Mooring', 'EPZ', 'Halishahar',
    'Khulshi', 'Kotwali', 'Pahartali', 'Panchlaish', 'Patenga', 'Sadarghat',
  ],
  Khulna: [
    'Aranghata', 'Daulatpur', 'Harintana', 'Khalishpur', 'Khan Jahan Ali', 'Khulna Sadar', 'Labanchara', 'Sonadanga',
  ],
  Rajshahi: [
    'Airport', 'Belpukur', 'Boalia', 'Chandrima', 'Damkura', 'Karnahar', 'Kasiadanga', 'Katakhali', 'Motihar', 'Rajpara',
    'Shah Makhdum',
  ],
  Sylhet: ['Airport', 'Jalalabad', 'Kotwali', 'Moglabazar', 'Shah Poran'],
  Barisal: ['Airport', 'Bandar', 'Kaunia', 'Kotwali'],
  Gazipur: ['Basan', 'Gacha', 'Kashimpur', 'Konabari', 'Pubail', 'Tongi East', 'Tongi West'],
  Rangpur: ['Haragach', 'Hazirhat', 'Kotwali', 'Mahiganj', 'Parshuram', 'Tajhat'],
  Narayanganj: ['Fatullah', 'Siddhirganj'],
};

/** Every thana and upazila of a district, by name. */
export const thanasOf = (district: string): string[] =>
  [...new Set([...upazilaNamesOf(district), ...(CITY_THANAS[district] ?? [])])].sort((a, b) => a.localeCompare(b));
