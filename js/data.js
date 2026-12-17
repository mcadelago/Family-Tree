(function (global) {
  'use strict';

  var NS = (global.CadelagoTree = global.CadelagoTree || {});

  var WORLD = {
    width: 5200,
    height: 3500,
    margin: 140
  };

  var ERAS = [
    {
      id: 'era-horizon',
      tier: 1,
      y: 790,
      bandTop: 650,
      bandBottom: 1020,
      roman: 'I',
      title: 'The Old-World Horizon',
      subtitle: 'Liguria · Emilia-Romagna · Toscana · Calabria',
      years: '1171 – c. 1915'
    },
    {
      id: 'era-pioneers',
      tier: 2,
      y: 1300,
      bandTop: 1060,
      bandBottom: 1560,
      roman: 'II',
      title: 'Italian Pioneers in California',
      subtitle: 'Perkins · North Beach · Potrero Hill',
      years: 'c. 1896 – 1972'
    },
    {
      id: 'era-sf-gen',
      tier: 3,
      y: 1830,
      bandTop: 1600,
      bandBottom: 2090,
      roman: 'III',
      title: 'The San Francisco Generation',
      subtitle: 'Potrero · Portola · Rossi Ave · Colma',
      years: '1917 – 2026'
    },
    {
      id: 'era-napa-gen',
      tier: 4,
      y: 2350,
      bandTop: 2130,
      bandBottom: 2590,
      roman: 'IV',
      title: 'San Francisco to Napa Valley',
      subtitle: 'Music · Journalism · Public Service',
      years: 'c. 1945 – Present'
    },
    {
      id: 'era-proband',
      tier: 5,
      y: 2830,
      bandTop: 2630,
      bandBottom: 3030,
      roman: 'V',
      title: "Michael's Generation",
      subtitle: 'Napa · San Francisco · Sacramento Valley',
      years: 'Contemporary'
    },
    {
      id: 'era-future',
      tier: 6,
      y: 3210,
      bandTop: 3060,
      bandBottom: 3340,
      roman: 'VI',
      title: 'The Next Leaf on the Vine',
      subtitle: 'Great-Grandchildren of Harry & Helen',
      years: 'Present'
    }
  ];

  var PEOPLE = [
    /* =====================================================================
       TIER 1 — OLD-WORLD ARCHIVAL HORIZON (y = 790)
       ===================================================================== */
    {
      id: 'house-marota',
      isHouse: true,
      name: 'House of Marota',
      shortTitle: 'House of Marota',
      maidenName: '',
      nicknames: ['Calabrian Roots'],
      role: 'Ancestral Origin · Marota Lineage',
      generation: -4,
      x: 770,
      y: 790,
      w: 340,
      h: 148,
      birthDate: '19th Century – Early 20th c.',
      birthPlace: 'Calabria, Southern Italy',
      deathDate: '',
      deathPlace: 'North Beach & Russian Hill, San Francisco',
      occupations: ['Immigrant Pioneers', 'San Francisco Trades'],
      addresses: ['Kearny & Green Sts, North Beach, SF', '2035 Larkin St, Russian Hill, SF'],
      lineageGroup: 'horizon-italy',
      isDirectLine: false,
      confidence: 'surname-heritage',
      cardDates: '19th – 20th c. · Calabria → SF',
      cardPlace: 'Calabria, Italy',
      cardDetail: 'Calabrian grandparents of Cecilia Marota Cadelago',
      bio: 'The Marota branch connected to the Cadelago family traces its Italian roots to Calabria. In her 2026 obituary, Cecilia Marota Cadelago recalled growing up in a bustling, multi-generational Italian-American household on Larkin Street in San Francisco alongside her beloved mother and Calabrian grandparents. Her parents, Ferdinando and Theresa Marota, first settled at Kearny and Green Streets in North Beach before establishing the longtime Marota family home at 2035 Larkin Street.',
      stories: [
        'Cecilia remembered an era when three generations filled the flat on Larkin Street and Italian hospitality anchored every Sunday table.',
        'Her brother Nicholas V. Marota was born right in the heart of North Beach at Kearny and Green in January 1923.'
      ],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Cecilia Marota Cadelago Obituary (2026)',
          detail: 'Explicitly cites her upbringing with her mother and "Calabrasi grandparents" and the large family flat on Larkin Street.'
        },
        {
          label: 'Dignity Memorial — Nicholas V. Marota Obituary (2018)',
          detail: 'Confirms birth at Kearny & Green Streets in North Beach to Ferdinando and Theresa Marota.'
        }
      ],
      researchLeads: [
        'Search 1920 & 1930 U.S. Federal Censuses for Ferdinando/Fred Marota on Larkin or Green Streets to identify the exact Calabrian comune.',
        'Check San Francisco passenger arrival manifests and WWII draft registrations for Ferdinando Marota.'
      ],
      parents: [],
      spouses: [],
      children: ['fernando-marota', 'theresa-marota'],
      siblings: []
    },
    {
      id: 'house-cadelago',
      isHouse: true,
      name: 'House of Cadelago',
      shortTitle: 'House of Cadelago',
      maidenName: '',
      nicknames: ['Cà del Lago', 'Ligurian Line'],
      role: 'Patrilineal Ancestral Horizon',
      generation: -4,
      x: 1920,
      y: 790,
      w: 340,
      h: 148,
      birthDate: 'Documented by 1747',
      birthPlace: 'Genova & Levanto (Lizza), Liguria, Italy',
      deathDate: '',
      deathPlace: 'Liguria → California & Argentina',
      occupations: ['Genoese Burghers & Writers', 'Ligurian Villagers', 'Resistance Partisans'],
      addresses: ['Prè Quarter, Genova (1798)', 'Lizza & Groppo di Levanto', 'Cimitero di Staglieno, Genova (1892)'],
      lineageGroup: 'horizon-italy',
      isDirectLine: true,
      confidence: 'surname-heritage',
      cardDates: '1747 – 1945 · Genova & Levanto',
      cardPlace: 'Liguria, Italy',
      cardDetail: 'Cà del Lago · Rare Ligurian surname',
      bio: 'Cadelago is an exceptionally rare Northern Italian toponymic surname—derived from "Cà del Lago" ("House of the Lake")—with its historic heartland tightly concentrated in Liguria between the Maritime Republic of Genoa and the eastern Riviera town of Levanto (notably the hillside hamlet of Lizza). Archival registries confirm the family in Genoa by the mid-1700s, including Francesco Cadelago and his daughter Maria Cadelago (born c. 1747 in Genoa, who married Giovanni Battista Peluffo c. 1765). In 1798, Franco Cadelago appears in the Catasto (land registry) of the Democratic Ligurian Republic in the Prè district of Genoa. In 1843, Dottore Francesco Cadelago published the tragic dramas "Lucrezia e Atreo" and the verse "Angiolina." In 1892, Giuseppe Cadelago commissioned a monument for Carlo Cadelago at Genoa\'s famed Monumental Cemetery of Staglieno. In Levanto, partisan hero Manrico Cadelago (born April 15, 1915 in Lizza; killed April 15, 1945 near Pontremoli) earned the Bronze Medal of Military Valor.',
      stories: [
        'Cognomix distribution maps confirm Liguria remains the primary historic epicenter of the Cadelago surname in Italy, with only a handful of families carrying the name worldwide—making California and Argentine diaspora branches closely clustered around a shared Ligurian origin.',
        'At Genoa\'s Monumental Cemetery of Staglieno (1892) and in Levanto\'s Giardini Manrico Cadelago, the surname endures in civic marble and stone.'
      ],
      sources: [
        {
          label: 'FamilySearch Historical Records — Genova, Liguria',
          detail: 'Indexes Maria Cadelago (b. c. 1747, Genova), daughter of Francesco Cadelago, m. Giovanni Battista Peluffo c. 1765.'
        },
        {
          label: 'Comune di Genova — Catasto della Repubblica Ligure (1798)',
          detail: 'Records Franco Cadelago residing/holding property in the Prè quarter of Genoa.'
        },
        {
          label: 'Internet Archive (lucreziaeatreot00cadegoog, 1843)',
          detail: 'Lucrezia e Atreo: tragedie del dottore Francesco Cadelago; Angiolina: carme (published 1843).'
        },
        {
          label: 'Memorie Digitali Liguri — Cimitero di Staglieno (1892)',
          detail: 'Archival monument design commissioned by Giuseppe Cadelago for Carlo Cadelago.'
        },
        {
          label: 'Istituto Storico della Resistenza (ISR La Spezia)',
          detail: 'Biography of Manrico Cadelago (1915–1945), born in Lizza, Levanto; Bronze Medal of Military Valor.'
        }
      ],
      researchLeads: [
        'Pull Alberto B. Cadelago\'s WWI/WWII U.S. Draft Registration Card and NARA California Naturalization Petition to confirm his exact birth comune (Genova, Levanto, or nearby Liguria) and arrival ship.',
        'Search FamilySearch "California, San Mateo County, Colma, Italian Cemetery Records, 1899–2011" for Alberto B. & Jennie Cadelago.',
        'Browse Archivio di Stato di Genova & La Spezia civil records (1866–1910) and Portale Antenati once interactive access is opened.'
      ],
      parents: [],
      spouses: [],
      children: ['alberto-cadelago'],
      siblings: []
    },
    {
      id: 'house-deri',
      isHouse: true,
      name: 'House of Deri',
      shortTitle: 'House of Deri',
      maidenName: '',
      nicknames: ['Gli Deri', 'Desiderio'],
      role: 'Ancestral Origin · Deri Lineage',
      generation: -4,
      x: 2580,
      y: 790,
      w: 340,
      h: 148,
      birthDate: 'Attested 13th Century+',
      birthPlace: 'Tuscany (Florence, Pisa, Lucca) → Liguria',
      deathDate: '',
      deathPlace: 'Northern Italy → California',
      occupations: ['Tuscan Merchants & Notables', 'Poets', 'Maritime Traders'],
      addresses: ['Florence & Siena (13th c.+)', 'Lucca (18th c.)', 'Pisa & Ligurian Coast'],
      lineageGroup: 'horizon-italy',
      isDirectLine: true,
      confidence: 'surname-heritage',
      cardDates: '13th c.+ · Tuscany & Liguria',
      cardPlace: 'Tuscany → Liguria',
      cardDetail: 'Tuscan patronymic from Derio / Desiderio',
      bio: 'The surname Deri is an ancient Central-Northern Italian patronymic rooted primarily in Tuscany (Florence, Pisa, Lucca, and Siena) with historical coastal spillover into neighboring Liguria. In medieval Italian naming conventions, the "-i" ending denoted the genitive plural ("the sons/family of Dero or Derio")—a shortened hypocoristic form of Desiderio (from the Latin Desiderius, "the desired one") or compressed noble prefixes ("De\'"). Archives record Deri families in Florence and Siena as early as the 13th century, including late-15th-century poet Matteo Deri and 18th-century Lucca merchant households.',
      stories: [
        'Maritime commerce between Pisa, Lucca, and Genoa carried Tuscan families northward along the Riviera di Levante into Liguria, where Jennie Deri\'s path likely intersected with Alberto Cadelago\'s.',
        'California\'s Sacramento Valley—particularly Folsom, Perkins, and Stockton—hosted tight-knit Tuscan and Ligurian agricultural communities in the 1910s.'
      ],
      sources: [
        {
          label: 'Italian Onomastic & Archival Surveys (NameCensus / IAGI / Ministero della Cultura)',
          detail: 'Documents medieval Tuscan origins in Florence and Siena (13th c.), Lucca merchants (18th c.), and distribution across Pisa, Pistoia, and Liguria.'
        },
        {
          label: 'Tulocay Cemetery Obituary — Virginia Garibaldi (2013)',
          detail: 'Confirms Jennie Deri and Albert Cadelago were both Italian immigrants living in Perkins, CA by 1917.'
        }
      ],
      researchLeads: [
        'Search 1920 & 1930 U.S. Census records for Alberto & Jennie (Deri) Cadelago to recover Jennie\'s birth year, arrival year, and native province in Italy.',
        'Cross-check Sacramento County marriage indexes (c. 1910–1916) for Albert Cadelago and Jennie Deri.'
      ],
      parents: [],
      spouses: [],
      children: ['jennie-deri'],
      siblings: []
    },
    {
      id: 'house-granelli',
      isHouse: true,
      name: 'House of Granelli',
      shortTitle: 'House of Granelli',
      maidenName: '',
      nicknames: ['Granellus', 'Val di Taro'],
      role: 'Ancestral Origin · Granelli Lineage',
      generation: -4,
      x: 3240,
      y: 790,
      w: 340,
      h: 148,
      birthDate: 'Attested 1171 / Parish 1613+',
      birthPlace: 'Bedonia & Val di Taro, Parma, Emilia-Romagna',
      deathDate: '',
      deathPlace: 'Apennines → Potrero Hill, SF',
      occupations: ['Grain Merchants & Millers', 'Apennine Farmers', 'Emigrants to California'],
      addresses: ['Verona (1171) & Modena (1190)', 'Parishes of Sant\'Antonino, Alpe, Tasola & Montarsiccio, Bedonia'],
      lineageGroup: 'horizon-italy',
      isDirectLine: true,
      confidence: 'surname-heritage',
      cardDates: '1171 / 1613+ · Bedonia, Parma',
      cardPlace: 'Bedonia, Emilia-Romagna',
      cardDetail: 'Val di Taro parish archives & grain etymology',
      bio: 'The Granelli surname is deeply rooted in Northern Italy across the Parma and Piacenza Apennines, Lombardy, and neighboring Liguria. Etymologically derived from Latin granum ("grain" or "seed") with the diminutive/patronymic suffix "-elli," it denoted either grain merchants/millers or descendants of a medieval forebear named Granellus—attested in Verona as early as 1171 and Modena in 1190. In the upper Taro River valley around Bedonia, Parma (from which Giuseppe Granelli emigrated), FamilySearch preserves ecclesiastical records for Sant\'Antonino parish back to 1613 and Alpe (Santa Maria Assunta) to 1743, alongside neighboring hamlets Tasola, Montarsiccio, Porcigatone, and Tornolo.',
      stories: [
        'Bedonia sits astride the historic Apennine passes linking Parma to the Ligurian coast and Genoa—explaining how mountain families from Bedonia forged enduring marriages and neighborhoods with Ligurian families in San Francisco\'s Potrero District.',
        'At least half a dozen Granelli branches from the Parma Apennines settled in San Francisco by the 1920s–1950s.'
      ],
      sources: [
        {
          label: 'FamilySearch Catalog — Italy, Parma, Bedonia',
          detail: 'Holdings include Sant\'Antonino church records (1613–1916), Alpe church records (1743–1941), and Stato Civile civil registration (1806–1910).'
        },
        {
          label: 'Italian Genealogical & Onomastic Records (Verona 1171 / Modena 1190)',
          detail: 'Traces medieval personal name Granellus and Upper Taro Valley clusters in Bedonia, Tornolo, and Porcigatone.'
        },
        {
          label: 'Geneanet Tree (vchiesa / Vitt Chiesa)',
          detail: 'Links Giuseppe Granelli directly to Bedonia, Province of Parma, Italy.'
        }
      ],
      researchLeads: [
        'Inspect the Bedonia civil registries (Stato Civile, 1806–1910) on FamilySearch for the 1896 birth act of Giuseppe Granelli to reveal his parents\' and four grandparents\' names.',
        'Access the full vchiesa tree on Geneanet to trace Giuseppe Granelli\'s Bedonia ancestors back through the 1700s.'
      ],
      parents: [],
      spouses: [],
      children: ['giuseppe-granelli'],
      siblings: []
    },
    {
      id: 'house-bonardi',
      isHouse: true,
      name: 'House of Bonardi',
      shortTitle: 'House of Bonardi',
      maidenName: '',
      nicknames: ['Bonardo', 'Bedonia Chain Migration'],
      role: 'Ancestral Origin · Bonardi Lineage',
      generation: -4,
      x: 3860,
      y: 790,
      w: 340,
      h: 148,
      birthDate: 'Medieval Roots – 1900',
      birthPlace: 'Bedonia (Parma) & Lombardy, Italy',
      deathDate: '',
      deathPlace: 'Bedonia → San Francisco',
      occupations: ['Apennine Families', 'Bay Area Chain Pioneers'],
      addresses: ['Bedonia, Val di Taro, Parma', 'Potrero & Mission Districts, SF'],
      lineageGroup: 'horizon-italy',
      isDirectLine: true,
      confidence: 'surname-heritage',
      cardDates: 'Medieval – 1900 · Bedonia',
      cardPlace: 'Bedonia & Lombardy',
      cardDetail: 'Bonardo ("Good & Brave") · Bedonia → SF',
      bio: 'Bonardi is a classic Northern Italian patronymic reflecting the early-medieval fusion of Latin and Lombard cultures in the Po Valley and Northern Apennines: it derives from the personal name Bonardo, uniting Italian buono ("good") with Germanic hard ("brave, hardy, strong"). Concentrated historically in Lombardy and Piedmont and established in the mountain valleys of Parma, the Bonardi family of Bedonia participated in remarkable transatlantic chain migration to San Francisco—captured in Bedoniese local histories (such as Esvaso.it) describing sister Albina calling relatives over from Bedonia because "here there is plenty of work, and Italian craftsmanship is prized."',
      stories: [
        'Local Bedonia chronicles recount how the Bonardi sisters settled permanently in California, married, and raised families while keeping memories alive through photographs and letters mailed back to the Apennines.'
      ],
      sources: [
        {
          label: 'Geneanet Tree (vchiesa / Vitt Chiesa)',
          detail: 'Records Clementina Albina Bonardi in Bedonia, Parma, Italy, married to Giuseppe Granelli.'
        },
        {
          label: 'Esvaso.it — "Io sono quella del puntino" (Bedonia Emigration Chronicle)',
          detail: 'Documents the Bonardi family\'s 20th-century chain migration from Bedonia to San Francisco.'
        },
        {
          label: 'Italian Surname Etymology Dictionaries',
          detail: 'Confirms derivation from medieval Germanic-Latin compound personal name Bonardo (buono + hard).'
        }
      ],
      researchLeads: [
        'Pull Clementina Albina Bonardi\'s c. 1896 birth record in Bedonia Stato Civile on FamilySearch to uncover her Bonardi parents and maternal line.',
        'Check New York / Ellis Island passenger lists for Clementina Albina Bonardi arriving c. 1913–1925.'
      ],
      parents: [],
      spouses: [],
      children: ['albina-bonardi'],
      siblings: []
    },

    /* =====================================================================
       TIER 2 — THE ITALIAN IMMIGRANT GENERATION (y = 1300)
       ===================================================================== */
    {
      id: 'fernando-marota',
      name: 'Ferdinando "Fernando / Fred" C. Marota',
      shortTitle: 'Ferdinando Marota',
      maidenName: '',
      nicknames: ['Fernando', 'Fred'],
      role: 'Uncle-in-Law Patriarch (Marota Line)',
      generation: -3,
      x: 580,
      y: 1300,
      w: 260,
      h: 130,
      birthDate: 'Late 19th Century',
      birthPlace: 'Italy (Calabrian family roots)',
      deathDate: 'Post-1963',
      deathPlace: 'San Francisco, California',
      occupations: ['Co-Proprietor, Marota & Silvestri Shoe Shiners (44 & 48 Leidesdorff St, SF)'],
      addresses: ['Kearny & Green Sts, North Beach, SF (1923)', '2035 Larkin St, Russian Hill, SF (1940–1963)'],
      lineageGroup: 'collateral-marota',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'fl. 1920 – 1963 · SF',
      cardPlace: 'North Beach & 2035 Larkin St',
      cardDetail: 'Partner, Marota & Silvestri · Father of Cecilia',
      bio: 'Ferdinando (often recorded as Fernando or Fred C.) Marota and his wife Theresa established their family in San Francisco\'s North Beach neighborhood—living near Kearny and Green Streets in 1923—before moving to 2035 Larkin Street on Russian Hill. For decades (verified in Polk\'s San Francisco City Directories from 1935 through 1963), he was co-proprietor of "Marota & Silvestri" with Saml Silvestri at 48 and 44 Leidesdorff Street in downtown San Francisco.',
      stories: [
        'Polk\'s 1940, 1942, 1955, and 1963 San Francisco City Directories trace Ferdinando\'s multi-decade constancy at 44 Leidesdorff Street and 2035 Larkin Street, where two of his sons (Salvatore and Nicholas) and daughter Cecilia launched their lives.'
      ],
      sources: [
        {
          label: 'Polk\'s Crocker-Langley San Francisco City Directories (1935, 1940, 1942, 1955, 1963)',
          detail: 'Lists Fred / Fred C. (Theresa) Marota, shoe shiner (Marota & Silvestri), 44–48 Leidesdorff St, residence 2035 Larkin St.'
        },
        {
          label: 'Dignity Memorial — Nicholas V. Marota Obituary (2018)',
          detail: 'Names parents Ferdinando and Theresa Marota of North Beach (Kearny & Green).'
        }
      ],
      researchLeads: [
        'Check 1920–1950 U.S. Federal Censuses for 2035 Larkin St and Kearny/Green to find Ferdinando\'s exact birth year and Italian birthplace.'
      ],
      parents: ['house-marota'],
      spouses: ['theresa-marota'],
      children: ['fred-marota-jr', 'sal-marota', 'nick-marota', 'cecilia-marota'],
      siblings: []
    },
    {
      id: 'theresa-marota',
      name: 'Theresa Marota',
      shortTitle: 'Theresa Marota',
      maidenName: '',
      nicknames: [],
      role: 'Matriarch of 2035 Larkin St (Marota Line)',
      generation: -3,
      x: 960,
      y: 1300,
      w: 260,
      h: 130,
      birthDate: 'Late 19th / Early 20th c.',
      birthPlace: 'Italian-Calabrian Heritage',
      deathDate: '20th Century',
      deathPlace: 'San Francisco, California',
      occupations: ['Matriarch of the Larkin Street Household'],
      addresses: ['Kearny & Green Sts, North Beach, SF', '2035 Larkin St, Russian Hill, SF'],
      lineageGroup: 'collateral-marota',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'fl. 1920 – 1963+ · SF',
      cardPlace: '2035 Larkin St, San Francisco',
      cardDetail: 'Mother of Cecilia, Nick, Sal & Fred',
      bio: 'Theresa Marota was the wife of Ferdinando ("Fred") Marota and mother of Cecilia, Nicholas V., Salvatore F., and Fred Marota. Together with her husband, she anchored the multi-generational Italian-American home at 2035 Larkin Street in San Francisco—commemorated decades later in property records under the "Cecelia M. Cadelago and Theresa M. Marota Trust."',
      stories: [
        'When daughter Cecilia reached 106 years of age in 2026, her obituary fondly remembered the packed family flat on Larkin Street led by her mother and Calabrian grandparents.'
      ],
      sources: [
        {
          label: 'Polk\'s San Francisco City Directories (1935–1963)',
          detail: 'Listed alongside husband Fred Marota at 2035 Larkin St.'
        },
        {
          label: 'San Francisco Property Records & Nicholas V. Marota Obituary (2018)',
          detail: 'Confirms Theresa Marota as mother and co-namesake of the Cecelia M. Cadelago & Theresa M. Marota Trust for 2035 Larkin St.'
        }
      ],
      researchLeads: [
        'Locate Theresa Marota\'s maiden surname via California birth/marriage indices for Cecilia (May 16, 1920) or Nicholas (Jan 19, 1923).'
      ],
      parents: ['house-marota'],
      spouses: ['fernando-marota'],
      children: ['fred-marota-jr', 'sal-marota', 'nick-marota', 'cecilia-marota'],
      siblings: []
    },
    {
      id: 'alberto-cadelago',
      name: 'Alberto B. "Albert" Cadelago',
      shortTitle: 'Alberto B. Cadelago',
      maidenName: '',
      nicknames: ['Albert', 'Albt B.'],
      role: 'Paternal Great-Grandfather',
      generation: -3,
      x: 2090,
      y: 1300,
      w: 280,
      h: 136,
      birthDate: 'Late 19th Century (pre-1897 est.)',
      birthPlace: 'Italy (Liguria region origin)',
      deathDate: 'Post-1942',
      deathPlace: 'California',
      occupations: [
        'Laborer (1930, 1931, 1935 SF Directories)',
        'Watchman (1936–1942 SF Directories)',
        'Watchman, Fruit Industries (1939 SF Directory)'
      ],
      addresses: [
        'Perkins, Sacramento County, CA (1917)',
        '930 Texas St, Potrero Hill, San Francisco (1930–1942+)'
      ],
      lineageGroup: 'direct-cadelago',
      isDirectLine: true,
      confidence: 'verified-primary',
      cardDates: 'fl. 1917 – 1942+ · Italy → CA',
      cardPlace: 'Perkins → 930 Texas St, SF',
      cardDetail: 'Watchman · Father of Harry A., Ernie, Virginia & Angelo',
      bio: 'Alberto B. ("Albert") Cadelago is Michael\'s earliest individually documented Cadelago ancestor in California. An Italian immigrant married to fellow Italian immigrant Jennie Deri, Alberto first appears in family records in Perkins, California (a rural agricultural community near Folsom and Sacramento), where their eldest daughter Virginia was born in January 1917. Sometime between 1923 and 1930 (not yet listed in 1920 or 1923 directories), the family relocated to San Francisco\'s Potrero Hill, settling permanently at 930 Texas Street. Across Polk\'s San Francisco City Directories from 1930 through 1942, Alberto worked first as a laborer and later as a watchman—specifically recorded in 1939 as a watchman for Fruit Industries.',
      stories: [
        'The 1939 Potrero Hill Fire Rescue (Oakland Tribune, Feb 1939): During an early-morning residential fire at 930 Texas Street, the family dog\'s frantic barking woke 13-year-old Harry Cadelago, who roused his father Alberto. Together, father and son alerted the neighboring Valverdi family and nearby tenants in the endangered flats, preventing tragedy.'
      ],
      sources: [
        {
          label: 'Tulocay Cemetery Obituary — Virginia Garibaldi (2013)',
          detail: 'Confirms Virginia was born Jan 25, 1917 in Perkins, CA, "the first child of Italian immigrants Albert Cadelago and Jennie Deri," moving as a young girl to San Francisco.'
        },
        {
          label: 'Polk\'s Crocker-Langley San Francisco City Directories (1930, 1931, 1935, 1936, 1939, 1940, 1942)',
          detail: '1930: "Cadelago Albt (Jennie) lab h930 Texas" | 1935: "Cadelago Alberto (Geni) lab r930 Texas" | 1939: "Cadelago Albt B wtchmn Fruit Industries" | 1940–42: "Cadelago Albt B wtchmn h930 Texas".'
        },
        {
          label: 'Oakland Tribune (February 1939, via NewspaperArchive)',
          detail: 'News dispatch detailing Alberto Cadelago and 13-year-old son Harry escaping and rescuing neighbors during a night fire at 930 Texas St.'
        }
      ],
      researchLeads: [
        'Retrieve the 1920 & 1930 U.S. Federal Censuses (Sacramento County / San Francisco Potrero Hill) and the newly opened 1950 Census for 930 Texas St to determine Alberto\'s exact birth year, arrival ship, and Ligurian hometown.',
        'Check NARA Northern District of California Naturalization Index and WWI/WWII Draft Cards for "Alberto Cadelago".'
      ],
      parents: ['house-cadelago'],
      spouses: ['jennie-deri'],
      children: ['virginia-cadelago', 'ernest-cadelago', 'harry-a-cadelago', 'angelo-cadelago', 'alfred-cadelago'],
      siblings: []
    },
    {
      id: 'jennie-deri',
      name: 'Jennie ("Geni") Deri',
      shortTitle: 'Jennie Deri',
      maidenName: 'Deri',
      nicknames: ['Geni'],
      role: 'Paternal Great-Grandmother',
      generation: -3,
      x: 2470,
      y: 1300,
      w: 280,
      h: 136,
      birthDate: 'Late 19th Century',
      birthPlace: 'Italy (Tuscan/Ligurian Deri lineage)',
      deathDate: 'Post-1936',
      deathPlace: 'California',
      occupations: ['Homemaker & Pioneer Mother'],
      addresses: [
        'Perkins, Sacramento County, CA (1917)',
        '930 Texas St, Potrero Hill, San Francisco (1930–1936+)'
      ],
      lineageGroup: 'direct-deri',
      isDirectLine: true,
      confidence: 'verified-primary',
      cardDates: 'fl. 1917 – 1936+ · Italy → CA',
      cardPlace: 'Perkins → 930 Texas St, SF',
      cardDetail: 'Wife of Alberto B. Cadelago · Mother of 4',
      bio: 'Jennie Deri (recorded phonetically as "Geni" in the 1935 San Francisco City Directory) was an Italian immigrant who married Alberto B. Cadelago. Beginning their California life in Perkins near Folsom and Sacramento—where daughter Virginia was born in January 1917—Jennie and Alberto moved to 930 Texas Street in San Francisco\'s Potrero Hill by 1930, raising Virginia, Ernest, Harry A., and Angelo.',
      stories: [
        'The 1935 Polk\'s Directory spelling "Alberto (Geni)" preserves how San Francisco clerks transcribed Jennie\'s Italian pronunciation of her name.'
      ],
      sources: [
        {
          label: 'Tulocay Cemetery Obituary — Virginia Garibaldi (2013)',
          detail: 'Identifies Italian immigrant parents Albert Cadelago and Jennie Deri.'
        },
        {
          label: 'Polk\'s Crocker-Langley San Francisco City Directories (1930, 1931, 1935, 1936)',
          detail: 'Recorded as spouse "(Jennie)" in 1930, 1931, 1936 and "(Geni)" in 1935 at 930 Texas St.'
        }
      ],
      researchLeads: [
        'Search FamilySearch Italian Cemetery (Colma) records (1899–2011) and California Death Index for Jennie Cadelago.',
        'Check whether San Francisco residents listed under "Deri" in 1930–1940 directories (e.g., Michael Deri, fisherman at 2631 Hyde) were cousins or brothers.'
      ],
      parents: ['house-deri'],
      spouses: ['alberto-cadelago'],
      children: ['virginia-cadelago', 'ernest-cadelago', 'harry-a-cadelago', 'angelo-cadelago', 'alfred-cadelago'],
      siblings: []
    },
    {
      id: 'giuseppe-granelli',
      name: 'Giuseppe "Joseph" Granelli',
      shortTitle: 'Giuseppe Granelli',
      maidenName: '',
      nicknames: ['Giussepi', 'Giuseppi', 'Joseph'],
      role: 'Paternal-Maternal Great-Grandfather',
      generation: -3,
      x: 3320,
      y: 1300,
      w: 280,
      h: 136,
      birthDate: 'c. May 5, 1896 (per Geneanet)',
      birthPlace: 'Bedonia, Province of Parma, Emilia-Romagna, Italy',
      deathDate: 'c. Dec 29, 1972 (per Geneanet)',
      deathPlace: 'San Francisco, California',
      occupations: [
        'Mattress Maker & Upholsterer (1928–1942 SF Directories)',
        'Factory Worker (1940) & Machinist (1943 SF Directory)',
        'Janitor, SF Public Library (1955 SF Directory)',
        'Bright Building Maintenance (1963 SF Directory)'
      ],
      addresses: [
        'Bedonia, Parma, Italy',
        '534 Utah St, Potrero District, SF (1928–1930)',
        '468 Utah St, Potrero District, SF (1940–1963+, homeowner ©, Tel. KL 2-2055)'
      ],
      lineageGroup: 'direct-granelli',
      isDirectLine: true,
      confidence: 'verified-primary',
      cardDates: 'c. 1896 – c. 1972 · Bedonia → SF',
      cardPlace: '534 & 468 Utah St, Potrero Hill',
      cardDetail: 'Mattress maker · SF Public Library · Father of Helen',
      bio: 'Giuseppe ("Joseph") Granelli emigrated from Bedonia in the mountains of Parma, Italy, to San Francisco\'s Potrero District, where he and his wife Clementina Albina Bonardi raised their daughter Helen Margaret (born April 22, 1926). Primary Polk\'s San Francisco City Directories trace Giuseppe step-by-step across four decades on Utah Street—literally just three blocks west of the Cadelagos on Texas Street! In 1928–1930 he lived at 534 Utah St working as a mattress maker and upholsterer; by 1940 he had moved to 468 Utah St, purchasing the home by 1942 (marked with the homeowner symbol ©). During WWII (1943) he worked as a machinist, later serving as janitor at the San Francisco Public Library (1955) and in maintenance for the Bright Building (1963).',
      stories: [
        'Potrero Neighbors Before Marriage: In 1930–1942, Giuseppe Granelli\'s home at 468/534 Utah Street and Alberto Cadelago\'s home at 930 Texas Street stood less than a ten-minute walk apart on Potrero Hill—where young Harry A. Cadelago and Helen Granelli grew up blocks from one another!',
        'Archival Note on Geneanet Dates: The Geneanet user tree "vchiesa" indexes both Giuseppe Granelli and spouse Clementina Albina Bonardi under May 5, 1896 – Dec 29, 1972 in public snippet previews; cross-checking Bedonia civil records and California Death Index will verify whether one date pair was mirrored across the couple\'s linked entries.'
      ],
      sources: [
        {
          label: 'Polk\'s Crocker-Langley San Francisco City Directories (1928–1963)',
          detail: '1928–30: "Granelli Jos (Albina) / Giuseppi (Elbina) mattress mkr h534 Utah" | 1940–63: "Granelli Jos (Clementina) h468 Utah ©" (machinist 1943; janitor SF Pub Lib 1955; Bright Bldg Mtce 1963).'
        },
        {
          label: 'San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Names parents "the late Giussepi and Albina Granelli" of San Francisco\'s Potrero District.'
        },
        {
          label: 'Geneanet Family Tree (vchiesa)',
          detail: 'Identifies Giuseppe Granelli (Bedonia, Parma, Italy → San Francisco, CA) and spouse Clementina Albina Bonardi.'
        }
      ],
      researchLeads: [
        'Verify Giuseppe Granelli\'s exact Bedonia birth record and California Death Index entry (1972 vs. 1963–1985) to confirm his individual vital dates apart from Albina\'s.',
        'Search FamilySearch Italian Cemetery (Colma) records for Giuseppe and Clementina Albina Granelli.'
      ],
      parents: ['house-granelli'],
      spouses: ['albina-bonardi'],
      children: ['helen-granelli'],
      siblings: []
    },
    {
      id: 'albina-bonardi',
      name: 'Clementina Albina "Albina" (Bonardi) Granelli',
      shortTitle: 'Albina Bonardi Granelli',
      maidenName: 'Bonardi',
      nicknames: ['Albina', 'Elbina', 'Clementina'],
      role: 'Paternal-Maternal Great-Grandmother',
      generation: -3,
      x: 3700,
      y: 1300,
      w: 280,
      h: 136,
      birthDate: 'May 5, 1896 (per Geneanet)',
      birthPlace: 'Bedonia, Province of Parma, Emilia-Romagna, Italy',
      deathDate: 'December 29, 1972 (per Geneanet)',
      deathPlace: 'San Francisco, California',
      occupations: ['Seamstress (1928 SF Directory)', 'Homemaker'],
      addresses: [
        'Bedonia, Parma, Italy',
        '538 / 534 Utah St, Potrero District, SF (1928–1930)',
        '468 Utah St, Potrero District, SF (1940–1963+)'
      ],
      lineageGroup: 'direct-bonardi',
      isDirectLine: true,
      confidence: 'verified-primary',
      cardDates: '1896 – 1972 · Bedonia → SF',
      cardPlace: '534 & 468 Utah St, Potrero Hill',
      cardDetail: 'Seamstress · Maiden name Bonardi · Mother of Helen',
      bio: 'Clementina Albina Bonardi was born in Bedonia, Province of Parma, Italy, and married fellow Bedoniese Giuseppe Granelli. An extraordinary primary-source confirmation bridges Italian and American archives: Geneanet (vchiesa) names Giuseppe Granelli\'s wife "Clementina Albina Bonardi," while Helen Cadelago\'s obituary names her mother "Albina Granelli"—and Polk\'s San Francisco City Directories record her as "Albina" (1928–29, including "Granelli Albina Mrs smstrs r538 Utah"), "Elbina" (1930), and "Clementina" (1940–1963) living at 534 and 468 Utah Street with Giuseppe and daughter Helen! She passed away in San Francisco on December 29, 1972.',
      stories: [
        'Triangulating Three Archives: Without reading the 1928, 1930, and 1940–63 San Francisco City Directories side-by-side, a researcher might never realize that "Albina Granelli" of Helen\'s obituary and "Clementina Albina Bonardi" of the Bedonia parish records were the exact same seamstress on Utah Street.'
      ],
      sources: [
        {
          label: 'Geneanet Family Tree (vchiesa)',
          detail: 'Records Clementina Albina Bonardi (b. May 5, 1896, Bedonia, Parma, Italy; d. Dec 29, 1972, San Francisco, CA), spouse of Giuseppe Granelli.'
        },
        {
          label: 'Polk\'s San Francisco City Directories (1928, 1929, 1930, 1940, 1942, 1943, 1955, 1963)',
          detail: '1928: "Granelli Albina Mrs smstrs r538 Utah" & "Jos (Albina)" at 534 Utah | 1930: "(Elbina)" | 1940–63: "Jos (Clementina)" at 468 Utah.'
        },
        {
          label: 'San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Names mother Albina Granelli.'
        }
      ],
      researchLeads: [
        'Confirm whether Albina Bonardi of Esvaso.it\'s Bedonia chronicle ("who left in 1933") is a cousin/namesake or relative of Clementina Albina Bonardi (already in SF by 1926).'
      ],
      parents: ['house-bonardi'],
      spouses: ['giuseppe-granelli'],
      children: ['helen-granelli'],
      siblings: []
    },

    /* =====================================================================
       TIER 3 — THE SAN FRANCISCO GENERATION (y = 1830)
       ===================================================================== */
    {
      id: 'fred-marota-jr',
      name: 'Fred Marota (Jr.)',
      shortTitle: 'Fred Marota',
      maidenName: '',
      nicknames: [],
      role: 'Sibling of Cecilia Marota Cadelago',
      generation: -2,
      x: 330,
      y: 1830,
      w: 250,
      h: 130,
      birthDate: '20th Century',
      birthPlace: 'San Francisco, California',
      deathDate: 'Living as of June 2026',
      deathPlace: '',
      occupations: ['Produce Worker (1955 SF Directory)'],
      addresses: ['2035 Larkin St, SF', '2811 Polk St, SF (1955)'],
      lineageGroup: 'collateral-marota',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'fl. 1955 – 2026 · SF',
      cardPlace: '2811 Polk St, San Francisco',
      cardDetail: 'Brother of Cecilia, Nick & Sal Marota',
      bio: 'Fred Marota was the son of Ferdinando and Theresa Marota and brother of Cecilia Marota Cadelago, Nicholas V. Marota, and Salvatore F. Marota. In the 1955 San Francisco City Directory, he was listed as a produce worker living at 2811 Polk Street with his wife Elizabeth. He survived both his brother Nick (2018) and his 106-year-old sister Cecilia (2026).',
      stories: [
        'Longevity ran deep in the Marota family of Larkin Street: Nicholas lived to 95, Cecilia to 106, and brothers Fred and Sal both survived into 2026.'
      ],
      sources: [
        {
          label: 'Polk\'s San Francisco City Directory (1955)',
          detail: 'Lists "Marota Fred (Eliz) produce wkr h2811 Polk" right above father Fred\'s entry at 2035 Larkin.'
        },
        {
          label: 'Obituaries of Nicholas V. Marota (2018) & Cecilia Marota Cadelago (2026)',
          detail: 'Named as surviving brother Fred Marota.'
        }
      ],
      researchLeads: [],
      parents: ['fernando-marota', 'theresa-marota'],
      spouses: [],
      children: [],
      siblings: ['sal-marota', 'nick-marota', 'cecilia-marota']
    },
    {
      id: 'sal-marota',
      name: 'Salvatore F. "Sal" Marota',
      shortTitle: 'Salvatore "Sal" Marota',
      maidenName: '',
      nicknames: ['Sal'],
      role: 'Sibling of Cecilia Marota Cadelago',
      generation: -2,
      x: 630,
      y: 1830,
      w: 250,
      h: 130,
      birthDate: '20th Century',
      birthPlace: 'San Francisco, California',
      deathDate: 'Living as of June 2026',
      deathPlace: '',
      occupations: ['San Francisco Police Officer (SFPD, 1955–1963+ Directories)'],
      addresses: ['2035 Larkin St, SF (1963)', '464 43rd Ave, Apt 306, SF (1955)'],
      lineageGroup: 'collateral-marota',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'fl. 1955 – 2026 · SF',
      cardPlace: 'San Francisco, CA',
      cardDetail: 'SFPD Police Officer · Brother of Cecilia',
      bio: 'Salvatore F. ("Sal") Marota served alongside his brother Nicholas as a San Francisco Police Department officer, appearing as a city policeman in both the 1955 and 1963 Polk\'s San Francisco City Directories. He later participated in property trust transfers for the longtime Marota family residence at 2035 Larkin Street and survived his sister Cecilia in June 2026.',
      stories: [],
      sources: [
        {
          label: 'Polk\'s San Francisco City Directories (1955 & 1963)',
          detail: '1955: "Marota Salvatore city police r464 43d av apt 306" | 1963: "Marota Salvatore city policemn r2035 Larkin".'
        },
        {
          label: 'Obituaries of Nicholas V. Marota (2018) & Cecilia Marota Cadelago (2026)',
          detail: 'Named as surviving brother Salvatore / Sal Marota.'
        }
      ],
      researchLeads: [],
      parents: ['fernando-marota', 'theresa-marota'],
      spouses: [],
      children: [],
      siblings: ['fred-marota-jr', 'nick-marota', 'cecilia-marota']
    },
    {
      id: 'nick-marota',
      name: 'Nicholas V. "Nick" Marota',
      shortTitle: 'Nicholas V. Marota',
      maidenName: '',
      nicknames: ['Nick'],
      role: 'Sibling of Cecilia Marota Cadelago',
      generation: -2,
      x: 930,
      y: 1830,
      w: 250,
      h: 130,
      birthDate: 'January 19, 1923',
      birthPlace: 'North Beach (Kearny & Green), San Francisco, CA',
      deathDate: 'May 22, 2018 (Age 95)',
      deathPlace: 'Santa Rosa, CA (Entombed Holy Cross Cemetery, Colma)',
      occupations: [
        'Usher, Alhambra Theatre (1940 SF Directory)',
        'U.S. Coast Guard Veteran (WWII, USS Cambria)',
        'Co-Proprietor, Nick & Toots Fountain (1955 SF Directory)',
        'San Francisco Police Officer (25-year SFPD Veteran)'
      ],
      addresses: ['2035 Larkin St, SF (1940–42)', '77 Cervantes Blvd, SF (1955)', 'Daly City, CA (1963)'],
      lineageGroup: 'collateral-marota',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: '1923 – 2018 · Age 95',
      cardPlace: 'North Beach SF → Santa Rosa',
      cardDetail: 'USS Cambria (WWII) · 25-yr SFPD Veteran',
      bio: 'Nicholas V. ("Nick") Marota was born in North Beach at Kearny and Green Streets on January 19, 1923, graduated from Galileo High School in 1941, and started as an usher at San Francisco\'s Alhambra Theatre (1940 Directory). During WWII he served in the U.S. Coast Guard aboard the attack transport USS Cambria. After operating "Nick & Toots Fountain" in the Marina with his beloved wife of 58 years, Doris Mae "Dody" Marota (d. 2005), Nick served 25 years as a San Francisco Police Officer.',
      stories: [
        'Married to Doris Mae "Dody" for 58 years; survived by daughters Valerie Marota and Nicole (Jerry) Walker (preceded by daughter Barbara Rommel).'
      ],
      sources: [
        {
          label: 'Dignity Memorial & SFPD Widows and Orphans — Nicholas V. Marota Obituary (2018)',
          detail: 'Full biography: Jan 19, 1923 – May 22, 2018; parents Ferdinando & Theresa; Galileo HS \'41; USS Cambria; 25-year SFPD; Holy Cross Cemetery, Colma.'
        },
        {
          label: 'Polk\'s San Francisco City Directories (1940, 1942, 1955, 1963)',
          detail: '1940: Alhambra Theatre usher at 2035 Larkin | 1955: Nick & Toots Fountain | 1963: city policeman, Daly City.'
        }
      ],
      researchLeads: [],
      parents: ['fernando-marota', 'theresa-marota'],
      spouses: [],
      children: [],
      siblings: ['fred-marota-jr', 'sal-marota', 'cecilia-marota']
    },
    {
      id: 'cecilia-marota',
      name: 'Cecilia "Cecile" (Marota) Cadelago',
      shortTitle: 'Cecilia Marota Cadelago',
      maidenName: 'Marota',
      nicknames: ['Arcelia Manuela Marota', 'Cecile', 'Celia', 'Ce', 'Kai', 'Auntie Cece'],
      role: 'Paternal Great-Aunt (by Marriage)',
      generation: -2,
      x: 1340,
      y: 1830,
      w: 260,
      h: 130,
      birthDate: 'May 16, 1920',
      birthPlace: 'San Francisco, California',
      deathDate: 'June 21, 2026 (Age 106)',
      deathPlace: 'San Francisco, California',
      occupations: [
        'Stenographer & Bookkeeper, Bear Photo Service (1942–43 SF Directories)',
        'Co-Owner & Business Partner, Cadelago Downtown SF Photo Studios & AAA Photos'
      ],
      addresses: [
        '2035 Larkin St, Russian Hill, SF',
        '34 Rossi Ave, Lone Mountain, SF (1955–1963+)',
        'Clear Lake (Glenhaven), Lake County, CA'
      ],
      lineageGroup: 'collateral-marota',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: '1920 – 2026 · Age 106!',
      cardPlace: 'San Francisco & Clear Lake',
      cardDetail: 'Centenarian · 72 yrs wed to Ernie · Photo studios',
      bio: 'Born Arcelia Manuela Marota on May 16, 1920, in San Francisco, "Auntie Cece" (named Cecile by her husband Ernie) lived an extraordinary 106 years, passing on June 21, 2026—remarkably the same calendar day (June 21) as her sister-in-law Helen Cadelago nine years earlier! She attended St. Bridget\'s, worked as a stenographer and bookkeeper for Bear Photo Service (already listed under her married name Cecilia M. Cadelago in 1942–43 SF City Directories), and shared 72 years of marriage and business partnership with Ernie Cadelago running their downtown San Francisco photography studios.',
      stories: [
        'Bear Photo Service Romance: By 1942–43, Cecilia was already keeping the books for Bear Photo Service at 2035 Larkin St—the photographic world that soon grew into her and Ernie\'s own downtown studio at First & Market Streets.',
        'At 106, Cecilia remained the cherished matriarch bridging Michael\'s generation back to 1920s North Beach and Russian Hill.'
      ],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Cecilia Marota Cadelago Obituary (June 2026)',
          detail: 'May 16, 1920 – June 21, 2026 (age 106); born Arcelia Manuela Marota; 72-yr marriage to Ernie; children Christopher, Terry, Paul, Jean; Evergreen Mortuary of McAvoy O\'Hara.'
        },
        {
          label: 'Polk\'s San Francisco City Directories (1942, 1943, 1955, 1963)',
          detail: '1942: "Marota Cecilia M sten Bear Photo Serv r2035 Larkin" | 1943: "Cadelago Cecilia M bkpr Bear Photo Serv r2035 Larkin" | 1955–63: "(Cecilia M)" at 34 Rossi Ave.'
        },
        {
          label: 'Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Named as surviving sister-in-law Cecile Cadelago.'
        }
      ],
      researchLeads: [],
      parents: ['fernando-marota', 'theresa-marota'],
      spouses: ['ernest-cadelago'],
      children: ['christopher-cadelago', 'teresa-cadelago', 'paul-cadelago', 'jean-cadelago'],
      siblings: ['fred-marota-jr', 'sal-marota', 'nick-marota']
    },
    {
      id: 'ernest-cadelago',
      name: 'Ernest C. "Ernie" Cadelago',
      shortTitle: 'Ernest "Ernie" Cadelago',
      maidenName: '',
      nicknames: ['Ernie'],
      role: 'Paternal Great-Uncle',
      generation: -2,
      x: 1690,
      y: 1830,
      w: 260,
      h: 130,
      birthDate: 'Prior to 1925 (c. 1918–1924 est.)',
      birthPlace: 'California',
      deathDate: 'September 24, 2015',
      deathPlace: 'San Francisco, California',
      occupations: [
        'WWII U.S. Navy Reconnaissance Photographer',
        'Photographer & Proprietor, AAA Photos / AAA Blueprint & Photographic Studio (15 1st St & 833 Market St R410, SF)'
      ],
      addresses: [
        '930 Texas St, Potrero Hill, SF (1944 SF Directory)',
        '34 Rossi Ave, Lone Mountain, SF (1955–2015, Tel. SK 2-3696)',
        'Clear Lake (Glenhaven), CA'
      ],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'pre-1925 – 2015 · SF',
      cardPlace: '930 Texas St → 34 Rossi Ave',
      cardDetail: 'WWII Navy Photo · AAA Photos (1st & Market)',
      bio: 'Ernest C. ("Ernie") Cadelago was the son of Alberto B. Cadelago and Jennie Deri, and older brother of Harry A. Cadelago. During World War II, he served as a U.S. Navy reconnaissance photographer. Returning to San Francisco after living at 930 Texas Street (recorded in the 1944 City Directory), Ernie and his wife of 72 years, Cecilia ("Cecile"), built AAA Photos—a beloved San Francisco Financial District fixture at 15 First Street and 833 Market Street. Away from the darkroom, Ernie piloted small private airplanes, captained his motorboat with family at Clear Lake (Glenhaven), and was a gifted self-taught tradesman.',
      stories: [
        'Ernie and Cecile lived at 34 Rossi Avenue near USF for over sixty years—a house still listed in the 1955 and 1963 directories right alongside their daughter Teresa Ann\'s 1968 USF Sociology graduation.'
      ],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Ernest "Ernie" Cadelago Obituary (2015)',
          detail: 'Died Sept 24, 2015 in SF; WWII Navy reconnaissance photographer; downtown SF photo studios at 1st & Market; Clear Lake motorboating & private pilot; survived by Cecile & 4 children.'
        },
        {
          label: 'Polk\'s San Francisco City Directories (1944, 1955, 1963)',
          detail: '1944: "Cadelage Ernest h930 Texas" | 1955: "Cadelago Ernest C (Cecilia) photog h34 Rossi av" | 1963: "AAA Photos (Ernest C Cadelago) photog 15 1st / 833 Market R410".'
        },
        {
          label: 'Tulocay Cemetery Obituary — Virginia Garibaldi (2013)',
          detail: 'Names surviving brother Ernest Cadelago (and wife Cecile).'
        }
      ],
      researchLeads: [
        'Check 1930 & 1940 U.S. Federal Censuses for 930 Texas St to determine Ernie\'s exact birth year.'
      ],
      parents: ['alberto-cadelago', 'jennie-deri'],
      spouses: ['cecilia-marota'],
      children: ['christopher-cadelago', 'teresa-cadelago', 'paul-cadelago', 'jean-cadelago'],
      siblings: ['virginia-cadelago', 'angelo-cadelago', 'harry-a-cadelago']
    },
    {
      id: 'virginia-cadelago',
      name: 'Virginia (Cadelago) Ceresa Garibaldi',
      shortTitle: 'Virginia Cadelago Garibaldi',
      maidenName: 'Cadelago',
      nicknames: [],
      role: 'Paternal Great-Aunt',
      generation: -2,
      x: 2070,
      y: 1830,
      w: 260,
      h: 130,
      birthDate: 'January 25, 1917',
      birthPlace: 'Perkins (near Folsom/Sacramento), CA',
      deathDate: 'October 12, 2013 (Age 96)',
      deathPlace: 'Napa, CA (Tulocay Cemetery / Carmelite Monastery Oakville)',
      occupations: ['Community Leader · St. John\'s Institute #26 (YLI)', 'St. Apollinaris Parish Member'],
      addresses: [
        'Perkins, CA (1917)',
        'San Francisco, CA (childhood through mid-life)',
        'Saratoga, CA',
        'Napa, CA (c. 1988–2013)'
      ],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: '1917 – 2013 · Age 96',
      cardPlace: 'Perkins → SF → Saratoga → Napa',
      cardDetail: 'Eldest child of Alberto & Jennie · Mother of Al Ceresa',
      bio: 'Virginia Garibaldi (née Cadelago) was the eldest child of Italian immigrants Alberto B. Cadelago and Jennie Deri, born in Perkins, California on January 25, 1917. Moving to San Francisco as a young girl, she spent half her life in the city, later lived in Saratoga, and spent her final 25 years in Napa (overlapping closely with her nephew Harry Jr.\'s family there!). She married into the Ceresa family (having son Al Ceresa) and later the Garibaldi family, and was deeply active in the Young Ladies\' Institute (St. John\'s Institute #26) and St. Apollinaris Parish.',
      stories: [
        'Virginia\'s 2013 Napa obituary is the keystone genealogical bridge connecting the Napa Cadelagos, San Francisco\'s Ernie & Cecile and Helen Cadelago, and the family\'s Italian immigrant founders Alberto Cadelago & Jennie Deri back to Perkins in 1917!'
      ],
      sources: [
        {
          label: 'Tulocay Cemetery Funeral Home — Virginia Garibaldi Obituary (Oct 2013)',
          detail: 'Born Jan 25, 1917, Perkins, CA; died Oct 12, 2013, Napa, CA (age 96); eldest child of Albert Cadelago & Jennie Deri; survived by son Al (Pat) Ceresa, brother Ernest (Cecile) Cadelago, sister-in-law Helen Cadelago.'
        }
      ],
      researchLeads: [
        'Check California Birth Index (1905–1995) under surname phonetic variants or Sacramento County birth records for Virginia Cadelago (Jan 25, 1917).'
      ],
      parents: ['alberto-cadelago', 'jennie-deri'],
      spouses: [],
      children: ['al-ceresa'],
      siblings: ['ernest-cadelago', 'angelo-cadelago', 'harry-a-cadelago']
    },
    {
      id: 'angelo-cadelago',
      name: 'Angelo Thomas Cadelago',
      shortTitle: 'Angelo T. Cadelago',
      maidenName: '',
      nicknames: ['Angelo'],
      role: 'Paternal Great-Uncle',
      generation: -2,
      x: 2430,
      y: 1830,
      w: 250,
      h: 130,
      birthDate: 'November 8, 1931',
      birthPlace: 'San Francisco, California (est.)',
      deathDate: 'March 28, 2019 (Age 87)',
      deathPlace: 'Redwood City, California',
      occupations: ['Alumnus, Sacred Heart High School, San Francisco (1949 Yearbook)'],
      addresses: ['930 Texas St, SF (childhood est.)', 'Redwood City, San Mateo County, CA'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: '1931 – 2019 · Age 87',
      cardPlace: 'San Francisco → Redwood City',
      cardDetail: 'Sacred Heart HS \'49 · Youngest brother',
      bio: 'Angelo Thomas Cadelago was born on November 8, 1931, and grew up in San Francisco, where he appears in the 1949 Sacred Heart High School yearbook (sophomore class). In June 2017, he was named among the surviving relatives (brother-in-law) in Helen Margaret Cadelago\'s obituary. He lived on the Peninsula in Redwood City and passed away on March 28, 2019, at age 87.',
      stories: [
        'Appearing as a sophomore in Sacred Heart High School\'s 1949 San Francisco yearbook places Angelo right alongside his brother Harry A. and sister-in-law Helen\'s Potrero generation.'
      ],
      sources: [
        {
          label: 'Crippen & Flynn Chapels Memorial — Redwood City (2019)',
          detail: 'Records Angelo Thomas Cadelago: November 8, 1931 – March 28, 2019 (age 87).'
        },
        {
          label: 'SFgenealogy.org — Sacred Heart High School Yearbook (1949)',
          detail: 'Lists Angelo Cadelago among the 1949 student body.'
        },
        {
          label: 'Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Names surviving brother-in-law Angelo Cadelago.'
        }
      ],
      researchLeads: [
        'Contact Crippen & Flynn (Redwood City) or inspect the 1940 & 1950 Censuses for 930 Texas St to verify Angelo\'s household and any descendants.'
      ],
      parents: ['alberto-cadelago', 'jennie-deri'],
      spouses: [],
      children: [],
      siblings: ['virginia-cadelago', 'ernest-cadelago', 'harry-a-cadelago']
    },
    {
      id: 'harry-a-cadelago',
      name: 'Harry A. Cadelago (Sr.)',
      shortTitle: 'Harry A. Cadelago Sr.',
      maidenName: '',
      nicknames: ['Harry'],
      role: 'Paternal Grandfather',
      generation: -2,
      x: 2870,
      y: 1830,
      w: 280,
      h: 136,
      birthDate: 'c. 1925 (age 13 in Feb 1939)',
      birthPlace: 'California (est.)',
      deathDate: 'Prior to June 2017',
      deathPlace: 'San Francisco / Colma, CA',
      occupations: [
        'Gardener (1955 & 1963 Polk\'s SF City Directories)',
        'Distance Runner (Napa Valley Marathon)'
      ],
      addresses: [
        '930 Texas St, Potrero Hill, SF (1939)',
        '268 Somerset St, Portola District, SF (1955–1963+, homeowner ©, Tel. JU 7-9564)'
      ],
      lineageGroup: 'direct-cadelago',
      isDirectLine: true,
      confidence: 'verified-primary',
      cardDates: 'c. 1925 – pre-2017 · SF',
      cardPlace: '930 Texas St → 268 Somerset St, SF',
      cardDetail: 'Gardener · 1939 Fire Hero · Marathoner · Grandfather',
      bio: 'Harry A. Cadelago Sr. was the son of Alberto B. Cadelago and Jennie Deri, and Michael\'s paternal grandfather. Growing up at 930 Texas Street on Potrero Hill, Harry first made headlines at age 13 in February 1939 when his barking dog alerted him to a midnight fire—and he woke his father Alberto to help save their neighbors. He married Potrero neighbor Helen Margaret Granelli, settled down as a gardener and homeowner at 268 Somerset Street in San Francisco\'s Portola District (verified in the 1955 & 1963 Polk\'s Directories, near St. Elizabeth Church), and raised two children: Harry Jr. and Elaine. A passionate long-distance runner, Harry A. also ran the Napa Valley Marathon alongside his son Harry Jr.',
      stories: [
        'The Boy and the Barking Dog (1939): According to the February 1939 Oakland Tribune, 13-year-old Harry Cadelago\'s dog barked furiously when flames broke out at 930 Texas Street, waking Harry and Alberto in time to rescue the Valverdi family and other tenants.',
        'Passing the Torch of Running: Historical Napa Valley Marathon results list both Harry Cadelago of San Francisco and Harry Cadelago Jr. of Napa—linking grandfather, father, and brother Joe across generations of Napa Valley miles!'
      ],
      sources: [
        {
          label: 'Polk\'s San Francisco City Directories (1955 & 1963)',
          detail: '1955: "Cadelago Harry A (Helen M) gdnr h268 Somerset" (JU 7-9564, homeowner ©) | 1963: "Cadelago Harry A (Helen M) gdnr h268 Somerset".'
        },
        {
          label: 'Oakland Tribune (February 1939, via NewspaperArchive)',
          detail: 'Identifies 13-year-old Harry Cadelago and father Alberto Cadelago at 930 Texas Street.'
        },
        {
          label: 'Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Names "the late Harry A. Cadelago," children Harry (Rosanne) and Elaine (Jim) King, and grandchildren.'
        },
        {
          label: 'Napa Valley Marathon Historical Results',
          detail: 'Documents both Harry Cadelago (San Francisco) and Harry Cadelago Jr. (Napa) in race records.'
        }
      ],
      researchLeads: [
        'Search FamilySearch Italian Cemetery (Colma) archives & Social Security Death Index / California Death Index for Harry A. Cadelago\'s exact birth & death dates.',
        'Check 1930 & 1940 U.S. Federal Censuses at 930 Texas St.'
      ],
      parents: ['alberto-cadelago', 'jennie-deri'],
      spouses: ['helen-granelli'],
      children: ['harry-cadelago-jr', 'elaine-cadelago-king'],
      siblings: ['virginia-cadelago', 'ernest-cadelago', 'angelo-cadelago']
    },
    {
      id: 'helen-granelli',
      name: 'Helen Margaret (Granelli) Cadelago',
      shortTitle: 'Helen M. Granelli Cadelago',
      maidenName: 'Granelli',
      nicknames: [],
      role: 'Paternal Grandmother',
      generation: -2,
      x: 3270,
      y: 1830,
      w: 280,
      h: 136,
      birthDate: 'April 22, 1926',
      birthPlace: 'San Francisco, California (Potrero District)',
      deathDate: 'June 21, 2017 (Age 91)',
      deathPlace: 'San Francisco, CA (Buried The Italian Cemetery, Colma)',
      occupations: [
        'Clerk, Wells Fargo Bank & Union Trust Co. (1944 SF Directory)',
        'St. Elizabeth Over 50 Club Member · Cook, Seamstress & Crafter'
      ],
      addresses: [
        '534 & 468 Utah St, Potrero District, SF (childhood–1944)',
        '268 Somerset St, Portola District, SF (1955–2017)',
        '466 Utah St (Helen M. Cadelago Trust)'
      ],
      lineageGroup: 'direct-granelli',
      isDirectLine: true,
      confidence: 'verified-primary',
      cardDates: '1926 – 2017 · Age 91',
      cardPlace: 'Potrero → 268 Somerset St, SF',
      cardDetail: 'Wells Fargo Clerk \'44 · Colma Italian Cemetery',
      bio: 'Born in San Francisco on April 22, 1926, to Bedonia immigrants Giuseppe and Clementina Albina (Bonardi) Granelli, Helen Margaret Granelli grew up in the Potrero District on Utah Street. She attended Daniel Webster Grammar School and graduated from Commerce High School in 1944—listed that very year in Polk\'s San Francisco City Directory as a clerk at Wells Fargo Bank & Union Trust Co. She married Potrero neighbor Harry A. Cadelago, raising Harry Jr. and Elaine on Somerset Street in the Portola District. Devoted to St. Elizabeth Church (Somerset & Wayland Sts) and her Commerce HS alumni circle, Helen loved cooking, sewing, crafting, and travel, and was laid to rest at The Italian Cemetery in Colma in June 2017.',
      stories: [
        'Commerce High \'44 to Wells Fargo: The 1944 Polk\'s San Francisco Directory preserves a snapshot of 18-year-old Helen right at graduation: "Granelli Helen M clk WFB&UTCo r468 Utah."',
        'Her 2017 obituary explicitly celebrates all four of her grandchildren: Angela (Chad) Zullinger, Joseph (Amanda) Cadelago, Michael Cadelago, and Robert King.'
      ],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (June 2017)',
          detail: 'Born April 22, 1926, SF; died June 21, 2017 (age 91); parents Giussepi & Albina Granelli; Daniel Webster & Commerce HS \'44; St. Elizabeth Church; Italian Cemetery, Colma; names children, grandchildren, and great-grandchildren.'
        },
        {
          label: 'Polk\'s San Francisco City Directories (1942, 1943, 1944, 1955, 1963)',
          detail: '1942–43: "Helen r468 Utah" | 1944: "Granelli Helen M clk WFB&UTCo r468 Utah" | 1955–63: "Cadelago Harry A (Helen M) gdnr h268 Somerset".'
        },
        {
          label: 'San Francisco Property Records — 466 Utah St',
          detail: 'Linked historically to the Helen M. Cadelago Trust adjacent to her parents\' 468 Utah St property.'
        }
      ],
      researchLeads: [
        'Look up Helen\'s grave plot at The Italian Cemetery (540 F St, Colma) to check whether Harry A. Cadelago and Giuseppe & Albina Granelli share adjacent plots.'
      ],
      parents: ['giuseppe-granelli', 'albina-bonardi'],
      spouses: ['harry-a-cadelago'],
      children: ['harry-cadelago-jr', 'elaine-cadelago-king'],
      siblings: []
    },
    {
      id: 'alfred-cadelago',
      name: 'Alfred "Alf" Cadelago',
      shortTitle: 'Alfred "Alf" Cadelago',
      maidenName: '',
      nicknames: ['Alf'],
      role: 'Archival Directory Record · Kinship Unconfirmed',
      generation: -2,
      x: 3740,
      y: 1830,
      w: 250,
      h: 130,
      birthDate: 'Early 20th Century (est.)',
      birthPlace: 'Unknown',
      deathDate: 'Unknown',
      deathPlace: 'Unknown',
      occupations: ['Listed in 1940 Polk\'s San Francisco City Directory'],
      addresses: ['171 Fell St, San Francisco, CA (1940)'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'archival-unconfirmed',
      cardDates: 'fl. 1940 · SF Directory',
      cardPlace: '171 Fell St, San Francisco',
      cardDetail: 'Unconfirmed kinship · 1940 SF Directory entry',
      bio: 'In the 1940 Polk\'s San Francisco City Directory (p. 222), a single entry—"Cadelago Alf r171 Fell"—appears immediately beneath "Cadelago Albt B wtchmn h930 Texas." Because Alfred is not named among surviving siblings in Virginia Garibaldi\'s 2013 obituary or Helen Cadelago\'s 2017 obituary, his exact kinship to Alberto B. Cadelago (possibly another son who predeceased them, a younger brother/cousin of Alberto, or an unrelated namesake) awaits verification in the 1940 U.S. Census.',
      stories: [
        'Preserved on this parchment with a dashed archival-lead line so no authentic primary-source clue is lost while keeping confirmed bloodlines strictly distinct from unconfirmed leads.'
      ],
      sources: [
        {
          label: 'Polk\'s Crocker-Langley San Francisco City Directory (1940, p. 222)',
          detail: 'Exact transcription: "Cadelago Albt B wtchmn h930 Texas / " Alf r171 Fell".'
        }
      ],
      researchLeads: [
        'Look up 171 Fell St in the 1940 U.S. Federal Census Enumeration District for San Francisco to check Alf Cadelago\'s age, birthplace, and household.'
      ],
      parents: ['alberto-cadelago', 'jennie-deri'],
      spouses: [],
      children: [],
      siblings: []
    },

    /* =====================================================================
       TIER 4 — PARENTS, AUNTS, UNCLES & COUSINS ONCE REMOVED (y = 2350)
       ===================================================================== */
    {
      id: 'christopher-cadelago',
      name: 'Christopher Cadelago',
      shortTitle: 'Christopher Cadelago',
      maidenName: '',
      nicknames: ['Chris'],
      role: 'First Cousin Once Removed',
      generation: -1,
      x: 920,
      y: 2350,
      w: 240,
      h: 132,
      birthDate: '20th Century',
      birthPlace: 'San Francisco, California',
      deathDate: 'Living',
      deathPlace: '',
      occupations: ['Son of Ernest & Cecilia Cadelago (Archival note on SF journalist namesake)'],
      addresses: ['San Francisco, CA (childhood est.)'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'SF · Son of Ernie & Cecile',
      cardPlace: 'San Francisco, CA',
      cardDetail: 'Named in 2015 & 2026 family obituaries',
      bio: 'Christopher Cadelago is named as a child of Ernest "Ernie" and Cecilia "Cecile" Cadelago in both Ernie\'s 2015 obituary and Cecilia\'s 2026 obituary. Archival & Identity Note: Prominent San Francisco native and UC Berkeley alumnus Christopher ("Chris") Cadelago (California Bureau Chief / Executive Editor at POLITICO, formerly San Francisco Chronicle & Sacramento Bee) is a well-known public figure in California media; public obituaries identify Ernie & Cecile\'s son by name without explicitly confirming whether he is the journalist or a father/namesake across generations.',
      stories: [
        'Consistent with our strict verification standards, both the verified obituary placement and the archival note on POLITICO\'s Chris Cadelago are recorded without assuming an unverified identity match.'
      ],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Obituaries of Ernest (2015) & Cecilia Cadelago (2026)',
          detail: 'Lists Christopher among the four children of Ernest and Cecilia Cadelago.'
        }
      ],
      researchLeads: [],
      parents: ['ernest-cadelago', 'cecilia-marota'],
      spouses: [],
      children: [],
      siblings: ['teresa-cadelago', 'paul-cadelago', 'jean-cadelago']
    },
    {
      id: 'teresa-cadelago',
      name: 'Teresa Ann "Terry" Cadelago',
      shortTitle: 'Teresa Ann "Terry" Cadelago',
      maidenName: 'Cadelago',
      nicknames: ['Terry', 'Terri'],
      role: 'First Cousin Once Removed',
      generation: -1,
      x: 1220,
      y: 2350,
      w: 240,
      h: 132,
      birthDate: 'c. 1946 (est. from USF \'68)',
      birthPlace: 'San Francisco, California',
      deathDate: 'Living',
      deathPlace: '',
      occupations: ['Sociology Graduate, University of San Francisco (Class of 1968)'],
      addresses: ['34 Rossi Ave, San Francisco (adjacent to USF campus)'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'USF Class of \'68 · SF',
      cardPlace: 'San Francisco, CA',
      cardDetail: 'B.A. Sociology, USF · Daughter of Ernie & Cecile',
      bio: 'Teresa Ann ("Terry" / "Terri") Cadelago is the daughter of Ernest and Cecilia Cadelago. Listed as a Sociology major from San Francisco in the University of San Francisco Class of 1968 roster (published on SFgenealogy.org), she grew up just blocks from USF\'s Lone Mountain campus on Rossi Avenue.',
      stories: [],
      sources: [
        {
          label: 'SFgenealogy.org — University of San Francisco Class of 1968 Roster',
          detail: 'Records "Teresa Ann Cadelago, Sociology major from San Francisco."'
        },
        {
          label: 'Obituaries of Ernest (2015) & Cecilia Cadelago (2026)',
          detail: 'Names daughter Terri / Terry.'
        }
      ],
      researchLeads: [],
      parents: ['ernest-cadelago', 'cecilia-marota'],
      spouses: [],
      children: [],
      siblings: ['christopher-cadelago', 'paul-cadelago', 'jean-cadelago']
    },
    {
      id: 'paul-cadelago',
      name: 'Paul Cadelago',
      shortTitle: 'Paul Cadelago',
      maidenName: '',
      nicknames: [],
      role: 'First Cousin Once Removed',
      generation: -1,
      x: 1520,
      y: 2350,
      w: 240,
      h: 132,
      birthDate: '20th Century',
      birthPlace: 'San Francisco, California',
      deathDate: 'Living',
      deathPlace: '',
      occupations: [],
      addresses: ['San Francisco Bay Area'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'SF · Son of Ernie & Cecile',
      cardPlace: 'San Francisco, CA',
      cardDetail: 'Named in 2015 & 2026 family obituaries',
      bio: 'Paul Cadelago is the son of Ernest "Ernie" and Cecilia "Cecile" Cadelago, named among their four children in both the 2015 San Francisco Chronicle obituary for Ernest and the 2026 obituary for Cecilia.',
      stories: [],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Obituaries of Ernest (2015) & Cecilia Cadelago (2026)',
          detail: 'Named among surviving children Christopher, Terry/Terri, Paul, and Jean.'
        }
      ],
      researchLeads: [],
      parents: ['ernest-cadelago', 'cecilia-marota'],
      spouses: [],
      children: [],
      siblings: ['christopher-cadelago', 'teresa-cadelago', 'jean-cadelago']
    },
    {
      id: 'jean-cadelago',
      name: 'Jean Cadelago',
      shortTitle: 'Jean Cadelago',
      maidenName: 'Cadelago',
      nicknames: [],
      role: 'First Cousin Once Removed',
      generation: -1,
      x: 1820,
      y: 2350,
      w: 240,
      h: 132,
      birthDate: '20th Century',
      birthPlace: 'San Francisco, California',
      deathDate: 'Living',
      deathPlace: '',
      occupations: [],
      addresses: ['San Francisco Bay Area'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'SF · Daughter of Ernie & Cecile',
      cardPlace: 'San Francisco, CA',
      cardDetail: 'Named in 2015 & 2026 family obituaries',
      bio: 'Jean Cadelago is the daughter of Ernest "Ernie" and Cecilia "Cecile" Cadelago, named among their four children in both Ernie\'s 2015 obituary and Cecilia\'s 2026 obituary.',
      stories: [],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Obituaries of Ernest (2015) & Cecilia Cadelago (2026)',
          detail: 'Named among surviving children Christopher, Terry/Terri, Paul, and Jean.'
        }
      ],
      researchLeads: [],
      parents: ['ernest-cadelago', 'cecilia-marota'],
      spouses: [],
      children: [],
      siblings: ['christopher-cadelago', 'teresa-cadelago', 'paul-cadelago']
    },
    {
      id: 'al-ceresa',
      name: 'Al Ceresa',
      shortTitle: 'Al Ceresa (& Pat)',
      maidenName: '',
      nicknames: [],
      role: 'First Cousin Once Removed',
      generation: -1,
      x: 2180,
      y: 2350,
      w: 240,
      h: 132,
      birthDate: '20th Century',
      birthPlace: 'California',
      deathDate: 'Living as of 2013',
      deathPlace: '',
      occupations: [],
      addresses: ['Northern California'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'CA · Son of Virginia',
      cardPlace: 'California',
      cardDetail: 'Married to Pat Ceresa · Virginia\'s son',
      bio: 'Al Ceresa is the son of Virginia (Cadelago) Ceresa Garibaldi and grandson of Italian immigrants Alberto B. Cadelago and Jennie Deri. He and his wife Pat Ceresa are named as Virginia\'s surviving son and daughter-in-law in her October 2013 Tulocay Cemetery obituary in Napa.',
      stories: [],
      sources: [
        {
          label: 'Tulocay Cemetery Obituary — Virginia Garibaldi (Oct 2013)',
          detail: '"Survived by her son and daughter-in-law, Al and Pat Ceresa."'
        }
      ],
      researchLeads: [],
      parents: ['virginia-cadelago'],
      spouses: [],
      children: [],
      siblings: []
    },
    {
      id: 'harry-cadelago-jr',
      name: 'Harry Cadelago Jr.',
      shortTitle: 'Harry Cadelago Jr.',
      maidenName: '',
      nicknames: ['Harry'],
      role: 'Father of Michael John Cadelago',
      generation: -1,
      x: 2860,
      y: 2350,
      w: 280,
      h: 136,
      birthDate: 'Mid-20th Century',
      birthPlace: 'San Francisco, California (est.)',
      deathDate: 'Living',
      deathPlace: '',
      occupations: [
        'Instrumental Music Director, Napa High School (retired 2008)',
        'Conductor, Napa Valley College Orchestra & Wind Ensemble',
        'Composer (Gantt Music: "A Journey For Tomorrow", "A Moment In Time")',
        'Assistant Conductor & Tuba Player, Sonoma Hometown Band',
        'Marathon Runner (Napa Valley Marathon Legacy Program)'
      ],
      addresses: ['268 Somerset St, San Francisco (youth est.)', 'Napa Valley, California'],
      lineageGroup: 'direct-cadelago',
      isDirectLine: true,
      confidence: 'verified-primary',
      cardDates: 'SF → Napa, CA · Living',
      cardPlace: 'Napa Valley, California',
      cardDetail: 'Music Director · Composer · Marathon Legacy',
      bio: 'Harry Cadelago Jr.—son of Harry A. Cadelago Sr. and Helen Margaret Granelli, and father of Michael John Cadelago—is one of Northern California\'s most respected music educators and conductors. For decades, he served as Instrumental Music Director at Napa High School (retiring in 2008), leading marching bands, concert bands, jazz bands, and orchestras on memorable performances and tours from Hawaii to England. He also conducted the Napa Valley College Orchestra and Wind Ensemble (including a noted November 2019 concert with the Generation Gap Big Band), composed original band works published via Gantt Music, and continues performing on tuba and serving as Assistant Conductor of the Sonoma Hometown Band. Outside the concert hall, he is a celebrated long-distance runner honored in the Napa Valley Marathon Legacy Program.',
      stories: [
        'A Family Symphony: Music and endurance athletics run hand-in-hand in Harry Jr.\'s branch—from Harry Sr.\'s San Francisco marathon starts and Harry Jr.\'s Napa High School podium to daughter Angela\'s San Francisco Opera career and son Joe & Michael\'s running and cycling pursuits.'
      ],
      sources: [
        {
          label: 'Napa High Band / NVUSD & North Bay Bohemian',
          detail: 'Documents Harry Cadelago\'s decades as Napa High Instrumental Music Director through his 2008 retirement and international tours.'
        },
        {
          label: 'Sonoma Sun & Gantt Music',
          detail: 'Profiles his work as Napa Valley College conductor, published composer ("A Journey For Tomorrow", "A Moment In Time"), and Sonoma Hometown Band assistant conductor & tuba player.'
        },
        {
          label: 'Napa Valley Marathon Legacy Program',
          detail: 'Recognizes Harry Cadelago Jr. among multi-decade consecutive marathon finishers.'
        },
        {
          label: 'Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Names son Harry (Rosanne) Cadelago.'
        }
      ],
      researchLeads: [
        'Use the Scribe\'s Margin Note panel to record Harry Jr.\'s marriage details and maternal-side parents if desired for your family archive.'
      ],
      parents: ['harry-a-cadelago', 'helen-granelli'],
      spouses: ['rosanne-cadelago'],
      children: ['angela-cadelago-zullinger', 'michael-john-cadelago', 'joseph-cadelago'],
      siblings: ['elaine-cadelago-king']
    },
    {
      id: 'rosanne-cadelago',
      name: 'Rosanne Cadelago',
      shortTitle: 'Rosanne Cadelago',
      maidenName: '',
      nicknames: [],
      role: 'Wife of Harry Cadelago Jr.',
      generation: -1,
      x: 3240,
      y: 2350,
      w: 260,
      h: 132,
      birthDate: '20th Century',
      birthPlace: 'California (est.)',
      deathDate: 'Living',
      deathPlace: '',
      occupations: ['Member of the Napa Cadelago Family'],
      addresses: ['Napa, California'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'Napa, CA · Living',
      cardPlace: 'Napa, California',
      cardDetail: 'Wife of Harry Cadelago Jr.',
      bio: 'Rosanne Cadelago is named as the wife of Harry Cadelago Jr. ("Harry (Rosanne) Cadelago") in the June 2017 San Francisco obituary of Helen Margaret Cadelago. Publicly indexed records note a stepdaughter relationship in Harry\'s Napa family context without specifying individual maternal parentage across his children—so the family tree accurately charts Rosanne as Harry Jr.\'s spouse without assuming unverified biological lines.',
      stories: [
        'Scribe\'s Note: Because living maternal lineages are carefully protected in public archives, you can use the Margin Note box below to privately record your mother\'s full maiden name and maternal grandparents in your browser.'
      ],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Lists "loving mother of Harry (Rosanne) Cadelago."'
        }
      ],
      researchLeads: [
        'Optionally add Rosanne\'s maiden family or Michael\'s maternal line via private Scribe Notes (stored locally in your browser only).'
      ],
      parents: [],
      spouses: ['harry-cadelago-jr'],
      children: [],
      siblings: []
    },
    {
      id: 'elaine-cadelago-king',
      name: 'Elaine (Cadelago) King',
      shortTitle: 'Elaine Cadelago King',
      maidenName: 'Cadelago',
      nicknames: [],
      role: 'Paternal Aunt',
      generation: -1,
      x: 3740,
      y: 2350,
      w: 260,
      h: 132,
      birthDate: 'Mid-20th Century',
      birthPlace: 'San Francisco, California (est.)',
      deathDate: 'Living',
      deathPlace: '',
      occupations: [],
      addresses: ['268 Somerset St, San Francisco (youth est.)'],
      lineageGroup: 'collateral-king',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'SF · Living',
      cardPlace: 'San Francisco Bay Area',
      cardDetail: 'Daughter of Harry A. & Helen · Mother of Robert King',
      bio: 'Elaine (Cadelago) King is the daughter of Harry A. Cadelago Sr. and Helen Margaret Granelli, and sister of Harry Cadelago Jr. She married Jim King, and together they raised their son Robert King.',
      stories: [],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Lists "loving mother of Harry (Rosanne) Cadelago and Elaine (Jim) King" and grandson Robert King.'
        }
      ],
      researchLeads: [],
      parents: ['harry-a-cadelago', 'helen-granelli'],
      spouses: ['jim-king'],
      children: ['robert-king'],
      siblings: ['harry-cadelago-jr']
    },
    {
      id: 'jim-king',
      name: 'Jim King',
      shortTitle: 'Jim King',
      maidenName: '',
      nicknames: [],
      role: 'Paternal Uncle (by Marriage)',
      generation: -1,
      x: 4080,
      y: 2350,
      w: 250,
      h: 132,
      birthDate: 'Mid-20th Century',
      birthPlace: '',
      deathDate: 'Living',
      deathPlace: '',
      occupations: [],
      addresses: ['San Francisco Bay Area'],
      lineageGroup: 'collateral-king',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'Bay Area · Living',
      cardPlace: 'California',
      cardDetail: 'Husband of Elaine Cadelago King',
      bio: 'Jim King is the husband of Elaine (Cadelago) King and father of Robert King, named in Helen Margaret Cadelago\'s June 2017 San Francisco obituary.',
      stories: [],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Named as spouse of Elaine King.'
        }
      ],
      researchLeads: [],
      parents: [],
      spouses: ['elaine-cadelago-king'],
      children: ['robert-king'],
      siblings: []
    },

    /* =====================================================================
       TIER 5 — MICHAEL'S GENERATION (y = 2830)
       ===================================================================== */
    {
      id: 'angela-cadelago-zullinger',
      name: 'Angela (Cadelago) Zullinger',
      shortTitle: 'Angela Cadelago Zullinger',
      maidenName: 'Cadelago',
      nicknames: [],
      role: 'Sister of Michael John Cadelago',
      generation: 0,
      x: 2050,
      y: 2830,
      w: 260,
      h: 132,
      birthDate: 'Late 20th Century',
      birthPlace: 'Napa, California',
      deathDate: 'Living',
      deathPlace: '',
      occupations: [
        'Coloratura Soprano (San Francisco Opera Chorus, Jarvis Conservatory, Music in the Vineyards)',
        'Certified Public Accountant (CPA) & Arts Finance Professional'
      ],
      addresses: ['Napa & San Francisco Bay Area, CA'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'Napa → SF · Living',
      cardPlace: 'Napa & San Francisco, CA',
      cardDetail: 'SF Opera Soprano · CPA · Mother of Ellen & Hannah',
      bio: 'A native of Napa and daughter of music director Harry Cadelago Jr., Angela (Cadelago) Zullinger is an accomplished coloratura soprano and CPA. Trained locally in voice with Carolyn Bisel and piano with Marian Long, Angela went on to sing extensively with the San Francisco Opera Chorus, regional symphony orchestras, Jarvis Conservatory, and Music in the Vineyards, while also serving in arts finance. She married Chad Zullinger, and they have two daughters, Ellen and Hannah.',
      stories: [
        'Continuing the family\'s San Francisco-Napa bond, Angela returned from Napa to perform on the historic stage of the San Francisco Opera—just across town from where her grandparents Helen and Harry A. built their family home.'
      ],
      sources: [
        {
          label: 'Jarvis Conservatory, Music in the Vineyards & AudienceAccess Biographies',
          detail: 'Confirms Napa native Angela Cadelago, daughter of Napa HS Music Director Harry Cadelago, San Francisco Opera Chorus soprano & CPA.'
        },
        {
          label: 'Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Lists granddaughter Angela (Chad) Zullinger and great-granddaughters Ellen and Hannah Zullinger.'
        }
      ],
      researchLeads: [],
      parents: ['harry-cadelago-jr'],
      spouses: ['chad-zullinger'],
      children: ['ellen-zullinger', 'hannah-zullinger'],
      siblings: ['michael-john-cadelago', 'joseph-cadelago']
    },
    {
      id: 'chad-zullinger',
      name: 'Chad Zullinger',
      shortTitle: 'Chad Zullinger',
      maidenName: '',
      nicknames: [],
      role: 'Brother-in-Law',
      generation: 0,
      x: 2390,
      y: 2830,
      w: 240,
      h: 132,
      birthDate: 'Late 20th Century',
      birthPlace: '',
      deathDate: 'Living',
      deathPlace: '',
      occupations: [],
      addresses: ['San Francisco Bay Area / Northern CA'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'Bay Area · Living',
      cardPlace: 'California',
      cardDetail: 'Husband of Angela · Father of Ellen & Hannah',
      bio: 'Chad Zullinger is the husband of Angela (Cadelago) Zullinger and father of Ellen and Hannah Zullinger, named in Helen Margaret Cadelago\'s June 2017 obituary.',
      stories: [],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Named as spouse of Angela Zullinger.'
        }
      ],
      researchLeads: [],
      parents: [],
      spouses: ['angela-cadelago-zullinger'],
      children: ['ellen-zullinger', 'hannah-zullinger'],
      siblings: []
    },
    {
      id: 'michael-john-cadelago',
      name: 'Michael John Cadelago',
      shortTitle: 'Michael John Cadelago',
      maidenName: '',
      nicknames: ['Michael'],
      role: 'Proband · Subject of This Chart',
      generation: 0,
      x: 2860,
      y: 2830,
      w: 310,
      h: 148,
      birthDate: 'Late 20th Century',
      birthPlace: 'California',
      deathDate: 'Living',
      deathPlace: '',
      occupations: ['Regional Cycling & Cyclocross Enthusiast'],
      addresses: ['Napa Valley / Pacific Northwest'],
      lineageGroup: 'direct-cadelago',
      isDirectLine: true,
      isProband: true,
      confidence: 'verified-primary',
      cardDates: 'Proband · Living',
      cardPlace: 'California → Pacific Northwest',
      cardDetail: 'Son of Harry Jr. · Direct Cadelago-Granelli Heir',
      bio: 'Michael John Cadelago is the subject (proband) of this hand-sketched genealogical chart—son of Napa Valley music educator and conductor Harry Cadelago Jr., grandson of San Franciscans Harry A. Cadelago Sr. and Helen Margaret Granelli, and great-grandson of four Italian pioneers who crossed the Atlantic to build new lives in California: Alberto B. Cadelago (Liguria), Jennie Deri (Tuscany/Liguria), Giuseppe Granelli (Bedonia, Parma), and Clementina Albina Bonardi (Bedonia, Parma). Public regional athletic logs note his participation in Northern California / Pacific Northwest cycling and cyclocross racing.',
      stories: [
        'From the Apennines and Ligurian Coast to Today: This parchment traces Michael\'s documented family story across four continents and centuries—from 1171 Verona and 1747 Genoa to a 1917 ranch near Folsom, a 1939 Potrero Hill night fire, San Francisco\'s First & Market photography studios, Napa High School\'s concert stage, and today.'
      ],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Named among surviving grandchildren: "dear grandmother of Angela (Chad) Zullinger, Joseph (Amanda) Cadelago, Michael Cadelago, and Robert King."'
        },
        {
          label: 'CrossResults.com',
          detail: 'Records regional cycling/cyclocross event results for Michael Cadelago.'
        }
      ],
      researchLeads: [
        'Click "Trace Lineage to Michael" on any ancestor\'s dossier—or use Scribe Margin Notes—to add your maternal lineage and private family dates!'
      ],
      parents: ['harry-cadelago-jr'],
      spouses: [],
      children: [],
      siblings: ['angela-cadelago-zullinger', 'joseph-cadelago']
    },
    {
      id: 'joseph-cadelago',
      name: 'Joseph "Joe" Cadelago',
      shortTitle: 'Joseph "Joe" Cadelago',
      maidenName: '',
      nicknames: ['Joe'],
      role: 'Brother of Michael John Cadelago',
      generation: 0,
      x: 3340,
      y: 2830,
      w: 260,
      h: 132,
      birthDate: 'c. 1979 (Vintage HS \'97)',
      birthPlace: 'Napa, California (est.)',
      deathDate: 'Living',
      deathPlace: '',
      occupations: [
        'Public Sector Manager, Waste Management (Sacramento & Yolo Counties)',
        'Board Member, Davis & Woodland Chambers of Commerce; Rotary Club',
        '2025 Volunteer of the Year (West Sacramento Chamber of Commerce)',
        'Napa Valley Marathon Finisher'
      ],
      addresses: ['Napa, CA (Vintage HS \'97)', 'Sacramento / Yolo Region, CA'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'VHS \'97 · Napa → Sac Valley',
      cardPlace: 'Sacramento / Yolo, CA',
      cardDetail: 'Civic Leader · Marathoner · Husband of Amanda',
      bio: 'Joseph ("Joe") Cadelago is Michael\'s brother, grandson of Harry A. and Helen Cadelago. A 1997 graduate of Vintage High School in Napa, Joe attended Chico State—where he met his wife Amanda—and went on to serve as Public Sector Manager at Waste Management for Sacramento and Yolo Counties. A dedicated civic volunteer serving on the Davis and Woodland Chambers of Commerce boards and Rotary Club, Joe was named 2025 Volunteer of the Year by the West Sacramento Chamber of Commerce, and has also run the Napa Valley Marathon alongside the family\'s multi-generation running tradition.',
      stories: [
        'Full Circle to the Sacramento Valley: Working across Sacramento and Yolo Counties, Joe returned his career to the very valley where great-grandfather Alberto and great-grandmother Jennie first welcomed Virginia in 1917!'
      ],
      sources: [
        {
          label: 'AllLeadersMustServe.org, Woodland Rotary & West Sacramento News-Ledger (2025)',
          detail: 'Biographical profile: Waste Management Public Sector Manager, Chico State (met Amanda, married 20+ years), 2025 West Sacramento Volunteer of the Year.'
        },
        {
          label: 'Vintage High School Alumni (Class of 1997) & Napa Valley Marathon Records',
          detail: 'Confirms Napa roots and marathon participation.'
        },
        {
          label: 'Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Names grandson Joseph (Amanda) Cadelago.'
        }
      ],
      researchLeads: [],
      parents: ['harry-cadelago-jr'],
      spouses: ['amanda-cadelago'],
      children: [],
      siblings: ['angela-cadelago-zullinger', 'michael-john-cadelago']
    },
    {
      id: 'amanda-cadelago',
      name: 'Amanda Cadelago',
      shortTitle: 'Amanda Cadelago',
      maidenName: '',
      nicknames: [],
      role: 'Sister-in-Law',
      generation: 0,
      x: 3680,
      y: 2830,
      w: 240,
      h: 132,
      birthDate: 'Late 20th Century',
      birthPlace: '',
      deathDate: 'Living',
      deathPlace: '',
      occupations: ['Chico State Alumna'],
      addresses: ['Sacramento / Yolo Region, CA'],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'Sac Valley · Living',
      cardPlace: 'Northern California',
      cardDetail: 'Wife of Joseph Cadelago (m. 20+ yrs)',
      bio: 'Amanda Cadelago met her husband Joseph ("Joe") Cadelago while both were attending California State University, Chico; they have been married for over two decades and are named together in Helen Margaret Cadelago\'s June 2017 obituary.',
      stories: [],
      sources: [
        {
          label: 'AllLeadersMustServe.org & Legacy.com (2017)',
          detail: 'Confirms marriage of 20+ years after meeting at Chico State and listing in Helen Cadelago\'s obituary.'
        }
      ],
      researchLeads: [],
      parents: [],
      spouses: ['joseph-cadelago'],
      children: [],
      siblings: []
    },
    {
      id: 'robert-king',
      name: 'Robert King',
      shortTitle: 'Robert King',
      maidenName: '',
      nicknames: [],
      role: 'First Cousin of Michael John Cadelago',
      generation: 0,
      x: 4080,
      y: 2830,
      w: 240,
      h: 132,
      birthDate: 'Late 20th Century',
      birthPlace: 'California (est.)',
      deathDate: 'Living',
      deathPlace: '',
      occupations: [],
      addresses: ['San Francisco Bay Area'],
      lineageGroup: 'collateral-king',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'Bay Area · Living',
      cardPlace: 'California',
      cardDetail: 'Son of Elaine & Jim King · Cousin of Michael',
      bio: 'Robert King is Michael\'s first cousin, the son of Elaine (Cadelago) King and Jim King, and grandson of Harry A. and Helen Margaret Cadelago.',
      stories: [],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)',
          detail: 'Named among Helen\'s four grandchildren alongside Angela, Joseph, and Michael.'
        }
      ],
      researchLeads: [],
      parents: ['elaine-cadelago-king', 'jim-king'],
      spouses: [],
      children: [],
      siblings: []
    },

    /* =====================================================================
       TIER 6 — THE NEXT GENERATION (y = 3210)
       ===================================================================== */
    {
      id: 'ellen-zullinger',
      name: 'Ellen Zullinger',
      shortTitle: 'Ellen Zullinger',
      maidenName: '',
      nicknames: [],
      role: 'Niece of Michael John Cadelago',
      generation: 1,
      x: 2060,
      y: 3210,
      w: 230,
      h: 116,
      birthDate: 'Early 21st Century',
      birthPlace: 'California (est.)',
      deathDate: 'Living',
      deathPlace: '',
      occupations: [],
      addresses: [],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'Present Generation',
      cardPlace: 'California',
      cardDetail: 'Daughter of Angela & Chad · Great-granddaughter',
      bio: 'Ellen Zullinger is the daughter of Angela (Cadelago) and Chad Zullinger, niece of Michael John Cadelago, and one of the two great-granddaughters celebrated in Helen Margaret Cadelago\'s June 2017 San Francisco obituary.',
      stories: [],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)',
          detail: '"Proud great-grandmother of Ellen and Hannah Zullinger."'
        }
      ],
      researchLeads: [],
      parents: ['angela-cadelago-zullinger', 'chad-zullinger'],
      spouses: [],
      children: [],
      siblings: ['hannah-zullinger']
    },
    {
      id: 'hannah-zullinger',
      name: 'Hannah Zullinger',
      shortTitle: 'Hannah Zullinger',
      maidenName: '',
      nicknames: [],
      role: 'Niece of Michael John Cadelago',
      generation: 1,
      x: 2380,
      y: 3210,
      w: 230,
      h: 116,
      birthDate: 'Early 21st Century',
      birthPlace: 'California (est.)',
      deathDate: 'Living',
      deathPlace: '',
      occupations: [],
      addresses: [],
      lineageGroup: 'collateral-cadelago',
      isDirectLine: false,
      confidence: 'verified-primary',
      cardDates: 'Present Generation',
      cardPlace: 'California',
      cardDetail: 'Daughter of Angela & Chad · Great-granddaughter',
      bio: 'Hannah Zullinger is the daughter of Angela (Cadelago) and Chad Zullinger, niece of Michael John Cadelago, and great-granddaughter of Harry A. and Helen Margaret (Granelli) Cadelago.',
      stories: [],
      sources: [
        {
          label: 'San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)',
          detail: '"Proud great-grandmother of Ellen and Hannah Zullinger."'
        }
      ],
      researchLeads: [],
      parents: ['angela-cadelago-zullinger', 'chad-zullinger'],
      spouses: [],
      children: [],
      siblings: ['ellen-zullinger']
    }
  ];

  var UNIONS = [
    {
      id: 'u-marota',
      p1: 'fernando-marota',
      p2: 'theresa-marota',
      label: 'm. pre-1920 · SF',
      date: 'pre-1920',
      place: 'San Francisco, CA',
      isDirectLine: false,
      children: ['fred-marota-jr', 'sal-marota', 'nick-marota', 'cecilia-marota']
    },
    {
      id: 'u-alberto-jennie',
      p1: 'alberto-cadelago',
      p2: 'jennie-deri',
      label: 'm. pre-1917 · CA/Italy',
      date: 'pre-1917',
      place: 'Italy or California',
      isDirectLine: true,
      children: ['ernest-cadelago', 'virginia-cadelago', 'angelo-cadelago', 'harry-a-cadelago']
    },
    {
      id: 'u-giuseppe-albina',
      p1: 'giuseppe-granelli',
      p2: 'albina-bonardi',
      label: 'Bedonia → SF',
      date: 'c. 1920s',
      place: 'Bedonia / San Francisco',
      isDirectLine: true,
      children: ['helen-granelli']
    },
    {
      id: 'u-ernest-cecilia',
      p1: 'ernest-cadelago',
      p2: 'cecilia-marota',
      label: 'm. c. 1942–43 · 72 yrs',
      date: 'c. 1942–43',
      place: 'San Francisco, CA',
      isDirectLine: false,
      children: ['christopher-cadelago', 'teresa-cadelago', 'paul-cadelago', 'jean-cadelago']
    },
    {
      id: 'u-harry-helen',
      p1: 'harry-a-cadelago',
      p2: 'helen-granelli',
      label: 'Potrero → Portola, SF',
      date: 'c. 1940s–50s',
      place: 'San Francisco, CA',
      isDirectLine: true,
      children: ['harry-cadelago-jr', 'elaine-cadelago-king']
    },
    {
      id: 'u-harryjr-rosanne',
      p1: 'harry-cadelago-jr',
      p2: 'rosanne-cadelago',
      label: 'Napa Valley, CA',
      date: '',
      place: 'Napa, CA',
      isDirectLine: false,
      children: []
    },
    {
      id: 'u-elaine-jim',
      p1: 'elaine-cadelago-king',
      p2: 'jim-king',
      label: 'Bay Area',
      date: '',
      place: 'California',
      isDirectLine: false,
      children: ['robert-king']
    },
    {
      id: 'u-angela-chad',
      p1: 'angela-cadelago-zullinger',
      p2: 'chad-zullinger',
      label: 'Napa / SF',
      date: '',
      place: 'California',
      isDirectLine: false,
      children: ['ellen-zullinger', 'hannah-zullinger']
    },
    {
      id: 'u-joe-amanda',
      p1: 'joseph-cadelago',
      p2: 'amanda-cadelago',
      label: 'm. 20+ yrs · Chico St.',
      date: 'c. 2000s',
      place: 'California',
      isDirectLine: false,
      children: []
    }
  ];

  var EDGES = [
    /* Old-world horizon ocean-crossing edges */
    { fromType: 'person', from: 'house-marota', to: 'fernando-marota', kind: 'horizon', isDirectLine: false },
    { fromType: 'person', from: 'house-marota', to: 'theresa-marota', kind: 'horizon', isDirectLine: false },
    { fromType: 'person', from: 'house-cadelago', to: 'alberto-cadelago', kind: 'horizon', isDirectLine: true },
    { fromType: 'person', from: 'house-deri', to: 'jennie-deri', kind: 'horizon', isDirectLine: true },
    { fromType: 'person', from: 'house-granelli', to: 'giuseppe-granelli', kind: 'horizon', isDirectLine: true },
    { fromType: 'person', from: 'house-bonardi', to: 'albina-bonardi', kind: 'horizon', isDirectLine: true },

    /* Tier 2 -> Tier 3 */
    { fromType: 'union', from: 'u-marota', to: 'fred-marota-jr', kind: 'parent-child', isDirectLine: false },
    { fromType: 'union', from: 'u-marota', to: 'sal-marota', kind: 'parent-child', isDirectLine: false },
    { fromType: 'union', from: 'u-marota', to: 'nick-marota', kind: 'parent-child', isDirectLine: false },
    { fromType: 'union', from: 'u-marota', to: 'cecilia-marota', kind: 'parent-child', isDirectLine: false },

    { fromType: 'union', from: 'u-alberto-jennie', to: 'ernest-cadelago', kind: 'parent-child', isDirectLine: false },
    { fromType: 'union', from: 'u-alberto-jennie', to: 'virginia-cadelago', kind: 'parent-child', isDirectLine: false },
    { fromType: 'union', from: 'u-alberto-jennie', to: 'angelo-cadelago', kind: 'parent-child', isDirectLine: false },
    { fromType: 'union', from: 'u-alberto-jennie', to: 'harry-a-cadelago', kind: 'parent-child', isDirectLine: true },
    { fromType: 'union', from: 'u-alberto-jennie', to: 'alfred-cadelago', kind: 'unconfirmed', isDirectLine: false },

    { fromType: 'union', from: 'u-giuseppe-albina', to: 'helen-granelli', kind: 'parent-child', isDirectLine: true },

    /* Tier 3 -> Tier 4 */
    { fromType: 'union', from: 'u-ernest-cecilia', to: 'christopher-cadelago', kind: 'parent-child', isDirectLine: false },
    { fromType: 'union', from: 'u-ernest-cecilia', to: 'teresa-cadelago', kind: 'parent-child', isDirectLine: false },
    { fromType: 'union', from: 'u-ernest-cecilia', to: 'paul-cadelago', kind: 'parent-child', isDirectLine: false },
    { fromType: 'union', from: 'u-ernest-cecilia', to: 'jean-cadelago', kind: 'parent-child', isDirectLine: false },

    { fromType: 'person', from: 'virginia-cadelago', to: 'al-ceresa', kind: 'single-parent', isDirectLine: false, note: 'Ceresa marriage' },

    { fromType: 'union', from: 'u-harry-helen', to: 'harry-cadelago-jr', kind: 'parent-child', isDirectLine: true },
    { fromType: 'union', from: 'u-harry-helen', to: 'elaine-cadelago-king', kind: 'parent-child', isDirectLine: false },

    /* Tier 4 -> Tier 5 */
    { fromType: 'person', from: 'harry-cadelago-jr', to: 'angela-cadelago-zullinger', kind: 'parent-child', isDirectLine: false },
    { fromType: 'person', from: 'harry-cadelago-jr', to: 'michael-john-cadelago', kind: 'parent-child', isDirectLine: true },
    { fromType: 'person', from: 'harry-cadelago-jr', to: 'joseph-cadelago', kind: 'parent-child', isDirectLine: false },

    { fromType: 'union', from: 'u-elaine-jim', to: 'robert-king', kind: 'parent-child', isDirectLine: false },

    /* Tier 5 -> Tier 6 */
    { fromType: 'union', from: 'u-angela-chad', to: 'ellen-zullinger', kind: 'parent-child', isDirectLine: false },
    { fromType: 'union', from: 'u-angela-chad', to: 'hannah-zullinger', kind: 'parent-child', isDirectLine: false }
  ];

  var CHRONICLE = [
    {
      step: 1,
      year: '1171 – 1798',
      title: 'Deep Roots in Italy',
      caption: 'From medieval Granellus (Verona, 1171) and 13th-century Tuscan Deris to Maria Cadelago (b. c. 1747, Genova) and Franco Cadelago in the 1798 Ligurian Catasto.',
      targetId: 'house-cadelago',
      x: 2580,
      y: 790,
      scale: 0.62
    },
    {
      step: 2,
      year: '1843 – 1945',
      title: 'Liguria: Ink, Stone & Valor',
      caption: 'Dott. Francesco Cadelago publishes tragedies in 1843; Giuseppe commemorates Carlo at Staglieno (1892); Manrico Cadelago of Lizza di Levanto gives his life in the 1945 Resistance.',
      targetId: 'house-cadelago',
      x: 1920,
      y: 820,
      scale: 0.88
    },
    {
      step: 3,
      year: 'May 5, 1896',
      title: 'Bedonia in the Parma Apennines',
      caption: 'Clementina Albina Bonardi & Giuseppe Granelli trace their roots to Bedonia, Val di Taro, Parma—sending a thriving chain of emigrants across the Atlantic to San Francisco.',
      targetId: 'giuseppe-granelli',
      x: 3510,
      y: 1200,
      scale: 0.78
    },
    {
      step: 4,
      year: 'Jan 25, 1917',
      title: 'First Arrival in Perkins, California',
      caption: 'Italian pioneers Alberto B. Cadelago and Jennie Deri welcome their eldest daughter Virginia in Perkins near Folsom and Sacramento before moving west to San Francisco.',
      targetId: 'alberto-cadelago',
      x: 2240,
      y: 1450,
      scale: 0.82
    },
    {
      step: 5,
      year: '1926 – 1930',
      title: 'Neighbors on Potrero Hill',
      caption: 'Alberto & Jennie settle at 930 Texas St while Giuseppe & Albina Granelli raise young Helen (b. April 22, 1926) just three blocks away at 534 & 468 Utah St.',
      targetId: 'helen-granelli',
      x: 2880,
      y: 1500,
      scale: 0.72
    },
    {
      step: 6,
      year: 'February 1939',
      title: 'The Barking Dog on Texas Street',
      caption: 'A faithful dog wakes 13-year-old Harry A. Cadelago during a midnight blaze at 930 Texas St; Harry rouses father Alberto to rescue the neighboring Valverdi family.',
      targetId: 'harry-a-cadelago',
      x: 2480,
      y: 1560,
      scale: 0.84
    },
    {
      step: 7,
      year: '1942 – 1955',
      title: 'WWII Service & San Francisco Trades',
      caption: 'Ernie serves as a Navy reconnaissance photographer and marries Cecilia Marota (72 years); Harry A. tends gardens from 268 Somerset St; Nick & Sal Marota join the SFPD.',
      targetId: 'ernest-cadelago',
      x: 1880,
      y: 1830,
      scale: 0.75
    },
    {
      step: 8,
      year: 'Mid–Late 20th c.',
      title: 'The Baton Passes to Napa Valley',
      caption: 'Harry Cadelago Jr. leads Napa High School\'s bands and orchestras on tours to Hawaii and England, conducts at Napa Valley College, and runs Napa Valley Marathons alongside Harry Sr.',
      targetId: 'harry-cadelago-jr',
      x: 2940,
      y: 2280,
      scale: 0.86
    },
    {
      step: 9,
      year: '1997 – 2025',
      title: 'Opera Stages, Civic Halls & Cyclocross',
      caption: 'Angela sings with the San Francisco Opera Chorus, Joe earns 2025 Volunteer of the Year back in the Sacramento Valley, and Michael John Cadelago carries the line forward.',
      targetId: 'michael-john-cadelago',
      x: 2860,
      y: 2800,
      scale: 0.82
    },
    {
      step: 10,
      year: '2013 – 2017',
      title: 'Remembering the San Francisco Elders',
      caption: 'Virginia (age 96, Napa), Ernie (2015, SF), and Helen Margaret Granelli Cadelago (age 91, June 21, 2017, laid to rest at Colma\'s Italian Cemetery) leave a deeply documented legacy.',
      targetId: 'helen-granelli',
      x: 3120,
      y: 1920,
      scale: 0.85
    },
    {
      step: 11,
      year: 'June 21, 2026',
      title: 'A 106-Year Centenary',
      caption: 'Cecilia Marota Cadelago passes peacefully in San Francisco at age 106—marking over a century of memory connecting North Beach\'s Larkin Street flat to the present generation.',
      targetId: 'cecilia-marota',
      x: 1340,
      y: 1860,
      scale: 0.92
    },
    {
      step: 12,
      year: 'Present Day',
      title: 'Michael John Cadelago — Your Place on the Parchment',
      caption: 'Navigate freely, highlight your direct bloodline from 1747 Liguria and 1171 Verona, inspect primary directory citations, and add private family margin notes.',
      targetId: 'michael-john-cadelago',
      x: 2860,
      y: 2830,
      scale: 1.05
    }
  ];

  NS.DATA = {
    WORLD: WORLD,
    ERAS: ERAS,
    PEOPLE: PEOPLE,
    UNIONS: UNIONS,
    EDGES: EDGES,
    CHRONICLE: CHRONICLE
  };
})(window);
