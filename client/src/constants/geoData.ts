export const WORLD_REGIONS = [
  "North America",
  "Europe",
  "Asia",
  "South America",
  "Oceania",
  "Africa",
  "Middle East"
];

export const REGION_COUNTRY_MAP: Record<string, string[]> = {
  "North America": [
    "United States", "Canada", "Mexico", "Cuba", "Guatemala", "Honduras", "Panama", "Jamaica"
  ],
  "Europe": [
    "United Kingdom", "Germany", "France", "Italy", "Spain", "Netherlands", "Switzerland", "Sweden", 
    "Norway", "Denmark", "Ireland", "Poland", "Austria", "Belgium", "Greece", "Portugal", "Finland"
  ],
  "Asia": [
    "China", "Japan", "India", "South Korea", "Singapore", "Thailand", "Vietnam", "Indonesia", 
    "Malaysia", "Philippines", "Taiwan", "Pakistan", "Bangladesh"
  ],
  "South America": [
    "Brazil", "Argentina", "Chile", "Colombia", "Peru", "Ecuador", "Uruguay", "Venezuela"
  ],
  "Oceania": [
    "Australia", "New Zealand", "Fiji", "Papua New Guinea"
  ],
  "Africa": [
    "Nigeria", "South Africa", "Egypt", "Kenya", "Ethiopia", "Morocco", "Ghana", "Algeria"
  ],
  "Middle East": [
    "Saudi Arabia", "United Arab Emirates", "Israel", "Turkey", "Qatar", "Kuwait", "Jordan"
  ]
};

export const ALL_COUNTRIES = Object.values(REGION_COUNTRY_MAP).flat().sort();
