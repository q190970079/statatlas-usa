// StatAtlas USA — every figure on the site lives here, with its source and
// year. Reference year is 2024 unless stated. Figures are the verified
// numbers from the Census Bureau, BEA, BLS, CDC/NCHS and the U.S. Treasury.
//
// State rows: gdp is 2024 GDP in $ million (BEA), pop is the Census Bureau
// population estimate for July 1, 2025, gdppc is 2024 GDP per capita in $ (BEA).
// The United States totals are kept separately so the table can sort cleanly.

window.STAT_DATA = {
  headline: [
    { label: 'Population', value: '341.8M', sub: '341,784,857 people', src: 'Census Bureau, estimate July 1, 2025' },
    { label: 'GDP (nominal)', value: '$29.30T', sub: '$29,298 billion', src: 'BEA, 2024' },
    { label: 'GDP per capita', value: '$85,810', sub: 'per person, 2024', src: 'BEA, 2024' },
    { label: 'Real GDP growth', value: '2.8%', sub: 'annual, 2024', src: 'BEA, 2024' },
    { label: 'Median household income', value: '$81,604', sub: 'per household', src: 'Census Bureau, ACS 2024' },
    { label: 'Unemployment rate', value: '4.0%', sub: 'annual average', src: 'BLS, 2024' },
    { label: 'CPI inflation', value: '2.9%', sub: 'annual average', src: 'BLS, 2024' },
    { label: 'Persons in poverty', value: '12.1%', sub: 'of the population', src: 'Census Bureau, ACS 2024' },
    { label: 'Per-capita income', value: '$45,256', sub: 'per person', src: 'Census Bureau, ACS 2024' },
    { label: 'Life expectancy', value: '78.4 yrs', sub: 'at birth', src: 'CDC/NCHS, 2023' },
    { label: 'Median age', value: '39.1 yrs', sub: 'of the population', src: 'Census Bureau, 2024' },
    { label: 'Federal debt', value: '$35.5T', sub: 'end of fiscal year', src: 'U.S. Treasury, FY 2024' },
    { label: 'Households', value: '132.7M', sub: 'households', src: 'Census Bureau, ACS 2024' },
  ],

  // Annual trends, 2020-2024 (BEA for GDP growth, BLS for the other two).
  gdpGrowth: [
    { year: 2020, value: -2.2 },
    { year: 2021, value: 5.8 },
    { year: 2022, value: 2.5 },
    { year: 2023, value: 2.9 },
    { year: 2024, value: 2.8 },
  ],
  unemployment: [
    { year: 2020, value: 8.1 },
    { year: 2021, value: 5.4 },
    { year: 2022, value: 3.6 },
    { year: 2023, value: 3.6 },
    { year: 2024, value: 4.0 },
  ],
  cpi: [
    { year: 2020, value: 1.2 },
    { year: 2021, value: 4.7 },
    { year: 2022, value: 8.0 },
    { year: 2023, value: 4.1 },
    { year: 2024, value: 2.9 },
  ],

  // Population by age group, Census Bureau 2024 estimates (shares of population).
  ageGroups: [
    { label: 'Under 18', value: 21.7 },
    { label: 'Ages 18–64', value: 61.0 },
    { label: 'Ages 65 and over', value: 17.3 },
  ],

  totals: { gdp: 29298013, pop: 341784857, gdppc: 85810 },

  states: [
    { code: 'AL', name: 'Alabama', gdp: 325345, pop: 5193088, gdppc: 61846 },
    { code: 'AK', name: 'Alaska', gdp: 71567, pop: 737270, gdppc: 95147 },
    { code: 'AZ', name: 'Arizona', gdp: 570089, pop: 7623818, gdppc: 73203 },
    { code: 'AR', name: 'Arkansas', gdp: 188340, pop: 3114791, gdppc: 60276 },
    { code: 'CA', name: 'California', gdp: 4048108, pop: 39355309, gdppc: 104916 },
    { code: 'CO', name: 'Colorado', gdp: 557633, pop: 6012561, gdppc: 93026 },
    { code: 'CT', name: 'Connecticut', gdp: 356835, pop: 3688496, gdppc: 100235 },
    { code: 'DE', name: 'Delaware', gdp: 110972, pop: 1059952, gdppc: 98055 },
    { code: 'DC', name: 'District of Columbia', gdp: 184298, pop: 693645, gdppc: 263220 },
    { code: 'FL', name: 'Florida', gdp: 1726710, pop: 23462518, gdppc: 73784 },
    { code: 'GA', name: 'Georgia', gdp: 881508, pop: 11302748, gdppc: 78754 },
    { code: 'HI', name: 'Hawaii', gdp: 117627, pop: 1432820, gdppc: 80325 },
    { code: 'ID', name: 'Idaho', gdp: 129018, pop: 2029733, gdppc: 63991 },
    { code: 'IL', name: 'Illinois', gdp: 1148106, pop: 12719141, gdppc: 90449 },
    { code: 'IN', name: 'Indiana', gdp: 519517, pop: 6973333, gdppc: 76004 },
    { code: 'IA', name: 'Iowa', gdp: 265795, pop: 3238387, gdppc: 79631 },
    { code: 'KS', name: 'Kansas', gdp: 230522, pop: 2977220, gdppc: 79513 },
    { code: 'KY', name: 'Kentucky', gdp: 295375, pop: 4606864, gdppc: 64110 },
    { code: 'LA', name: 'Louisiana', gdp: 329173, pop: 4618189, gdppc: 71642 },
    { code: 'ME', name: 'Maine', gdp: 99174, pop: 1414874, gdppc: 69803 },
    { code: 'MD', name: 'Maryland', gdp: 546028, pop: 6265347, gdppc: 87021 },
    { code: 'MA', name: 'Massachusetts', gdp: 778523, pop: 7154084, gdppc: 110561 },
    { code: 'MI', name: 'Michigan', gdp: 702467, pop: 10127884, gdppc: 71083 },
    { code: 'MN', name: 'Minnesota', gdp: 507688, pop: 5830405, gdppc: 86371 },
    { code: 'MS', name: 'Mississippi', gdp: 158192, pop: 2954160, gdppc: 53061 },
    { code: 'MO', name: 'Missouri', gdp: 448714, pop: 6270541, gdppc: 72108 },
    { code: 'MT', name: 'Montana', gdp: 78441, pop: 1144694, gdppc: 66379 },
    { code: 'NE', name: 'Nebraska', gdp: 189243, pop: 2018006, gdppc: 93145 },
    { code: 'NV', name: 'Nevada', gdp: 269011, pop: 3282188, gdppc: 80880 },
    { code: 'NH', name: 'New Hampshire', gdp: 119337, pop: 1415342, gdppc: 85518 },
    { code: 'NJ', name: 'New Jersey', gdp: 846000, pop: 9548215, gdppc: 90272 },
    { code: 'NM', name: 'New Mexico', gdp: 147085, pop: 2125498, gdppc: 66229 },
    { code: 'NY', name: 'New York', gdp: 2322139, pop: 20002427, gdppc: 117332 },
    { code: 'NC', name: 'North Carolina', gdp: 844209, pop: 11197968, gdppc: 75876 },
    { code: 'ND', name: 'North Dakota', gdp: 80058, pop: 799358, gdppc: 95982 },
    { code: 'OH', name: 'Ohio', gdp: 923141, pop: 11900510, gdppc: 78120 },
    { code: 'OK', name: 'Oklahoma', gdp: 263695, pop: 4123288, gdppc: 64719 },
    { code: 'OR', name: 'Oregon', gdp: 330250, pop: 4273586, gdppc: 77916 },
    { code: 'PA', name: 'Pennsylvania', gdp: 1007874, pop: 13059432, gdppc: 78544 },
    { code: 'RI', name: 'Rhode Island', gdp: 80381, pop: 1114521, gdppc: 74594 },
    { code: 'SC', name: 'South Carolina', gdp: 357074, pop: 5570274, gdppc: 63711 },
    { code: 'SD', name: 'South Dakota', gdp: 76796, pop: 935094, gdppc: 80685 },
    { code: 'TN', name: 'Tennessee', gdp: 561201, pop: 7315076, gdppc: 75748 },
    { code: 'TX', name: 'Texas', gdp: 2769766, pop: 31709821, gdppc: 86987 },
    { code: 'UT', name: 'Utah', gdp: 299471, pop: 3538904, gdppc: 86506 },
    { code: 'VT', name: 'Vermont', gdp: 46276, pop: 644663, gdppc: 70131 },
    { code: 'VA', name: 'Virginia', gdp: 761734, pop: 8880107, gdppc: 86747 },
    { code: 'WA', name: 'Washington', gdp: 856014, pop: 8001020, gdppc: 108468 },
    { code: 'WV', name: 'West Virginia', gdp: 106475, pop: 1766147, gdppc: 60783 },
    { code: 'WI', name: 'Wisconsin', gdp: 453299, pop: 5972787, gdppc: 75605 },
    { code: 'WY', name: 'Wyoming', gdp: 51498, pop: 588753, gdppc: 90335 },
  ],
};
