(function (global) {
  'use strict';

  var NS = (global.CadelagoTree = global.CadelagoTree || {});

  var WORLD = {
  "width": 12200,
  "height": 6180,
  "margin": 140
};

  var ERAS = [
  {
    "id": "era-huguenot",
    "tier": 1,
    "y": 560,
    "bandTop": 430,
    "bandBottom": 720,
    "lineStartX": 2740,
    "roman": "I",
    "title": "French Huguenot Pioneers",
    "subtitle": "Normandy (1626) → Charles Parish, Virginia",
    "years": "1626 – 1693"
  },
  {
    "id": "era-colonial-founders",
    "tier": 2,
    "y": 900,
    "bandTop": 720,
    "bandBottom": 1080,
    "lineStartX": 2740,
    "roman": "II",
    "title": "17th-Century Colonial Virginia & Irish Founders",
    "subtitle": "York · Surry · Essex Cos., VA · Co. Mayo",
    "years": "1637 – 1750"
  },
  {
    "id": "era-colonial-va",
    "tier": 3,
    "y": 1260,
    "bandTop": 1080,
    "bandBottom": 1440,
    "lineStartX": 2740,
    "roman": "III",
    "title": "Colonial Virginia Second Generation",
    "subtitle": "Charles Parish · Goochland · Essex Co., VA",
    "years": "1662 – 1752"
  },
  {
    "id": "era-colonial-ireland",
    "tier": 4,
    "y": 1620,
    "bandTop": 1440,
    "bandBottom": 1800,
    "lineStartX": 2740,
    "roman": "IV",
    "title": "Virginia Patriots & Anglo-Irish Sligo–Mayo",
    "subtitle": "Pittsylvania VA · Greenville SC · Ballina · Kilglass",
    "years": "1668 – 1795"
  },
  {
    "id": "era-revolution",
    "tier": 5,
    "y": 1980,
    "bandTop": 1800,
    "bandBottom": 2160,
    "lineStartX": 2740,
    "roman": "V",
    "title": "American Revolution Patriots, Irish Gentry & Gloucestershire",
    "subtitle": "VA Patriots · Co. Sligo · King's Stanley (1758)",
    "years": "1694 – 1831"
  },
  {
    "id": "era-frontier-ky",
    "tier": 6,
    "y": 2340,
    "bandTop": 2160,
    "bandBottom": 2520,
    "lineStartX": 2740,
    "roman": "VI",
    "title": "Kentucky Frontier, Sligo, Tuscany & English Shires",
    "subtitle": "KY · Sligo · Bagni San Giuliano (1767) · Heref. & Gloucs.",
    "years": "1748 – 1857"
  },
  {
    "id": "era-atlantic-mo",
    "tier": 7,
    "y": 2700,
    "bandTop": 2520,
    "bandBottom": 2880,
    "lineStartX": 145,
    "roman": "VII",
    "title": "Calabria, Pisa, Prussia, Missouri Frontier & British Shires",
    "subtitle": "Maierà (1765) · Pisa · Prussia · MO · Sligo · Heref./Yorks.",
    "years": "1765 – 1883"
  },
  {
    "id": "era-scholars-pioneers",
    "tier": 8,
    "y": 3080,
    "bandTop": 2880,
    "bandBottom": 3280,
    "lineStartX": 145,
    "roman": "VIII",
    "title": "Old-World Ancestors, Midwest Scholars & Pioneer Families",
    "subtitle": "Calabria · Pisa · Bedonia · WV · OH · Prussia · Wales & Yorks.",
    "years": "1795 – 1921"
  },
  {
    "id": "era-horizon-ca",
    "tier": 9,
    "y": 3540,
    "bandTop": 3280,
    "bandBottom": 3780,
    "lineStartX": 145,
    "roman": "IX",
    "title": "Italian & British Grandparents · 19th-c. California Pioneers",
    "subtitle": "Maierà · Sesta Godano · Pisa · Bedonia · Upper Lake · Leeds",
    "years": "1833 – 1958"
  },
  {
    "id": "era-great-grandparents",
    "tier": 10,
    "y": 4060,
    "bandTop": 3780,
    "bandBottom": 4320,
    "lineStartX": 145,
    "roman": "X",
    "title": "Great-Grandparents Across Italy, California, Wales & Leeds",
    "subtitle": "SF Potrero Hill · Lake County · Llanwrtyd Wells → Leeds",
    "years": "1871 – 1999"
  },
  {
    "id": "era-grandparents",
    "tier": 11,
    "y": 4580,
    "bandTop": 4320,
    "bandBottom": 4840,
    "lineStartX": 145,
    "roman": "XI",
    "title": "Grandparents, WWII Veterans & Extended Elders",
    "subtitle": "SF · Napa · Upper Lake · Wales & England",
    "years": "1908 – 2026"
  },
  {
    "id": "era-parents",
    "tier": 12,
    "y": 5100,
    "bandTop": 4840,
    "bandBottom": 5350,
    "lineStartX": 145,
    "roman": "XII",
    "title": "Parents, Aunts, Uncles & First Cousins",
    "subtitle": "San Francisco · Napa Valley · Sacramento · United Kingdom",
    "years": "1940s – Present"
  },
  {
    "id": "era-proband",
    "tier": 13,
    "y": 5580,
    "bandTop": 5350,
    "bandBottom": 5800,
    "lineStartX": 145,
    "roman": "XIII",
    "title": "Michael John Cadelago & Siblings",
    "subtitle": "Napa Valley · San Francisco · Sacramento Valley",
    "years": "Present Generation"
  },
  {
    "id": "era-next-gen",
    "tier": 14,
    "y": 5960,
    "bandTop": 5800,
    "bandBottom": 6140,
    "lineStartX": 145,
    "roman": "XIV",
    "title": "The Next Generation",
    "subtitle": "Nieces & Emerging Branches",
    "years": "21st Century"
  }
];

  var PEOPLE = [
  {
    "id": "henry-fayson-van-doveracke",
    "name": "Henry Fayson Van Doveracke",
    "shortTitle": "Henry Van Doveracke",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 10x Great-Grandfather",
    "generation": -12,
    "x": 4866,
    "y": 560,
    "w": 260,
    "h": 140,
    "birthDate": "1626",
    "birthPlace": "Douveria, Normandy, France",
    "deathDate": "May 7, 1693",
    "deathPlace": "Charles Parish, York County, Virginia",
    "occupations": [
      "Cooper (Barrelmaker)",
      "French Huguenot Immigrant"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1626 – 1693 · Normandy → VA",
    "cardPlace": "Douveria, Normandy → York Co.",
    "cardDetail": "French Huguenot cooper · Father of Elizabeth",
    "bio": "Born in Douveria, Normandy, France in 1626, Henry Fayson Van Doveracke was a French Huguenot cooper who emigrated to colonial Virginia by mid-century, settling in Charles Parish, York County. His anglicized surname 'Fason' passed to his daughter Elizabeth (Fason) Clark, making him Michael's earliest documented continental European ancestor on the maternal wing.",
    "stories": [
      "A Protestant Huguenot craftsman who crossed the Atlantic from Normandy to Tidewater Virginia nearly four centuries ago."
    ],
    "sources": [
      {
        "label": "WikiTree Van_Doveracke-1 & Charles Parish Register",
        "detail": "Documents Normandy origin (1626), cooper trade, marriage to Rebecca Plouvier, and death May 7, 1693 in York Co., VA."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "rebecca-plouvier"
    ],
    "children": [
      "elizabeth-fason"
    ],
    "siblings": []
  },
  {
    "id": "rebecca-plouvier",
    "name": "Rebecca (Plouvier) Van Doveracke",
    "shortTitle": "Rebecca (Plouvier)",
    "maidenName": "Plouvier",
    "nicknames": [],
    "role": "Maternal 10x Great-Grandmother",
    "generation": -12,
    "x": 5206,
    "y": 560,
    "w": 255,
    "h": 140,
    "birthDate": "c. 1634",
    "birthPlace": "Charles Parish, York County, Virginia",
    "deathDate": "May 10, 1671",
    "deathPlace": "Charles Parish, York County, Virginia",
    "occupations": [
      "Colonial Virginia Matriarch"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1634 – 1671 · York Co., VA",
    "cardPlace": "Charles Parish, York Co., VA",
    "cardDetail": "Daughter of Peter Plouvier (1615–1677)",
    "bio": "Rebecca Plouvier was born around 1634 in York County, Virginia, daughter of early Poquoson settler Peter Plouvier (1615–1677). She married French Huguenot cooper Henry Fayson Van Doveracke and was buried in Charles Parish on May 10, 1671.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Plouvier-7 & Charles Parish Registers",
        "detail": "Records birth c. 1634, parentage (Peter Plouvier of Poquoson), and burial May 10, 1671 in Charles Parish, York Co., VA."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "henry-fayson-van-doveracke"
    ],
    "children": [
      "elizabeth-fason"
    ],
    "siblings": []
  },
  {
    "id": "thomas-kerby",
    "name": "Thomas Kerby (Kirby)",
    "shortTitle": "Thomas Kerby (Kirby)",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandfather",
    "generation": -11,
    "x": 4366,
    "y": 900,
    "w": 255,
    "h": 140,
    "birthDate": "c. 1618–1628",
    "birthPlace": "England",
    "deathDate": "June 20, 1668",
    "deathPlace": "Charles Parish, York County, Virginia",
    "occupations": [
      "Colonial Virginia Planter"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "arr. 1639 – d. 1668 · VA",
    "cardPlace": "Charles Parish, York Co., VA",
    "cardDetail": "Will asks son Robert be taught reading",
    "bio": "Thomas Kerby arrived in Virginia by 1639 and was established in Charles Parish, York County as early as 1645. He died June 20, 1668; his York County will mentions his young son Robert (aged six), explicitly directing that the boy be taught reading and writing.",
    "stories": [
      "His 1668 will left an explicit plea for his six-year-old son Robert to receive an education in reading and writing."
    ],
    "sources": [
      {
        "label": "William & Mary College Quarterly, Vol. 14, No. 3 (Jan. 1906), p. 154",
        "detail": "Documents arrival by 1645, wife Mary (bur. Feb. 8, 1666), death June 20, 1668, and 1668 York County will naming son Robert."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "mary-kerby"
    ],
    "children": [
      "robert-kerby"
    ],
    "siblings": [],
    "relicPhoto": "assets/photos/thomas-kerby-wmq-1906.jpg",
    "relicCaption": "1906 William & Mary College Quarterly (Vol. 14, No. 3, p. 154) — Primary chronicle of Thomas Kerby (d. 1668) & Robert Kerby (1662–1727)",
    "relicCredit": "William & Mary Quarterly / WikiTree Kirby-544"
  },
  {
    "id": "mary-kerby",
    "name": "Mary (—) Kerby",
    "shortTitle": "Mary (—) Kerby",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandmother",
    "generation": -11,
    "x": 4686,
    "y": 900,
    "w": 245,
    "h": 140,
    "birthDate": "Unknown",
    "birthPlace": "England or Virginia",
    "deathDate": "bur. February 8, 1666",
    "deathPlace": "Charles Parish, York County, Virginia",
    "occupations": [
      "Colonial Virginia Matriarch"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "bur. Feb 8, 1666 · VA",
    "cardPlace": "Charles Parish, York Co., VA",
    "cardDetail": "Wife of Thomas Kerby · Mother of Robert",
    "bio": "Mary was the wife of Thomas Kerby of Charles Parish, York County, Virginia, and mother of Robert Kerby (born May 1, 1662). As documented in the Charles Parish register and the 1906 William and Mary Quarterly, she died and was buried February 8, 1666 (her maiden surname is unrecorded in the surviving parish register).",
    "stories": [],
    "sources": [
      {
        "label": "Charles Parish Register & William & Mary Quarterly Vol. 14, p. 154",
        "detail": "Records burial Feb. 8, 1666 as wife of Thomas Kerby and mother of Robert Kerby (b. 1662)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "thomas-kerby"
    ],
    "children": [
      "robert-kerby"
    ],
    "siblings": []
  },
  {
    "id": "john-clark",
    "name": "John Clark (Clarke)",
    "shortTitle": "John Clark",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandfather",
    "generation": -11,
    "x": 5036,
    "y": 900,
    "w": 245,
    "h": 140,
    "birthDate": "c. 1652",
    "birthPlace": "York County, Virginia",
    "deathDate": "Post-1680",
    "deathPlace": "Charles Parish, York County, Virginia",
    "occupations": [
      "Colonial Virginia Planter"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "b. c. 1652 · York Co., VA",
    "cardPlace": "Charles Parish, York Co., VA",
    "cardDetail": "Father of Catherine (Clarke) Kerby",
    "bio": "John Clark lived in Charles Parish, York County, Virginia, where he married Elizabeth Fason (daughter of Huguenot cooper Henry Fayson Van Doveracke). Together they were the parents of Catherine (Clarke) Kerby (1672–1745).",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Clark-28257 & Charles Parish Registers",
        "detail": "Documents marriage to Elizabeth Fason and daughter Catherine Clarke (b. Dec. 1, 1672)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "elizabeth-fason"
    ],
    "children": [
      "catherine-clarke"
    ],
    "siblings": []
  },
  {
    "id": "elizabeth-fason",
    "name": "Elizabeth (Fason) Clark",
    "shortTitle": "Elizabeth (Fason)",
    "maidenName": "Fason",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandmother",
    "generation": -11,
    "x": 5346,
    "y": 900,
    "w": 250,
    "h": 140,
    "birthDate": "February 18, 1652",
    "birthPlace": "Charles Parish, York County, Virginia",
    "deathDate": "January 19, 1698",
    "deathPlace": "Charles Parish, York County, Virginia",
    "occupations": [
      "Colonial Virginia Matriarch"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1652 – 1698 · York Co., VA",
    "cardPlace": "Charles Parish, York Co., VA",
    "cardDetail": "Daughter of Henry Van Doveracke",
    "bio": "Born February 18, 1652 in Charles Parish, York County, Virginia to Normandy Huguenot Henry Fayson Van Doveracke and Rebecca Plouvier, Elizabeth married John Clark and died January 19, 1698.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Fason-47 & Charles Parish Registers",
        "detail": "Records birth Feb. 18, 1652 and death Jan. 19, 1698 in Charles Parish, York Co., VA."
      }
    ],
    "researchLeads": [],
    "parents": [
      "henry-fayson-van-doveracke",
      "rebecca-plouvier"
    ],
    "spouses": [
      "john-clark"
    ],
    "children": [
      "catherine-clarke"
    ],
    "siblings": []
  },
  {
    "id": "bartholomew-owen",
    "name": "Bartholomew Owen, Gent.",
    "shortTitle": "Bartholomew Owen",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandfather",
    "generation": -11,
    "x": 5766,
    "y": 900,
    "w": 255,
    "h": 140,
    "birthDate": "c. 1637",
    "birthPlace": "England or Virginia",
    "deathDate": "January 31, 1677",
    "deathPlace": "Grayes Creek, Southwark Parish, Surry Co., VA",
    "occupations": [
      "Gentleman Planter",
      "Surry County Landholder"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1637 – 1677 · Surry VA",
    "cardPlace": "Grayes Creek, Surry Co., VA",
    "cardDetail": "1658 court & 200-acre 1661 indenture",
    "bio": "Styled 'Gentleman' in colonial Surry County, Virginia court records as early as 1658, Bartholomew Owen acquired a 200-acre tract on Grayes Creek in Southwark Parish by indenture on March 1, 1661. He died January 31, 1677 leaving his widow Joanna (Jennings) Owen and young son William Owen.",
    "stories": [],
    "sources": [
      {
        "label": "Surry County VA Court Records (1658) & Indenture (Mar. 1, 1661)",
        "detail": "Primary land and court entries plus WikiTree Owen-3244 recording death Jan. 31, 1677."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "joanna-jennings"
    ],
    "children": [
      "william-owen"
    ],
    "siblings": []
  },
  {
    "id": "joanna-jennings",
    "name": "Joanna (Jennings) Owen",
    "shortTitle": "Joanna (Jennings)",
    "maidenName": "Jennings",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandmother",
    "generation": -11,
    "x": 6086,
    "y": 900,
    "w": 250,
    "h": 140,
    "birthDate": "c. 1650",
    "birthPlace": "Surry County, Virginia",
    "deathDate": "1710",
    "deathPlace": "Henrico County, Virginia",
    "occupations": [
      "Colonial Virginia Matriarch"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1650 – 1710 · VA",
    "cardPlace": "Surry → Henrico Co., VA",
    "cardDetail": "Daughter of John Jennings (1617–1679)",
    "bio": "Born around 1650 in Surry County, Virginia, Joanna was the daughter of English immigrant John Jennings (1617–1679, Isle of Wight Co., VA). After Bartholomew Owen's death in 1677, she lived until 1710 in Henrico County, Virginia.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Jennings-2273 & Surry/Henrico VA Records",
        "detail": "Documents parentage (John Jennings), marriage to Bartholomew Owen, and death in Henrico Co. (1710)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "bartholomew-owen"
    ],
    "children": [
      "william-owen"
    ],
    "siblings": []
  },
  {
    "id": "robert-brooke-sr",
    "name": "Robert Brooke of Farmers Hall",
    "shortTitle": "Robert Brooke (Sr.)",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandfather",
    "generation": -11,
    "x": 6566,
    "y": 900,
    "w": 265,
    "h": 142,
    "birthDate": "c. 1653",
    "birthPlace": "Virginia or England",
    "deathDate": "1714",
    "deathPlace": "Farmers Hall, Essex County, Virginia",
    "occupations": [
      "Gentleman Justice of the Old Court (1692–1706)",
      "Planter"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1653 – 1714 · Essex VA",
    "cardPlace": "Farmers Hall, Essex Co., VA",
    "cardDetail": "Gentleman Justice (1692–1706) · Plaque",
    "bio": "Robert Brooke of Farmers Hall (aged 40 when witnessing a 1693 deed) served as Gentleman Justice of the Old Court of Essex County, Virginia from 1692 to 1706. His marble memorial plaque in Essex County commemorates him alongside his son Robert Brooke Jr. (Clerk of the Court 1700 and 1716 Knight of the Golden Horseshoe) and Judge Francis T. Brooke of the Virginia Supreme Court of Appeals. His daughter Mary Brooke married Leonard Tarrant Sr.",
    "stories": [
      "Commemorated on a historic marble courthouse plaque in Essex County, Virginia as 'Gentleman Justice of ye old Court, 1692–1706'."
    ],
    "sources": [
      {
        "label": "Virginia Magazine of History & Biography, Vol. 9",
        "detail": "Brooke of Farmers Hall genealogy, 1693 deposition aged 40, and Essex County Courthouse marble memorial plaque (WikiTree Brooke-20)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "catherine-booth"
    ],
    "children": [
      "mary-brooke"
    ],
    "siblings": [],
    "relicPhoto": "assets/photos/robert-brooke-plaque.jpg",
    "relicCaption": "Marble Memorial Plaque — 'IN MEMORIAM · ROBERT BROOKE, Gentleman Justice of ye old Court, 1692–1706' (with son Robert Brooke Jr., 1716 Horse-shoe Knight)",
    "relicCredit": "Essex County, Virginia Memorial / WikiTree Brooke-20"
  },
  {
    "id": "catherine-booth",
    "name": "Catherine (Booth) Brooke",
    "shortTitle": "Catherine (Booth)",
    "maidenName": "Booth",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandmother",
    "generation": -11,
    "x": 6896,
    "y": 900,
    "w": 250,
    "h": 140,
    "birthDate": "c. 1664",
    "birthPlace": "Old Rappahannock County, Virginia",
    "deathDate": "1701",
    "deathPlace": "Essex County, Virginia",
    "occupations": [
      "Colonial Virginia Matriarch"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1664 – 1701 · VA",
    "cardPlace": "Old Rappahannock → Essex",
    "cardDetail": "Proved by June 19, 1689 Power of Atty.",
    "bio": "Catherine Booth was born around 1664 in Old Rappahannock County, Virginia, sister of Humphrey Booth (1635 London – 1685 VA). Her marriage to Robert Brooke of Farmers Hall is proved by a June 19, 1689 power of attorney recorded in Old Rappahannock County.",
    "stories": [],
    "sources": [
      {
        "label": "Old Rappahannock Co. Power of Attorney (June 19, 1689)",
        "detail": "Proves Catherine Booth's marriage to Robert Brooke and kinship to Humphrey Booth (WikiTree Booth-849)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "robert-brooke-sr"
    ],
    "children": [
      "mary-brooke"
    ],
    "siblings": []
  },
  {
    "id": "james-orme",
    "name": "James Orme of County Mayo",
    "shortTitle": "James Orme",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandfather",
    "generation": -11,
    "x": 8719,
    "y": 900,
    "w": 255,
    "h": 140,
    "birthDate": "c. 1643",
    "birthPlace": "England or Ireland",
    "deathDate": "1707",
    "deathPlace": "County Mayo, Ireland",
    "occupations": [
      "Anglo-Irish Landholder"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-irish",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1643 – 1707 · Mayo",
    "cardPlace": "County Mayo, Ireland",
    "cardDetail": "Settled in Co. Mayo by 1671",
    "bio": "James Orme settled in County Mayo, Ireland by 1671 and died there in 1707. He and his wife Elizabeth Barrow were parents of Robert Orme (1680–1769) of County Mayo. (Note: While Burke's Landed Gentry speculated a connection to William Orme and Anne Brudenell of Staffordshire, modern genealogists treat that link as unproved and it is intentionally excluded here.)",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Orme-812 & County Mayo Settlement Records",
        "detail": "Documents settlement in County Mayo by 1671, marriage to Elizabeth Barrow, and death in 1707."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "elizabeth-barrow"
    ],
    "children": [
      "robert-orme"
    ],
    "siblings": []
  },
  {
    "id": "elizabeth-barrow",
    "name": "Elizabeth (Barrow) Orme",
    "shortTitle": "Elizabeth (Barrow)",
    "maidenName": "Barrow",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandmother",
    "generation": -11,
    "x": 9039,
    "y": 900,
    "w": 250,
    "h": 140,
    "birthDate": "c. 1650",
    "birthPlace": "County Cork, Ireland",
    "deathDate": "July 1718",
    "deathPlace": "County Mayo, Ireland",
    "occupations": [
      "Anglo-Irish Matriarch"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-irish",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1650 – 1718 · Ireland",
    "cardPlace": "Cork → County Mayo",
    "cardDetail": "Daughter of Thomas Barrow (1610–1680)",
    "bio": "Born around 1650 in County Cork, Ireland, daughter of Thomas Barrow (1610 Middlesex – 1680 Ireland), Elizabeth married James Orme and died in County Mayo in July 1718.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Barrow-3071 & Anglo-Irish Probate Records",
        "detail": "Records Cork origin, parentage (Thomas Barrow), marriage to James Orme, and death July 1718 in Co. Mayo."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "james-orme"
    ],
    "children": [
      "robert-orme"
    ],
    "siblings": []
  },
  {
    "id": "james-johnston",
    "name": "James Johnston",
    "shortTitle": "James Johnston",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandfather",
    "generation": -11,
    "x": 9439,
    "y": 900,
    "w": 245,
    "h": 140,
    "birthDate": "c. 1650",
    "birthPlace": "Ireland",
    "deathDate": "1707",
    "deathPlace": "Ireland",
    "occupations": [
      "Irish Gentry"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-irish",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1650 – 1707 · Ireland",
    "cardPlace": "Ireland",
    "cardDetail": "Father of Elizabeth (Johnston) Orme",
    "bio": "James Johnston (c. 1650–1707) and Elizabeth Leslie were the parents of Elizabeth (Johnston) Orme (1685–1761) of County Mayo, Ireland.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Johnston-29040",
        "detail": "Documents marriage to Elizabeth Leslie and daughter Elizabeth (Johnston) Orme (1685–1761)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "elizabeth-leslie"
    ],
    "children": [
      "elizabeth-johnston"
    ],
    "siblings": []
  },
  {
    "id": "elizabeth-leslie",
    "name": "Elizabeth (Leslie) Johnston",
    "shortTitle": "Elizabeth (Leslie)",
    "maidenName": "Leslie",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandmother",
    "generation": -11,
    "x": 9759,
    "y": 900,
    "w": 250,
    "h": 140,
    "birthDate": "c. 1658",
    "birthPlace": "Ireland",
    "deathDate": "1750",
    "deathPlace": "Ireland",
    "occupations": [
      "Irish Matriarch"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-irish",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1658 – 1750 · Ireland",
    "cardPlace": "Ireland",
    "cardDetail": "Mother of Elizabeth (Johnston) Orme",
    "bio": "Elizabeth Leslie (c. 1658–1750) married James Johnston in Ireland and lived into her nineties; their daughter Elizabeth married Robert Orme of County Mayo.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Leslie-4978",
        "detail": "Documents lifespan c. 1658–1750 in Ireland and daughter Elizabeth (Johnston) Orme."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "james-johnston"
    ],
    "children": [
      "elizabeth-johnston"
    ],
    "siblings": []
  },
  {
    "id": "robert-kerby",
    "name": "Robert Kerby (Kirby)",
    "shortTitle": "Robert Kerby",
    "maidenName": "",
    "nicknames": [
      "Kirby"
    ],
    "role": "Maternal 8x Great-Grandfather",
    "generation": -10,
    "x": 4666,
    "y": 1260,
    "w": 255,
    "h": 138,
    "birthDate": "May 1, 1662",
    "birthPlace": "Charles Parish, York County, Colony of Virginia",
    "deathDate": "April 25, 1727",
    "deathPlace": "Charles Parish, York County, Colony of Virginia",
    "occupations": [
      "Colonial Virginia Planter (York County)"
    ],
    "addresses": [
      "Charles Parish, York County, Virginia Colony"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1662 – 1727 · York Co., VA",
    "cardPlace": "Charles Parish, Virginia",
    "cardDetail": "Son of Thomas Kirby (arr. VA 1639)",
    "bio": "Robert Kerby was born on May 1, 1662, in Charles Parish, York County, Colony of Virginia, son of Thomas Kirby (who arrived in Virginia by 1639 and died in York County in 1668) and Mary (Ray) Kerby. By January 1690, Robert married widow Catherine (Clarke) Tompkins in Charles Parish, where their son John was born in July 1698. Robert died on April 25, 1727.",
    "stories": [
      "Represents the earliest documented American arrival in Michael's verified pedigree: father Thomas Kirby's 1639 Virginia settlement predates the American Revolution by 137 years."
    ],
    "sources": [
      {
        "label": "WikiTree Kerby-44 / Kirby-544 & Charles Parish Register",
        "detail": "Records birth (May 1, 1662), marriage to Catherine Clark Tompkins, son John's 1698 birth, and death (Apr 25, 1727)."
      }
    ],
    "researchLeads": [
      "Browse York County VA probate wills/inventories on FamilySearch for Thomas Kirby (1668) and Robert Kerby (1727)."
    ],
    "parents": [
      "thomas-kerby",
      "mary-kerby"
    ],
    "spouses": [
      "catherine-clarke"
    ],
    "children": [
      "john-kerby"
    ],
    "siblings": []
  },
  {
    "id": "catherine-clarke",
    "name": "Catherine (Clarke) Kerby",
    "shortTitle": "Catherine Clarke",
    "maidenName": "Clarke",
    "nicknames": [
      "Clark"
    ],
    "role": "Maternal 8x Great-Grandmother",
    "generation": -10,
    "x": 5026,
    "y": 1260,
    "w": 255,
    "h": 138,
    "birthDate": "December 1, 1672",
    "birthPlace": "Charles Parish, York County, Colony of Virginia",
    "deathDate": "May 30, 1745",
    "deathPlace": "Charles Parish, York County, Colony of Virginia",
    "occupations": [
      "Colonial Virginia Matriarch"
    ],
    "addresses": [
      "Charles Parish, York County, Virginia Colony"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1672 – 1745 · York Co., VA",
    "cardPlace": "Charles Parish, Virginia",
    "cardDetail": "Granddaughter of French Huguenot (1626 Normandy)",
    "bio": "Born December 1, 1672, in Charles Parish, York County, Virginia to John Clark and Elizabeth Fason (b. Feb 18, 1652). Her maternal grandfather, Henry Fayson Van Doveracke (b. 1626 in Douveria, Normandy, France; d. May 7, 1693, York Co., VA), was a French Huguenot cooper and early settler who married Rebecca Plouvier (b. 1634, Virginia). Catherine married Samuel Tompkins first and Robert Kerby by January 1690.",
    "stories": [
      "French Huguenot Horizon: Through Catherine's mother Elizabeth Fason, Michael's maternal ancestry traces back to Norman Huguenot cooper Henry Fayson Van Doveracke (b. 1626, France)."
    ],
    "sources": [
      {
        "label": "Charles Parish Register, York Co., VA (via WikiTree Clarke-7407 & Van_Doveracke-1)",
        "detail": "Primary parish register birth (1 Dec 1672) and death (30 May 1745); FHL microfilm."
      }
    ],
    "researchLeads": [],
    "parents": [
      "john-clark",
      "elizabeth-fason"
    ],
    "spouses": [
      "robert-kerby"
    ],
    "children": [
      "john-kerby"
    ],
    "siblings": []
  },
  {
    "id": "william-owen",
    "name": "William Owen (Owens)",
    "shortTitle": "William Owen",
    "maidenName": "",
    "nicknames": [
      "Owens"
    ],
    "role": "Maternal 8x Great-Grandfather",
    "generation": -10,
    "x": 5766,
    "y": 1260,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1672",
    "birthPlace": "Southwark Parish, Surry County, Colony of Virginia",
    "deathDate": "October 23, 1752",
    "deathPlace": "Halifax County, Colony of Virginia",
    "occupations": [
      "Colonial Virginia Landowner"
    ],
    "addresses": [
      "Surry County → Henrico/Goochland → Halifax Co., VA"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1672 – 1752 · Surry → Halifax",
    "cardPlace": "Colonial Virginia",
    "cardDetail": "Son of Gentleman Colonist Bartholomew Owen",
    "bio": "William Owen (who used the Welsh surname spelling Owens in his will) was born c. 1672 in Southwark Parish, Surry County, Virginia, son of gentleman colonist Bartholomew Owen (d. 1677, Surry Co., VA; first recorded in Virginia by 1658 and 1661 land indenture at Grayes Creek) and Joanna Jennings (daughter of John Jennings, Isle of Wight Co., VA). He married Lydia Lansford and died in Halifax County on October 23, 1752.",
    "stories": [
      "Surname Transition: WikiTree Owen-1906 notes that William consistently used 'Owens' in his will while some branches kept 'Owen'—reflecting the classic Welsh patronymic addition of '-s'."
    ],
    "sources": [
      {
        "label": "WikiTree Owen-1906 & Owen-3244 / Surry & Halifax Co. VA Court Records",
        "detail": "Documents Surry County origin, Bartholomew Owen (1661 Grayes Creek indenture), wife Lydia Lansford, and 1752 Halifax death."
      }
    ],
    "researchLeads": [],
    "parents": [
      "bartholomew-owen",
      "joanna-jennings"
    ],
    "spouses": [
      "lydia-lansford"
    ],
    "children": [
      "joanna-owen"
    ],
    "siblings": []
  },
  {
    "id": "lydia-lansford",
    "name": "Lydia (Lansford) Owen",
    "shortTitle": "Lydia Lansford",
    "maidenName": "Lansford",
    "nicknames": [
      "Lunsford"
    ],
    "role": "Maternal 8x Great-Grandmother",
    "generation": -10,
    "x": 6106,
    "y": 1260,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1680 (est.)",
    "birthPlace": "Colony of Virginia",
    "deathDate": "August 6, 1745",
    "deathPlace": "Goochland County, Colony of Virginia",
    "occupations": [
      "Colonial Virginia Matriarch"
    ],
    "addresses": [
      "Henrico & Goochland Counties, Virginia Colony"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "d. 1745 · Goochland Co., VA",
    "cardPlace": "Henrico → Goochland, VA",
    "cardDetail": "Mother of Joanna Owen Kerby",
    "bio": "Lydia Lansford (also written Lunsford in colonial Virginia transcripts) married William Owen (Owens) and passed away on August 6, 1745, in Goochland County, Virginia. Their daughter Joanna Owen (b. 1713, Henrico Co., VA) married John Kerby in Goochland County in 1729.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Lansford-40 & Owen-1155",
        "detail": "Records marriage to William Owen and Aug 6, 1745 death in Goochland Co., VA."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "william-owen"
    ],
    "children": [
      "joanna-owen"
    ],
    "siblings": []
  },
  {
    "id": "leonard-tarrant-sr",
    "name": "Leonard Tarrant Sr.",
    "shortTitle": "Leonard Tarrant Sr.",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 8x Great-Grandfather",
    "generation": -10,
    "x": 6486,
    "y": 1260,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1660 / 1682",
    "birthPlace": "Middlesex County, Colony of Virginia",
    "deathDate": "October 18, 1718",
    "deathPlace": "Essex County, Colony of Virginia",
    "occupations": [
      "Colonial Virginia Planter"
    ],
    "addresses": [
      "Middlesex & Essex Counties, Virginia Colony"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1660s – 1718 · Essex Co., VA",
    "cardPlace": "Middlesex → Essex Co., VA",
    "cardDetail": "Named in 1712 Will of Samuel Thacker",
    "bio": "Leonard Tarrant Sr. lived in Middlesex and Essex Counties, Colony of Virginia. He married Mary Brooke circa 1713 (dated closely by the December 16, 1712 will of Samuel Thacker in Essex County, which named Mary Brooke unmarried and her father Robert Brooke). Leonard passed away on October 18, 1718, in Essex County, leaving son Leonard Douthitt Tarrant and two daughters.",
    "stories": [],
    "sources": [
      {
        "label": "Essex County VA Probate (Will of Samuel Thacker, Dec 16, 1712) & WikiTree Tarrant-50",
        "detail": "Bounds marriage to Mary Brooke c. 1713 and death Oct 18, 1718 in Essex County."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "mary-brooke"
    ],
    "children": [
      "leonard-douthitt-tarrant"
    ],
    "siblings": []
  },
  {
    "id": "mary-brooke",
    "name": "Mary (Brooke) Tarrant",
    "shortTitle": "Mary Brooke",
    "maidenName": "Brooke",
    "nicknames": [],
    "role": "Maternal 8x Great-Grandmother",
    "generation": -10,
    "x": 6846,
    "y": 1260,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1674 – 1684",
    "birthPlace": "Old Rappahannock (now Essex) County, Colony of Virginia",
    "deathDate": "December 20, 1748",
    "deathPlace": "Essex County, Colony of Virginia",
    "occupations": [
      "Colonial Virginia Matriarch (Farmers Hall Brooke Family)"
    ],
    "addresses": [
      "Farmers Hall, Essex County, Virginia"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1684 – 1748 · Essex Co., VA",
    "cardPlace": "Farmers Hall, Essex Co., VA",
    "cardDetail": "Daughter of Robert Brooke & Catherine Booth",
    "bio": "Mary Brooke was the daughter of Robert Brooke of Farmers Hall, Essex County, Virginia (b. c. 1653, as he stated his age as 40 in a 1693 deed; d. post-1712) and Catherine Booth (proved via the June 19, 1689 Old Rappahannock power of attorney and Humphrey Booth connection). Published in the Virginia Magazine of History and Biography (Vol. 9, 1902), her Brooke ancestors arrived in Virginia from Hampshire, England in the mid-1600s. Mary married Leonard Tarrant Sr. c. 1713.",
    "stories": [
      "Through Mary's maternal Mason line (Edward Mason & Mary Conway), secondary sources note New England (Wethersfield & Saybrook, Connecticut) ties back to early 1600s England."
    ],
    "sources": [
      {
        "label": "Virginia Magazine of History & Biography Vol. 9 (1902) & WikiTree Brooke-19 / Booth-849",
        "detail": "Proves Mary's parentage via 1712 Thacker will, 1693 Robert Brooke deed, and 1689 Rappahannock power of attorney."
      }
    ],
    "researchLeads": [],
    "parents": [
      "robert-brooke-sr",
      "catherine-booth"
    ],
    "spouses": [
      "leonard-tarrant-sr"
    ],
    "children": [
      "leonard-douthitt-tarrant"
    ],
    "siblings": []
  },
  {
    "id": "john-kerby",
    "name": "John Kerby (Kirby)",
    "shortTitle": "John Kerby",
    "maidenName": "",
    "nicknames": [
      "Kirby"
    ],
    "role": "Maternal 7x Great-Grandfather",
    "generation": -9,
    "x": 5186,
    "y": 1620,
    "w": 260,
    "h": 138,
    "birthDate": "July 19, 1698",
    "birthPlace": "Charles Parish, York County, Colony of Virginia",
    "deathDate": "November 19, 1772",
    "deathPlace": "Pittsylvania County, Colony of Virginia",
    "occupations": [
      "Planter (South side of Pigg River, Snow & Turkey Creeks)",
      "Quaker (South River MM) → Baptist (1767)"
    ],
    "addresses": [
      "Charles Parish, York Co. → Goochland → Lunenburg → Pittsylvania Co., VA"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1698 – 1772 · York → Pittsylvania",
    "cardPlace": "Charles Parish → Pigg River, VA",
    "cardDetail": "12 children with Joanna Owen",
    "bio": "Born July 19, 1698, and baptized at Charles Church in Charles Parish, York County, Virginia (recorded verbatim in the Charles Parish Register, FHL microfilm 1033913), John Kerby married Joanna Owen in Goochland County in 1729. Moving west as Virginia's Piedmont frontier opened—from Goochland (1729–40) to Lunenburg (1748) and the Pigg River in present-day Pittsylvania/Franklin County (1750–72)—John and Joanna raised twelve children. Affiliated with the South River Monthly Meeting of Friends until May 16, 1767, when they joined the Baptist Church.",
    "stories": [
      "Primary vital certainty: Both John Kerby's July 19, 1698 birth and his Piedmont land migration along the Pigg River are documented in surviving Virginia parish and county records."
    ],
    "sources": [
      {
        "label": "Virginia Births & Christenings (Charles Parish, York, FHL #1033913) & WikiTree Kerby-43",
        "detail": "Confirms July 19, 1698 birth to Robert Kerby & Catherine Clark; 1729 marriage; 1772 Pittsylvania death."
      }
    ],
    "researchLeads": [],
    "parents": [
      "robert-kerby",
      "catherine-clarke"
    ],
    "spouses": [
      "joanna-owen"
    ],
    "children": [
      "david-kirby"
    ],
    "siblings": []
  },
  {
    "id": "joanna-owen",
    "name": "Joanna (Owen) Kerby",
    "shortTitle": "Joanna Owen",
    "maidenName": "Owen",
    "nicknames": [
      "Owens",
      "Johanna"
    ],
    "role": "Maternal 7x Great-Grandmother",
    "generation": -9,
    "x": 5566,
    "y": 1620,
    "w": 260,
    "h": 138,
    "birthDate": "January 3, 1713",
    "birthPlace": "Henrico County, Colony of Virginia",
    "deathDate": "1795",
    "deathPlace": "Pittsylvania County, Colony of Virginia",
    "occupations": [
      "Piedmont Frontier Matriarch"
    ],
    "addresses": [
      "Henrico → Goochland → Pittsylvania County, VA"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1713 – 1795 · Henrico → Pittsylvania",
    "cardPlace": "Pittsylvania County, Virginia",
    "cardDetail": "Mother of Patriot David Kirby & 11 siblings",
    "bio": "Born January 3, 1713, in Henrico County, Virginia to William Owens and Lydia Lansford, Joanna Owen married John Kerby in Goochland County in 1729. Over nineteen years she gave birth to twelve children, including Revolutionary War Patriot David Kirby, before passing away in Pittsylvania County in 1795.",
    "stories": [],
    "sources": [
      {
        "label": "Alberta Dennstedt, 'The Owen-Kearby-Turley Connection' (Virginia Genealogist 23, 1979) & WikiTree Owen-1155",
        "detail": "Published scholarly treatment in Virginia Genealogist pp. 259–265."
      }
    ],
    "researchLeads": [],
    "parents": [
      "william-owen",
      "lydia-lansford"
    ],
    "spouses": [
      "john-kerby"
    ],
    "children": [
      "david-kirby"
    ],
    "siblings": []
  },
  {
    "id": "leonard-douthitt-tarrant",
    "name": "Leonard Douthitt Tarrant (Revolutionary Patriot)",
    "shortTitle": "Leonard Douthitt Tarrant",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 7x Great-Grandfather · Revolutionary War Patriot",
    "generation": -9,
    "x": 6666,
    "y": 1620,
    "w": 285,
    "h": 142,
    "birthDate": "April 4, 1713 / 1714",
    "birthPlace": "Essex County, Colony of Virginia",
    "deathDate": "February 20, 1791",
    "deathPlace": "Tarrant Family Cemetery, Greenville, South Carolina",
    "occupations": [
      "Virginia Planter & Revolutionary War Patriotic Civil Servant (DAR #A212262)"
    ],
    "addresses": [
      "Essex & Henry Counties, Virginia → Greenville, South Carolina"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "isPatriot": true,
    "confidence": "verified-primary",
    "cardDates": "1713 – 1791 · ★ DAR #A212262",
    "cardPlace": "Essex VA → Greenville, SC",
    "cardDetail": "Patriot: Supplied troops for Guilford Courthouse",
    "bio": "Son of Leonard Tarrant Sr. and Mary Brooke of Essex County, Virginia, Leonard Douthitt Tarrant rendered recognized Patriotic Service during the American Revolution. Public service claims establish that he furnished 375 pounds of beef to troops marching from Henry County, Virginia toward the pivotal Battle of Guilford Courthouse, and was paid by the Commonwealth on September 13, 1783 (DAR Ancestor #A212262). After his first wife Mary (mother of 8 children including Elizabeth Tarrant Kirby), he married Mary Hargrove on May 6, 1771 in Amherst County (FHL microfilm 30,273), later settling in Greenville, South Carolina.",
    "stories": [
      "American Revolution Honor: Marked on this parchment with a Golden Patriot Star—Leonard supplied Continental and militia forces before the Battle of Guilford Courthouse (1781), while his son-in-law David Kirby swore the 1777 Henry County Oath of Allegiance!"
    ],
    "sources": [
      {
        "label": "Daughters of the American Revolution (DAR) Ancestor #A212262",
        "detail": "Patriotic Service, Virginia: supplied 375 lbs beef for Henry County troops marching to Guilford Courthouse (paid Sep 13, 1783)."
      },
      {
        "label": "Virginia Marriages, Amherst Co. (FHL #30,273) & WikiTree Tarrant-48",
        "detail": "Parentage from 1712 Thacker will; burial in Tarrant Family Cemetery near Piedmont, Greenville, SC."
      }
    ],
    "researchLeads": [
      "Verify exact birth/maiden identity of his first wife Mary (mother of Elizabeth Tarrant, b. c. 1740–42)."
    ],
    "parents": [
      "leonard-tarrant-sr",
      "mary-brooke"
    ],
    "spouses": [],
    "children": [
      "elizabeth-tarrant"
    ],
    "siblings": [],
    "relicPhoto": "assets/photos/leonard-tarrant-will.jpg",
    "relicCaption": "Last Will & Testament of Leonard Tarrant Sr. (Feb. 23, 1791, Ninety Six District, SC) — 'thirdly I give to my Daughter Elizabeth Kirby, five pound'",
    "relicCredit": "Greenville Co., SC Will Book A, p. 41 / WikiTree Tarrant-48"
  },
  {
    "id": "george-leech",
    "name": "George Leech",
    "shortTitle": "George Leech",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 7x Great-Grandfather",
    "generation": -9,
    "x": 8039,
    "y": 1620,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1668",
    "birthPlace": "Ballina, County Mayo, Ireland",
    "deathDate": "c. 1741",
    "deathPlace": "Kilglass, County Sligo, Ireland",
    "occupations": [
      "Anglo-Irish Landed Family (Mayo & Sligo)"
    ],
    "addresses": [
      "Ballina, Co. Mayo & Kilglass, Co. Sligo, Ireland"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1668 – 1741 · Mayo → Sligo",
    "cardPlace": "Ballina → Kilglass, Ireland",
    "cardDetail": "Crowned early Sligo–Mayo Leech progenitor",
    "bio": "George Leech (b. c. 1668 in Ballina, County Mayo, Ireland; d. c. 1741 in Kilglass, County Sligo) married Elizabeth Nicholson and anchored the Leech family along the tidal Moy estuary between Mayo and County Sligo, documented in Burke's Landed Gentry of Great Britain and Ireland.",
    "stories": [
      "Notice the geography of Michael's Irish ancestors: Ballina (Co. Mayo), Castleconor, Kilglass, and Easky/Rathlee (Co. Sligo) all cluster within roughly 12 miles along Killala Bay!"
    ],
    "sources": [
      {
        "label": "Burke's Landed Gentry of Ireland & WikiTree Leech-1762",
        "detail": "Records George Leech (c. 1668–1741) and wife Elizabeth Nicholson across Ballina & Kilglass."
      }
    ],
    "researchLeads": [
      "Verify Kilglass Church of Ireland vestry registers & National Archives of Ireland Registry of Deeds leases for early 1700s Leech entries."
    ],
    "parents": [],
    "spouses": [
      "elizabeth-nicholson"
    ],
    "children": [
      "john-leech"
    ],
    "siblings": []
  },
  {
    "id": "elizabeth-nicholson",
    "name": "Elizabeth (Nicholson) Leech",
    "shortTitle": "Elizabeth Nicholson",
    "maidenName": "Nicholson",
    "nicknames": [],
    "role": "Maternal 7x Great-Grandmother",
    "generation": -9,
    "x": 8379,
    "y": 1620,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1669",
    "birthPlace": "Castleconor, County Sligo, Ireland",
    "deathDate": "c. 1733",
    "deathPlace": "Kilglass, County Sligo, Ireland",
    "occupations": [],
    "addresses": [
      "Castleconor & Kilglass, County Sligo, Ireland"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1669 – 1733 · Co. Sligo",
    "cardPlace": "Castleconor → Kilglass, Ireland",
    "cardDetail": "Spouse of George Leech",
    "bio": "Elizabeth Nicholson (b. c. 1669 in Castleconor, County Sligo; d. c. 1733 in neighboring Kilglass, County Sligo) married George Leech of Ballina, connecting the Castleconor/Kilglass Nicholson and Leech families.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Nicholson-10733",
        "detail": "Documents Castleconor birth c. 1669 and Kilglass burial c. 1733."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "george-leech"
    ],
    "children": [
      "john-leech"
    ],
    "siblings": []
  },
  {
    "id": "robert-orme",
    "name": "Robert Orme of County Mayo",
    "shortTitle": "Robert Orme",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 7x Great-Grandfather",
    "generation": -9,
    "x": 8899,
    "y": 1620,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1672 / 1680",
    "birthPlace": "County Mayo, Ireland",
    "deathDate": "1769",
    "deathPlace": "County Mayo, Ireland",
    "occupations": [
      "County Mayo Landed Gentry"
    ],
    "addresses": [
      "County Mayo, Ireland"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1680 – 1769 · Co. Mayo",
    "cardPlace": "County Mayo, Ireland",
    "cardDetail": "Son of James Orme & Elizabeth Barrow",
    "bio": "Robert Orme was born circa 1672–1680 in County Mayo, Ireland, son of James Orme (c. 1643–1707, County Mayo landowner by c. 1671) and Elizabeth Barrow (c. 1650–1718, Cork/Mayo), and died in County Mayo in 1769. He married Elizabeth Johnston. Critical Evidentiary Caveat: While 19th-century Burke's Landed Gentry claimed his father James Orme was a younger son of William Orme & Anne Brudenell of Hanch Hall, Staffordshire, contemporary Staffordshire parish registers and stone family memorials omit James entirely—so this chart stops cleanly with the verified Irish Mayo generation.",
    "stories": [
      "Strict Verification Standard: Rather than repeating an unverified Burke's Landed Gentry noble pedigree back to medieval Brudenell/Throckmorton/Hussey lines, this parchment transparently preserves the unproven Staffordshire claim strictly as an archival research note."
    ],
    "sources": [
      {
        "label": "WikiTree Orme-811 & Orme Name Study (Critical Primary-Evidence Review)",
        "detail": "Documents Robert (1680–1769) as son of James & Elizabeth (Barrow) Orme in Co. Mayo while flagging the Staffordshire Hanch Hall Burke's pedigree as unproven."
      }
    ],
    "researchLeads": [
      "Examine National Archives Dublin Orme estate papers (Vol. 2 p. 130) to clarify James Orme's actual pre-1671 English parish origin."
    ],
    "parents": [
      "james-orme",
      "elizabeth-barrow"
    ],
    "spouses": [
      "elizabeth-johnston"
    ],
    "children": [
      "mary-orme"
    ],
    "siblings": []
  },
  {
    "id": "elizabeth-johnston",
    "name": "Elizabeth (Johnston) Orme",
    "shortTitle": "Elizabeth Johnston",
    "maidenName": "Johnston",
    "nicknames": [],
    "role": "Maternal 7x Great-Grandmother",
    "generation": -9,
    "x": 9259,
    "y": 1620,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1685",
    "birthPlace": "Ireland",
    "deathDate": "1761",
    "deathPlace": "County Mayo, Ireland",
    "occupations": [],
    "addresses": [
      "County Mayo, Ireland"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1685 – 1761 · Co. Mayo",
    "cardPlace": "County Mayo, Ireland",
    "cardDetail": "Daughter of James Johnston & Elizabeth Leslie",
    "bio": "Elizabeth Johnston (c. 1685–1761, daughter of James Johnston and Elizabeth Leslie) married Robert Orme of County Mayo, Ireland, becoming the mother of Mary (Orme) Leech.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Johnston-23687 & Orme-811",
        "detail": "Records Elizabeth Johnston (1685–1761) and Mayo marriage to Robert Orme."
      }
    ],
    "researchLeads": [],
    "parents": [
      "james-johnston",
      "elizabeth-leslie"
    ],
    "spouses": [
      "robert-orme"
    ],
    "children": [
      "mary-orme"
    ],
    "siblings": []
  },
  {
    "id": "david-kirby",
    "name": "David Kirby (Kerby) — Revolutionary Patriot",
    "shortTitle": "David Kirby",
    "maidenName": "",
    "nicknames": [
      "Kerby"
    ],
    "role": "Maternal 6x Great-Grandfather · Revolutionary War Patriot",
    "generation": -8,
    "x": 5686,
    "y": 1980,
    "w": 285,
    "h": 142,
    "birthDate": "July 14, 1738",
    "birthPlace": "Virginia (Pittsylvania / Goochland region)",
    "deathDate": "April 1811 (Will proved Apr 26 / May 11, 1811)",
    "deathPlace": "Warren County, Kentucky",
    "occupations": [
      "Revolutionary War Patriot (DAR #A065495, SAR #95440)",
      "Kentucky Frontier Landowner (200-Acre Grant, 1803)"
    ],
    "addresses": [
      "Henry & Pittsylvania Counties, VA",
      "Warren County, Kentucky (1800–1811)"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "isPatriot": true,
    "confidence": "verified-primary",
    "cardDates": "1738 – 1811 · ★ DAR #A065495",
    "cardPlace": "Virginia → Warren Co., KY",
    "cardDetail": "1777 Oath of Allegiance · 200-ac KY grant",
    "bio": "Son of John Kerby and Joanna Owen, David Kirby (b. July 14, 1738, Virginia) married Elizabeth Tarrant in 1756, raising ten children. During the American Revolution, David rendered recognized Patriotic Service by swearing the Oath of Allegiance and Fidelity in Henry County, Virginia on September 13, 1777 (DAR Ancestor #A065495; SAR #95440). After the war he joined the westward migration across the Cumberland Gap into Warren County, Kentucky (appearing on the 1800 tax list and receiving a 200-acre Kentucky land grant surveyed February 17, 1803). His estate was probated in Warren County Will Book A (p. 236) on April 26, 1811, naming son Solomon.",
    "stories": [
      "Across the Appalachians: David Kirby's migration from Henry County, VA to Warren County, KY opened the frontier route that carried his descendants step-by-step to Missouri, Oklahoma, and Clear Lake, California!"
    ],
    "sources": [
      {
        "label": "DAR Ancestor #A065495 & SAR Membership #95440",
        "detail": "Verifies Oath of Allegiance and Fidelity in Henry County, Virginia (13 Sep 1777)."
      },
      {
        "label": "Warren County, KY Will Book A (1799–1813, p. 236) & Kentucky Land Grants Book 1",
        "detail": "200-acre survey (17 Feb 1803) and estate bequest to Solomon Kerby (26 Apr 1811)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "john-kerby",
      "joanna-owen"
    ],
    "spouses": [
      "elizabeth-tarrant"
    ],
    "children": [
      "solomon-kerby"
    ],
    "siblings": [],
    "relicPhoto": "assets/photos/david-kirby-sar.jpg",
    "relicCaption": "Sons of the American Revolution (SAR) Patriot Application — 'David Kirby took Oath of Allegiance in Henry Co., Va. 9-13-1777, aged 39'",
    "relicCredit": "NSSAR Records / WikiTree Kirby-136",
    "relicPhoto2": "assets/photos/david-kirby-will-1811.jpg",
    "relicCaption2": "Warren County, Kentucky Will of David Kerby (April 26, 1811, p. 236) — naming son Solomon Kerby alongside his brothers and sisters",
    "relicCredit2": "Warren Co., KY Probate / WikiTree Kirby-136"
  },
  {
    "id": "elizabeth-tarrant",
    "name": "Elizabeth (Tarrant) Kirby",
    "shortTitle": "Elizabeth Tarrant",
    "maidenName": "Tarrant",
    "nicknames": [],
    "role": "Maternal 6x Great-Grandmother",
    "generation": -8,
    "x": 6022,
    "y": 1980,
    "w": 265,
    "h": 138,
    "birthDate": "c. 1739 – 1742 (June 7, 1742 / c. 1740)",
    "birthPlace": "Virginia (Essex / Henry County)",
    "deathDate": "April 1811",
    "deathPlace": "Warren County, Kentucky",
    "occupations": [
      "Frontier Pioneer & Mother of Ten"
    ],
    "addresses": [
      "Henry County, VA → Warren County, Kentucky"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1740 – 1811 · VA → KY",
    "cardPlace": "Warren County, Kentucky",
    "cardDetail": "Daughter of Patriot L.D. Tarrant · 10 children",
    "bio": "Elizabeth Tarrant was the daughter of Virginia Revolutionary Patriot Leonard Douthitt Tarrant (DAR #A212262). Around 1756 she married fellow Patriot David Kirby; together they raised ten children (Jesse, Leonard Tarrant, Solomon, Agnes, Sarah, Asa, Samuel L., Elizabeth, Zeporah, and Josiah Isaiah) and crossed into Warren County, Kentucky, where both passed in April 1811.",
    "stories": [],
    "sources": [
      {
        "label": "SAR Application #95440 & WikiTree Tarrant-7",
        "detail": "Connects father Leonard Douthitt Tarrant, husband David Kirby, and son Solomon Kerby."
      }
    ],
    "researchLeads": [],
    "parents": [
      "leonard-douthitt-tarrant"
    ],
    "spouses": [
      "david-kirby"
    ],
    "children": [
      "solomon-kerby"
    ],
    "siblings": []
  },
  {
    "id": "john-leech",
    "name": "John Leech",
    "shortTitle": "John Leech",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 6x Great-Grandfather",
    "generation": -8,
    "x": 8419,
    "y": 1980,
    "w": 260,
    "h": 138,
    "birthDate": "c. 1694",
    "birthPlace": "County Sligo / Mayo, Ireland",
    "deathDate": "c. 1770",
    "deathPlace": "Ireland",
    "occupations": [
      "Irish Gentry Householder"
    ],
    "addresses": [
      "Killala Bay / Sligo–Mayo Border, Ireland"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1694 – 1770 · Ireland",
    "cardPlace": "Co. Mayo / Co. Sligo, Ireland",
    "cardDetail": "Father of Robert Leech of Frankfort & Rinroe",
    "bio": "John Leech (c. 1694–1770), son of George Leech and Elizabeth Nicholson of Ballina and Kilglass, married Mary Orme of County Mayo. Together they became parents of Robert Leech of Frankfort and Rinroe, County Sligo.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Leech-1047 & Burke's Landed Gentry of Ireland",
        "detail": "Connects George Leech (1668–1741) → John Leech → Robert Leech."
      }
    ],
    "researchLeads": [],
    "parents": [
      "george-leech",
      "elizabeth-nicholson"
    ],
    "spouses": [
      "mary-orme"
    ],
    "children": [
      "robert-leech"
    ],
    "siblings": []
  },
  {
    "id": "mary-orme",
    "name": "Mary (Orme) Leech",
    "shortTitle": "Mary Orme",
    "maidenName": "Orme",
    "nicknames": [],
    "role": "Maternal 6x Great-Grandmother",
    "generation": -8,
    "x": 8741,
    "y": 1980,
    "w": 260,
    "h": 138,
    "birthDate": "c. 1715 – 1716",
    "birthPlace": "County Mayo, Ireland",
    "deathDate": "December 10, 1796",
    "deathPlace": "Frankford, Ballyboy, County Offaly, Ireland",
    "occupations": [],
    "addresses": [
      "County Mayo → Frankford, Ballyboy, Co. Offaly, Ireland"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1716 – 1796 · Mayo → Offaly",
    "cardPlace": "Frankford, County Offaly, Ireland",
    "cardDetail": "Daughter of Robert Orme & Elizabeth Johnston",
    "bio": "Mary Orme (c. 1716–1796), daughter of Robert Orme and Elizabeth Johnston of County Mayo, married John Leech and died on December 10, 1796 at Frankford, Ballyboy, County Offaly (formerly King's County), Ireland.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Orme-570",
        "detail": "Records Co. Mayo origin, marriage to John Leech, and Dec 10, 1796 death in Frankford, Co. Offaly."
      }
    ],
    "researchLeads": [],
    "parents": [
      "robert-orme",
      "elizabeth-johnston"
    ],
    "spouses": [
      "john-leech"
    ],
    "children": [
      "robert-leech"
    ],
    "siblings": []
  },
  {
    "id": "solomon-kerby",
    "name": "Solomon Kerby (Kirby)",
    "shortTitle": "Solomon Kerby",
    "maidenName": "",
    "nicknames": [
      "Kirby"
    ],
    "role": "Maternal 5x Great-Grandfather",
    "generation": -7,
    "x": 5689,
    "y": 2340,
    "w": 265,
    "h": 138,
    "birthDate": "1762 – 1763",
    "birthPlace": "Pittsylvania County, Colony of Virginia",
    "deathDate": "May 16, 1816",
    "deathPlace": "Alvaton, Warren County, Kentucky",
    "occupations": [
      "Kentucky Frontier Farmer (Warren County 1792 Tax List & 1810 Census)"
    ],
    "addresses": [
      "Pittsylvania Co., VA → Alvaton, Warren Co., KY (1792–1816)"
    ],
    "lineageGroup": "direct-maternal-frontier",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1763 – 1816 · VA → Alvaton, KY",
    "cardPlace": "Warren County, Kentucky",
    "cardDetail": "1810 KY Census · Warren Will Book A",
    "bio": "Born c. 1763 in Pittsylvania County, Virginia to David Kirby and Elizabeth Tarrant, Solomon Kerby settled in Warren County, Kentucky by 1792—the year Kentucky achieved statehood—and married Frances Ellison in Alvaton in 1794. Enumerated in the 1810 U.S. Census for Warren County and bequeathed a share of his father's estate on April 26, 1811 (Will Book A, p. 236), Solomon left eight documented children (recorded by granddaughter Martha Elizabeth 'Mat' Kerby in 1934), including Agnes (b. 1808).",
    "stories": [
      "Family Memory Keeper: Solomon's granddaughter Martha Elizabeth 'Mat' Kerby preserved their eight children's names and birth years in 'Aunt Mat's Family Tree' (published 1934)."
    ],
    "sources": [
      {
        "label": "1810 U.S. Census (Warren Co., KY, p. 257) & Warren Will Book A p. 236",
        "detail": "Confirms Solomon Kerby as heir of David Kirby and head of household in 1810."
      },
      {
        "label": "Janet Galford Alexander, 'Aunt Mat's Family Tree' (1934) & WikiTree Kerby-148",
        "detail": "Documents marriage to Frances Ellison (1794) and daughter Agnes Kirby (b. 1808)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "david-kirby",
      "elizabeth-tarrant"
    ],
    "spouses": [
      "frances-ellison"
    ],
    "children": [
      "agnes-kirby"
    ],
    "siblings": []
  },
  {
    "id": "frances-ellison",
    "name": "Frances (Ellison) Kerby",
    "shortTitle": "Frances Ellison",
    "maidenName": "Ellison",
    "nicknames": [],
    "role": "Maternal 5x Great-Grandmother",
    "generation": -7,
    "x": 6014,
    "y": 2340,
    "w": 260,
    "h": 138,
    "birthDate": "c. 1774 (est.)",
    "birthPlace": "Virginia / Kentucky Frontier",
    "deathDate": "1815",
    "deathPlace": "Alvaton, Warren County, Kentucky",
    "occupations": [],
    "addresses": [
      "Alvaton, Warren County, Kentucky"
    ],
    "lineageGroup": "direct-maternal-frontier",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "d. 1815 · Alvaton, KY",
    "cardPlace": "Warren County, Kentucky",
    "cardDetail": "m. Solomon Kerby 1794 · Mother of 8",
    "bio": "Frances Ellison married Solomon Kerby in 1794 in Alvaton, Warren County, Kentucky. Together they raised eight children (David Robert, Nancy Polly, Asa R., William, Solomon II, Agnes, Wade Hampton, and Ann) before she died in 1815.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Ellison-31 & Kerby-148",
        "detail": "Records 1794 Warren County marriage and 1815 death in Alvaton, KY."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "solomon-kerby"
    ],
    "children": [
      "agnes-kirby"
    ],
    "siblings": []
  },
  {
    "id": "lewis-atkinson",
    "name": "Lewis Atkinson",
    "shortTitle": "Lewis Atkinson",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 5x Great-Grandfather",
    "generation": -7,
    "x": 7972,
    "y": 2340,
    "w": 255,
    "h": 140,
    "birthDate": "c. 1755",
    "birthPlace": "Ireland or Scotland",
    "deathDate": "Unknown",
    "deathPlace": "County Sligo, Ireland",
    "occupations": [
      "Atkinson Patriarch (Co. Sligo)"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-irish",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "b. c. 1755 · Ireland",
    "cardPlace": "Ireland / Scotland → Co. Sligo",
    "cardDetail": "Father of Phillip Atkinson Sr.",
    "bio": "Recorded in the Atkinson family WikiTree lineage (Atkinson-3586) as born circa 1755 in Ireland or Scotland and father of Phillip Atkinson Sr. (1783–1849) of County Sligo and Peoria County, Illinois. Marked secondary confidence pending Irish parish verification.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Atkinson-3586",
        "detail": "Atkinson family GEDCOM pedigree recording Lewis Atkinson (b. c. 1755) as father of Phillip Atkinson Sr. (1783–1849)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [],
    "children": [
      "phillip-atkinson-sr"
    ],
    "siblings": []
  },
  {
    "id": "robert-leech",
    "name": "Robert Leech of Rinroe",
    "shortTitle": "Robert Leech",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 5x Great-Grandfather",
    "generation": -7,
    "x": 8420,
    "y": 2340,
    "w": 260,
    "h": 138,
    "birthDate": "1748",
    "birthPlace": "Frankfort, County Sligo, Ireland",
    "deathDate": "1823",
    "deathPlace": "Rinroe, County Sligo, Ireland",
    "occupations": [
      "County Sligo Gentleman Farmer (Rinroe Townland)"
    ],
    "addresses": [
      "Frankfort & Rinroe, County Sligo, Ireland"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1748 – 1823 · Co. Sligo",
    "cardPlace": "Frankfort & Rinroe, Sligo, Ireland",
    "cardDetail": "Father of Anne Leech Atkinson",
    "bio": "Born in 1748 in Frankfort, County Sligo, Ireland to John Leech and Mary Orme, Robert Leech lived at Rinroe townland near Killala Bay along the Sligo–Mayo border, where he died in 1823. With his wife Julia Burke, he was the father of Anne Leech (who married Phillip Atkinson Sr. in 1811).",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Leech-375 & Leech-374",
        "detail": "Records birth (1748, Frankfort), Rinroe residence, and 1823 death in County Sligo."
      }
    ],
    "researchLeads": [],
    "parents": [
      "john-leech",
      "mary-orme"
    ],
    "spouses": [
      "julia-burke"
    ],
    "children": [
      "anne-leech"
    ],
    "siblings": []
  },
  {
    "id": "julia-burke",
    "name": "Julia (Burke) Leech",
    "shortTitle": "Julia Burke",
    "maidenName": "Burke",
    "nicknames": [
      "Juila"
    ],
    "role": "Maternal 5x Great-Grandmother",
    "generation": -7,
    "x": 8739,
    "y": 2340,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1753",
    "birthPlace": "Ireland (County Sligo / Mayo)",
    "deathDate": "Unrecorded",
    "deathPlace": "County Sligo, Ireland (est.)",
    "occupations": [],
    "addresses": [
      "Rinroe, County Sligo, Ireland"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "b. c. 1753 · Co. Sligo",
    "cardPlace": "Rinroe, Sligo, Ireland",
    "cardDetail": "Mother of Anne Leech Atkinson",
    "bio": "Julia Burke (b. c. 1753 in Ireland) married Robert Leech of Frankfort and Rinroe, County Sligo, and became the mother of Anne Leech (b. c. 1782).",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Burke-9058",
        "detail": "Documents marriage to Robert Leech (1748–1823) in County Sligo."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "robert-leech"
    ],
    "children": [
      "anne-leech"
    ],
    "siblings": []
  },
  {
    "id": "obediah-hudson",
    "name": "Obediah H. Hudson",
    "shortTitle": "Obediah H. Hudson",
    "maidenName": "",
    "nicknames": [
      "Obadiah"
    ],
    "role": "Maternal 4x Great-Grandfather",
    "generation": -6,
    "x": 5524,
    "y": 2700,
    "w": 265,
    "h": 138,
    "birthDate": "March 18, 1782",
    "birthPlace": "Tennessee (then western North Carolina frontier)",
    "deathDate": "May 18, 1857 (Age 75)",
    "deathPlace": "Livonia, Putnam County, Missouri (Mitchell Cemetery)",
    "occupations": [
      "Frontier Farmer & Pioneer (TN → KY/MO)"
    ],
    "addresses": [
      "Tennessee → Missouri (Putnam County)"
    ],
    "lineageGroup": "direct-maternal-frontier",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1782 – 1857 · TN → Putnam Co., MO",
    "cardPlace": "Livonia, Putnam Co., Missouri",
    "cardDetail": "Bur. Mitchell Cemetery · Father of Louisa Jane",
    "bio": "Born March 18, 1782, in Tennessee, Obediah H. Hudson married Agnes Kirby in 1822 and settled along Missouri's northern border in Putnam County. Father of Louisa Jane Hudson Ewing and Dillion Burch 'Dellia' Prince (1830–1910), Obediah died May 18, 1857, and rests at Mitchell Cemetery in Livonia, Putnam County, Missouri (near the Iowa line where his daughter Louisa and Jonathan Nathan Ewing lived in 1850).",
    "stories": [
      "Namesake Trail: Louisa Jane Hudson named her second son Obediah Hudson Ewing (b. 1852) after her father—a classic 19th-century generational anchor across Appanoose Co., Iowa and Putnam Co., Missouri."
    ],
    "sources": [
      {
        "label": "Putnam County, Missouri Probate Court (July Term 1858)",
        "detail": "FS Full-Text Image 3QS7-89LM-32CV (Vol. Blue Paper, pp. 22–23): Records court demands against 'Agnes Hudson, Admix [Administratrix] of Obediah H. Hudson Deceased' (FS Tree LCVG-7BC)."
      },
      {
        "label": "Find a Grave (Mitchell Cemetery, Livonia, MO) & WikiTree Hudson-10726",
        "detail": "Confirms exact birth (18 Mar 1782, TN), marriage to Agnes Kirby (1822), and death (18 May 1857)."
      }
    ],
    "researchLeads": [
      "Inspect Putnam County, MO probate packets & 1850 Census to document Louisa Jane alongside her siblings directly."
    ],
    "parents": [],
    "spouses": [
      "agnes-kirby"
    ],
    "children": [
      "louisa-jane-hudson"
    ],
    "siblings": []
  },
  {
    "id": "agnes-kirby",
    "name": "Agnes (Kirby) Hudson",
    "shortTitle": "Agnes Kirby",
    "maidenName": "Kirby",
    "nicknames": [
      "Kerby"
    ],
    "role": "Maternal 4x Great-Grandmother",
    "generation": -6,
    "x": 5850,
    "y": 2700,
    "w": 265,
    "h": 138,
    "birthDate": "May 19, 1808",
    "birthPlace": "Warren County, Kentucky",
    "deathDate": "May 26, 1878 (Age 70)",
    "deathPlace": "Putnam County, Missouri (Mitchell Cemetery)",
    "occupations": [
      "Missouri Frontier Pioneer Mother"
    ],
    "addresses": [
      "Alvaton, Warren Co., KY → Putnam Co., Missouri"
    ],
    "lineageGroup": "direct-maternal-frontier",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1808 – 1878 · KY → Putnam Co., MO",
    "cardPlace": "Putnam County, Missouri",
    "cardDetail": "Daughter of Solomon Kerby & Frances Ellison",
    "bio": "Born May 19, 1808, in Warren County, Kentucky to Solomon Kerby and Frances Ellison, Agnes Kirby lost both parents by age eight. She married Obediah H. Hudson in 1822, settled in Putnam County, Missouri, raised Louisa Jane (b. 1829) and Dillion Burch 'Dellia' (b. 1830), and died May 26, 1878.",
    "stories": [],
    "sources": [
      {
        "label": "Find a Grave & WikiTree Kirby-6063",
        "detail": "Confirms Warren Co., KY birth (19 May 1808) and Putnam Co., MO burial (May 1878)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "solomon-kerby",
      "frances-ellison"
    ],
    "spouses": [
      "obediah-hudson"
    ],
    "children": [
      "louisa-jane-hudson"
    ],
    "siblings": []
  },
  {
    "id": "phillip-atkinson-sr",
    "name": "Phillip Atkinson (Sr.)",
    "shortTitle": "Phillip Atkinson Sr.",
    "maidenName": "",
    "nicknames": [
      "Philip"
    ],
    "role": "Maternal 4x Great-Grandfather",
    "generation": -6,
    "x": 7972,
    "y": 2700,
    "w": 265,
    "h": 138,
    "birthDate": "c. 1783",
    "birthPlace": "County Sligo, Ireland",
    "deathDate": "October 21, 1849",
    "deathPlace": "Brimfield Township, Peoria County, Illinois",
    "occupations": [
      "Irish 'Gentleman' Emigrant (1834 NY Ship List)",
      "Illinois Pioneer Landowner (80 Acres, Peoria Co., 1840)"
    ],
    "addresses": [
      "Easky / Rathlee, Co. Sligo, Ireland → Brimfield, Peoria Co., IL"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1783 – 1849 · Sligo → Peoria, IL",
    "cardPlace": "Easky, Sligo → Brimfield, IL",
    "cardDetail": "1834 Ship 'Howard' · 80-ac IL homestead",
    "bio": "Born c. 1783 in Easky, County Sligo, Ireland (son of Lewis Atkinson [b. c. 1755] and a mother believed to be Burke), Phillip Atkinson married Anne Leech on May 15, 1811 under a Killala & Achonry Diocese marriage bond. After raising six sons in County Sligo, Phillip emigrated on the ship Howard from Liverpool, arriving in New York on March 4, 1834 (listed on NARA M237 as age 50, 'Gentleman'). On October 10, 1840, he and sons Lewis and Charles acquired 80 acres in Harkness/Brimfield Precinct, Peoria County, Illinois, where he died October 21, 1849.",
    "stories": [
      "Ship Howard Passenger Record (Mar 4, 1834): While later Chicago grandson Edwin's California migration went west by rail and telegraph, the Atkinson journey began aboard sailing vessels out of Liverpool and Halifax into 1834 New York Harbor."
    ],
    "sources": [
      {
        "label": "NARA M237 New York Passenger Lists (4 Mar 1834, Ship Howard) & 1840 Census Peoria IL",
        "detail": "Confirms arrival age 50 ('Gentleman') and Harkness Precinct homestead."
      },
      {
        "label": "Ireland Diocesan Marriage License Bonds (Killala & Achonry, 15 May 1811) & WikiTree Atkinson-3577",
        "detail": "Documents marriage to Anne Leech and Oct 21, 1849 Illinois death."
      }
    ],
    "researchLeads": [
      "Trace Lewis Atkinson (b. c. 1755, Ireland/Scotland) in 18th-century Sligo/Mayo leases & Hearth Money Rolls."
    ],
    "parents": [
      "lewis-atkinson"
    ],
    "spouses": [
      "anne-leech"
    ],
    "children": [
      "dr-philip-atkinson"
    ],
    "siblings": []
  },
  {
    "id": "anne-leech",
    "name": "Anne (Leech) Atkinson",
    "shortTitle": "Anne Leech",
    "maidenName": "Leech",
    "nicknames": [
      "Ann"
    ],
    "role": "Maternal 4x Great-Grandmother",
    "generation": -6,
    "x": 8298,
    "y": 2700,
    "w": 265,
    "h": 138,
    "birthDate": "c. 1782",
    "birthPlace": "Rinroe, County Sligo, Ireland",
    "deathDate": "1839",
    "deathPlace": "Brimfield, Peoria County, Illinois",
    "occupations": [
      "Irish Pioneer Mother of Six Sons"
    ],
    "addresses": [
      "Rinroe & Easky, Co. Sligo → Brimfield, Peoria Co., IL"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1782 – 1839 · Sligo → Brimfield, IL",
    "cardPlace": "Brimfield, Peoria County, Illinois",
    "cardDetail": "1811 Killala Marriage Bond · 6 sons",
    "bio": "Anne Leech (b. c. 1782 at Rinroe, County Sligo, daughter of Robert Leech and Julia Burke) married Phillip Atkinson in the Killala & Achonry Diocese on May 15, 1811. She raised six sons in County Sligo—John, Robert, Lewis, Charles, and young Philip—before joining her family on the Illinois prairie in Peoria County, where she died in 1839.",
    "stories": [],
    "sources": [
      {
        "label": "Ireland Diocesan & Prerogative Marriage Bonds (1811) & WikiTree Leech-374",
        "detail": "Confirms Killala & Achonry marriage bond (15 May 1811) and Brimfield, IL passing (1839)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "robert-leech",
      "julia-burke"
    ],
    "spouses": [
      "phillip-atkinson-sr"
    ],
    "children": [
      "dr-philip-atkinson"
    ],
    "siblings": []
  },
  {
    "id": "henry-francis-campbell",
    "name": "Henry Francis Campbell",
    "shortTitle": "Henry Francis Campbell",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandfather",
    "generation": -6,
    "x": 8654,
    "y": 2700,
    "w": 265,
    "h": 138,
    "birthDate": "1794",
    "birthPlace": "Kilglass, County Sligo, Ireland",
    "deathDate": "July 30, 1877 (Age 83)",
    "deathPlace": "Bradford, Simcoe County, Ontario, Canada",
    "occupations": [
      "Irish Emigrant to Upper Canada (Ontario)"
    ],
    "addresses": [
      "Kilglass, Co. Sligo → Bradford, Simcoe Co., Ontario, Canada"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1794 – 1877 · Sligo → Ontario",
    "cardPlace": "Bradford, Simcoe Co., Ontario",
    "cardDetail": "Ontario Death Reg. · Father of Lucy Campbell",
    "bio": "Henry Francis Campbell was born in 1794 in Kilglass, County Sligo, Ireland, and married English-born Lucinda Leach in County Sligo in 1824. After raising daughter Lucy (b. 1827) in Kilglass, Henry emigrated to North America, settling in Bradford, Simcoe County, Ontario, Canada, where he passed away on July 30, 1877.",
    "stories": [],
    "sources": [
      {
        "label": "Ontario Deaths 1869–1937 (FHL #1853222) & Find a Grave (WikiTree Campbell-35094)",
        "detail": "Confirms 1794 birth, Kilglass roots, and July 30, 1877 death in Bradford, Ontario."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "lucinda-leach"
    ],
    "children": [
      "lucy-campbell"
    ],
    "siblings": []
  },
  {
    "id": "lucinda-leach",
    "name": "Lucinda (Leach) Campbell",
    "shortTitle": "Lucinda Leach",
    "maidenName": "Leach",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandmother",
    "generation": -6,
    "x": 8980,
    "y": 2700,
    "w": 265,
    "h": 138,
    "birthDate": "Christened May 11, 1806",
    "birthPlace": "Campton, Bedfordshire, England",
    "deathDate": "August 27, 1874 (Age 68)",
    "deathPlace": "Traverse City, Grand Traverse County, Michigan",
    "occupations": [
      "English-Born Emigrant (England → Ireland → North America)"
    ],
    "addresses": [
      "Campton, Bedfordshire → Co. Sligo → Ontario → Traverse City, MI"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1806 – 1874 · England → Michigan",
    "cardPlace": "Bedfordshire → Traverse City, MI",
    "cardDetail": "1806 Campton Christening · m. Henry Campbell",
    "bio": "Lucinda Leach was christened May 11, 1806, in Campton, Bedfordshire, England (England Births & Christenings). She married Henry Francis Campbell in County Sligo, Ireland in 1824, crossed the Atlantic with family, and died August 27, 1874, in Traverse City, Grand Traverse County, Michigan.",
    "stories": [],
    "sources": [
      {
        "label": "England Births & Christenings (1538–1975) & Find a Grave (WikiTree Leach-5453)",
        "detail": "Confirms May 11, 1806 Campton, Bedfordshire christening and 1874 Traverse City burial."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "henry-francis-campbell"
    ],
    "children": [
      "lucy-campbell"
    ],
    "siblings": []
  },
  {
    "id": "jonathan-nathan-ewing",
    "name": "Jonathan Nathan \"John\" Ewing",
    "shortTitle": "Jonathan \"John\" Ewing",
    "maidenName": "",
    "nicknames": [
      "John",
      "Jonathan L.",
      "Jno W."
    ],
    "role": "Maternal 3x Great-Grandfather",
    "generation": -5,
    "x": 5330,
    "y": 3080,
    "w": 275,
    "h": 140,
    "birthDate": "February 22, 1822",
    "birthPlace": "Virginia (now West Virginia)",
    "deathDate": "October 5, 1912 (Age 90)",
    "deathPlace": "Lake County, California (Buried Upper Lake Cemetery)",
    "occupations": [
      "Western Pioneer Farmer (WV → IA → MO → OK → Lake Co., CA)"
    ],
    "addresses": [
      "Caldwell, Appanoose Co., Iowa (1850 Census)",
      "Jackson County, Missouri (1870 Census)",
      "Kickapoo, Lincoln Co., Oklahoma (1900 Census)",
      "Upper Lake, Lake County, CA (burial)"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1822 – 1912 · WV → Upper Lake",
    "cardPlace": "WV → IA → MO → Upper Lake, CA",
    "cardDetail": "FS M7TL-82F · Son of Nathan · Upper Lake",
    "bio": "Born February 22, 1822 in western Virginia (present West Virginia), Jonathan Nathan 'John' Ewing married Louisa Jane Hudson in 1848. Federal censuses chart an epic 19th-century westward odyssey across the American heartland: 1850 in Caldwell, Appanoose County, Iowa (bordering Putnam Co., MO), 1870 in Jackson County, Missouri, and 1900 with son Beza Leel in Kickapoo, Oklahoma—finally joining daughters in Lake County, California, where he passed on October 5, 1912, at age 90, buried at Upper Lake Cemetery.",
    "stories": [
      "Five States in Ninety Years: Jonathan and Louisa raised eleven children along the Iowa–Missouri–Oklahoma frontier before resting beside Lake County pioneers at Upper Lake."
    ],
    "sources": [
      {
        "label": "1912 Lake County Death Register & Censuses (M7TL-82F)",
        "detail": "1912 CA Death Cert #28939 (QK91-NKPB) & Lake Co. Death Register (HKS1-3B3Z / image 939V-MN52-T: b. 22 Feb 1822 VA, d. 5 Oct 1912, father Nathan Ewing); 1850 IA, 1870 MO, 1900 OK, 1910 Lake Co. CA."
      },
      {
        "label": "1850/1870/1900 U.S. Federal Censuses & Upper Lake Cemetery / WikiTree Ewing-5123",
        "detail": "Documents exact Feb 22, 1822 – Oct 5, 1912 lifespan, 11 children, and census household progression."
      }
    ],
    "researchLeads": [
      "Pull Oct 1912 Lake County CA death certificate to uncover Jonathan Nathan Ewing's parents in Virginia/West Virginia."
    ],
    "parents": [
      "nathan-ewing"
    ],
    "spouses": [
      "louisa-jane-hudson"
    ],
    "children": [
      "allen-ralph-ewing",
      "obediah-hudson-ewing",
      "beza-leel-ewing",
      "mary-delilah-ewing"
    ],
    "siblings": []
  },
  {
    "id": "louisa-jane-hudson",
    "name": "Louisa Jane (Hudson) Ewing",
    "shortTitle": "Louisa Jane Hudson",
    "maidenName": "Hudson",
    "nicknames": [
      "Jane"
    ],
    "role": "Maternal 3x Great-Grandmother",
    "generation": -5,
    "x": 5664,
    "y": 3080,
    "w": 270,
    "h": 140,
    "birthDate": "November 1829",
    "birthPlace": "Missouri (Putnam County frontier)",
    "deathDate": "1905",
    "deathPlace": "Lake County, California (Buried Upper Lake Cemetery)",
    "occupations": [
      "Pioneer Homemaker & Mother of Eleven"
    ],
    "addresses": [
      "Appanoose Co., IA (1850) → Jackson Co., MO (1870) → Upper Lake, CA"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1829 – 1905 · MO → Upper Lake",
    "cardPlace": "Missouri → Upper Lake, CA",
    "cardDetail": "Find a Grave #229912737 · Mother of 11",
    "bio": "Born November 1829 in Missouri and connected in compiled genealogies to Obediah H. Hudson and Agnes Kirby of adjacent Putnam County, Missouri, Louisa Jane Hudson married Jonathan Nathan Ewing in 1848. Together they raised eleven children—Mary Delilah, Allen Ralph, Obediah Hudson, Jane, Lucretia, Beza Leel, George Franklin, Jonathan, Nancy Ellen, Joanna, and William—and migrated west to California, where she died in 1905 and was buried in Upper Lake Cemetery.",
    "stories": [
      "Archival Verification Note: Geography (bordering Putnam MO / Appanoose IA), exact dates, and naming her second son Obediah Hudson Ewing align strongly; locating a Putnam County MO probate record remains an open confirmatory step."
    ],
    "sources": [
      {
        "label": "Find a Grave #229912737 (Upper Lake) & 1850/1870 U.S. Censuses (WikiTree Hudson-17197)",
        "detail": "Confirms Nov 1829 Missouri birth, 1850 Iowa & 1870 Missouri households, and 1905 Upper Lake burial."
      }
    ],
    "researchLeads": [
      "Check Putnam County MO probate files for Obediah H. Hudson (1857) naming heir Louisa Jane Ewing."
    ],
    "parents": [
      "obediah-hudson",
      "agnes-kirby"
    ],
    "spouses": [
      "jonathan-nathan-ewing"
    ],
    "children": [
      "allen-ralph-ewing",
      "obediah-hudson-ewing",
      "beza-leel-ewing",
      "mary-delilah-ewing"
    ],
    "siblings": []
  },
  {
    "id": "dr-philip-atkinson",
    "name": "Dr. Philip Atkinson, Ph.D.",
    "shortTitle": "Dr. Philip Atkinson",
    "maidenName": "",
    "nicknames": [
      "Phillip"
    ],
    "role": "Maternal 3x Great-Grandfather · Author & Physicist",
    "generation": -5,
    "x": 8310,
    "y": 3080,
    "w": 340,
    "h": 148,
    "birthDate": "June 15, 1826",
    "birthPlace": "Rathlee House, Easky, County Sligo, Ireland",
    "deathDate": "October 13, 1898 (Age 72)",
    "deathPlace": "Chicago, Cook County, Illinois",
    "occupations": [
      "Ph.D., Knox College, Galesburg, IL (A.B. 1853, Ph.D. June 27, 1884)",
      "Published Author & Electrical Scientist (Chicago)",
      "Educator & Natural Philosophy Lecturer"
    ],
    "addresses": [
      "Rathlee, Co. Sligo → Peoria & Galesburg, IL → Chicago, IL"
    ],
    "lineageGroup": "direct-maternal-midwest",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1826 – 1898 · Ireland → Chicago",
    "cardPlace": "Knox College → Chicago, Illinois",
    "cardDetail": "Ph.D. · Author of 19th-c. Electricity Books",
    "bio": "Born June 15, 1826 at Rathlee, County Sligo, Ireland to Phillip Atkinson Sr. and Anne Leech, young Philip sailed from Halifax, Nova Scotia aboard the Brig Henrietta, arriving in New York on June 14, 1834—the eve of his eighth birthday. Growing up on the Illinois prairie, he declared U.S. citizenship in Knox County in April 1853, graduated from Knox College in June 1853, married fellow Sligo native Lucy Campbell on August 25, 1853 in Peoria County (License #2506), and earned his Doctor of Philosophy from Knox College on June 27, 1884. Settling in Chicago with three sons and three daughters, Dr. Atkinson authored widely read textbooks introducing Gilded-Age Americans to modern electricity—including 'Elements of Static Electricity' (1887), 'Elements of Electric Lighting,' 'Dynamic Electricity and Magnetism,' and 'Electricity for Everybody' (1895).",
    "stories": [
      "An Irish Immigrant Boy Who Mapped Electricity: One day before turning eight in 1834 he stepped off the Brig Henrietta onto Manhattan's piers; fifty years later, the Chicago Tribune celebrated his Knox College Ph.D. and pioneering textbooks on electric lighting and dynamos.",
      "California Connection: His son Edwin Victor Atkinson brought the family name west to the San Francisco Chronicle by 1887!"
    ],
    "sources": [
      {
        "label": "Chicago Tribune (27 Jun 1884) & The Pantagraph, Bloomington IL (9 Nov 1898, via WikiTree Atkinson-3587)",
        "detail": "Confirms Knox College Ph.D. and career; Cook County Death Record #96 (13 Oct 1898, FHL #1033053)."
      },
      {
        "label": "Open Library & Google Books — Works by Philip Atkinson (1887–1895)",
        "detail": "Verifies authored volumes including 'Elements of Static Electricity' (1887) and 'Electricity for Everybody' (1895)."
      },
      {
        "label": "Illinois Statewide Marriage Index (Peoria Co. Vol. I p. 290, Lic. #2506) & Brig Henrietta List (1834)",
        "detail": "Documents marriage to Lucy Campbell (25 Aug 1853) and 1834 NY arrival."
      }
    ],
    "researchLeads": [],
    "parents": [
      "phillip-atkinson-sr",
      "anne-leech"
    ],
    "spouses": [
      "lucy-campbell"
    ],
    "children": [
      "edwin-victor-atkinson",
      "lillie-atkinson",
      "eugene-l-atkinson",
      "george-theodore-atkinson"
    ],
    "siblings": [],
    "photo": "assets/photos/philip-atkinson.jpg",
    "photoCaption": "Dr. Philip Atkinson, A.M., Ph.D. (1826–1898) — Chicago Studio Portrait, c. 1895",
    "photoCredit": "Public Domain / WikiTree Atkinson-3587",
    "signaturePhoto": "assets/photos/philip-atkinson-sig.jpg",
    "relicPhoto": "assets/photos/atkinson-1895-book.jpg",
    "relicCaption": "Title Page of 'Electricity for Everybody' (New York: The Century Co., 1895) — Library of Congress Copyright Stamp, July 9, 1895",
    "relicCredit": "Library of Congress / Internet Archive"
  },
  {
    "id": "lucy-campbell",
    "name": "Lucy (Campbell) Atkinson",
    "shortTitle": "Lucy Campbell",
    "maidenName": "Campbell",
    "nicknames": [],
    "role": "Maternal 3x Great-Grandmother",
    "generation": -5,
    "x": 8677,
    "y": 3080,
    "w": 270,
    "h": 140,
    "birthDate": "April 23, 1827",
    "birthPlace": "Kilglass, County Sligo, Ireland",
    "deathDate": "September 8, 1911 (Age 84)",
    "deathPlace": "Chicago, Cook County, Illinois (Rosehill Cemetery)",
    "occupations": [
      "Matriarch of Six Children (Chicago, IL)"
    ],
    "addresses": [
      "Pekin, Tazewell Co. (1850) → Worth Twp (1860) → 15th Ward, Chicago (1870+)"
    ],
    "lineageGroup": "direct-maternal-midwest",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1827 – 1911 · Sligo → Chicago",
    "cardPlace": "Kilglass → Rosehill, Chicago",
    "cardDetail": "Find a Grave #188028156 · m. Dr. Philip Atkinson",
    "bio": "Born April 23, 1827 in Kilglass, County Sligo, Ireland (the parish right beside Easky/Rathlee!) to Henry Francis Campbell and Lucinda Leach, Lucy Campbell appeared in Pekin, Illinois by 1850 and married Dr. Philip Atkinson in Peoria County on August 25, 1853. Censuses track their household in Worth Township (1860) and Chicago (1870+), where they raised six children including Edwin Victor. She died September 8, 1911 in Chicago and rests at Rosehill Cemetery.",
    "stories": [],
    "sources": [
      {
        "label": "Cook County Deaths (FHL #1287611), 1850–1870 IL Censuses & Find a Grave #188028156 (WikiTree Campbell-13394)",
        "detail": "Confirms Kilglass birth, 1853 Peoria marriage, and 1911 Rosehill Cemetery burial."
      }
    ],
    "researchLeads": [],
    "parents": [
      "henry-francis-campbell",
      "lucinda-leach"
    ],
    "spouses": [
      "dr-philip-atkinson"
    ],
    "children": [
      "edwin-victor-atkinson",
      "lillie-atkinson",
      "eugene-l-atkinson",
      "george-theodore-atkinson"
    ],
    "siblings": []
  },
  {
    "id": "house-cadelago",
    "isHouse": true,
    "name": "House of Cadelago",
    "shortTitle": "House of Cadelago",
    "maidenName": "",
    "nicknames": [
      "Cà del Lago",
      "Ligurian Line"
    ],
    "role": "Patrilineal Ancestral Horizon",
    "generation": -4,
    "x": 2046,
    "y": 3540,
    "w": 315,
    "h": 146,
    "birthDate": "Documented by 1747",
    "birthPlace": "Genova & Levanto (Lizza), Liguria, Italy",
    "deathDate": "",
    "deathPlace": "Liguria → California & Argentina",
    "occupations": [
      "Genoese Burghers & Writers",
      "Ligurian Villagers",
      "Resistance Partisans"
    ],
    "addresses": [
      "Vico Largo di Prè / Fondaco n. 317 (Parish of Santa Fede), Genova (1798 Catasto)",
      "Lizza & Groppo di Levanto, Liguria",
      "Cimitero di Staglieno, Genova (1892)"
    ],
    "lineageGroup": "horizon-italy",
    "isDirectLine": true,
    "confidence": "surname-heritage",
    "cardDates": "1747 – 1945 · Genova & Levanto",
    "cardPlace": "Liguria, Italy",
    "cardDetail": "1747–1798 Genova · Sesta Godano (1891)",
    "bio": "Cadelago is an exceptionally rare Northern Italian surname recorded chiefly between Genoa and the eastern Ligurian Riviera (especially Levanto and the hillside hamlet of Lizza), with only ~16 households remaining across Italy (Cognomix). Onomastically, it follows a classic Northern Italian morphological reading—from \"Cà\" (Ligurian/Northern Italian for casa, house) + \"del lago\" (\"of the lake\"), alongside real Northern Italian place-names called Cà del Lago in Brallo di Pregola (Pavia) and Cerea (Verona)—though no medieval Ligurian frazione of that exact name or authenticated noble family crest is attested. In primary Genoese archives, FamilySearch records Francesco Cadelago and daughter Maria Cadelago (b. c. 1747, Genova, m. Giovanni Battista Peluffo c. 1765); the 1798 Catasto of Genoa (Comune di Genova / Ligure) documents Francesco (\"Franco\") Cadelago q. Pellegrino (quondam = son of the late Pellegrino Cadelago) owning properties at Vico Largo di Prè / Fondaco n. 317 (Parish of Santa Fede) plus nos. 318 and 348; the Archivio di Stato di Genova (Magistrato di Sanità) preserves 19th-century Ligurian departures (e.g., Domenico Cadelago & Seraffina Demarchi); in 1843 Dottore Francesco Cadelago published \"Lucrezia e Atreo\"; in 1892 Giuseppe commemorated Carlo at Staglieno; and in Levanto, Resistance partisan Manrico Cadelago (1915–1945) earned the Bronze Medal of Military Valor.",
    "stories": [
      "Etymological Clarification: Unlike territorial noble houses, \"Cà del Lago\" is a linguistic/morphological reading (\"house by the lake\") rather than an attested medieval crest—making the red-and-gold shield on this parchment a respectful artistic emblem while anchoring history strictly in the 1747 Genoa parish acts and 1798 Catasto.",
      "Cognomix distribution maps confirm only ~16 Cadelago households remain in Italy, clustered overwhelmingly in Liguria—making California and Argentine branches closely linked around a shared Ligurian origin."
    ],
    "sources": [
      {
        "label": "Comune di Genova — Catasto Ligure (1798)",
        "detail": "Documents Francesco ('Franco') Cadelago q. Pellegrino (son of the late Pellegrino Cadelago) at Vico Largo di Prè / Fondaco n. 317 (Parish of Santa Fede) and nearby properties n. 318 & 348."
      },
      {
        "label": "Archivio di Stato di Genova (Magistrato di Sanità) & FamilySearch Genova",
        "detail": "Records Maria Cadelago (b. c. 1747, daughter of Francesco Cadelago) and 19th-century Ligurian passenger departures."
      },
      {
        "label": "Internet Archive (1843) & Memorie Digitali Liguri — Staglieno (1892)",
        "detail": "Dott. Francesco Cadelago tragedies ('Lucrezia e Atreo'); Staglieno monument by Giuseppe for Carlo Cadelago."
      },
      {
        "label": "Istituto Storico della Resistenza (ISR La Spezia) & Cognomix",
        "detail": "Partisan Manrico Cadelago (1915–1945, Lizza di Levanto); ~16 Cadelago households in modern Italy; toponym comparison to Cà del Lago (Brallo di Pregola & Cerea)."
      }
    ],
    "researchLeads": [
      "Inspect unfilmed post-1865 Sesta Godano civil registrations via Comune di Sesta Godano (Casarza Ligure & Borzonasca 1891 films on FamilySearch were inspected and ruled out) to bridge Bartolomeo Cadelago (b. 16 Jan 1891) to his father."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "alberto-cadelago"
    ],
    "siblings": [],
    "relicPhoto": "assets/photos/cadelago-1843-titlepage.jpg",
    "relicCaption": "Title Page of 'Lucrezia e Atreo: Tragedie del Dottore Francesco Cadelago' (Firenze, 1843) — University of California Library Archival Copy",
    "relicCredit": "University of California Library / Internet Archive"
  },
  {
    "id": "house-granelli",
    "isHouse": true,
    "name": "House of Granelli",
    "shortTitle": "House of Granelli",
    "maidenName": "",
    "nicknames": [
      "Granellus",
      "Val di Taro"
    ],
    "role": "Ancestral Origin · Granelli Lineage",
    "generation": -5,
    "x": 4467,
    "y": 3080,
    "w": 300,
    "h": 144,
    "birthDate": "Attested 1171 / Parish 1613+",
    "birthPlace": "Bedonia & Val di Taro, Parma, Emilia-Romagna",
    "deathDate": "",
    "deathPlace": "Apennines → Potrero Hill, SF",
    "occupations": [
      "Grain Merchants & Millers",
      "Apennine Farmers",
      "Emigrants to California"
    ],
    "addresses": [
      "Verona (1171) & Modena (1190)",
      "Parishes of Sant'Antonino, Alpe, Tasola & Montarsiccio, Bedonia"
    ],
    "lineageGroup": "horizon-italy",
    "isDirectLine": true,
    "confidence": "surname-heritage",
    "cardDates": "1171 / 1613+ · Bedonia, Parma",
    "cardPlace": "Bedonia, Emilia-Romagna",
    "cardDetail": "1171 Verona · 1613+ Bedonia, Parma",
    "bio": "The Granelli surname is deeply rooted in Northern Italy across the Parma and Piacenza Apennines, Lombardy, and neighboring Liguria. Etymologically derived from Latin granum (\"grain\" or \"seed\") with the diminutive/patronymic suffix \"-elli,\" it denoted either grain merchants/millers or descendants of a medieval forebear named Granellus—attested in Verona as early as 1171 and Modena in 1190. In the upper Taro River valley around Bedonia, Parma (from which Giuseppe Granelli emigrated), FamilySearch preserves ecclesiastical records for Sant'Antonino parish back to 1613 and Alpe (Santa Maria Assunta) to 1743, alongside neighboring hamlets Tasola, Montarsiccio, Porcigatone, and Tornolo.",
    "stories": [
      "Bedonia sits astride the historic Apennine passes linking Parma to the Ligurian coast and Genoa—explaining how mountain families from Bedonia forged enduring marriages and neighborhoods with Ligurian families in San Francisco's Potrero District.",
      "At least half a dozen Granelli branches from the Parma Apennines settled in San Francisco by the 1920s–1950s."
    ],
    "sources": [
      {
        "label": "FamilySearch Catalog — Italy, Parma, Bedonia",
        "detail": "Holdings include Sant'Antonino church records (1613–1916), Alpe church records (1743–1941), and Stato Civile civil registration (1806–1910)."
      },
      {
        "label": "Italian Genealogical & Onomastic Records (Verona 1171 / Modena 1190)",
        "detail": "Traces medieval personal name Granellus and Upper Taro Valley clusters in Bedonia, Tornolo, and Porcigatone."
      },
      {
        "label": "Geneanet Tree (vchiesa / Vitt Chiesa)",
        "detail": "Links Giuseppe Granelli directly to Bedonia, Province of Parma, Italy."
      }
    ],
    "researchLeads": [
      "Inspect the Bedonia civil registries (Stato Civile, 1806–1910) on FamilySearch for the 1896 birth act of Giuseppe Granelli to reveal his parents' and four grandparents' names.",
      "Access the full vchiesa tree on Geneanet to trace Giuseppe Granelli's Bedonia ancestors back through the 1700s."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "giovanni-granelli"
    ],
    "siblings": []
  },
  {
    "id": "house-bonardi",
    "isHouse": true,
    "name": "House of Bonardi",
    "shortTitle": "House of Bonardi",
    "maidenName": "",
    "nicknames": [
      "Bonardo",
      "Bedonia Chain Migration"
    ],
    "role": "Ancestral Origin · Bonardi Lineage",
    "generation": -5,
    "x": 4813,
    "y": 3080,
    "w": 300,
    "h": 144,
    "birthDate": "Medieval Roots – 1900",
    "birthPlace": "Bedonia (Parma) & Lombardy, Italy",
    "deathDate": "",
    "deathPlace": "Bedonia → San Francisco",
    "occupations": [
      "Apennine Families",
      "Bay Area Chain Pioneers"
    ],
    "addresses": [
      "Bedonia, Val di Taro, Parma",
      "Potrero & Mission Districts, SF"
    ],
    "lineageGroup": "horizon-italy",
    "isDirectLine": true,
    "confidence": "surname-heritage",
    "cardDates": "Medieval – 1900 · Bedonia",
    "cardPlace": "Bedonia & Lombardy",
    "cardDetail": "Bedonia, Parma → San Francisco",
    "bio": "Bonardi is a classic Northern Italian patronymic reflecting the early-medieval fusion of Latin and Lombard cultures in the Po Valley and Northern Apennines: it derives from the personal name Bonardo, uniting Italian buono (\"good\") with Germanic hard (\"brave, hardy, strong\"). Concentrated historically in Lombardy and Piedmont and established in the mountain valleys of Parma, the Bonardi family of Bedonia participated in remarkable transatlantic chain migration to San Francisco—captured in Bedoniese local histories (such as Esvaso.it) describing sister Albina calling relatives over from Bedonia because \"here there is plenty of work, and Italian craftsmanship is prized.\"",
    "stories": [
      "Local Bedonia chronicles recount how the Bonardi sisters settled permanently in California, married, and raised families while keeping memories alive through photographs and letters mailed back to the Apennines."
    ],
    "sources": [
      {
        "label": "Geneanet Tree (vchiesa / Vitt Chiesa)",
        "detail": "Records Clementina Albina Bonardi in Bedonia, Parma, Italy, married to Giuseppe Granelli."
      },
      {
        "label": "Esvaso.it — \"Io sono quella del puntino\" (Bedonia Emigration Chronicle)",
        "detail": "Documents the Bonardi family's 20th-century chain migration from Bedonia to San Francisco."
      },
      {
        "label": "Italian Surname Etymology Dictionaries",
        "detail": "Confirms derivation from medieval Germanic-Latin compound personal name Bonardo (buono + hard)."
      }
    ],
    "researchLeads": [
      "Pull Clementina Albina Bonardi's c. 1896 birth record in Bedonia Stato Civile on FamilySearch to uncover her Bonardi parents and maternal line.",
      "Check New York / Ellis Island passenger lists for Clementina Albina Bonardi arriving c. 1913–1925."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "angelo-bonardi"
    ],
    "siblings": []
  },
  {
    "id": "allen-ralph-ewing",
    "name": "Allen Ralph Ewing",
    "shortTitle": "Allen Ralph Ewing",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 2x Great-Granduncle",
    "generation": -4,
    "x": 5432,
    "y": 3540,
    "w": 235,
    "h": 138,
    "birthDate": "February 1850",
    "birthPlace": "Caldwell Township, Appanoose County, Iowa",
    "deathDate": "October 4, 1917",
    "deathPlace": "Kansas",
    "occupations": [
      "Midwest Pioneer Farmer"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1850 – 1917 · IA → KS",
    "cardPlace": "Appanoose, IA → Kansas",
    "cardDetail": "Brother of Mary Delilah Ewing",
    "bio": "Eldest brother of Mary Delilah (Ewing) Phillips, born in February 1850 in Caldwell Township, Appanoose County, Iowa (enumerated aged 0 in the 1850 Federal Census) and died October 4, 1917 in Kansas.",
    "stories": [],
    "sources": [
      {
        "label": "1850 US Federal Census & WikiTree Ewing-5124",
        "detail": "Enumerated aged 0 in Caldwell, Appanoose Co., IA in parents' household; died Oct. 4, 1917 in Kansas."
      }
    ],
    "researchLeads": [],
    "parents": [
      "jonathan-nathan-ewing",
      "louisa-jane-hudson"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "obediah-hudson-ewing",
      "beza-leel-ewing",
      "mary-delilah-ewing"
    ]
  },
  {
    "id": "obediah-hudson-ewing",
    "name": "Obediah Hudson Ewing",
    "shortTitle": "Obediah H. Ewing",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 2x Great-Granduncle",
    "generation": -4,
    "x": 5692,
    "y": 3540,
    "w": 235,
    "h": 138,
    "birthDate": "1852",
    "birthPlace": "Appanoose County, Iowa",
    "deathDate": "Unknown",
    "deathPlace": "United States",
    "occupations": [
      "Pioneer Son"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "b. 1852 · Appanoose, IA",
    "cardPlace": "Appanoose County, Iowa",
    "cardDetail": "Named for grandfather O. H. Hudson",
    "bio": "Born in 1852 in Appanoose County, Iowa to Jonathan Nathan Ewing and Louisa Jane Hudson, bearing his maternal grandfather Obediah H. Hudson's full given name.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Ewing-7405 (1860 & 1870 US Federal Censuses)",
        "detail": "Documents birth in Appanoose County, Iowa in 1852."
      }
    ],
    "researchLeads": [],
    "parents": [
      "jonathan-nathan-ewing",
      "louisa-jane-hudson"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "allen-ralph-ewing",
      "beza-leel-ewing",
      "mary-delilah-ewing"
    ]
  },
  {
    "id": "beza-leel-ewing",
    "name": "Beza Leel Ewing",
    "shortTitle": "Beza Leel Ewing",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 2x Great-Granduncle",
    "generation": -4,
    "x": 5956,
    "y": 3540,
    "w": 240,
    "h": 138,
    "birthDate": "August 31, 1857",
    "birthPlace": "Iowa / Missouri",
    "deathDate": "June 6, 1914",
    "deathPlace": "Oklahoma",
    "occupations": [
      "Oklahoma Frontier Farmer"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1857 – 1914 · IA → OK",
    "cardPlace": "Kickapoo, Lincoln Co., OK",
    "cardDetail": "Hosted elderly parents in 1900 Census",
    "bio": "Born August 31, 1857, Beza Leel (Bezaleel) Ewing settled in Kickapoo, Lincoln County, Oklahoma Territory, where he and wife Susan L. Ewing cared for his elderly parents John and Louisa Ewing in the 1900 US Federal Census before John moved west to Upper Lake, California.",
    "stories": [],
    "sources": [
      {
        "label": "1900 US Federal Census (Kickapoo, Lincoln, OK) & WikiTree Ewing-7406",
        "detail": "Lists Bezaleel Ewing (42), wife Susan L. (33), five children, and parents Jonathan (74) & Louisa J. Ewing (70)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "jonathan-nathan-ewing",
      "louisa-jane-hudson"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "allen-ralph-ewing",
      "obediah-hudson-ewing",
      "mary-delilah-ewing"
    ]
  },
  {
    "id": "mary-delilah-ewing",
    "name": "Mary Delilah (Ewing) Phillips",
    "shortTitle": "Mary Delilah Ewing",
    "maidenName": "Ewing",
    "nicknames": [
      "Delilah",
      "Mary D."
    ],
    "role": "Maternal 2x Great-Grandmother",
    "generation": -4,
    "x": 6248,
    "y": 3540,
    "w": 275,
    "h": 140,
    "birthDate": "January 14, 1849",
    "birthPlace": "Iowa or Missouri (1850 Census Appanoose Co., IA)",
    "deathDate": "June 20, 1929 (Age 80)",
    "deathPlace": "Lake County, California (Buried Upper Lake Cemetery)",
    "occupations": [
      "Lake County Pioneer Matriarch"
    ],
    "addresses": [
      "Caldwell, Appanoose Co., IA (1850)",
      "Jackson Co., MO (1870)",
      "Upper Lake & Saratoga Springs, Lake Co., CA"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1849 – 1929 · IA → Upper Lake",
    "cardPlace": "Upper Lake, Lake County, CA",
    "cardDetail": "Find a Grave #110888344 · Mother of Walter L.",
    "bio": "Born January 14, 1849 (listed at age 1 in Caldwell, Appanoose County, Iowa in 1850), Mary Delilah Ewing was the eldest child of Jonathan Nathan Ewing and Louisa Jane Hudson. She moved to Lake County, California, marrying Luther Rose Phillips (having Almery Jane, Ann Viela, Xerxes Alexander, Walter Leonidas, Alice Emma, and Loretta S. Phillips). Eight years after Luther's 1894 passing, she married Schuyler Douglas Phillips on November 5, 1902 in Lake County. She died June 20, 1929 and rests at Upper Lake Cemetery. Upper Lake Cemetery records (Block 8, Lot 1, deed received March 19, 1898) document the tall PHILLIPS obelisk where she rests beside Luther Rose Phillips, her father Jonathan Nathan Ewing (d. 1912, aged 91), her daughter Ann Viela Creighton, and her second husband Schuyler Douglas Phillips (married 1902, d. 1915).",
    "stories": [
      "Three Generations in Upper Lake: Upper Lake Cemetery holds Jonathan & Louisa Ewing, Mary Delilah Ewing Phillips & Luther Rose Phillips—and generations later, great-grandson Robert James Phillips (d. 2011)!"
    ],
    "sources": [
      {
        "label": "Find a Grave #110888344, 1850 Appanoose IA Census & WikiTree Ewing-7404",
        "detail": "Verifies Jan 14, 1849 – Jun 20, 1929 dates, Ewing parentage, all 6 Phillips children, and 1902 Lake County remarriage."
      },
      {
        "label": "Upper Lake Cemetery Block 8, Lot 1 (CaGenWeb Lake County)",
        "detail": "Deed March 19, 1898 to Mary Phillips; tall PHILLIPS obelisk listing Luther R., Mary D., John N. Ewing, Ann Creighton, and S. D. Phillips."
      }
    ],
    "researchLeads": [],
    "parents": [
      "jonathan-nathan-ewing",
      "louisa-jane-hudson"
    ],
    "spouses": [
      "luther-rose-phillips"
    ],
    "children": [
      "almery-jane-phillips",
      "ann-viela-phillips",
      "alice-emma-phillips",
      "xerxes-alexander-phillips",
      "loretta-phillips-brush",
      "walter-leonidas-phillips"
    ],
    "siblings": [
      "allen-ralph-ewing",
      "obediah-hudson-ewing",
      "beza-leel-ewing"
    ]
  },
  {
    "id": "luther-rose-phillips",
    "name": "Luther Rose Phillips",
    "shortTitle": "Luther Rose Phillips",
    "maidenName": "",
    "nicknames": [
      "L. R. Phillips"
    ],
    "role": "Maternal 2x Great-Grandfather",
    "generation": -4,
    "x": 6584,
    "y": 3540,
    "w": 275,
    "h": 140,
    "birthDate": "c. 1835–1836 (censuses; Aug 2, 1833 calculated from headstone age 61y 1m 4d)",
    "birthPlace": "Ohio (Hamilton County area)",
    "deathDate": "September 6, 1894 (Age 61)",
    "deathPlace": "Upper Lake, Lake County, California (Upper Lake Cemetery)",
    "occupations": [
      "Pioneer Rancher & Settler, Lake County, CA"
    ],
    "addresses": [
      "Saratoga Springs & Upper Lake, Lake County, California"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1835 – 1894 · OH → CA",
    "cardPlace": "Ohio → Iowa → NE → Upper Lake",
    "cardDetail": "FS M1JJ-4B5 · Son of James & Eliza",
    "bio": "Maternal 2x great-grandfather of Michael John Cadelago, born circa 1835–1836 in Ohio to James Phillips III (1795–1855) and Elizabeth Craig 'Eliza' Douglass (1801–1855) — proven directly by the 1850 Polk City, Iowa census (age 15, b. Ohio). Married Mary Delilah Ewing on April 16, 1864 in Otoe County, Nebraska, crossed the plains via Idaho (where eldest daughter Almery was born c. 1865) to Contra Costa County (1870) and Bachelor Valley / Upper Lake, Lake County, California (1877 Great Register & 1880 Census). Died September 6, 1894 and rests in Upper Lake Cemetery Block 8, Lot 1. (Archival note: FamilySearch disambiguated him from a conflated Ohio namesake LRP6-29Z who died in Butler Co., OH in 1868; Mary Delilah's 1902 second husband Schuyler Douglas Phillips was Luther's nephew, son of James Phillips & Jane Shelton.)",
    "stories": [
      "Avoiding Conflation: Notice carefully that Mary Delilah Ewing married Luther Rose Phillips (d. 1894) first—raising all six children including Walter—and married Schuyler Douglas Phillips second on November 5, 1902."
    ],
    "sources": [
      {
        "label": "1850–1880 Censuses, 1864 NE Marriage & 1877 CA Great Register",
        "detail": "1850 Polk City IA (MZ4N-XK7, age 15 with parents James & Eliza), 16 Apr 1864 Otoe Co. NE marriage (Q5M7-46RD), 1870 Contra Costa (MN6F-GB7), 1877 Lake Co. Great Register (VTXF-1M7), 1880 Gravelly Lake Co. (M6GY-N3S), FS Tree M1JJ-4B5."
      },
      {
        "label": "Upper Lake Cemetery & FS Find a Grave Index #110888515",
        "detail": "FS ARK QVGS-WX15 & CAGenWeb ULcemPt2.htm (Block 8 Lot 1: d. Sep 6, 1894, aged 61y 1m 4d)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "james-phillips-iii",
      "eliza-douglass"
    ],
    "spouses": [
      "mary-delilah-ewing"
    ],
    "children": [
      "almery-jane-phillips",
      "ann-viela-phillips",
      "alice-emma-phillips",
      "xerxes-alexander-phillips",
      "loretta-phillips-brush",
      "walter-leonidas-phillips"
    ],
    "siblings": []
  },
  {
    "id": "mathilde-mueller",
    "name": "Mathilde (Mueller) Atkinson",
    "shortTitle": "Mathilde Mueller",
    "maidenName": "Mueller",
    "nicknames": [
      "Matilda",
      "Mathilda Hite"
    ],
    "role": "Maternal 2x Great-Grandmother",
    "generation": -4,
    "x": 7084,
    "y": 3540,
    "w": 270,
    "h": 140,
    "birthDate": "November 28, 1867 (1880 Prussia Census; Nov 28, 1868 on NUMIDENT/1900)",
    "birthPlace": "Prussia, Germany (1880 Census) / Illinois",
    "deathDate": "June 15, 1958 (Age 89)",
    "deathPlace": "Santa Clara County, California",
    "occupations": [],
    "addresses": [
      "Illinois → San Francisco (1900) → Oakland (1910) → Santa Clara Co., CA"
    ],
    "lineageGroup": "direct-maternal-midwest",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1867 – 1958 · Prussia → CA",
    "cardPlace": "Prussia → Milwaukee → SF → CA",
    "cardDetail": "FS K21Y-RNW · Dtr of Wilhelm & Wilhelmine",
    "bio": "Maternal 2x great-grandmother of Michael John Cadelago, born November 28, 1867 (enumerated age 12, born Prussia in the 1880 Milwaukee, Wisconsin census; later records give Nov 28, 1868) to Prussian immigrants Wilhelm Mueller and Wilhelmine 'Louisa' Ackermann — living in a three-generation Milwaukee household alongside paternal grandparents Carl & Henrietta Mueller. Married Edwin Victor Atkinson (d. 1910 SF), raising daughter Vesta A. Atkinson; later married Edward Wilson Campbell on April 5, 1912 in San Luis Obispo. Died June 15, 1958 in Santa Clara County, California (age 90).",
    "stories": [],
    "sources": [
      {
        "label": "1880 Milwaukee Census, NUMIDENT & 1958 CA Death (K21Y-RNW)",
        "detail": "1880 Milwaukee, WI (MNHW-71H: age 12, Prussia, with parents & grandparents), 1912 SLO m. E. W. Campbell (K8DK-4SS), NUMIDENT (6K49-NKLC: parents William Mueller & Louisa Ackerman), CA Death Index (VPN9-D1K: father Mueller, mother Ackerman)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "wilhelm-mueller",
      "wilhelmine-ackermann"
    ],
    "spouses": [
      "edwin-victor-atkinson"
    ],
    "children": [
      "vesta-atkinson"
    ],
    "siblings": []
  },
  {
    "id": "edwin-victor-atkinson",
    "name": "Edwin Victor Atkinson",
    "shortTitle": "Edwin Victor Atkinson",
    "maidenName": "",
    "nicknames": [
      "Edwin V."
    ],
    "role": "Maternal 2x Great-Grandfather",
    "generation": -4,
    "x": 7418,
    "y": 3540,
    "w": 275,
    "h": 140,
    "birthDate": "February 14, 1858",
    "birthPlace": "Worth Township, Cook County, Illinois",
    "deathDate": "May 31, 1910 (Age 52y 3m 17d)",
    "deathPlace": "San Francisco, California (cremated, SF Columbarium)",
    "occupations": [
      "Newspaper Man — Worked for the San Francisco Chronicle (c. 1887)"
    ],
    "addresses": [
      "Chicago & Geneva, Kane Co., IL (1880)",
      "San Francisco, CA (c. 1887, 1904–1907)"
    ],
    "lineageGroup": "direct-maternal-midwest",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1858 – 1910 · IL → SF",
    "cardPlace": "Chicago → San Francisco, CA",
    "cardDetail": "SF Chronicle · d. May 31, 1910 SF",
    "bio": "Born February 14, 1858 in Worth Township, Cook County, Illinois to Dr. Philip Atkinson, Ph.D. and Lucy Campbell. Moved west to California, working for the San Francisco Chronicle around 1887 (the year daughter Vesta was born) and appearing in San Francisco Great Registers and 1900–1910 censuses. Passed away May 31, 1910 in San Francisco at age 52 years, 3 months, 17 days (N. Gray & Co. Funeral Home) and was cremated June 3, 1910 at the San Francisco Columbarium.",
    "stories": [
      "A Newspaper Echo Across Centuries: Over a century before San Francisco Bay journalism touched modern branches of the family, Michael's maternal 2x great-grandfather Edwin Victor Atkinson worked at the San Francisco Chronicle in 1887!"
    ],
    "sources": [
      {
        "label": "FamilySearch Primary Records (LDHB-KFT)",
        "detail": "1860–1910 Censuses (MXC9-2YL, M9GQ-YG1, MVGQ-GN1), N. Gray & Co. Funeral Record (JNLS-QZ6: d. 31 May 1910, age 52y 3m 17d), CA Death Index #14133 (QK91-7R84), SF Chronicle obit (Q5QG-W21K), SF Columbarium (4KJC-SZ2M)."
      },
      {
        "label": "WikiTree Atkinson-3601 & 1860–1880 IL Censuses / SF Voter Lists (1904, 1907)",
        "detail": "Documents parents Philip & Lucy Atkinson, Feb 1858 Worth IL birth, 1887 SF Chronicle employment, and 1904–07 SF residence."
      }
    ],
    "researchLeads": [
      "Search San Francisco City Directories (1886–1910) on Internet Archive & California Death Index for Edwin Victor Atkinson's exact San Francisco death date."
    ],
    "parents": [
      "dr-philip-atkinson",
      "lucy-campbell"
    ],
    "spouses": [
      "mathilde-mueller"
    ],
    "children": [
      "vesta-atkinson"
    ],
    "siblings": [
      "lillie-atkinson",
      "eugene-l-atkinson",
      "george-theodore-atkinson"
    ]
  },
  {
    "id": "lillie-atkinson",
    "name": "Lillie Atkinson",
    "shortTitle": "Lillie Atkinson",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 2x Great-Grandaunt",
    "generation": -4,
    "x": 7704,
    "y": 3540,
    "w": 230,
    "h": 138,
    "birthDate": "1856",
    "birthPlace": "Illinois",
    "deathDate": "Unknown",
    "deathPlace": "Illinois",
    "occupations": [
      "Eldest Daughter of Dr. Philip Atkinson"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "b. 1856 · Illinois",
    "cardPlace": "Illinois",
    "cardDetail": "Elder sister of Edwin V. Atkinson",
    "bio": "Eldest child of Dr. Philip Atkinson and Lucy Campbell, born in Illinois in 1856.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Atkinson-3606 (1860 & 1870 Illinois Censuses)",
        "detail": "Documents birth in Illinois in 1856 in household of Dr. Philip & Lucy Atkinson."
      }
    ],
    "researchLeads": [],
    "parents": [
      "dr-philip-atkinson",
      "lucy-campbell"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "edwin-victor-atkinson",
      "eugene-l-atkinson",
      "george-theodore-atkinson"
    ]
  },
  {
    "id": "eugene-l-atkinson",
    "name": "Eugene L. Atkinson",
    "shortTitle": "Eugene L. Atkinson",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 2x Great-Granduncle",
    "generation": -4,
    "x": 7963,
    "y": 3540,
    "w": 235,
    "h": 138,
    "birthDate": "January 6, 1864",
    "birthPlace": "Chicago, Cook County, Illinois",
    "deathDate": "December 19, 1931",
    "deathPlace": "Chicago, Cook County, Illinois",
    "occupations": [
      "Chicago Resident"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1864 – 1931 · Chicago, IL",
    "cardPlace": "Chicago, Cook Co., IL",
    "cardDetail": "Brother of Edwin V. Atkinson",
    "bio": "Born January 6, 1864 in Chicago to Dr. Philip Atkinson and Lucy Campbell; resided in Chicago his entire life and passed away there December 19, 1931.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Atkinson-3604 & Illinois Deaths (Cook Co., 1931)",
        "detail": "Documents exact Chicago birth (Jan. 6, 1864) and death (Dec. 19, 1931)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "dr-philip-atkinson",
      "lucy-campbell"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "lillie-atkinson",
      "edwin-victor-atkinson",
      "george-theodore-atkinson"
    ]
  },
  {
    "id": "george-theodore-atkinson",
    "name": "George Theodore Atkinson",
    "shortTitle": "George T. Atkinson",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 2x Great-Granduncle",
    "generation": -4,
    "x": 8226,
    "y": 3540,
    "w": 240,
    "h": 138,
    "birthDate": "January 1869",
    "birthPlace": "Illinois",
    "deathDate": "Unknown",
    "deathPlace": "Illinois",
    "occupations": [
      "Youngest Son of Dr. Philip Atkinson"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "b. Jan 1869 · Illinois",
    "cardPlace": "Chicago, Illinois",
    "cardDetail": "Brother of Edwin V. Atkinson",
    "bio": "Youngest son of Dr. Philip Atkinson and Lucy Campbell, born January 1869 in Illinois (alongside sisters Ida G., b. 1862, and Olive, b. 1865).",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Atkinson-3602 (1870 & 1880 Chicago Censuses)",
        "detail": "Documents birth in Illinois in Jan. 1869 as son of Dr. Philip & Lucy Atkinson."
      }
    ],
    "researchLeads": [],
    "parents": [
      "dr-philip-atkinson",
      "lucy-campbell"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "lillie-atkinson",
      "edwin-victor-atkinson",
      "eugene-l-atkinson"
    ]
  },
  {
    "id": "fernando-marota",
    "name": "Ferdinando \"Fernando / Fred\" C. Marota",
    "shortTitle": "Ferdinando Marota",
    "maidenName": "",
    "nicknames": [
      "Fernando",
      "Fred"
    ],
    "role": "Uncle-in-Law Patriarch (Marota Line)",
    "generation": -3,
    "x": 1223,
    "y": 4060,
    "w": 250,
    "h": 138,
    "birthDate": "July 14, 1893",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "March 5, 1974 (Age 80)",
    "deathPlace": "San Francisco, CA (bur. Colma)",
    "occupations": [
      "Co-Proprietor, Marota & Silvestri Shoe Shiners (44 & 48 Leidesdorff St, SF)"
    ],
    "addresses": [
      "Kearny & Green Sts, North Beach, SF (1923)",
      "2035 Larkin St, Russian Hill, SF (1940–1963)"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1893 – 1974 · Calabria → SF",
    "cardPlace": "Maierà, Calabria → 2035 Larkin",
    "cardDetail": "FS G3XW-4H6 · Arr. 1912 · Boot Black",
    "bio": "Ferdinando (often recorded as Fernando or Fred C.) Marota and his wife Theresa established their family in San Francisco's North Beach neighborhood—living near Kearny and Green Streets in 1923—before moving to 2035 Larkin Street on Russian Hill. For decades (verified in Polk's San Francisco City Directories from 1935 through 1963), he was co-proprietor of \"Marota & Silvestri\" with Saml Silvestri at 48 and 44 Leidesdorff Street in downtown San Francisco.",
    "stories": [
      "Polk's 1940, 1942, 1955, and 1963 San Francisco City Directories trace Ferdinando's multi-decade constancy at 44 Leidesdorff Street and 2035 Larkin Street, where two of his sons (Salvatore and Nicholas) and daughter Cecilia launched their lives."
    ],
    "sources": [
      {
        "label": "1893 Maierà Birth, 1912 Arrival & 1974 CA Death (G3XW-4H6)",
        "detail": "14 Jul 1893 Maierà civil birth (3QS7-897V-HX9P i=1090), NY arrival 24 Apr 1912 (6FY4-N2KL), WWI Draft (KZK3-J2Y), 1920–1950 SF Censuses (MH4S-XRK, XCN7-WY8, K98V-V46, 6XGK-FXTZ), CA Death 5 Mar 1974 (VGT3-3H6), Colma burial (QVLP-W453)."
      },
      {
        "label": "Polk's Crocker-Langley San Francisco City Directories (1935, 1940, 1942, 1955, 1963)",
        "detail": "Lists Fred / Fred C. (Theresa) Marota, shoe shiner (Marota & Silvestri), 44–48 Leidesdorff St, residence 2035 Larkin St."
      },
      {
        "label": "Dignity Memorial — Nicholas V. Marota Obituary (2018)",
        "detail": "Names parents Ferdinando and Theresa Marota of North Beach (Kearny & Green)."
      }
    ],
    "researchLeads": [
      "Check 1920–1950 U.S. Federal Censuses for 2035 Larkin St and Kearny/Green to find Ferdinando's exact birth year and Italian birthplace."
    ],
    "parents": [
      "giacomo-marota",
      "emmanuele-laino"
    ],
    "spouses": [
      "theresa-marota"
    ],
    "children": [
      "fred-marota-jr",
      "sal-marota",
      "nick-marota",
      "cecilia-marota"
    ],
    "siblings": []
  },
  {
    "id": "theresa-marota",
    "name": "Theresa \"Teresa\" (De Felice) Marota",
    "shortTitle": "Theresa De Felice",
    "maidenName": "De Felice",
    "nicknames": [
      "Teresa Raimondi",
      "Theresa Marota"
    ],
    "role": "Matriarch of 2035 Larkin St (Marota Line)",
    "generation": -3,
    "x": 1535,
    "y": 4060,
    "w": 250,
    "h": 138,
    "birthDate": "July 4, 1902",
    "birthPlace": "Verbicaro, Cosenza, Calabria, Italy",
    "deathDate": "December 21, 2001 (Age 99)",
    "deathPlace": "San Francisco, CA (bur. Colma)",
    "occupations": [
      "Matriarch of the Larkin Street Household"
    ],
    "addresses": [
      "Kearny & Green Sts, North Beach, SF",
      "2035 Larkin St, Russian Hill, SF"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1902 – 2001 · Age 99 · SF",
    "cardPlace": "Verbicaro, Calabria → 2035 Larkin",
    "cardDetail": "FS G7F3-CBL · Arr. 1907 · Mother of 4",
    "bio": "Theresa Marota was the wife of Ferdinando (\"Fred\") Marota and mother of Cecilia, Nicholas V., Salvatore F., and Fred Marota. Together with her husband, she anchored the multi-generational Italian-American home at 2035 Larkin Street in San Francisco—commemorated decades later in property records under the \"Cecelia M. Cadelago and Theresa M. Marota Trust.\"",
    "stories": [
      "When daughter Cecilia reached 106 years of age in 2026, her obituary fondly remembered the packed family flat on Larkin Street led by her mother and Calabrian grandparents."
    ],
    "sources": [
      {
        "label": "1907 Arrival, 1940 Naturalization & 2001 Death (G7F3-CBL)",
        "detail": "Arr. NY 4 Sep 1907 SS Nord America as Teresa Raimondi; SF marriage to Fred Marota (QL4B-JM4L); SF Nat. Petition #72536 (Q2SR-88GM: b. 4 Jul 1902 Verbicaro); NUMIDENT (6K4Z-Z97D: d. 21 Dec 2001); SF Funeral Home (XSWF-JMWF)."
      },
      {
        "label": "Polk's San Francisco City Directories (1935–1963)",
        "detail": "Listed alongside husband Fred Marota at 2035 Larkin St."
      },
      {
        "label": "San Francisco Property Records & Nicholas V. Marota Obituary (2018)",
        "detail": "Confirms Theresa Marota as mother and co-namesake of the Cecelia M. Cadelago & Theresa M. Marota Trust for 2035 Larkin St."
      }
    ],
    "researchLeads": [
      "Locate Theresa Marota's maiden surname via California birth/marriage indices for Cecilia (May 16, 1920) or Nicholas (Jan 19, 1923)."
    ],
    "parents": [
      "vincenzo-de-felice",
      "grazia-raimondi"
    ],
    "spouses": [
      "fernando-marota"
    ],
    "children": [
      "fred-marota-jr",
      "sal-marota",
      "nick-marota",
      "cecilia-marota"
    ],
    "siblings": []
  },
  {
    "id": "alberto-cadelago",
    "name": "Alberto Bartolomeo \"Albert\" Cadelago",
    "shortTitle": "Alberto B. Cadelago",
    "maidenName": "",
    "nicknames": [
      "Bartolomeo Cadelago",
      "Albert Cadelago",
      "Albt B."
    ],
    "role": "Paternal Great-Grandfather",
    "generation": -3,
    "x": 2866,
    "y": 4060,
    "w": 275,
    "h": 142,
    "birthDate": "January 16, 1891",
    "birthPlace": "Sesta Godano / Genova Province, Liguria, Italy",
    "deathDate": "December 13, 1990 (Age 99)",
    "deathPlace": "San Mateo County, California (bur. Holy Cross Cemetery, Colma)",
    "occupations": [
      "Laborer (1930, 1931, 1935 SF Directories)",
      "Watchman (1936–1942 SF Directories)",
      "Watchman, Fruit Industries (1939 SF Directory)"
    ],
    "addresses": [
      "Perkins, Sacramento County, CA (1917)",
      "930 Texas St, Potrero Hill, San Francisco (1930–1942+)"
    ],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1891 – 1990 · Age 99 · Italy",
    "cardPlace": "Sesta Godano → Perkins → SF",
    "cardDetail": "Arr. 1909 La Bretagne · 5 Children",
    "bio": "Paternal great-grandfather of Michael John Cadelago! Born January 16, 1891 in Liguria, Italy (1909 manifest records Sesta Godano; 1917 WWI Draft 'Bagasno, Genoa'; 1937 Declaration 'Genova / Borgonasca') to mother Antonia Righotto. Sailed from Le Havre on February 27, 1909 aboard S.S. La Bretagne as Bartolomeo Cadelago (age 18), arriving at Ellis Island March 8, 1909 bound for Santa Cruz to join relative Angelo Guatelli. Married Argene 'Jennie' Deri on March 18, 1916 in Sacramento, farming at Perkins (1917) before moving to 930 Texas Street on Potrero Hill, San Francisco (1930–1942+, night watchman at Fruit Industries), where he and 13-year-old son Harry rescued neighbors from a midnight fire in February 1939. Father of five confirmed children: Virginia, Clara, Ernest, Harry Sr., and Angelo. Married (2) Ella Vitucci on April 3, 1948 in SF; passed away December 13, 1990 at age 99 and rests at Holy Cross Catholic Cemetery, Colma.",
    "stories": [
      "The 1939 Potrero Hill Fire Rescue (Oakland Tribune, Feb 1939): During an early-morning residential fire at 930 Texas Street, the family dog's frantic barking woke 13-year-old Harry Cadelago, who roused his father Alberto. Together, father and son alerted the neighboring Valverdi family and nearby tenants in the endangered flats, preventing tragedy."
    ],
    "sources": [
      {
        "label": "1909 Ellis Island Manifest & 1937 Naturalization Declaration",
        "detail": "S.S. La Bretagne 8 Mar 1909 (FS ARK JXTZ-657, images 3Q9M-C95Y-22M1 #215–216: Bartolomeo Cadelago, age 18, Sesta Godano, mother Antonia Righotto); SF Decl. of Intention #96729 (20 May 1937, Q2SR-TJ2C: lists all 5 children & 18 Mar 1916 Sacramento marriage)."
      },
      {
        "label": "WWI/WWII Drafts, 1920–1950 Censuses & 1990 CA Death",
        "detail": "WWI Draft (KZVT-7WW), WWII Draft (V48K-SGY), 1920–1950 Censuses (MHW3-8VT, XC6G-4PJ, K98X-N6L, 6XGF-XZBL), 1948 m. Ella Vitucci (QL4B-H4ZD), CA Death 13 Dec 1990 (VP94-5JR), SSDI (JGQV-FNY), Holy Cross Colma (QVLP-MY46)."
      },
      {
        "label": "Polk's Crocker-Langley San Francisco City Directories (1930, 1931, 1935, 1936, 1939, 1940, 1942)",
        "detail": "1930: \"Cadelago Albt (Jennie) lab h930 Texas\" | 1935: \"Cadelago Alberto (Geni) lab r930 Texas\" | 1939: \"Cadelago Albt B wtchmn Fruit Industries\" | 1940–42: \"Cadelago Albt B wtchmn h930 Texas\"."
      },
      {
        "label": "Oakland Tribune (February 1939, via NewspaperArchive)",
        "detail": "News dispatch detailing Alberto Cadelago and 13-year-old son Harry escaping and rescuing neighbors during a night fire at 930 Texas St."
      }
    ],
    "researchLeads": [
      "Inspect unfilmed Sesta Godano 1891 Nati register directly via Comune di Sesta Godano (Casarza Ligure & Borzonasca 1891 films on FamilySearch were checked and ruled out) to recover Alberto's father's first name."
    ],
    "parents": [
      "house-cadelago",
      "antonia-righotto"
    ],
    "spouses": [
      "jennie-deri"
    ],
    "children": [
      "virginia-cadelago",
      "clara-cadelago",
      "ernest-cadelago",
      "harry-a-cadelago",
      "angelo-cadelago",
      "alfred-cadelago"
    ],
    "siblings": []
  },
  {
    "id": "jennie-deri",
    "name": "Argene Ottorina \"Jennie\" (Deri) Cadelago",
    "shortTitle": "Argene \"Jennie\" Deri",
    "maidenName": "Deri",
    "nicknames": [
      "Jennie Deri",
      "Geni",
      "Argene Burelli",
      "Jennie Burelli"
    ],
    "role": "Paternal Great-Grandmother",
    "generation": -3,
    "x": 3203,
    "y": 4060,
    "w": 275,
    "h": 142,
    "birthDate": "January 6, 1898",
    "birthPlace": "Sant'Andrea in Pescaiola, Bagni San Giuliano, Pisa, Tuscany, Italy",
    "deathDate": "March 30, 1966 (Age 68)",
    "deathPlace": "San Francisco, California",
    "occupations": [
      "Homemaker & Pioneer Mother"
    ],
    "addresses": [
      "Perkins, Sacramento County, CA (1917)",
      "930 Texas St, Potrero Hill, San Francisco (1930–1936+)"
    ],
    "lineageGroup": "direct-deri",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1898 – 1966 · Pisa → SF",
    "cardPlace": "Pisa, Tuscany → Perkins → SF",
    "cardDetail": "FS GGQQ-X7N · Arr. 1912 · Mother of 5",
    "bio": "Paternal great-grandmother of Michael John Cadelago! Born January 6, 1898 in Sant'Andrea in Pescaiola, Bagni San Giuliano (San Giuliano Terme), Province of Pisa, Tuscany to Giovanni Domenico Augusto Deri (1873–1952) and Luisa Del Corso (c. 1880–1933) — whose Tuscan ancestry is primary-documented back to 1767. Entered the United States on September 30, 1912, married Alberto Cadelago on March 18, 1916 in Sacramento, bore five children (Virginia, Clara, Ernest, Harry Sr., and Angelo), and became a naturalized U.S. citizen in San Francisco in 1939. Later took the surname Burelli and passed away March 30, 1966 in San Francisco.",
    "stories": [
      "The 1935 Polk's Directory spelling \"Alberto (Geni)\" preserves how San Francisco clerks transcribed Jennie's Italian pronunciation of her name."
    ],
    "sources": [
      {
        "label": "FamilySearch Tree & Primary Naturalization/Death (GGQQ-X7N)",
        "detail": "b. 6 Jan 1898 Sant'Andrea in Pescaiola, Pisa; immig. 30 Sep 1912; 1939 SF Naturalization (Q2SR-5P2X / K8C5-N3Q); 1920/1930 Censuses (MHW3-8VT, XC6G-4PJ); CA Death Index 30 Mar 1966 SF as Jennie Burelli (VP42-2L8)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "giovanni-domenico-deri",
      "luisa-del-corso"
    ],
    "spouses": [
      "alberto-cadelago"
    ],
    "children": [
      "virginia-cadelago",
      "clara-cadelago",
      "ernest-cadelago",
      "harry-a-cadelago",
      "angelo-cadelago",
      "alfred-cadelago"
    ],
    "siblings": []
  },
  {
    "id": "giuseppe-granelli",
    "name": "Giuseppe \"Joseph\" Granelli",
    "shortTitle": "Giuseppe Granelli",
    "maidenName": "",
    "nicknames": [
      "Giussepi",
      "Giuseppi",
      "Joseph"
    ],
    "role": "Paternal-Maternal Great-Grandfather",
    "generation": -3,
    "x": 4334,
    "y": 4060,
    "w": 275,
    "h": 142,
    "birthDate": "May 5, 1896",
    "birthPlace": "Bedonia, Province of Parma, Emilia-Romagna, Italy",
    "deathDate": "December 29, 1972 (Age 76)",
    "deathPlace": "San Francisco, California",
    "occupations": [
      "Mattress Maker & Upholsterer (1928–1942 SF Directories)",
      "Factory Worker (1940) & Machinist (1943 SF Directory)",
      "Janitor, SF Public Library (1955 SF Directory)",
      "Bright Building Maintenance (1963 SF Directory)"
    ],
    "addresses": [
      "Bedonia, Parma, Italy",
      "534 Utah St, Potrero District, SF (1928–1930)",
      "468 Utah St, Potrero District, SF (1940–1963+, homeowner ©, Tel. KL 2-2055)"
    ],
    "lineageGroup": "direct-granelli",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1896 – 1972 · Bedonia → SF",
    "cardPlace": "534 & 468 Utah St, Potrero Hill",
    "cardDetail": "Arr. 1921 · Mattress Maker · SFPL",
    "bio": "Paternal great-grandfather of Michael John Cadelago, born May 5, 1896 in Bedonia, Province of Parma, Emilia-Romagna, Italy to Giovanni Granelli and Margherita Mazza. Arrived at Philadelphia on May 11, 1921 aboard the Regina d'Italia, married fellow Bedonia emigrant Clementina Albina Bonardi on July 19, 1925 in Manhattan, New York City, and settled at 534 and 468 Utah Street on Potrero Hill, San Francisco (naturalized Oct 15, 1940, Cert. #5018704). Worked as a mattress maker, machinist, and custodian for the San Francisco Public Library. Died December 29, 1972 in San Francisco (buried Italian Cemetery, Colma).",
    "stories": [
      "Potrero Neighbors Before Marriage: In 1930–1942, Giuseppe Granelli's home at 468/534 Utah Street and Alberto Cadelago's home at 930 Texas Street stood less than a ten-minute walk apart on Potrero Hill—where young Harry A. Cadelago and Helen Granelli grew up blocks from one another!",
      "Archival Note on Geneanet Dates: The Geneanet user tree \"vchiesa\" indexes both Giuseppe Granelli and spouse Clementina Albina Bonardi under May 5, 1896 – Dec 29, 1972 in public snippet previews; cross-checking Bedonia civil records and California Death Index will verify whether one date pair was mirrored across the couple's linked entries."
    ],
    "sources": [
      {
        "label": "1921 Immigration, 1925 NYC Marriage & 1972 CA Death",
        "detail": "Regina d'Italia arrival 11 May 1921 (KFD7-HFZ), 19 Jul 1925 Manhattan m. Clementina Bonardi (2478-388: parents Giovanni Granelli & Margherita Mazza), 1940 Nat. (Q2ST-6Z8F), WWII Draft (V48K-7D1), 1930–1950 SF Censuses (XC62-BXJ, K98F-SMX, 6XGF-YCHG), CA Death 29 Dec 1972 (VPHF-G41), SF Chronicle obit (Q592-9KD7)."
      },
      {
        "label": "Polk's Crocker-Langley San Francisco City Directories (1928–1963)",
        "detail": "1928–30: \"Granelli Jos (Albina) / Giuseppi (Elbina) mattress mkr h534 Utah\" | 1940–63: \"Granelli Jos (Clementina) h468 Utah ©\" (machinist 1943; janitor SF Pub Lib 1955; Bright Bldg Mtce 1963)."
      }
    ],
    "researchLeads": [
      "Verify Giuseppe Granelli's exact Bedonia birth record and California Death Index entry (1972 vs. 1963–1985) to confirm his individual vital dates apart from Albina's.",
      "Search FamilySearch Italian Cemetery (Colma) records for Giuseppe and Clementina Albina Granelli."
    ],
    "parents": [
      "giovanni-granelli",
      "margherita-mazza"
    ],
    "spouses": [
      "albina-bonardi"
    ],
    "children": [
      "helen-granelli"
    ],
    "siblings": []
  },
  {
    "id": "albina-bonardi",
    "name": "Clementina Albina \"Albina\" (Bonardi) Granelli",
    "shortTitle": "Albina Bonardi Granelli",
    "maidenName": "Bonardi",
    "nicknames": [
      "Albina",
      "Elbina",
      "Clementina"
    ],
    "role": "Paternal-Maternal Great-Grandmother",
    "generation": -3,
    "x": 4670,
    "y": 4060,
    "w": 275,
    "h": 142,
    "birthDate": "June 17, 1904",
    "birthPlace": "Bedonia, Province of Parma, Emilia-Romagna, Italy",
    "deathDate": "January 2, 1999 (Age 94)",
    "deathPlace": "San Francisco, California",
    "occupations": [
      "Seamstress (1928 SF Directory)",
      "Homemaker"
    ],
    "addresses": [
      "Bedonia, Parma, Italy",
      "538 / 534 Utah St, Potrero District, SF (1928–1930)",
      "468 Utah St, Potrero District, SF (1940–1963+)"
    ],
    "lineageGroup": "direct-bonardi",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1904 – 1999 · Age 94 · SF",
    "cardPlace": "534 & 468 Utah St, Potrero Hill",
    "cardDetail": "Arr. 1920 · Seamstress · Bedonia → SF",
    "bio": "Paternal great-grandmother of Michael John Cadelago! Born June 17, 1904 in Bedonia, Province of Parma, Emilia-Romagna, Italy to Angelo Bonardi and Francesca Ponzini (FamilySearch records cleanly separate her dates from husband Giuseppe's 1896–1972!). Arrived at Ellis Island on February 14, 1920 aboard the Giuseppe Verdi from Genoa with father Angelo and sister Maria; married Giuseppe Granelli on July 19, 1925 in Manhattan; naturalized in San Francisco (Petition #56485, 1940–1942). Raised only child Helen Margaret Granelli at 534 and 468 Utah Street on Potrero Hill, working as a seamstress, and lived to age 94 — passing away January 2, 1999 in San Francisco (buried Italian Cemetery, Colma).",
    "stories": [
      "Triangulating Three Archives: Without reading the 1928, 1930, and 1940–63 San Francisco City Directories side-by-side, a researcher might never realize that \"Albina Granelli\" of Helen's obituary and \"Clementina Albina Bonardi\" of the Bedonia parish records were the exact same seamstress on Utah Street."
    ],
    "sources": [
      {
        "label": "1920 Ellis Island Manifest, Naturalization & 1999 NUMIDENT",
        "detail": "Giuseppe Verdi 14 Feb 1920 (J6CM-84F), 1925 NYC marriage (2478-388), 1936 Conte di Savoia return (24KC-27B), SF Naturalization #56485 (Q2ST-6Z8F), NUMIDENT 17 Jun 1904 – 2 Jan 1999 (6K4H-QSB9: mother Francesca Ponzini), Colma Italian Cemetery (ZMT9-VNPZ / QVKZ-HW5B)."
      }
    ],
    "researchLeads": [
      "Confirm whether Albina Bonardi of Esvaso.it's Bedonia chronicle (\"who left in 1933\") is a cousin/namesake or relative of Clementina Albina Bonardi (already in SF by 1926)."
    ],
    "parents": [
      "angelo-bonardi",
      "francesca-ponzini"
    ],
    "spouses": [
      "giuseppe-granelli"
    ],
    "children": [
      "helen-granelli"
    ],
    "siblings": [
      "delcisa-bonardi"
    ]
  },
  {
    "id": "almery-jane-phillips",
    "name": "Almery Jane \"Alma\" (Phillips) Thompson",
    "shortTitle": "Alma (Phillips)",
    "maidenName": "Phillips",
    "nicknames": [
      "Alma"
    ],
    "role": "Maternal Great-Grandaunt",
    "generation": -3,
    "x": 5460,
    "y": 4060,
    "w": 232,
    "h": 138,
    "birthDate": "c. 1866",
    "birthPlace": "California",
    "deathDate": "Unknown",
    "deathPlace": "Lake County, California",
    "occupations": [
      "Lake County Pioneer Daughter"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-secondary",
    "cardDates": "fl. Late 19th c. · Lake Co.",
    "cardPlace": "Lake County, California",
    "cardDetail": "m. Thompson · Sister of Walter",
    "bio": "Daughter of Luther Rose Phillips and Mary Delilah Ewing; married into the Lake County Thompson family.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch Mary Delilah Ewing Family Group",
        "detail": "Lists Almery Jane 'Alma' Phillips among the children of Luther Rose Phillips & Mary Delilah Ewing."
      }
    ],
    "researchLeads": [],
    "parents": [
      "luther-rose-phillips",
      "mary-delilah-ewing"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "ann-viela-phillips",
      "alice-emma-phillips",
      "xerxes-alexander-phillips",
      "loretta-phillips-brush",
      "walter-leonidas-phillips"
    ]
  },
  {
    "id": "ann-viela-phillips",
    "name": "Ann Viela \"Annie\" (Phillips) Creighton",
    "shortTitle": "Ann (Phillips) Creighton",
    "maidenName": "Phillips",
    "nicknames": [
      "Annie",
      "Ann Milla"
    ],
    "role": "Maternal Great-Grandaunt",
    "generation": -3,
    "x": 5721,
    "y": 4060,
    "w": 238,
    "h": 138,
    "birthDate": "February 1867",
    "birthPlace": "California",
    "deathDate": "December 23, 1948",
    "deathPlace": "Upper Lake, Lake County, California",
    "occupations": [
      "Upper Lake Resident"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1867 – 1948 · Age 81",
    "cardPlace": "Upper Lake, Lake Co., CA",
    "cardDetail": "m. W. M. Creighton · Block 8",
    "bio": "Daughter of Luther Rose Phillips and Mary Delilah Ewing; married W. M. Creighton and lived to age 81, dying December 23, 1948. Buried beside her parents and grandfather John Nathan Ewing beneath the tall PHILLIPS obelisk in Upper Lake Cemetery (Block 8, Lot 1).",
    "stories": [],
    "sources": [
      {
        "label": "Upper Lake Cemetery Block 8, Lot 1 (CaGenWeb Lake County)",
        "detail": "Inscribed on south side of Phillips obelisk: 'Died Dec. 23, 1948, Aged 81 Years, dau. of Luther R. & Mary D. (Ewing) Phillips, spouse W. M. Creighton.'"
      }
    ],
    "researchLeads": [],
    "parents": [
      "luther-rose-phillips",
      "mary-delilah-ewing"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "almery-jane-phillips",
      "alice-emma-phillips",
      "xerxes-alexander-phillips",
      "loretta-phillips-brush",
      "walter-leonidas-phillips"
    ]
  },
  {
    "id": "alice-emma-phillips",
    "name": "Alice Emma (Phillips) Tyson",
    "shortTitle": "Alice (Phillips) Tyson",
    "maidenName": "Phillips",
    "nicknames": [],
    "role": "Maternal Great-Grandaunt",
    "generation": -3,
    "x": 5985,
    "y": 4060,
    "w": 238,
    "h": 138,
    "birthDate": "February 22, 1874",
    "birthPlace": "Lake County, California",
    "deathDate": "January 7, 1965",
    "deathPlace": "Upper Lake, Lake County, California",
    "occupations": [
      "Upper Lake Resident"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1874 – 1965 · Age 90",
    "cardPlace": "Upper Lake, Lake Co., CA",
    "cardDetail": "m. Charles E. Tyson · Block C",
    "bio": "Born February 22, 1874 to Luther Rose Phillips and Mary Delilah Ewing; married Charles E. Tyson (1874–1964) and lived to age 90, dying January 7, 1965. Buried in Upper Lake Cemetery Block C, Lot 47 alongside her husband and daughter Melba (Tyson) Morrison.",
    "stories": [],
    "sources": [
      {
        "label": "Upper Lake Cemetery Block C, Lot 47 (CaGenWeb Lake County)",
        "detail": "Joint Tyson monument recording Alice E. (Feb. 22, 1874 – Jan. 7, 1965) and Charles E. Tyson (1874–1964)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "luther-rose-phillips",
      "mary-delilah-ewing"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "almery-jane-phillips",
      "ann-viela-phillips",
      "xerxes-alexander-phillips",
      "loretta-phillips-brush",
      "walter-leonidas-phillips"
    ]
  },
  {
    "id": "xerxes-alexander-phillips",
    "name": "Xerxes Alexander Phillips",
    "shortTitle": "Xerxes A. Phillips",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal Great-Granduncle",
    "generation": -3,
    "x": 6249,
    "y": 4060,
    "w": 238,
    "h": 138,
    "birthDate": "c. 1875",
    "birthPlace": "Lake County, California",
    "deathDate": "Post-1910",
    "deathPlace": "Northern California",
    "occupations": [
      "Lake & Del Norte County Pioneer"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "fl. 1875 – 1910+ · CA",
    "cardPlace": "Upper Lake → Crescent City",
    "cardDetail": "Owner of Upper Lake Block 8 Lot 14",
    "bio": "Son of Luther Rose Phillips and Mary Delilah Ewing. Purchased Upper Lake Cemetery Block 8, Lot 14 on May 24, 1898 and later settled in Del Norte County, where his daughter Mary Elizabeth Phillips was born October 5, 1910 in Crescent City.",
    "stories": [],
    "sources": [
      {
        "label": "Upper Lake Cemetery Deed Records & FamilySearch",
        "detail": "Purchased Block 8, Lot 14 on May 24, 1898; father of Mary Elizabeth Phillips (b. Oct. 5, 1910, Crescent City, CA)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "luther-rose-phillips",
      "mary-delilah-ewing"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "almery-jane-phillips",
      "ann-viela-phillips",
      "alice-emma-phillips",
      "loretta-phillips-brush",
      "walter-leonidas-phillips"
    ]
  },
  {
    "id": "loretta-phillips-brush",
    "name": "Loretta S. \"Laura\" (Phillips) Brush",
    "shortTitle": "Loretta (Phillips) Brush",
    "maidenName": "Phillips",
    "nicknames": [
      "Laura"
    ],
    "role": "Maternal Great-Grandaunt",
    "generation": -3,
    "x": 6514,
    "y": 4060,
    "w": 240,
    "h": 138,
    "birthDate": "May 29, 1877",
    "birthPlace": "Saratoga Springs, Lake County, California",
    "deathDate": "April 16, 1963",
    "deathPlace": "California",
    "occupations": [
      "Lake County Native"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1877 – 1963 · Age 85",
    "cardPlace": "Saratoga Springs, Lake Co.",
    "cardDetail": "m. Orrin H. Brush · Sister of Walter",
    "bio": "Born May 29, 1877 at Saratoga Springs in Lake County, California to Luther Rose Phillips and Mary Delilah Ewing; married Orrin H. Brush and died April 16, 1963.",
    "stories": [],
    "sources": [
      {
        "label": "California Death Index (1963) & FamilySearch",
        "detail": "Records birth May 29, 1877 at Saratoga Springs, Lake Co., CA, marriage to Orrin H. Brush, and death Apr. 16, 1963."
      }
    ],
    "researchLeads": [],
    "parents": [
      "luther-rose-phillips",
      "mary-delilah-ewing"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "almery-jane-phillips",
      "ann-viela-phillips",
      "alice-emma-phillips",
      "xerxes-alexander-phillips",
      "walter-leonidas-phillips"
    ]
  },
  {
    "id": "walter-leonidas-phillips",
    "name": "Walter Leonidas \"Leondus\" Phillips",
    "shortTitle": "Walter Leonidas Phillips",
    "maidenName": "",
    "nicknames": [
      "Leondus",
      "Walter L. Philips"
    ],
    "role": "Maternal Great-Grandfather",
    "generation": -3,
    "x": 6832,
    "y": 4060,
    "w": 285,
    "h": 142,
    "birthDate": "October 12, 1871 (headstone / 1900 Census; Oct 12, 1872 on WWI Draft)",
    "birthPlace": "Laurel Dell / Bachelor Valley, Lake County, California",
    "deathDate": "June 20, 1923 (Age 51)",
    "deathPlace": "Lake County, California (bur. Upper Lake Cemetery, Block 3, Lot 21)",
    "occupations": [
      "Northern California Resident (Lake Co. & Oakland)"
    ],
    "addresses": [
      "Lake County, CA",
      "Oakland, Alameda County, CA (c. 1920)"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1871 – 1923 · Upper Lake",
    "cardPlace": "Laurel Dell & Bachelor Valley, CA",
    "cardDetail": "FS M7TL-8VD · WWI Draft · 4 Children",
    "bio": "Maternal great-grandfather of Michael John Cadelago, born October 12, 1871 (per Upper Lake headstone and 1900 Census; October 12, 1872 on his 1918 WWI Draft Card) at Laurel Dell in Bachelor Valley, Lake County, California to Luther Rose Phillips and Mary Delilah Ewing. Married (1) Kate R. Whitaker (1864–1904) on Oct 6, 1896 in Lake County (she shares his Upper Lake monument — resolving an earlier namesake confusion!), (2) Ida May Kleebauer (1884–1968) on Mar 20, 1906 in Ukiah (children Elmer R., Ruby Alice, and Loren Douglas), and fathered Robert James Phillips (1920–2011) with Vesta A. Atkinson in Oakland. Died June 20, 1923 and rests in Upper Lake Cemetery Block 3, Lot 21.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch Primary Records (M7TL-8VD)",
        "detail": "1880 Gravelly (M6GY-N34), 1900 Upper Lake (M9PX-QQT), 1910/1920 Bachelor Valley (MVKB-VMG / MHQ3-5VM), WWI Draft 12 Sep 1918 (KZV6-W1J: Laurel Dell), 1896 Lake Co. m. Kate Whitaker (KZ3T-G5C), Find a Grave Index #110888835 (QVGS-WFMS)."
      },
      {
        "label": "Lake County CAGenWeb — Upper Lake Cemetery (ULcemPt2.htm)",
        "detail": "Confirms Block 3 Lot 21: Walter L. Phillips (son of Luther R. & Mary D. Ewing), 1st wife Katie R. Whitaker (Dec 17, 1864 – Apr 17, 1904), and 2nd wife Ida May (1884–1968)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "luther-rose-phillips",
      "mary-delilah-ewing"
    ],
    "spouses": [
      "vesta-atkinson"
    ],
    "children": [
      "elmer-phillips",
      "ruby-alice-phillips",
      "loren-phillips",
      "robert-james-phillips"
    ],
    "siblings": [
      "almery-jane-phillips",
      "ann-viela-phillips",
      "alice-emma-phillips",
      "xerxes-alexander-phillips",
      "loretta-phillips-brush"
    ]
  },
  {
    "id": "vesta-atkinson",
    "name": "Vesta A. (Atkinson) Phillips Rice",
    "shortTitle": "Vesta A. Atkinson",
    "maidenName": "Atkinson",
    "nicknames": [
      "Vesta Rice"
    ],
    "role": "Maternal Great-Grandmother",
    "generation": -3,
    "x": 7228,
    "y": 4060,
    "w": 285,
    "h": 142,
    "birthDate": "February 12, 1887",
    "birthPlace": "California (San Francisco Bay Area)",
    "deathDate": "June 26, 1965 (Age 78)",
    "deathPlace": "Napa, Napa County, California",
    "occupations": [],
    "addresses": [
      "San Francisco, CA (1900 Census)",
      "Oakland, Alameda Co., CA (1910, 1920)",
      "Santa Maria, Santa Barbara Co. (1930)",
      "Sonoma County (Graton) & Napa, CA (to 1965)"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1887 – 1965 · Oakland → Napa",
    "cardPlace": "SF → Oakland → Sonoma → Napa",
    "cardDetail": "WikiTree Atkinson-3645 · Mother of Robert James",
    "bio": "Born February 12, 1887 in California to Edwin Victor Atkinson and Mathilde Mueller, Vesta A. Atkinson grew up in San Francisco (1900 Census) and Oakland (listed under family surname 'Hite' in 1910 and living there in 1920 when son Robert James Phillips was born with Walter Leondus Phillips). Later census and family records show Vesta in Santa Maria (1930), Graton/Analy Township in Sonoma County, and later married to Robert Riley Rice before settling in Napa—where she passed away on June 26, 1965. Granddaughter Margery V. Phillips's middle initial 'V.' preserves Grandmother Vesta's legacy in Napa!",
    "stories": [
      "First Root in Napa Valley: Decades before Harry Cadelago Jr. led Napa High bands, Michael's maternal great-grandmother Vesta A. Atkinson lived out her final years in Napa (d. 1965) just as granddaughter Margery V. Phillips attended Napa High School!"
    ],
    "sources": [
      {
        "label": "WikiTree Atkinson-3645 & FamilySearch (1900/1910/1920/1930 Censuses, CA Death Index 1965)",
        "detail": "Confirms Feb 12, 1887 – Jun 26, 1965 (Napa, CA), Atkinson/Mueller parentage, and son Robert James Phillips."
      }
    ],
    "researchLeads": [],
    "parents": [
      "edwin-victor-atkinson",
      "mathilde-mueller"
    ],
    "spouses": [
      "walter-leonidas-phillips"
    ],
    "children": [
      "robert-james-phillips"
    ],
    "siblings": []
  },
  {
    "id": "fred-marota-jr",
    "name": "Fred Marota (Jr.)",
    "shortTitle": "Fred Marota",
    "maidenName": "",
    "nicknames": [],
    "role": "Sibling of Cecilia Marota Cadelago",
    "generation": -2,
    "x": 1734,
    "y": 4580,
    "w": 228,
    "h": 138,
    "birthDate": "20th Century",
    "birthPlace": "San Francisco, California",
    "deathDate": "Living as of June 2026",
    "deathPlace": "",
    "occupations": [
      "Produce Worker (1955 SF Directory)"
    ],
    "addresses": [
      "2035 Larkin St, SF",
      "2811 Polk St, SF (1955)"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "fl. 1955 – 2026 · SF",
    "cardPlace": "2811 Polk St, San Francisco",
    "cardDetail": "Brother of Cecilia, Nick & Sal Marota",
    "bio": "Fred Marota was the son of Ferdinando and Theresa Marota and brother of Cecilia Marota Cadelago, Nicholas V. Marota, and Salvatore F. Marota. In the 1955 San Francisco City Directory, he was listed as a produce worker living at 2811 Polk Street with his wife Elizabeth. He survived both his brother Nick (2018) and his 106-year-old sister Cecilia (2026).",
    "stories": [
      "Longevity ran deep in the Marota family of Larkin Street: Nicholas lived to 95, Cecilia to 106, and brothers Fred and Sal both survived into 2026."
    ],
    "sources": [
      {
        "label": "Polk's San Francisco City Directory (1955)",
        "detail": "Lists \"Marota Fred (Eliz) produce wkr h2811 Polk\" right above father Fred's entry at 2035 Larkin."
      },
      {
        "label": "Obituaries of Nicholas V. Marota (2018) & Cecilia Marota Cadelago (2026)",
        "detail": "Named as surviving brother Fred Marota."
      }
    ],
    "researchLeads": [],
    "parents": [
      "fernando-marota",
      "theresa-marota"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "sal-marota",
      "nick-marota",
      "cecilia-marota"
    ]
  },
  {
    "id": "sal-marota",
    "name": "Salvatore F. \"Sal\" Marota",
    "shortTitle": "Salvatore \"Sal\" Marota",
    "maidenName": "",
    "nicknames": [
      "Sal"
    ],
    "role": "Sibling of Cecilia Marota Cadelago",
    "generation": -2,
    "x": 1988,
    "y": 4580,
    "w": 228,
    "h": 138,
    "birthDate": "20th Century",
    "birthPlace": "San Francisco, California",
    "deathDate": "Living as of June 2026",
    "deathPlace": "",
    "occupations": [
      "San Francisco Police Officer (SFPD, 1955–1963+ Directories)"
    ],
    "addresses": [
      "2035 Larkin St, SF (1963)",
      "464 43rd Ave, Apt 306, SF (1955)"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "fl. 1955 – 2026 · SF",
    "cardPlace": "San Francisco, CA",
    "cardDetail": "SFPD Police Officer · Brother of Cecilia",
    "bio": "Salvatore F. (\"Sal\") Marota served alongside his brother Nicholas as a San Francisco Police Department officer, appearing as a city policeman in both the 1955 and 1963 Polk's San Francisco City Directories. He later participated in property trust transfers for the longtime Marota family residence at 2035 Larkin Street and survived his sister Cecilia in June 2026.",
    "stories": [],
    "sources": [
      {
        "label": "Polk's San Francisco City Directories (1955 & 1963)",
        "detail": "1955: \"Marota Salvatore city police r464 43d av apt 306\" | 1963: \"Marota Salvatore city policemn r2035 Larkin\"."
      },
      {
        "label": "Obituaries of Nicholas V. Marota (2018) & Cecilia Marota Cadelago (2026)",
        "detail": "Named as surviving brother Salvatore / Sal Marota."
      }
    ],
    "researchLeads": [],
    "parents": [
      "fernando-marota",
      "theresa-marota"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "fred-marota-jr",
      "nick-marota",
      "cecilia-marota"
    ]
  },
  {
    "id": "nick-marota",
    "name": "Nicholas V. \"Nick\" Marota",
    "shortTitle": "Nicholas V. Marota",
    "maidenName": "",
    "nicknames": [
      "Nick"
    ],
    "role": "Sibling of Cecilia Marota Cadelago",
    "generation": -2,
    "x": 2245,
    "y": 4580,
    "w": 234,
    "h": 138,
    "birthDate": "January 19, 1923",
    "birthPlace": "North Beach (Kearny & Green), San Francisco, CA",
    "deathDate": "May 22, 2018 (Age 95)",
    "deathPlace": "Santa Rosa, CA (Entombed Holy Cross Cemetery, Colma)",
    "occupations": [
      "Usher, Alhambra Theatre (1940 SF Directory)",
      "U.S. Coast Guard Veteran (WWII, USS Cambria)",
      "Co-Proprietor, Nick & Toots Fountain (1955 SF Directory)",
      "San Francisco Police Officer (25-year SFPD Veteran)"
    ],
    "addresses": [
      "2035 Larkin St, SF (1940–42)",
      "77 Cervantes Blvd, SF (1955)",
      "Daly City, CA (1963)"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1923 – 2018 · Age 95",
    "cardPlace": "North Beach SF → Santa Rosa",
    "cardDetail": "USS Cambria (WWII) · 25-yr SFPD Veteran",
    "bio": "Nicholas V. (\"Nick\") Marota was born in North Beach at Kearny and Green Streets on January 19, 1923, graduated from Galileo High School in 1941, and started as an usher at San Francisco's Alhambra Theatre (1940 Directory). During WWII he served in the U.S. Coast Guard aboard the attack transport USS Cambria. After operating \"Nick & Toots Fountain\" in the Marina with his beloved wife of 58 years, Doris Mae \"Dody\" Marota (d. 2005), Nick served 25 years as a San Francisco Police Officer.",
    "stories": [
      "Married to Doris Mae \"Dody\" for 58 years; survived by daughters Valerie Marota and Nicole (Jerry) Walker (preceded by daughter Barbara Rommel)."
    ],
    "sources": [
      {
        "label": "Dignity Memorial & SFPD Widows and Orphans — Nicholas V. Marota Obituary (2018)",
        "detail": "Full biography: Jan 19, 1923 – May 22, 2018; parents Ferdinando & Theresa; Galileo HS '41; USS Cambria; 25-year SFPD; Holy Cross Cemetery, Colma."
      },
      {
        "label": "Polk's San Francisco City Directories (1940, 1942, 1955, 1963)",
        "detail": "1940: Alhambra Theatre usher at 2035 Larkin | 1955: Nick & Toots Fountain | 1963: city policeman, Daly City."
      }
    ],
    "researchLeads": [],
    "parents": [
      "fernando-marota",
      "theresa-marota"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "fred-marota-jr",
      "sal-marota",
      "cecilia-marota"
    ]
  },
  {
    "id": "cecilia-marota",
    "name": "Cecilia \"Cecile\" (Marota) Cadelago",
    "shortTitle": "Cecilia Marota Cadelago",
    "maidenName": "Marota",
    "nicknames": [
      "Arcelia Manuela Marota",
      "Cecile",
      "Celia",
      "Ce",
      "Kai",
      "Auntie Cece"
    ],
    "role": "Paternal Great-Aunt (by Marriage)",
    "generation": -2,
    "x": 2510,
    "y": 4580,
    "w": 245,
    "h": 138,
    "birthDate": "May 16, 1920",
    "birthPlace": "San Francisco, California",
    "deathDate": "June 21, 2026 (Age 106)",
    "deathPlace": "San Francisco, California",
    "occupations": [
      "Stenographer & Bookkeeper, Bear Photo Service (1942–43 SF Directories)",
      "Co-Owner & Business Partner, Cadelago Downtown SF Photo Studios & AAA Photos"
    ],
    "addresses": [
      "2035 Larkin St, Russian Hill, SF",
      "34 Rossi Ave, Lone Mountain, SF (1955–1963+)",
      "Clear Lake (Glenhaven), Lake County, CA"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1920 – 2026 · Age 106!",
    "cardPlace": "San Francisco & Clear Lake",
    "cardDetail": "Centenarian · 72 yrs wed to Ernie · Photo studios",
    "bio": "Born Arcelia Manuela Marota on May 16, 1920, in San Francisco, \"Auntie Cece\" (named Cecile by her husband Ernie) lived an extraordinary 106 years, passing on June 21, 2026—remarkably the same calendar day (June 21) as her sister-in-law Helen Cadelago nine years earlier! She attended St. Bridget's, worked as a stenographer and bookkeeper for Bear Photo Service (already listed under her married name Cecilia M. Cadelago in 1942–43 SF City Directories), and shared 72 years of marriage and business partnership with Ernie Cadelago running their downtown San Francisco photography studios.",
    "stories": [
      "Bear Photo Service Romance: By 1942–43, Cecilia was already keeping the books for Bear Photo Service at 2035 Larkin St—the photographic world that soon grew into her and Ernie's own downtown studio at First & Market Streets.",
      "At 106, Cecilia remained the cherished matriarch bridging Michael's generation back to 1920s North Beach and Russian Hill."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com — Cecilia Marota Cadelago Obituary (June 2026)",
        "detail": "May 16, 1920 – June 21, 2026 (age 106); born Arcelia Manuela Marota; 72-yr marriage to Ernie; children Christopher, Terry, Paul, Jean; Evergreen Mortuary of McAvoy O'Hara."
      },
      {
        "label": "Polk's San Francisco City Directories (1942, 1943, 1955, 1963)",
        "detail": "1942: \"Marota Cecilia M sten Bear Photo Serv r2035 Larkin\" | 1943: \"Cadelago Cecilia M bkpr Bear Photo Serv r2035 Larkin\" | 1955–63: \"(Cecilia M)\" at 34 Rossi Ave."
      },
      {
        "label": "Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "Named as surviving sister-in-law Cecile Cadelago."
      }
    ],
    "researchLeads": [],
    "parents": [
      "fernando-marota",
      "theresa-marota"
    ],
    "spouses": [
      "ernest-cadelago"
    ],
    "children": [
      "christopher-cadelago",
      "teresa-cadelago",
      "paul-cadelago",
      "jean-cadelago"
    ],
    "siblings": [
      "fred-marota-jr",
      "sal-marota",
      "nick-marota"
    ]
  },
  {
    "id": "ernest-cadelago",
    "name": "Ernest C. \"Ernie\" Cadelago",
    "shortTitle": "Ernest \"Ernie\" Cadelago",
    "maidenName": "",
    "nicknames": [
      "Ernie"
    ],
    "role": "Paternal Great-Uncle",
    "generation": -2,
    "x": 2818,
    "y": 4580,
    "w": 245,
    "h": 138,
    "birthDate": "August 19, 1921 (WWII Draft; Aug 18 on 1937 Decl.)",
    "birthPlace": "San Francisco, California",
    "deathDate": "September 24, 2015",
    "deathPlace": "San Francisco, California",
    "occupations": [
      "WWII U.S. Navy Reconnaissance Photographer",
      "Photographer & Proprietor, AAA Photos / AAA Blueprint & Photographic Studio (15 1st St & 833 Market St R410, SF)"
    ],
    "addresses": [
      "930 Texas St, Potrero Hill, SF (1944 SF Directory)",
      "34 Rossi Ave, Lone Mountain, SF (1955–2015, Tel. SK 2-3696)",
      "Clear Lake (Glenhaven), CA"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1921 – 2015 · Age 94 · SF",
    "cardPlace": "930 Texas St → 34 Rossi Ave",
    "cardDetail": "WWII Navy Photo · AAA Photos (1st & Market)",
    "bio": "Ernest C. (\"Ernie\") Cadelago was the son of Alberto B. Cadelago and Jennie Deri, and older brother of Harry A. Cadelago. During World War II, he served as a U.S. Navy reconnaissance photographer. Returning to San Francisco after living at 930 Texas Street (recorded in the 1944 City Directory), Ernie and his wife of 72 years, Cecilia (\"Cecile\"), built AAA Photos—a beloved San Francisco Financial District fixture at 15 First Street and 833 Market Street. Away from the darkroom, Ernie piloted small private airplanes, captained his motorboat with family at Clear Lake (Glenhaven), and was a gifted self-taught tradesman.",
    "stories": [
      "Ernie and Cecile lived at 34 Rossi Avenue near USF for over sixty years—a house still listed in the 1955 and 1963 directories right alongside their daughter Teresa Ann's 1968 USF Sociology graduation."
    ],
    "sources": [
      {
        "label": "WWII Draft, 1942 Marriage & 1950 SF Census",
        "detail": "WWII Draft (QGXB-72Q6: b. 19 Aug 1921 SF), 5 Jul 1942 SF m. Cecilia Marota (QL4T-P5MS), 1950 SF Census (6XL1-Q5LR: Proprietor Photographer, children Ernest Jr., Teresa, Paul)."
      },
      {
        "label": "San Francisco Chronicle / Legacy.com — Ernest \"Ernie\" Cadelago Obituary (2015)",
        "detail": "Died Sept 24, 2015 in SF; WWII Navy reconnaissance photographer; downtown SF photo studios at 1st & Market; Clear Lake motorboating & private pilot; survived by Cecile & 4 children."
      },
      {
        "label": "Polk's San Francisco City Directories (1944, 1955, 1963)",
        "detail": "1944: \"Cadelage Ernest h930 Texas\" | 1955: \"Cadelago Ernest C (Cecilia) photog h34 Rossi av\" | 1963: \"AAA Photos (Ernest C Cadelago) photog 15 1st / 833 Market R410\"."
      },
      {
        "label": "Tulocay Cemetery Obituary — Virginia Garibaldi (2013)",
        "detail": "Names surviving brother Ernest Cadelago (and wife Cecile)."
      }
    ],
    "researchLeads": [
      "Check 1930 & 1940 U.S. Federal Censuses for 930 Texas St to determine Ernie's exact birth year."
    ],
    "parents": [
      "alberto-cadelago",
      "jennie-deri"
    ],
    "spouses": [
      "cecilia-marota"
    ],
    "children": [
      "christopher-cadelago",
      "teresa-cadelago",
      "paul-cadelago",
      "jean-cadelago"
    ],
    "siblings": [
      "virginia-cadelago",
      "clara-cadelago",
      "harry-a-cadelago",
      "angelo-cadelago"
    ]
  },
  {
    "id": "virginia-cadelago",
    "name": "Virginia (Cadelago) Ceresa Garibaldi",
    "shortTitle": "Virginia Cadelago Garibaldi",
    "maidenName": "Cadelago",
    "nicknames": [],
    "role": "Paternal Great-Aunt",
    "generation": -2,
    "x": 3101,
    "y": 4580,
    "w": 250,
    "h": 138,
    "birthDate": "January 25, 1917",
    "birthPlace": "Perkins (near Folsom/Sacramento), CA",
    "deathDate": "October 12, 2013 (Age 96)",
    "deathPlace": "Napa, CA (Tulocay Cemetery / Carmelite Monastery Oakville)",
    "occupations": [
      "Community Leader · St. John's Institute #26 (YLI)",
      "St. Apollinaris Parish Member"
    ],
    "addresses": [
      "Perkins, CA (1917)",
      "San Francisco, CA (childhood through mid-life)",
      "Saratoga, CA",
      "Napa, CA (c. 1988–2013)"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1917 – 2013 · Age 96",
    "cardPlace": "Perkins → SF → Saratoga → Napa",
    "cardDetail": "Eldest child of Alberto & Jennie · Mother of Al Ceresa",
    "bio": "Virginia Garibaldi (née Cadelago) was the eldest child of Italian immigrants Alberto B. Cadelago and Jennie Deri, born in Perkins, California on January 25, 1917. Moving to San Francisco as a young girl, she spent half her life in the city, later lived in Saratoga, and spent her final 25 years in Napa (overlapping closely with her nephew Harry Jr.'s family there!). She married into the Ceresa family (having son Al Ceresa) and later the Garibaldi family, and was deeply active in the Young Ladies' Institute (St. John's Institute #26) and St. Apollinaris Parish.",
    "stories": [
      "Virginia's 2013 Napa obituary is the keystone genealogical bridge connecting the Napa Cadelagos, San Francisco's Ernie & Cecile and Helen Cadelago, and the family's Italian immigrant founders Alberto Cadelago & Jennie Deri back to Perkins in 1917!"
    ],
    "sources": [
      {
        "label": "1934 SF Marriage & Tulocay Burial (GJWQ-KTG)",
        "detail": "3 Mar 1934 SF m. Frank Ceresa (QL4B-5XVQ) & Tulocay Cemetery (QK1K-4N6K)."
      },
      {
        "label": "Tulocay Cemetery Funeral Home — Virginia Garibaldi Obituary (Oct 2013)",
        "detail": "Born Jan 25, 1917, Perkins, CA; died Oct 12, 2013, Napa, CA (age 96); eldest child of Albert Cadelago & Jennie Deri; survived by son Al (Pat) Ceresa, brother Ernest (Cecile) Cadelago, sister-in-law Helen Cadelago."
      }
    ],
    "researchLeads": [
      "Check California Birth Index (1905–1995) under surname phonetic variants or Sacramento County birth records for Virginia Cadelago (Jan 25, 1917)."
    ],
    "parents": [
      "alberto-cadelago",
      "jennie-deri"
    ],
    "spouses": [],
    "children": [
      "al-ceresa"
    ],
    "siblings": [
      "clara-cadelago",
      "ernest-cadelago",
      "harry-a-cadelago",
      "angelo-cadelago"
    ]
  },
  {
    "id": "angelo-cadelago",
    "name": "Angelo Thomas Cadelago",
    "shortTitle": "Angelo T. Cadelago",
    "maidenName": "",
    "nicknames": [
      "Angelo"
    ],
    "role": "Paternal Great-Uncle",
    "generation": -2,
    "x": 3648,
    "y": 4580,
    "w": 240,
    "h": 138,
    "birthDate": "November 8, 1931",
    "birthPlace": "San Francisco, California (est.)",
    "deathDate": "March 28, 2019 (Age 87)",
    "deathPlace": "Redwood City, California",
    "occupations": [
      "Alumnus, Sacred Heart High School, San Francisco (1949 Yearbook)"
    ],
    "addresses": [
      "930 Texas St, SF (childhood est.)",
      "Redwood City, San Mateo County, CA"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1931 – 2019 · Age 87",
    "cardPlace": "San Francisco → Redwood City",
    "cardDetail": "Sacred Heart HS '49 · Youngest brother",
    "bio": "Angelo Thomas Cadelago was born on November 8, 1931, and grew up in San Francisco, where he appears in the 1949 Sacred Heart High School yearbook (sophomore class). In June 2017, he was named among the surviving relatives (brother-in-law) in Helen Margaret Cadelago's obituary. He lived on the Peninsula in Redwood City and passed away on March 28, 2019, at age 87.",
    "stories": [
      "Appearing as a sophomore in Sacred Heart High School's 1949 San Francisco yearbook places Angelo right alongside his brother Harry A. and sister-in-law Helen's Potrero generation."
    ],
    "sources": [
      {
        "label": "1931 CA Birth & 2019 Obituary (PMNY-8YX)",
        "detail": "CA Birth 8 Nov 1931 SF (VG74-HQX, indexed Andrew) & 2019 Redwood City obit (61JX-LWTL)."
      },
      {
        "label": "Crippen & Flynn Chapels Memorial — Redwood City (2019)",
        "detail": "Records Angelo Thomas Cadelago: November 8, 1931 – March 28, 2019 (age 87)."
      },
      {
        "label": "SFgenealogy.org — Sacred Heart High School Yearbook (1949)",
        "detail": "Lists Angelo Cadelago among the 1949 student body."
      },
      {
        "label": "Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "Names surviving brother-in-law Angelo Cadelago."
      }
    ],
    "researchLeads": [
      "Contact Crippen & Flynn (Redwood City) or inspect the 1940 & 1950 Censuses for 930 Texas St to verify Angelo's household and any descendants."
    ],
    "parents": [
      "alberto-cadelago",
      "jennie-deri"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "virginia-cadelago",
      "clara-cadelago",
      "ernest-cadelago",
      "harry-a-cadelago"
    ]
  },
  {
    "id": "alfred-cadelago",
    "name": "Alfred \"Alf\" Cadelago",
    "shortTitle": "Alfred \"Alf\" Cadelago",
    "maidenName": "",
    "nicknames": [
      "Alf"
    ],
    "role": "Archival Directory Record · Kinship Unconfirmed",
    "generation": -2,
    "x": 3912,
    "y": 4580,
    "w": 235,
    "h": 138,
    "birthDate": "Early 20th Century (est.)",
    "birthPlace": "Unknown",
    "deathDate": "Unknown",
    "deathPlace": "Unknown",
    "occupations": [
      "Listed in 1940 Polk's San Francisco City Directory"
    ],
    "addresses": [
      "171 Fell St, San Francisco, CA (1940)"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "archival-unconfirmed",
    "cardDates": "fl. 1940 · SF Directory",
    "cardPlace": "171 Fell St, San Francisco",
    "cardDetail": "Unconfirmed kinship · 1940 SF Directory entry",
    "bio": "In the 1940 Polk's San Francisco City Directory (p. 222), a single entry — 'Cadelago Alf r171 Fell' — appears immediately beneath 'Cadelago Albt B wtchmn h930 Texas.' Exhaustive FamilySearch record, tree, and full-text searches returned zero records for Alfred Cadelago, and Alberto's 1937 Naturalization Declaration (Q2SR-TJ2C) and 1920–1940 censuses confirm Alfred was NOT among Alberto's five children (Virginia, Clara, Ernest, Harry, Angelo). Retained with a dashed archival-lead badge as an unresolved 1940 directory namesake or collateral kinsman.",
    "stories": [
      "Preserved on this parchment with a dashed archival-lead line so no authentic primary-source clue is lost while keeping confirmed bloodlines strictly distinct from unconfirmed leads."
    ],
    "sources": [
      {
        "label": "Polk's Crocker-Langley San Francisco City Directory (1940, p. 222)",
        "detail": "Exact transcription: \"Cadelago Albt B wtchmn h930 Texas / \" Alf r171 Fell\"."
      }
    ],
    "researchLeads": [
      "Look up 171 Fell St in the 1940 U.S. Federal Census Enumeration District for San Francisco to check Alf Cadelago's age, birthplace, and household."
    ],
    "parents": [
      "alberto-cadelago",
      "jennie-deri"
    ],
    "spouses": [],
    "children": [],
    "siblings": []
  },
  {
    "id": "harry-a-cadelago",
    "name": "Harry Albert Cadelago (Sr.)",
    "shortTitle": "Harry A. Cadelago Sr.",
    "maidenName": "",
    "nicknames": [
      "Harry"
    ],
    "role": "Paternal Grandfather",
    "generation": -2,
    "x": 4306,
    "y": 4580,
    "w": 275,
    "h": 142,
    "birthDate": "April 28, 1925",
    "birthPlace": "Sacramento, Sacramento County, California",
    "deathDate": "February 9, 1992 (Age 66)",
    "deathPlace": "San Francisco, CA (bur. Italian Cemetery, Colma)",
    "occupations": [
      "Gardener (1955 & 1963 Polk's SF City Directories)",
      "Distance Runner (Napa Valley Marathon)"
    ],
    "addresses": [
      "930 Texas St, Potrero Hill, SF (1939)",
      "268 Somerset St, Portola District, SF (1955–1963+, homeowner ©, Tel. JU 7-9564)"
    ],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1925 – 1992 · Sacramento → SF",
    "cardPlace": "930 Texas St → 268 Somerset St, SF",
    "cardDetail": "Gardener · 1939 Fire Hero · Marathoner",
    "bio": "Paternal grandfather of Michael John Cadelago, born April 28, 1925 in Sacramento, California to Alberto B. Cadelago and Argene 'Jennie' Deri. Growing up at 930 Texas Street on Potrero Hill, 13-year-old Harry made Bay Area headlines in February 1939 when his dog woke him to a midnight fire and he roused his father to rescue neighbors. Registered for the WWII Draft on May 3, 1943 (Sunset Scavenger), married Potrero neighbor Helen Margaret Granelli on June 10, 1945 in San Francisco, settled as a gardener and homeowner at 268 Somerset Street in the Portola District, and ran the Napa Valley Marathon alongside son Harry Jr. Passed away February 9, 1992 in San Francisco (buried Italian Cemetery, Colma).",
    "stories": [
      "The Boy and the Barking Dog (1939): According to the February 1939 Oakland Tribune, 13-year-old Harry Cadelago's dog barked furiously when flames broke out at 930 Texas Street, waking Harry and Alberto in time to rescue the Valverdi family and other tenants.",
      "Passing the Torch of Running: Historical Napa Valley Marathon results list both Harry Cadelago of San Francisco and Harry Cadelago Jr. of Napa—linking grandfather, father, and brother Joe across generations of Napa Valley miles!"
    ],
    "sources": [
      {
        "label": "California Birth, Marriage, Death & WWII Draft (PMNY-948)",
        "detail": "CA Birth 28 Apr 1925 Sacramento (VGFR-HQV), WWII Draft 3 May 1943 (QGXY-Y71S), 10 Jun 1945 SF m. Helen Granelli (QL4B-MLCR), 1950 SF Census (6XGF-5FG9), CA Death 9 Feb 1992 SF (VP9T-GW1), SSDI (JBWM-X3N), Colma Italian Cemetery (ZCR9-JF6Z / QVKZ-4G3K)."
      },
      {
        "label": "Polk's San Francisco City Directories (1955 & 1963)",
        "detail": "1955: \"Cadelago Harry A (Helen M) gdnr h268 Somerset\" (JU 7-9564, homeowner ©) | 1963: \"Cadelago Harry A (Helen M) gdnr h268 Somerset\"."
      },
      {
        "label": "Oakland Tribune (February 1939, via NewspaperArchive)",
        "detail": "Identifies 13-year-old Harry Cadelago and father Alberto Cadelago at 930 Texas Street."
      }
    ],
    "researchLeads": [
      "Search FamilySearch Italian Cemetery (Colma) archives & Social Security Death Index / California Death Index for Harry A. Cadelago's exact birth & death dates.",
      "Check 1930 & 1940 U.S. Federal Censuses at 930 Texas St."
    ],
    "parents": [
      "alberto-cadelago",
      "jennie-deri"
    ],
    "spouses": [
      "helen-granelli"
    ],
    "children": [
      "harry-cadelago-jr",
      "elaine-cadelago-king"
    ],
    "siblings": [
      "virginia-cadelago",
      "clara-cadelago",
      "ernest-cadelago",
      "angelo-cadelago"
    ]
  },
  {
    "id": "helen-granelli",
    "name": "Helen Margaret (Granelli) Cadelago",
    "shortTitle": "Helen M. Granelli Cadelago",
    "maidenName": "Granelli",
    "nicknames": [],
    "role": "Paternal Grandmother",
    "generation": -2,
    "x": 4692,
    "y": 4580,
    "w": 275,
    "h": 142,
    "birthDate": "April 22, 1926",
    "birthPlace": "San Francisco, California (Potrero District)",
    "deathDate": "June 21, 2017 (Age 91)",
    "deathPlace": "San Francisco, CA (Buried The Italian Cemetery, Colma)",
    "occupations": [
      "Clerk, Wells Fargo Bank & Union Trust Co. (1944 SF Directory)",
      "St. Elizabeth Over 50 Club Member · Cook, Seamstress & Crafter"
    ],
    "addresses": [
      "534 & 468 Utah St, Potrero District, SF (childhood–1944)",
      "268 Somerset St, Portola District, SF (1955–2017)",
      "466 Utah St (Helen M. Cadelago Trust)"
    ],
    "lineageGroup": "direct-granelli",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1926 – 2017 · Age 91",
    "cardPlace": "Potrero → 268 Somerset St, SF",
    "cardDetail": "Wells Fargo Clerk '44 · Colma Italian Cemetery",
    "bio": "Born in San Francisco on April 22, 1926, to Bedonia immigrants Giuseppe and Clementina Albina (Bonardi) Granelli, Helen Margaret Granelli grew up in the Potrero District on Utah Street. She attended Daniel Webster Grammar School and graduated from Commerce High School in 1944—listed that very year in Polk's San Francisco City Directory as a clerk at Wells Fargo Bank & Union Trust Co. She married Potrero neighbor Harry A. Cadelago, raising Harry Jr. and Elaine on Somerset Street in the Portola District. Devoted to St. Elizabeth Church (Somerset & Wayland Sts) and her Commerce HS alumni circle, Helen loved cooking, sewing, crafting, and travel, and was laid to rest at The Italian Cemetery in Colma in June 2017. FamilySearch records confirm she was the only child of Giuseppe Granelli and Clementina Bonardi (CA Birth Index VGKV-X6M; married Harry A. Cadelago Sr. June 10, 1945 in SF, QL4B-MLCR).",
    "stories": [
      "Commerce High '44 to Wells Fargo: The 1944 Polk's San Francisco Directory preserves a snapshot of 18-year-old Helen right at graduation: \"Granelli Helen M clk WFB&UTCo r468 Utah.\"",
      "Her 2017 obituary explicitly celebrates all four of her grandchildren: Angela (Chad) Zullinger, Joseph (Amanda) Cadelago, Michael Cadelago, and Robert King."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (June 2017)",
        "detail": "Born April 22, 1926, SF; died June 21, 2017 (age 91); parents Giussepi & Albina Granelli; Daniel Webster & Commerce HS '44; St. Elizabeth Church; Italian Cemetery, Colma; names children, grandchildren, and great-grandchildren."
      },
      {
        "label": "Polk's San Francisco City Directories (1942, 1943, 1944, 1955, 1963)",
        "detail": "1942–43: \"Helen r468 Utah\" | 1944: \"Granelli Helen M clk WFB&UTCo r468 Utah\" | 1955–63: \"Cadelago Harry A (Helen M) gdnr h268 Somerset\"."
      },
      {
        "label": "San Francisco Property Records — 466 Utah St",
        "detail": "Linked historically to the Helen M. Cadelago Trust adjacent to her parents' 468 Utah St property."
      }
    ],
    "researchLeads": [
      "Look up Helen's grave plot at The Italian Cemetery (540 F St, Colma) to check whether Harry A. Cadelago and Giuseppe & Albina Granelli share adjacent plots."
    ],
    "parents": [
      "giuseppe-granelli",
      "albina-bonardi"
    ],
    "spouses": [
      "harry-a-cadelago"
    ],
    "children": [
      "harry-cadelago-jr",
      "elaine-cadelago-king"
    ],
    "siblings": []
  },
  {
    "id": "ruby-alice-phillips",
    "name": "Ruby Alice (Phillips) Snook",
    "shortTitle": "Ruby (Phillips) Snook",
    "maidenName": "Phillips",
    "nicknames": [],
    "role": "Maternal Half-Grandaunt",
    "generation": -2,
    "x": 6416,
    "y": 4580,
    "w": 245,
    "h": 138,
    "birthDate": "July 5, 1910",
    "birthPlace": "Lake County, California",
    "deathDate": "Unknown",
    "deathPlace": "California",
    "occupations": [
      "Lake County Native"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-secondary",
    "cardDates": "b. Jul 5, 1910 · Lake Co.",
    "cardPlace": "Lake County, California",
    "cardDetail": "Half-sister of Robert · m. E. V. Snook",
    "bio": "Daughter of Walter Leonidas Phillips and Ida May Kleebauer (1884–1968), born in Lake County, California in 1910; older half-sister of Michael's grandfather Robert James Phillips. Married Earl Victor Snook.",
    "stories": [],
    "sources": [
      {
        "label": "California Birth Record & 1920 Census",
        "detail": "FS ARKs QGLW-DFSZ / 4VL5-9NZM (b. 5 Jul 1910, Lake Co., parents Walter L. Phillips & Ida May Kleebauer) & 1920 Bachelor Valley Census (MHQ3-5VM)."
      },
      {
        "label": "FamilySearch Walter L. Phillips Group & Upper Lake Block 3",
        "detail": "Documents Ruby Alice Phillips (b. 1910, Lake Co., CA), daughter of Walter L. Phillips & Ida May Kleebauer, married Earl Victor Snook."
      }
    ],
    "researchLeads": [],
    "parents": [
      "walter-leonidas-phillips"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "elmer-phillips",
      "loren-phillips",
      "robert-james-phillips"
    ]
  },
  {
    "id": "robert-james-phillips",
    "name": "Robert James Phillips",
    "shortTitle": "Robert James Phillips",
    "maidenName": "",
    "nicknames": [
      "Bob"
    ],
    "role": "Maternal Grandfather",
    "generation": -2,
    "x": 7018,
    "y": 4580,
    "w": 345,
    "h": 144,
    "birthDate": "May 23, 1920",
    "birthPlace": "Oakland, Alameda County, California",
    "deathDate": "June 23, 2011 (Age 91)",
    "deathPlace": "Napa, California (bur. Upper Lake Cemetery)",
    "occupations": [
      "WWII U.S. Army Air Forces Aviator",
      "Craftsman & Homebuilder (built his Napa home c. 1953)"
    ],
    "addresses": [
      "Oakland, Alameda Co., CA (1920)",
      "Analy Judicial Township (Sebastopol), Sonoma Co., CA (1940)",
      "Leeds, West Riding of Yorkshire, England (WWII, 1944)",
      "Napa, CA (c. 1953–2011) · bur. Upper Lake Cemetery"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1920 – 2011 · Age 91",
    "cardPlace": "Oakland → Leeds (WWII) → Napa",
    "cardDetail": "WWII Aviator · m. 26 Aug 1944 Farnley",
    "bio": "Maternal grandfather of Michael John Cadelago, born May 23, 1920 in Oakland, Alameda County, California to Walter Leonidas Phillips and Vesta A. Atkinson (raised in Santa Maria and Sebastopol under stepfather Robert Riley Rice). Enlisted in the U.S. Army at Hamilton Field on July 9, 1940 (Serial #99064002) and served as a WWII U.S. Army Air Forces aviator in Britain, marrying Welsh-born British war bride Sadie 'Paddy' Wilks on August 26, 1944 at Farnley, Leeds (GRO Vol. 9b p. 442). Worked as a machinist at Mare Island Naval Shipyard in Vallejo (1947–1950) before building the family home in Napa c. 1950–1953. Died June 23, 2011 (age 91), buried at Upper Lake Cemetery alongside Sadie.",
    "stories": [
      "Wartime Romance in Leeds (1944): Stationed in England during World War II as an airman (captured in his classic leather flying helmet and goggles portrait), Robert met and married Sadie \"Paddy\" Wilks in Leeds, West Riding of Yorkshire in the summer of 1944 (GRO Vol. 9b, p. 442).",
      "The Home He Built (c. 1953–2011): Described in his June 28, 2011 Napa Valley Register obituary as \"one who cared for all he knew,\" Robert lived out his 91 years in the Napa home he built himself 58 years earlier.",
      "Returning to Ancestral Soil: Nearly a century after his great-grandparents Jonathan & Louisa Ewing and grandparents Luther & Mary Delilah Phillips were laid to rest at Upper Lake Cemetery in Lake County, Robert returned to the same historic cemetery."
    ],
    "sources": [
      {
        "label": "FamilySearch Primary Records (LDC4-63D)",
        "detail": "CA Birth (VLB5-LXQ), 1930 Santa Maria (XCNV-647), 1940 Sonoma (K964-1ZG), 1940 Army Enlistment (K8GX-SXC), 1945 Draft (QGFW-V5SJ), 1950 Vallejo Census (6XL1-RN2L), SSDI (JTLF-NZN), Upper Lake Cemetery (68J3-RD89)."
      },
      {
        "label": "Napa Valley Register Obituary (28 Jun 2011) & GRO Leeds",
        "detail": "FS ARK QK2L-VMWN & UK GRO Marriages Sep 1944 Leeds Vol. 9b p. 442 (exact date 26 Aug 1944 Farnley per Sadie's 1956 Naturalization Petition)."
      }
    ],
    "researchLeads": [
      "Use browser on Lake County Record-Bee / Napa Valley Register (c. 2011) and Find a Grave Upper Lake Cemetery to capture exact 2011 death date and names of Margery's siblings/aunts/uncles."
    ],
    "parents": [
      "walter-leonidas-phillips",
      "vesta-atkinson"
    ],
    "spouses": [
      "sadie-paddy-wilks"
    ],
    "children": [
      "charles-tyson-phillips",
      "margery-phillips-cadelago",
      "rob-phillips",
      "john-alexander-phillips",
      "gwenda-phillips-mcquilkin"
    ],
    "siblings": [
      "elmer-phillips",
      "ruby-alice-phillips",
      "loren-phillips"
    ],
    "photo": "assets/photos/robert-phillips.jpg",
    "photoCaption": "Robert James Phillips (1920–2011) — World War II Aviator Portrait in Flying Helmet & Goggles",
    "photoCredit": "Napa Valley Register Obituary Archive (June 28, 2011)"
  },
  {
    "id": "sadie-paddy-wilks",
    "name": "Sadie \"Paddy\" (Wilks) Phillips",
    "shortTitle": "Sadie \"Paddy\" Wilks",
    "maidenName": "Wilks",
    "nicknames": [
      "Paddy",
      "Paddy Wilks",
      "Sadie Wilks",
      "Sadie Phillips"
    ],
    "role": "Maternal Grandmother",
    "generation": -2,
    "x": 7465,
    "y": 4580,
    "w": 310,
    "h": 144,
    "birthDate": "September 27, 1922",
    "birthPlace": "Llanwrtyd Wells, Powys (Breconshire), Wales, United Kingdom",
    "deathDate": "March 8, 1982 (Age 59)",
    "deathPlace": "Napa, Napa County, California (bur. Upper Lake Cemetery)",
    "occupations": [
      "British WWII War Bride (SS Santa Paula, 1946)",
      "Comptometer Operator, Rough Rider Mfg. Co. (1965–1977)"
    ],
    "addresses": [
      "Llanwrtyd Wells, Breconshire, Wales (1922–c. 1927)",
      "Farnley, Leeds, West Riding of Yorkshire, England (c. 1927–1946)",
      "Vallejo, Solano County, California (1946–1950)",
      "Napa, Napa County, California (1950–1982)"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1922 – 1982 · Wales → Napa",
    "cardPlace": "Llanwrtyd Wells → Leeds → Napa",
    "cardDetail": "WWII War Bride · SS Santa Paula (1946)",
    "bio": "Maternal grandmother of Michael John Cadelago! Born September 27, 1922 in Llanwrtyd Wells, Breconshire, Wales to Arthur George Wilks (1893–1950) and Margery Roberts (1895–1948) — moving with her family to England (Leeds) around age 5, which explains why no Leeds birth index existed for her. Married WWII U.S. aviator Robert James Phillips on August 26, 1944 at her mother's home parish of Farnley, Leeds (GRO Sep 1944 Vol. 9b p. 442), sailed from Southampton aboard the SS Santa Paula under the War Brides Act (arriving New York February 16, 1946), and took her U.S. Oath of Allegiance on May 1, 1956 in San Francisco. Settled in Vallejo (1946) and Napa (1950), worked as a comptometer operator at Rough Rider Mfg. Co. (1965–1977), and raised five children: Charles Tyson, Margery Vesta, Rob, John, and Gwenda. Passed away March 8, 1982 in Napa and rests at Upper Lake Cemetery.",
    "stories": [
      "War Brides Act Crossing: Arrived at New York on February 16, 1946 aboard the Grace Line liner SS Santa Paula from Southampton (War Brides Application #W-6413, Alien Reg. A 6 501 914).",
      "Wales to Yorkshire to Napa Valley: Born in the Welsh spa town of Llanwrtyd Wells alongside elder brother John Gordon Wilks (1920–1978), grew up in Leeds, and honored both her mother Margery (d. Mar 14, 1948) and sister Gwenda Stephenson in the names of her California daughters."
    ],
    "sources": [
      {
        "label": "1956 U.S. Naturalization Petition #123872 & 1946 War Bride Manifest",
        "detail": "SF U.S. District Court Petition (FS ARK Q2S5-Y4RM, images 33SQ-GBN3-SCC: b. 27 Sep 1922 Llanwrtyd Wells, Wales; m. 26 Aug 1944 Farnley, England; Oath 1 May 1956) & SS Santa Paula arrival 16 Feb 1946 (24GS-5DG / 7HDD-7X2M)."
      },
      {
        "label": "FreeBMD Birth/Marriage, CA Death & 1982 Napa Register Obit",
        "detail": "FreeBMD Dec 1922 Builth Vol. 11b p. 94 (Wilks, mother Roberts) & Sep 1944 Leeds Vol. 9b p. 442; CA Death Index (VGB1-NKP: father Wilks, mother Roberts); 9 Mar 1982 Napa Register obit (3QSQ-G9JR-G83V); Upper Lake Cemetery (68J3-G1LC); FS Tree GT2Q-N25."
      }
    ],
    "researchLeads": [
      "Optional: Order UK GRO PDF (Sep 1944 Leeds Vol. 9b p. 442) if desired for Sadie's exact 1944 Farnley street address and wedding witnesses (parents & 6 UK generations are already proven via FreeBMD + FamilySearch)."
    ],
    "parents": [
      "arthur-george-wilks",
      "margery-roberts"
    ],
    "spouses": [
      "robert-james-phillips"
    ],
    "children": [
      "charles-tyson-phillips",
      "margery-phillips-cadelago",
      "rob-phillips",
      "john-alexander-phillips",
      "gwenda-phillips-mcquilkin"
    ],
    "siblings": [
      "john-gordon-wilks",
      "gwenda-wilks-stephenson",
      "robert-wilks"
    ]
  },
  {
    "id": "christopher-cadelago",
    "name": "Christopher Cadelago",
    "shortTitle": "Christopher Cadelago",
    "maidenName": "",
    "nicknames": [
      "Chris"
    ],
    "role": "First Cousin Once Removed",
    "generation": -1,
    "x": 2150,
    "y": 5100,
    "w": 236,
    "h": 138,
    "birthDate": "20th Century",
    "birthPlace": "San Francisco, California",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [
      "Son of Ernest & Cecilia Cadelago (Archival note on SF journalist namesake)"
    ],
    "addresses": [
      "San Francisco, CA (childhood est.)"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "SF · Son of Ernie & Cecile",
    "cardPlace": "San Francisco, CA",
    "cardDetail": "Named in 2015 & 2026 family obituaries",
    "bio": "Christopher Cadelago is named as a child of Ernest \"Ernie\" and Cecilia \"Cecile\" Cadelago in both Ernie's 2015 obituary and Cecilia's 2026 obituary. Archival & Identity Note: Prominent San Francisco native and UC Berkeley alumnus Christopher (\"Chris\") Cadelago (California Bureau Chief / Executive Editor at POLITICO, formerly San Francisco Chronicle & Sacramento Bee) is a well-known public figure in California media; public obituaries identify Ernie & Cecile's son by name without explicitly confirming whether he is the journalist or a father/namesake across generations.",
    "stories": [
      "Consistent with our strict verification standards, both the verified obituary placement and the archival note on POLITICO's Chris Cadelago are recorded without assuming an unverified identity match."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com — Obituaries of Ernest (2015) & Cecilia Cadelago (2026)",
        "detail": "Lists Christopher among the four children of Ernest and Cecilia Cadelago."
      }
    ],
    "researchLeads": [],
    "parents": [
      "ernest-cadelago",
      "cecilia-marota"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "teresa-cadelago",
      "paul-cadelago",
      "jean-cadelago"
    ]
  },
  {
    "id": "teresa-cadelago",
    "name": "Teresa Ann \"Terry\" Cadelago",
    "shortTitle": "Teresa Ann \"Terry\" Cadelago",
    "maidenName": "Cadelago",
    "nicknames": [
      "Terry",
      "Terri"
    ],
    "role": "First Cousin Once Removed",
    "generation": -1,
    "x": 2413,
    "y": 5100,
    "w": 238,
    "h": 138,
    "birthDate": "c. 1946 (est. from USF '68)",
    "birthPlace": "San Francisco, California",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [
      "Sociology Graduate, University of San Francisco (Class of 1968)"
    ],
    "addresses": [
      "34 Rossi Ave, San Francisco (adjacent to USF campus)"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "USF Class of '68 · SF",
    "cardPlace": "San Francisco, CA",
    "cardDetail": "B.A. Sociology, USF · Daughter of Ernie & Cecile",
    "bio": "Teresa Ann (\"Terry\" / \"Terri\") Cadelago is the daughter of Ernest and Cecilia Cadelago. Listed as a Sociology major from San Francisco in the University of San Francisco Class of 1968 roster (published on SFgenealogy.org), she grew up just blocks from USF's Lone Mountain campus on Rossi Avenue.",
    "stories": [],
    "sources": [
      {
        "label": "SFgenealogy.org — University of San Francisco Class of 1968 Roster",
        "detail": "Records \"Teresa Ann Cadelago, Sociology major from San Francisco.\""
      },
      {
        "label": "Obituaries of Ernest (2015) & Cecilia Cadelago (2026)",
        "detail": "Names daughter Terri / Terry."
      }
    ],
    "researchLeads": [],
    "parents": [
      "ernest-cadelago",
      "cecilia-marota"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "christopher-cadelago",
      "paul-cadelago",
      "jean-cadelago"
    ]
  },
  {
    "id": "paul-cadelago",
    "name": "Paul Cadelago",
    "shortTitle": "Paul Cadelago",
    "maidenName": "",
    "nicknames": [],
    "role": "First Cousin Once Removed",
    "generation": -1,
    "x": 2676,
    "y": 5100,
    "w": 236,
    "h": 138,
    "birthDate": "20th Century",
    "birthPlace": "San Francisco, California",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [],
    "addresses": [
      "San Francisco Bay Area"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "SF · Son of Ernie & Cecile",
    "cardPlace": "San Francisco, CA",
    "cardDetail": "Named in 2015 & 2026 family obituaries",
    "bio": "Paul Cadelago is the son of Ernest \"Ernie\" and Cecilia \"Cecile\" Cadelago, named among their four children in both the 2015 San Francisco Chronicle obituary for Ernest and the 2026 obituary for Cecilia.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com — Obituaries of Ernest (2015) & Cecilia Cadelago (2026)",
        "detail": "Named among surviving children Christopher, Terry/Terri, Paul, and Jean."
      }
    ],
    "researchLeads": [],
    "parents": [
      "ernest-cadelago",
      "cecilia-marota"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "christopher-cadelago",
      "teresa-cadelago",
      "jean-cadelago"
    ]
  },
  {
    "id": "jean-cadelago",
    "name": "Jean Cadelago",
    "shortTitle": "Jean Cadelago",
    "maidenName": "Cadelago",
    "nicknames": [],
    "role": "First Cousin Once Removed",
    "generation": -1,
    "x": 2938,
    "y": 5100,
    "w": 236,
    "h": 138,
    "birthDate": "20th Century",
    "birthPlace": "San Francisco, California",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [],
    "addresses": [
      "San Francisco Bay Area"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "SF · Daughter of Ernie & Cecile",
    "cardPlace": "San Francisco, CA",
    "cardDetail": "Named in 2015 & 2026 family obituaries",
    "bio": "Jean Cadelago is the daughter of Ernest \"Ernie\" and Cecilia \"Cecile\" Cadelago, named among their four children in both Ernie's 2015 obituary and Cecilia's 2026 obituary.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com — Obituaries of Ernest (2015) & Cecilia Cadelago (2026)",
        "detail": "Named among surviving children Christopher, Terry/Terri, Paul, and Jean."
      }
    ],
    "researchLeads": [],
    "parents": [
      "ernest-cadelago",
      "cecilia-marota"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "christopher-cadelago",
      "teresa-cadelago",
      "paul-cadelago"
    ]
  },
  {
    "id": "al-ceresa",
    "name": "Al Ceresa",
    "shortTitle": "Al Ceresa (& Pat)",
    "maidenName": "",
    "nicknames": [],
    "role": "First Cousin Once Removed",
    "generation": -1,
    "x": 3261,
    "y": 5100,
    "w": 235,
    "h": 138,
    "birthDate": "20th Century",
    "birthPlace": "California",
    "deathDate": "Living as of 2013",
    "deathPlace": "",
    "occupations": [],
    "addresses": [
      "Northern California"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "CA · Son of Virginia",
    "cardPlace": "California",
    "cardDetail": "Married to Pat Ceresa · Virginia's son",
    "bio": "Al Ceresa is the son of Virginia (Cadelago) Ceresa Garibaldi and grandson of Italian immigrants Alberto B. Cadelago and Jennie Deri. He and his wife Pat Ceresa are named as Virginia's surviving son and daughter-in-law in her October 2013 Tulocay Cemetery obituary in Napa.",
    "stories": [],
    "sources": [
      {
        "label": "Tulocay Cemetery Obituary — Virginia Garibaldi (Oct 2013)",
        "detail": "\"Survived by her son and daughter-in-law, Al and Pat Ceresa.\""
      }
    ],
    "researchLeads": [],
    "parents": [
      "virginia-cadelago"
    ],
    "spouses": [],
    "children": [],
    "siblings": []
  },
  {
    "id": "elaine-cadelago-king",
    "name": "Elaine F. (Cadelago) King",
    "shortTitle": "Elaine Cadelago King",
    "maidenName": "Cadelago",
    "nicknames": [],
    "role": "Paternal Aunt",
    "generation": -1,
    "x": 4533,
    "y": 5100,
    "w": 245,
    "h": 138,
    "birthDate": "Mid-20th Century",
    "birthPlace": "San Francisco, California (est.)",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [],
    "addresses": [
      "268 Somerset St, San Francisco (youth est.)"
    ],
    "lineageGroup": "collateral-king",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "SF · Living",
    "cardPlace": "San Francisco Bay Area",
    "cardDetail": "m. 1982 · Mother of Robert Ryan King",
    "bio": "Elaine (Cadelago) King is the daughter of Harry A. Cadelago Sr. and Helen Margaret Granelli, and sister of Harry Cadelago Jr. She married Jim King, and together they raised their son Robert King.",
    "stories": [],
    "sources": [
      {
        "label": "CA Birth & Marriage Indexes + Helen Cadelago 2017 Obituary",
        "detail": "CA Birth Index SF (V2YX-Z4T, mother Granelli), 1982 SF m. James A. King (V6KC-CDD), and Helen Cadelago Legacy.com obit (Jun 2017) confirming sole child Robert King."
      },
      {
        "label": "San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "Lists \"loving mother of Harry (Rosanne) Cadelago and Elaine (Jim) King\" and grandson Robert King."
      }
    ],
    "researchLeads": [],
    "parents": [
      "harry-a-cadelago",
      "helen-granelli"
    ],
    "spouses": [
      "jim-king"
    ],
    "children": [
      "robert-king"
    ],
    "siblings": [
      "harry-cadelago-jr"
    ]
  },
  {
    "id": "jim-king",
    "name": "James A. \"Jim\" King",
    "shortTitle": "Jim King",
    "maidenName": "",
    "nicknames": [],
    "role": "Paternal Uncle (by Marriage)",
    "generation": -1,
    "x": 4832,
    "y": 5100,
    "w": 230,
    "h": 138,
    "birthDate": "Mid-20th Century",
    "birthPlace": "",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [],
    "addresses": [
      "San Francisco Bay Area"
    ],
    "lineageGroup": "collateral-king",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Bay Area · Living",
    "cardPlace": "California",
    "cardDetail": "m. 1982 SF · Father of Robert King",
    "bio": "Jim King is the husband of Elaine (Cadelago) King and father of Robert King, named in Helen Margaret Cadelago's June 2017 San Francisco obituary.",
    "stories": [],
    "sources": [
      {
        "label": "1982 California Marriage Index & 2017 Obituary",
        "detail": "CA Marriage Index (V6KC-CDD: James A. King × Elaine F. Cadelago, 1982 San Francisco) & Helen Cadelago's June 2017 obituary."
      },
      {
        "label": "San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "Named as spouse of Elaine King."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "elaine-cadelago-king"
    ],
    "children": [
      "robert-king"
    ],
    "siblings": []
  },
  {
    "id": "rosanne-cadelago",
    "name": "Rosanne Cadelago",
    "shortTitle": "Rosanne Cadelago",
    "maidenName": "",
    "nicknames": [],
    "role": "Wife of Harry Cadelago Jr.",
    "generation": -1,
    "x": 5167,
    "y": 5100,
    "w": 240,
    "h": 138,
    "birthDate": "20th Century",
    "birthPlace": "California (est.)",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [
      "Member of the Napa Cadelago Family"
    ],
    "addresses": [
      "Napa, California"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Napa, CA · Living",
    "cardPlace": "Napa, California",
    "cardDetail": "Wife of Harry Cadelago Jr.",
    "bio": "Rosanne Cadelago is named as the wife of Harry Cadelago Jr. (\"Harry (Rosanne) Cadelago\") in the June 2017 San Francisco obituary of Helen Margaret Cadelago. Following the addition of Michael's mother Margery V. (Phillips) Cadelago to the parchment, Rosanne is charted cleanly as Harry Jr.'s later spouse in Napa.",
    "stories": [
      "Scribe's Note: Both spouses in Harry Cadelago Jr.'s Napa family story are respectfully distinguished on this parchment—Margery V. Phillips as mother of Angela, Michael, and Joe, and Rosanne as Harry Jr.'s wife named in 2017."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "Lists \"loving mother of Harry (Rosanne) Cadelago.\""
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "harry-cadelago-jr"
    ],
    "children": [],
    "siblings": []
  },
  {
    "id": "harry-cadelago-jr",
    "name": "Harry Cadelago Jr.",
    "shortTitle": "Harry Cadelago Jr.",
    "maidenName": "",
    "nicknames": [
      "Harry",
      "Mr. C",
      "Skippy"
    ],
    "role": "Father of Michael John Cadelago",
    "generation": -1,
    "x": 5535,
    "y": 5100,
    "w": 340,
    "h": 146,
    "birthDate": "Mid-20th Century",
    "birthPlace": "San Francisco, California (est.)",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [
      "Band & Instrumental Music Director, Napa High School (1993–2009; 30+ yrs Napa public schools)",
      "Conductor, Napa Valley College Orchestra & Wind Ensemble",
      "Composer (Gantt Music: \"A Journey For Tomorrow\", \"A Moment In Time\")",
      "Assistant Conductor & Tuba Player, Sonoma Hometown Band",
      "Marathon Runner (Napa Valley Marathon Legacy Program)"
    ],
    "addresses": [
      "268 Somerset St, San Francisco (youth est.)",
      "Napa Valley, California"
    ],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "SF → Napa, CA · Living",
    "cardPlace": "Napa High Band Dir. (1993–2009)",
    "cardDetail": "\"Mr. C\" · Composer · Marathon Legacy",
    "bio": "Harry Cadelago Jr.—son of Harry A. Cadelago Sr. and Helen Margaret Granelli, and father of Angela, Michael John, and Joseph Phillips Cadelago (with Margery Vesta \"Margie\" Phillips)—is one of Northern California's most beloved music educators and conductors. Known affectionately to generations of students as \"Mr. C\" and \"Skippy,\" he taught music in Napa public schools for more than 30 years and served as Napa High School Band Director from 1993 to 2009 (succeeding William B. Crane Jr. and preceding Mike Riendeau), leading ensembles on memorable tours from Hawaii to England. He also conducted the Napa Valley College Orchestra and Wind Ensemble, composed original concert band works published by Gantt Music, and continues performing on tuba and serving as Assistant Conductor of the Sonoma Hometown Band. Outside the concert hall, he is a celebrated long-distance runner honored in the Napa Valley Marathon Legacy Program. Later in life, he married Rosanne Cadelago (named in Helen's 2017 obituary).",
    "stories": [
      "A Family Symphony: Music and endurance athletics run hand-in-hand in Harry Jr.'s branch—from Harry Sr.'s San Francisco marathon starts and Harry Jr.'s Napa High School podium to daughter Angela's San Francisco Opera career and son Joe & Michael's running and cycling pursuits."
    ],
    "sources": [
      {
        "label": "Napa Register Marriage License (30 Jul 1974) & 1950 SF Census",
        "detail": "1950 SF Census (6XGF-5FG9, age 3) & July 30, 1974 Napa Register marriage notice (3QSQ-G9JK-FHVR) with Margery Vesta Phillips."
      },
      {
        "label": "Napa Valley Register — 'The Valley of the Musical Vine' & \"'Skippy'\" (March 4, 2009)",
        "detail": "Documents Harry Cadelago Jr.'s exact tenure as Napa High Band Director (1993–2009), 30+ years as a Napa public schools music teacher, student nicknames 'Mr. C' and 'Skippy', and portrait alongside fellow Napa High directors."
      },
      {
        "label": "Sonoma Sun & Gantt Music",
        "detail": "Profiles his work as Napa Valley College conductor, published composer (\"A Journey For Tomorrow\", \"A Moment In Time\"), and Sonoma Hometown Band assistant conductor & tuba player."
      },
      {
        "label": "Napa Valley Marathon Legacy Program",
        "detail": "Recognizes Harry Cadelago Jr. among multi-decade consecutive marathon finishers."
      },
      {
        "label": "Legacy.com — Helen Cadelago Obituary (2017) & NVR 'Broderick-Cadelago' (2003)",
        "detail": "Names son Harry (Rosanne) Cadelago (2017) and parents Harry & Margie Cadelago of Napa (2003)."
      }
    ],
    "researchLeads": [
      "Confirm marriage dates and Napa family milestones via local Napa Valley Register archives or family records."
    ],
    "parents": [
      "harry-a-cadelago",
      "helen-granelli"
    ],
    "spouses": [
      "margery-phillips-cadelago",
      "rosanne-cadelago"
    ],
    "children": [
      "angela-cadelago-zullinger",
      "michael-john-cadelago",
      "joseph-cadelago"
    ],
    "siblings": [
      "elaine-cadelago-king"
    ],
    "photo": "assets/photos/harry-cadelago-jr.jpg",
    "photoCaption": "Harry Cadelago Jr. (\"Mr. C\" / \"Skippy\") — Napa High School Band Director (1993–2009)",
    "photoCredit": "Napa Valley Register — 'The Valley of the Musical Vine' (cropped portrait)"
  },
  {
    "id": "margery-phillips-cadelago",
    "name": "Margery Vesta \"Margie\" (Phillips) Cadelago",
    "shortTitle": "Margery \"Margie\" Phillips",
    "maidenName": "Phillips",
    "nicknames": [
      "Margie",
      "Margery V. Phillips",
      "Margery Vesta Cadelago"
    ],
    "role": "Mother of Michael John Cadelago",
    "generation": -1,
    "x": 6025,
    "y": 5100,
    "w": 340,
    "h": 146,
    "birthDate": "May 2, 1948",
    "birthPlace": "Vallejo, Solano County, California",
    "deathDate": "August 30, 2012 (Age 64)",
    "deathPlace": "Napa, California",
    "occupations": [
      "Beloved Napa Vocalist & Musician",
      "Napa High School Alumna (Class of 1966)"
    ],
    "addresses": [
      "Napa, California (lifelong resident, 1948–2012)"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1948 – 2012 · Vallejo → Napa",
    "cardPlace": "Vallejo → Napa, CA · Napa HS '66",
    "cardDetail": "Vocalist · Angela, Michael & Joe",
    "bio": "Beloved mother of Angela, Michael John, and Joseph Phillips Cadelago, born May 2, 1948 in Vallejo, Solano County, California to WWII aviator Robert James Phillips (1920–2011) and British war bride Sadie 'Paddy' Wilks (1922–1982) — arriving just seven weeks after her maternal grandmother Margery (Roberts) Wilks passed away in Yorkshire on March 14, 1948, and carrying the honored names of both grandmothers (Margery Roberts & Vesta Atkinson). Raised in Napa alongside siblings Charles Tyson, Rob, John, and Gwenda, she graduated in the Napa High School Class of 1966, married Harry Cadelago Jr. in summer 1974 (Napa Register marriage license, July 30, 1974), and was remembered upon her passing on August 30, 2012 (buried at Tulocay Cemetery) as 'one of Napa's most beautiful voices.'",
    "stories": [
      "Named for Both Grandmothers: Born May 2, 1948 — just 49 days after maternal grandmother Margery (Roberts) Wilks died in Leeds (March 14, 1948) — uniting 'Margery' with paternal grandmother 'Vesta' Atkinson.",
      "A Musical Family Legacy: Remembered in the Napa Valley Register ('One of Napa's most beautiful voices now sings in heaven'), her vocal artistry lives on through her children and grandchildren."
    ],
    "sources": [
      {
        "label": "California Birth Index & 1950 U.S. Census (PHD7-477)",
        "detail": "CA Birth Index (FS ARK VGNZ-C4X / VGNZ-C46: b. 2 May 1948, Solano Co., mother Wilks), 1950 Vallejo Census (6XL1-RN2L), and Sadie's 1956 Naturalization Petition (Q2S5-Y4RM)."
      },
      {
        "label": "Napa Register Marriage License (30 Jul 1974) & 2012 Obituary",
        "detail": "July 30, 1974 Napa Register (FS image 3QSQ-G9JK-FHVR: Harry Albert Cadelago Jr., 26, and Margery Vesta Phillips, 26); 2012 NVR Obituary (QKR9-4PTK); Treadway & Wigger Funeral Record (3Q9M-C91P-Z79Q); Tulocay Cemetery."
      },
      {
        "label": "Napa High School Alumni Registry (Class of 1966, ClassCreator)",
        "detail": "Lists Margery V. Phillips (Cadelago) under Class of 1966 with 'In Memory' memorial status."
      }
    ],
    "researchLeads": [],
    "parents": [
      "robert-james-phillips",
      "sadie-paddy-wilks"
    ],
    "spouses": [
      "harry-cadelago-jr"
    ],
    "children": [
      "angela-cadelago-zullinger",
      "michael-john-cadelago",
      "joseph-cadelago"
    ],
    "siblings": [
      "charles-tyson-phillips",
      "rob-phillips",
      "john-alexander-phillips",
      "gwenda-phillips-mcquilkin"
    ],
    "photo": "assets/photos/margery-cadelago.jpg",
    "photoCaption": "Margery Vesta \"Margie\" (Phillips) Cadelago (1948–2012) — Napa Valley Register Memorial Portrait",
    "photoCredit": "Napa Valley Register Obituary Archive (August 30, 2012)"
  },
  {
    "id": "robert-king",
    "name": "Robert Ryan King",
    "shortTitle": "Robert Ryan King",
    "maidenName": "",
    "nicknames": [],
    "role": "First Cousin of Michael John Cadelago",
    "generation": 0,
    "x": 4682,
    "y": 5580,
    "w": 230,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "California (est.)",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [],
    "addresses": [
      "San Francisco Bay Area"
    ],
    "lineageGroup": "collateral-king",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Bay Area · Living",
    "cardPlace": "California",
    "cardDetail": "Only child of Elaine & Jim King",
    "bio": "Paternal first cousin of Michael John Cadelago and only child of Elaine F. (Cadelago) King and James A. 'Jim' King (confirmed across both the California Birth Index in San Mateo County and grandmother Helen Margaret Granelli Cadelago's June 2017 obituary). Exact living birth date and residential details are withheld for privacy.",
    "stories": [],
    "sources": [
      {
        "label": "CA Birth Index (San Mateo Co.) & 2017 Obituary",
        "detail": "CA Birth Index (VLLB-Y1D: Robert Ryan King, San Mateo Co., mother Cadelago) & Helen Cadelago June 2017 obituary listing all four grandchildren."
      },
      {
        "label": "San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "Named among Helen's four grandchildren alongside Angela, Joseph, and Michael."
      }
    ],
    "researchLeads": [],
    "parents": [
      "elaine-cadelago-king",
      "jim-king"
    ],
    "spouses": [],
    "children": [],
    "siblings": []
  },
  {
    "id": "chad-zullinger",
    "name": "Chad Zullinger",
    "shortTitle": "Chad Zullinger",
    "maidenName": "",
    "nicknames": [],
    "role": "Brother-in-Law",
    "generation": 0,
    "x": 5018,
    "y": 5580,
    "w": 235,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [],
    "addresses": [
      "San Francisco Bay Area / Northern CA"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Bay Area · Living",
    "cardPlace": "California",
    "cardDetail": "Husband of Angela · Father of Ellen & Hannah",
    "bio": "Chad Zullinger is the husband of Angela (Cadelago) Zullinger and father of Ellen and Hannah Zullinger, named in Helen Margaret Cadelago's June 2017 obituary.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "Named as spouse of Angela Zullinger."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "angela-cadelago-zullinger"
    ],
    "children": [
      "ellen-zullinger",
      "hannah-zullinger"
    ],
    "siblings": []
  },
  {
    "id": "angela-cadelago-zullinger",
    "name": "Angela (Cadelago) Zullinger",
    "shortTitle": "Angela Cadelago Zullinger",
    "maidenName": "Cadelago",
    "nicknames": [],
    "role": "Sister of Michael John Cadelago",
    "generation": 0,
    "x": 5374,
    "y": 5580,
    "w": 335,
    "h": 144,
    "birthDate": "Late 20th Century",
    "birthPlace": "Napa, California",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [
      "Director of Finance, Sacramento Philharmonic & Opera",
      "Coloratura Soprano (20 Years, San Francisco Opera Chorus; Jarvis Conservatory; Music in the Vineyards)",
      "Certified Public Accountant (CPA)"
    ],
    "addresses": [
      "Napa & San Francisco Bay Area, CA"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Napa → SF · Living",
    "cardPlace": "Napa & San Francisco, CA",
    "cardDetail": "Dir. of Finance, Sac Phil · SF Opera Chorus",
    "bio": "A native of Napa and daughter of Harry Cadelago Jr. and Margery V. (Phillips) Cadelago, Angela (Cadelago) Zullinger is an accomplished coloratura soprano, Certified Public Accountant, and arts executive serving as Director of Finance for the Sacramento Philharmonic & Opera. Trained locally in voice with Carolyn Bisel and piano with Marian Long, Angela sang for twenty years with the San Francisco Opera Chorus as well as regional symphony orchestras, Jarvis Conservatory, and Music in the Vineyards. She married Chad Zullinger, and they have two daughters, Ellen and Hannah.",
    "stories": [
      "Continuing the family's San Francisco-Napa bond, Angela returned from Napa to perform on the historic stage of the San Francisco Opera—just across town from where her grandparents Helen and Harry A. built their family home."
    ],
    "sources": [
      {
        "label": "Jarvis Conservatory, Music in the Vineyards & AudienceAccess Biographies",
        "detail": "Confirms Napa native Angela Cadelago, daughter of Napa HS Music Director Harry Cadelago, San Francisco Opera Chorus soprano & CPA."
      },
      {
        "label": "Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "Lists granddaughter Angela (Chad) Zullinger and great-granddaughters Ellen and Hannah Zullinger."
      },
      {
        "label": "Sacramento Philharmonic & Opera — Staff Biography",
        "detail": "Profiles Angela Zullinger as Director of Finance following a 20-year singing career in the San Francisco Opera Chorus."
      }
    ],
    "researchLeads": [],
    "parents": [
      "harry-cadelago-jr",
      "margery-phillips-cadelago"
    ],
    "spouses": [
      "chad-zullinger"
    ],
    "children": [
      "ellen-zullinger",
      "hannah-zullinger"
    ],
    "siblings": [
      "michael-john-cadelago",
      "joseph-cadelago"
    ],
    "photo": "assets/photos/angela-zullinger.jpg",
    "photoCaption": "Angela (Cadelago) Zullinger, CPA — Director of Finance, Sacramento Philharmonic & Opera",
    "photoCredit": "Sacramento Philharmonic & Opera / ACSO Public Staff Bio"
  },
  {
    "id": "michael-john-cadelago",
    "name": "Michael John Cadelago",
    "shortTitle": "Michael John Cadelago",
    "maidenName": "",
    "nicknames": [
      "Michael"
    ],
    "role": "Proband · Subject of This Chart",
    "generation": 0,
    "x": 5770,
    "y": 5580,
    "w": 330,
    "h": 154,
    "birthDate": "Late 20th Century",
    "birthPlace": "California",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [
      "Regional Cycling & Cyclocross Enthusiast"
    ],
    "addresses": [
      "Napa Valley / Pacific Northwest"
    ],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "isProband": true,
    "confidence": "verified-primary",
    "cardDates": "Proband · Living",
    "cardPlace": "California → Pacific Northwest",
    "cardDetail": "Son of Harry Jr. & Margery V. Phillips · Proband",
    "bio": "Michael John Cadelago is the subject (proband) of this hand-sketched genealogical chart—uniting his father Harry Cadelago Jr.'s Northern Italian heritage (Alberto B. Cadelago of Liguria, Jennie Deri of Tuscany/Liguria, and Giuseppe Granelli & Clementina Albina Bonardi of Bedonia, Parma → Potrero Hill, San Francisco → Napa) with his mother Margery V. (Phillips) Cadelago's multi-century American, Anglo-Irish, and Huguenot ancestry (Phillips, Ewing, Atkinson, Wilks, Kirby, Tarrant, Hudson, Leech, Orme, Campbell, Owen, Brooke & Van Doveracke—stretching from 1626 Normandy and 17th-century Colonial Virginia and County Sligo/Mayo through Revolutionary War Patriots, Knox College scholar Dr. Philip Atkinson, and pioneer Lake County homesteaders to Oakland, Upper Lake, and Napa). Public athletic logs note his participation in Northern California and Pacific Northwest cycling and cyclocross racing.",
    "stories": [
      "Two Hemispheres Converging in Napa: Through his parents Harry Jr. and Margery, Michael's verified ancestry spans both 18th–19th century Ligurian and Apennine Italy (1747 Genoa, 1171 Verona) and 17th-century Colonial Virginia, 1626 Huguenot Normandy, and western Ireland (1668 Ballina/Kilglass)."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "Named among surviving grandchildren: \"dear grandmother of Angela (Chad) Zullinger, Joseph (Amanda) Cadelago, Michael Cadelago, and Robert King.\""
      },
      {
        "label": "Public Napa & Maternal Lineage Cross-References (Margery V. Phillips)",
        "detail": "Connects Michael John Cadelago as son of Harry Cadelago Jr. and Margery V. (Phillips) Cadelago."
      },
      {
        "label": "CrossResults.com",
        "detail": "Records regional cycling/cyclocross event results for Michael Cadelago."
      }
    ],
    "researchLeads": [
      "Click \"Trace Lineage to Michael\" on any ancestor across all 12 tiers (including 17th-century Virginia & Ireland or 1920s Potrero Hill), or save personal family stories using local Scribe Margin Notes."
    ],
    "parents": [
      "harry-cadelago-jr",
      "margery-phillips-cadelago"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "angela-cadelago-zullinger",
      "joseph-cadelago"
    ]
  },
  {
    "id": "joseph-cadelago",
    "name": "Joseph Phillips \"Joe\" Cadelago",
    "shortTitle": "Joseph \"Joe\" Cadelago",
    "maidenName": "",
    "nicknames": [
      "Joe"
    ],
    "role": "Brother of Michael John Cadelago",
    "generation": 0,
    "x": 6166,
    "y": 5580,
    "w": 335,
    "h": 144,
    "birthDate": "c. 1979 (Vintage HS '97)",
    "birthPlace": "Napa, California (est.)",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [
      "Public Sector Manager, Waste Management (Sacramento & Yolo Counties)",
      "Board Member, Davis & Woodland Chambers of Commerce; Rotary Club",
      "2025 Volunteer of the Year (West Sacramento Chamber of Commerce)",
      "Napa Valley Marathon Finisher"
    ],
    "addresses": [
      "Napa, CA (Vintage HS '97)",
      "Sacramento / Yolo Region, CA"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "VHS '97 · Napa → Sac Valley",
    "cardPlace": "Sacramento / Yolo, CA",
    "cardDetail": "Civic Leader · Marathoner · Husband of Amanda",
    "bio": "Joseph (\"Joe\") Cadelago is Michael's brother, son of Harry Cadelago Jr. and Margery V. (Phillips) Cadelago, and grandson of Harry A. & Helen Cadelago and Robert James & Sadie (Wilks) Phillips. A 1997 graduate of Vintage High School in Napa, Joe attended Chico State—where he met his wife Amanda (Broderick) Cadelago—and serves as Public Sector Manager at Waste Management for Sacramento and Yolo Counties. A dedicated civic volunteer serving on the Davis and Woodland Chambers of Commerce boards and Rotary Club, Joe was named 2025 Volunteer of the Year by the West Sacramento Chamber of Commerce and has run the Napa Valley Marathon alongside the family's multi-generation running tradition.",
    "stories": [
      "Full Circle to the Sacramento Valley: Working across Sacramento and Yolo Counties, Joe returned his career to the very valley where great-grandfather Alberto and great-grandmother Jennie first welcomed Virginia in 1917!"
    ],
    "sources": [
      {
        "label": "Napa Valley Register — 'Broderick-Cadelago' Wedding Announcement (Sept. 28, 2003)",
        "detail": "Confirms full name Joseph Phillips Cadelago (middle name honoring grandfather Robert J. Phillips), marriage to Amanda Sue Broderick on June 21, 2003 at St. Helena Catholic Church, with sister Angela Zullinger as bridesmaid and Michael Cadelago & Chad Zullinger as ushers."
      },
      {
        "label": "AllLeadersMustServe.org, Woodland Rotary & West Sacramento News-Ledger (2025)",
        "detail": "Biographical profile: Waste Management Public Sector Manager, Chico State (met Amanda, married 20+ years), 2025 West Sacramento Volunteer of the Year."
      },
      {
        "label": "Vintage High School Alumni (Class of 1997) & Napa Valley Marathon Records",
        "detail": "Confirms Napa roots and marathon participation."
      },
      {
        "label": "Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "Names grandson Joseph (Amanda) Cadelago."
      }
    ],
    "researchLeads": [],
    "parents": [
      "harry-cadelago-jr",
      "margery-phillips-cadelago"
    ],
    "spouses": [
      "amanda-cadelago"
    ],
    "children": [],
    "siblings": [
      "angela-cadelago-zullinger",
      "michael-john-cadelago"
    ],
    "photo": "assets/photos/joe-cadelago.jpg",
    "photoCaption": "Joseph \"Joe\" Cadelago — Civic Leader, Woodland & Davis Rotary / All Leaders Must Serve Advisor",
    "photoCredit": "All Leaders Must Serve Public Board Directory"
  },
  {
    "id": "amanda-cadelago",
    "name": "Amanda Sue (Broderick) Cadelago",
    "shortTitle": "Amanda (Broderick) Cadelago",
    "maidenName": "Broderick",
    "nicknames": [],
    "role": "Sister-in-Law",
    "generation": 0,
    "x": 6532,
    "y": 5580,
    "w": 255,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [
      "Chico State Alumna"
    ],
    "addresses": [
      "Sacramento / Yolo Region, CA"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Sac Valley · Living",
    "cardPlace": "Northern California",
    "cardDetail": "Wife of Joe Cadelago (m. June 21, 2003)",
    "bio": "Amanda Sue (Broderick) Cadelago met her husband Joseph Phillips (\"Joe\") Cadelago while attending California State University, Chico. They married on June 21, 2003 at St. Helena Catholic Church in Napa Valley—with Angela Zullinger as bridesmaid and Michael Cadelago and Chad Zullinger as ushers—and are named together in Helen Margaret Cadelago's June 2017 obituary.",
    "stories": [],
    "sources": [
      {
        "label": "Napa Valley Register — 'Broderick-Cadelago' Wedding Announcement (Sept. 28, 2003)",
        "detail": "Confirms full name Amanda Sue Broderick and marriage to Joseph Phillips Cadelago on June 21, 2003 at St. Helena Catholic Church."
      },
      {
        "label": "AllLeadersMustServe.org & Legacy.com (2017)",
        "detail": "Confirms marriage of 20+ years after meeting at Chico State and listing in Helen Cadelago's obituary."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "joseph-cadelago"
    ],
    "children": [],
    "siblings": []
  },
  {
    "id": "ellen-zullinger",
    "name": "Ellen Zullinger",
    "shortTitle": "Ellen Zullinger",
    "maidenName": "",
    "nicknames": [],
    "role": "Niece of Michael John Cadelago",
    "generation": 1,
    "x": 5046,
    "y": 5960,
    "w": 230,
    "h": 138,
    "birthDate": "Early 21st Century",
    "birthPlace": "California (est.)",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Present Generation",
    "cardPlace": "California",
    "cardDetail": "Daughter of Angela & Chad · Great-granddaughter",
    "bio": "Ellen Zullinger is the daughter of Angela (Cadelago) and Chad Zullinger, niece of Michael John Cadelago, and one of the two great-granddaughters celebrated in Helen Margaret Cadelago's June 2017 San Francisco obituary.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "\"Proud great-grandmother of Ellen and Hannah Zullinger.\""
      }
    ],
    "researchLeads": [],
    "parents": [
      "angela-cadelago-zullinger",
      "chad-zullinger"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "hannah-zullinger"
    ]
  },
  {
    "id": "hannah-zullinger",
    "name": "Hannah Zullinger",
    "shortTitle": "Hannah Zullinger",
    "maidenName": "",
    "nicknames": [],
    "role": "Niece of Michael John Cadelago",
    "generation": 1,
    "x": 5346,
    "y": 5960,
    "w": 230,
    "h": 138,
    "birthDate": "Early 21st Century",
    "birthPlace": "California (est.)",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Present Generation",
    "cardPlace": "California",
    "cardDetail": "Daughter of Angela & Chad · Great-granddaughter",
    "bio": "Hannah Zullinger is the daughter of Angela (Cadelago) and Chad Zullinger, niece of Michael John Cadelago, and great-granddaughter of Harry A. and Helen Margaret (Granelli) Cadelago.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com — Helen Cadelago Obituary (2017)",
        "detail": "\"Proud great-grandmother of Ellen and Hannah Zullinger.\""
      }
    ],
    "researchLeads": [],
    "parents": [
      "angela-cadelago-zullinger",
      "chad-zullinger"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "ellen-zullinger"
    ]
  },
  {
    "id": "robert-wilks",
    "name": "Robert Wilks",
    "shortTitle": "Robert Wilks",
    "maidenName": "",
    "nicknames": [
      "Uncle Robert"
    ],
    "role": "Maternal Great-Uncle (UK)",
    "generation": -2,
    "x": 8380,
    "y": 4580,
    "w": 295,
    "h": 142,
    "birthDate": "Early 20th Century (est.)",
    "birthPlace": "United Kingdom",
    "deathDate": "United Kingdom (date pending)",
    "deathPlace": "United Kingdom",
    "occupations": [
      "UK Wilks Branch Elder"
    ],
    "addresses": [
      "United Kingdom"
    ],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "fl. 1982 · England, UK",
    "cardPlace": "England, United Kingdom",
    "cardDetail": "Brother of Sadie · 1982 Napa Obit",
    "bio": "Brother of Sadie 'Paddy' (Wilks) Phillips, explicitly confirmed as surviving brother 'Robert Wilks of England' in Sadie's March 9, 1982 Napa Register obituary as well as through Michael John Cadelago's family knowledge. Son of Arthur George Wilks (1893–1950) and Margery Roberts (1895–1948).",
    "stories": [
      "Transatlantic Kinship: While sister Sadie crossed the Atlantic to Napa after marrying WWII aviator Robert J. Phillips in Leeds (1944), brother Robert Wilks remained the anchor of the Wilks family in the United Kingdom."
    ],
    "sources": [
      {
        "label": "Napa Register Obituary — Sadie Phillips (9 Mar 1982)",
        "detail": "FS image 3QSQ-G9JR-G83V: Explicitly names surviving brother Robert Wilks (England) and sister Gwenda Stephenson (England)."
      },
      {
        "label": "Family Testimony — Michael John Cadelago",
        "detail": "Confirms UK great-uncle Robert Wilks and UK cousin Stewart Wilks."
      }
    ],
    "researchLeads": [
      "Check post-1922 GRO England & Wales Birth Index (paid/complete index beyond FreeBMD's tapering 1920s–30s coverage) to confirm Robert Wilks's exact birth quarter in Yorkshire."
    ],
    "parents": [
      "arthur-george-wilks",
      "margery-roberts"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "john-gordon-wilks",
      "sadie-paddy-wilks",
      "gwenda-wilks-stephenson"
    ]
  },
  {
    "id": "stewart-wilks",
    "name": "Stewart Wilks",
    "shortTitle": "Stewart Wilks",
    "maidenName": "",
    "nicknames": [],
    "role": "UK Cousin (Wilks Branch)",
    "generation": -1,
    "x": 8615,
    "y": 5100,
    "w": 295,
    "h": 142,
    "birthDate": "20th Century (United Kingdom)",
    "birthPlace": "United Kingdom",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [
      "United Kingdom Wilks Cousin"
    ],
    "addresses": [
      "United Kingdom"
    ],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-secondary",
    "cardDates": "United Kingdom · Wilks Kin",
    "cardPlace": "United Kingdom",
    "cardDetail": "UK Cousin · Verified Family Kin",
    "bio": "United Kingdom cousin on the Wilks side confirmed through Michael John Cadelago's family knowledge. FreeBMD & 1901–1911 census verification disambiguated an earlier candidate lead: James W. Wilks (who married Margaret Greig in Leeds in 1943 and fathered Stewart J. Wilks in 1958) was born Dec 1918 in Bramley to James W. Wilks & Alice Spaven — NOT a son of Alfred Wilks. Exact parent-child connection linking Stewart to Robert Wilks or another UK Wilks branch awaits direct UK civil verification.",
    "stories": [
      "Remarkable Leeds Coincidence to Verify: Out of all England & Wales births from 1935 to 1992, one of only two 'Stewart Wilks' entries (Stewart J. Wilks, b. 1958) was the son of James W. Wilks & Margaret Greig—who married in Leeds (Sep 1943, Vol. 9b p. 715) one year before Sadie Wilks married Robert J. Phillips in Leeds (Sep 1944, Vol. 9b p. 442). Confirming with Stewart directly—or via the 1944 GRO certificate—will immediately reveal whether James W. Wilks or Robert Wilks is his father/grandfather!"
    ],
    "sources": [
      {
        "label": "Direct Family Testimony (Michael John Cadelago)",
        "detail": "Confirms Stewart Wilks among Michael's UK cousins on maternal grandmother Sadie Wilks's branch."
      },
      {
        "label": "FreeBMD England & Wales Civil Index Sweep (1935–1992)",
        "detail": "Documents the only two England & Wales Stewart Wilks births (1950 Staincross, Yorkshire; 1958 Bury St. Edmunds / 1943 Leeds marriage 9b 715) as research leads without conflating."
      }
    ],
    "researchLeads": [
      "Confirm exact parentage linking Stewart Wilks to Robert Wilks (or sister Gwenda/collateral Wilks line) in UK civil registries."
    ],
    "parents": [],
    "spouses": [],
    "children": [],
    "siblings": []
  },
  {
    "id": "fortunato-marota",
    "name": "Fortunato Marota",
    "shortTitle": "Fortunato Marota",
    "maidenName": "",
    "nicknames": [],
    "role": "Marota Ancestor (Maierà, Calabria)",
    "generation": -6,
    "x": 360,
    "y": 2700,
    "w": 240,
    "h": 138,
    "birthDate": "c. 1770",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "Before 1818",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "c. 1770 – pre-1818 · Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS G3XQ-JDN · Father of Giuseppe",
    "bio": "Earliest primary-documented patriarch of the Marota line in Maierà, Province of Cosenza, Calabria (the ancestral town of San Francisco centenarian Cecilia Marota Cadelago's father Ferdinando). Recorded in Cosenza civil registration acts (Italia, Cosenza, Stato Civile 1654–1910) with wife Rosa Imparato.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch — Italia, Cosenza, Stato Civile (G3XQ-JDN)",
        "detail": "Primary 1818 civil registration (ARK 6XHW-LWJQ / 6NY2-1C1B) naming Fortunato Marota & Rosa Imparato in Maierà, Cosenza."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "rosa-imparato"
    ],
    "children": [
      "giuseppe-marota"
    ],
    "siblings": []
  },
  {
    "id": "rosa-imparato",
    "name": "Rosa (Imparato) Marota",
    "shortTitle": "Rosa Imparato",
    "maidenName": "Imparato",
    "nicknames": [],
    "role": "Marota Ancestor (Maierà, Calabria)",
    "generation": -6,
    "x": 662,
    "y": 2700,
    "w": 240,
    "h": 138,
    "birthDate": "c. 1774",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "July 14, 1817",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "c. 1774 – 1817 · Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS GCFK-PR9 · Wife of Fortunato",
    "bio": "Wife of Fortunato Marota in Maierà, Province of Cosenza, Calabria, and mother of Giuseppe Marota (1805–1859). Documented across four primary Calabrian civil acts in Maierà.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch Tree & Cosenza Civil Acts (GCFK-PR9)",
        "detail": "Records Rosa Imparato (c. 1774 – 14 Jul 1817, Maierà, Cosenza), wife of Fortunato Marota."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "fortunato-marota"
    ],
    "children": [
      "giuseppe-marota"
    ],
    "siblings": []
  },
  {
    "id": "gennaro-trifilio",
    "name": "Gennaro Trifilio",
    "shortTitle": "Gennaro Trifilio",
    "maidenName": "",
    "nicknames": [],
    "role": "Marota-Trifilio Ancestor (Maierà)",
    "generation": -6,
    "x": 932,
    "y": 2700,
    "w": 240,
    "h": 138,
    "birthDate": "1780",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "August 16, 1810 (Age 30)",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1780 – 1810 · Maierà, Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS G4JB-SDS · 8 Antenati Civil Acts",
    "bio": "Born 1780 in Maierà, Cosenza, Calabria and died August 16, 1810 at age 30; husband of Antonia Benvenuto and father of Maria Teresa Trifilio (1811–1873). Verified across eight primary Napoleonic-era Antenati civil acts in Maierà.",
    "stories": [],
    "sources": [
      {
        "label": "Portale degli Antenati / FamilySearch (G4JB-SDS)",
        "detail": "1810 Maierà death act (an_ua35971982/wlpbjjM, age 30, husband of Antonia Benvenuto) and 1809–1873 children's civil records."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "antonia-benvenuto"
    ],
    "children": [
      "maria-teresa-trifilio"
    ],
    "siblings": []
  },
  {
    "id": "antonia-benvenuto",
    "name": "Antonia (Benvenuto) Trifilio",
    "shortTitle": "Antonia Benvenuto",
    "maidenName": "Benvenuto",
    "nicknames": [],
    "role": "Marota-Trifilio Ancestor (Maierà)",
    "generation": -6,
    "x": 1234,
    "y": 2700,
    "w": 240,
    "h": 138,
    "birthDate": "1780",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "1883",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1780 – 1883 · Maierà, Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS G4JY-1WT · Wife of Gennaro",
    "bio": "Wife of Gennaro Trifilio (1780–1810) and mother of Maria Teresa Trifilio in Maierà, Cosenza, Calabria, named across 1809–1826 primary civil registrations.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch / Antenati Cosenza Civil Acts (G4JY-1WT)",
        "detail": "Named as wife of Gennaro Trifilio and mother of Pietro Domenico, Domenico, Giovanni Pietro, and Maria Teresa Trifilio in Maierà."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "gennaro-trifilio"
    ],
    "children": [
      "maria-teresa-trifilio"
    ],
    "siblings": []
  },
  {
    "id": "domenico-laino",
    "name": "Domenico Laino",
    "shortTitle": "Domenico Laino",
    "maidenName": "",
    "nicknames": [],
    "role": "Marota-Laino Ancestor (Maierà)",
    "generation": -6,
    "x": 1510,
    "y": 2700,
    "w": 240,
    "h": 138,
    "birthDate": "c. 1765",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "February 12, 1845",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "c. 1765 – 1845 · Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS GH9J-K1Y · 7 Antenati Acts",
    "bio": "Patriarch of the Laino line in Maierà, Cosenza, Calabria (c. 1765 – Feb 12, 1845), husband of Anna Rosa Magurno and father of Pietro Maria Laino (1821–1906). Documented across seven primary Antenati civil acts from 1799 to 1888.",
    "stories": [],
    "sources": [
      {
        "label": "Portale degli Antenati / FamilySearch (GH9J-K1Y)",
        "detail": "1845 Maierà death act (an_ua35967143/wWYQ4k6) and 1799–1888 children's civil acts."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "anna-rosa-magurno"
    ],
    "children": [
      "pietro-maria-laino"
    ],
    "siblings": []
  },
  {
    "id": "anna-rosa-magurno",
    "name": "Anna Rosa (Magurno) Laino",
    "shortTitle": "Anna Rosa Magurno",
    "maidenName": "Magurno",
    "nicknames": [],
    "role": "Marota-Laino Ancestor (Maierà)",
    "generation": -6,
    "x": 1812,
    "y": 2700,
    "w": 240,
    "h": 138,
    "birthDate": "Late 18th Century",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "19th Century",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "fl. 1799 – 1821 · Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS GH9J-BB7 · Wife of Domenico",
    "bio": "Wife of Domenico Laino (c. 1765–1845) and mother of Pietro Maria Laino in Maierà, Cosenza, Calabria.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch / Antenati Maierà Acts (GH9J-BB7)",
        "detail": "Recorded as mother alongside Domenico Laino across primary 1799–1845 Maierà civil registrations."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "domenico-laino"
    ],
    "children": [
      "pietro-maria-laino"
    ],
    "siblings": []
  },
  {
    "id": "nicola-pignataro",
    "name": "Nicola Pignataro",
    "shortTitle": "Nicola Pignataro",
    "maidenName": "",
    "nicknames": [],
    "role": "Marota-Pignataro Ancestor (Maierà)",
    "generation": -6,
    "x": 2082,
    "y": 2700,
    "w": 240,
    "h": 138,
    "birthDate": "c. 1781 (age 43 in 1824)",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "19th Century",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "c. 1781 – 19th c. · Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "1824 Maierà Birth Act · Father",
    "bio": "Recorded at age 43 in daughter Maria Antonia Pignataro's primary June 13, 1824 civil birth registration in Maierà, Province of Cosenza, Calabria, with wife Innocenza Vivona.",
    "stories": [],
    "sources": [
      {
        "label": "Portale degli Antenati — 1824 Maierà Civil Birth",
        "detail": "Birth act of Maria Antonia Pignataro (13 Jun 1824, an_ua35972044/wrEJrOJ) naming father Nicola Pignataro (age 43) & mother Innocenza Vivona (age 30)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "innocenza-vivona"
    ],
    "children": [
      "maria-antonia-pignataro"
    ],
    "siblings": []
  },
  {
    "id": "innocenza-vivona",
    "name": "Innocenza (Vivona) Pignataro",
    "shortTitle": "Innocenza Vivona",
    "maidenName": "Vivona",
    "nicknames": [],
    "role": "Marota-Pignataro Ancestor (Maierà)",
    "generation": -6,
    "x": 2384,
    "y": 2700,
    "w": 240,
    "h": 138,
    "birthDate": "c. 1794 (age 30 in 1824)",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "March 29, 1883",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "c. 1794 – 1883 · Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "1824 Birth & 1883 Maierà Death",
    "bio": "Wife of Nicola Pignataro and mother of Maria Antonia Pignataro in Maierà, Cosenza, Calabria. Verified in both her daughter's 1824 birth act and her own March 29, 1883 civil death record in Maierà.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch / Antenati — 1824 Birth & 1883 Death",
        "detail": "Daughter's 1824 birth (an_ua35972044/wrEJrOJ) and Innocenza's 29 Mar 1883 Maierà death act (FS image 3QS7-L97V-CQDP)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "nicola-pignataro"
    ],
    "children": [
      "maria-antonia-pignataro"
    ],
    "siblings": []
  },
  {
    "id": "giuseppe-marota",
    "name": "Giuseppe Marota",
    "shortTitle": "Giuseppe Marota",
    "maidenName": "",
    "nicknames": [],
    "role": "Marota Grandfather of Ferdinando",
    "generation": -5,
    "x": 644,
    "y": 3080,
    "w": 245,
    "h": 138,
    "birthDate": "1805",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "April 14, 1859",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1805 – 1859 · Maierà, Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS G3XQ-19N · m. 1829 · 10 Children",
    "bio": "Son of Fortunato Marota and Rosa Imparato in Maierà, Cosenza, Calabria. Married Maria Teresa Trifilio on September 7, 1829 in Maierà; father of ten children including Giacomo Marota (b. 1843).",
    "stories": [],
    "sources": [
      {
        "label": "Portale degli Antenati / FamilySearch (G3XQ-19N)",
        "detail": "1829 marriage, 14 Apr 1859 Maierà death act (an_ua35967228/LpneM4k), and 1865–1877 children's civil acts."
      }
    ],
    "researchLeads": [],
    "parents": [
      "fortunato-marota",
      "rosa-imparato"
    ],
    "spouses": [
      "maria-teresa-trifilio"
    ],
    "children": [
      "giacomo-marota"
    ],
    "siblings": []
  },
  {
    "id": "maria-teresa-trifilio",
    "name": "Maria Teresa (Trifilio) Marota",
    "shortTitle": "Maria Teresa Trifilio",
    "maidenName": "Trifilio",
    "nicknames": [],
    "role": "Marota Grandmother of Ferdinando",
    "generation": -5,
    "x": 950,
    "y": 3080,
    "w": 245,
    "h": 138,
    "birthDate": "February 8, 1811",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "November 26, 1873",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1811 – 1873 · Maierà, Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS G3XQ-F72 · m. 7 Sep 1829",
    "bio": "Daughter of Gennaro Trifilio and Antonia Benvenuto, born February 8, 1811 in Maierà, Cosenza, Calabria. Married Giuseppe Marota on September 7, 1829; died November 26, 1873 in Maierà.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch / Cosenza Civil Acts (G3XQ-F72)",
        "detail": "1829 marriage and 26 Nov 1873 Maierà death act (FS image 3QS7-L97V-C7SH naming father Gennaro Trifilio)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "gennaro-trifilio",
      "antonia-benvenuto"
    ],
    "spouses": [
      "giuseppe-marota"
    ],
    "children": [
      "giacomo-marota"
    ],
    "siblings": []
  },
  {
    "id": "pietro-maria-laino",
    "name": "Pietro Maria Laino",
    "shortTitle": "Pietro Maria Laino",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal Grandfather of Ferdinando Marota",
    "generation": -5,
    "x": 1794,
    "y": 3080,
    "w": 245,
    "h": 138,
    "birthDate": "October 29, 1821",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "August 10, 1906",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1821 – 1906 · Maierà, Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS G3X7-SVP · m. 5 Oct 1844",
    "bio": "Son of Domenico Laino and Anna Rosa Magurno, born October 29, 1821 in Maierà, Cosenza, Calabria. Married Maria Antonia Pignataro on October 5, 1844 in Maierà; father of four children including Emmanuele Laino.",
    "stories": [],
    "sources": [
      {
        "label": "Portale degli Antenati / FamilySearch (G3X7-SVP)",
        "detail": "5 Oct 1844 Maierà marriage (an_ua35967137/0nk619l) and 1877 daughter Emmanuele's marriage (FS 3QS7-L97V-H99K-C)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "domenico-laino",
      "anna-rosa-magurno"
    ],
    "spouses": [
      "maria-antonia-pignataro"
    ],
    "children": [
      "emmanuele-laino"
    ],
    "siblings": []
  },
  {
    "id": "maria-antonia-pignataro",
    "name": "Maria Antonia (Pignataro) Laino",
    "shortTitle": "Maria A. Pignataro",
    "maidenName": "Pignataro",
    "nicknames": [],
    "role": "Maternal Grandmother of Ferdinando Marota",
    "generation": -5,
    "x": 2100,
    "y": 3080,
    "w": 245,
    "h": 138,
    "birthDate": "June 13, 1824",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "August 28, 1899",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1824 – 1899 · Maierà, Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS G3XQ-1H9 · 10 Primary Civil Acts",
    "bio": "Daughter of Nicola Pignataro and Innocenza Vivona, born June 13, 1824 in Maierà, Cosenza, Calabria. Married Pietro Maria Laino on October 5, 1844; died August 28, 1899 in Maierà.",
    "stories": [],
    "sources": [
      {
        "label": "Portale degli Antenati / FamilySearch (G3XQ-1H9)",
        "detail": "13 Jun 1824 Maierà civil birth (an_ua35972044/wrEJrOJ) and 9 additional primary Cosenza civil records."
      }
    ],
    "researchLeads": [],
    "parents": [
      "nicola-pignataro",
      "innocenza-vivona"
    ],
    "spouses": [
      "pietro-maria-laino"
    ],
    "children": [
      "emmanuele-laino"
    ],
    "siblings": []
  },
  {
    "id": "giacomo-marota",
    "name": "Giacomo Marota",
    "shortTitle": "Giacomo Marota",
    "maidenName": "",
    "nicknames": [],
    "role": "Father of Ferdinando Marota",
    "generation": -4,
    "x": 742,
    "y": 3540,
    "w": 245,
    "h": 138,
    "birthDate": "June 25, 1843",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "Post-1893",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "b. 1843 · Maierà, Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS G3XQ-RPY · m. 1877 · 7 Children",
    "bio": "Son of Giuseppe Marota and Maria Teresa Trifilio, born June 25, 1843 in Maierà, Cosenza, Calabria. Married Emmanuele Laino on November 15, 1877 in Maierà; father of seven children including San Francisco immigrant Ferdinando Marota (1893–1974).",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch — Italia, Cosenza Civil Acts (G3XQ-RPY)",
        "detail": "15 Nov 1877 Maierà marriage to Emmanuele Laino and 14 Jul 1893 birth act of son Ferdinando Marota."
      }
    ],
    "researchLeads": [],
    "parents": [
      "giuseppe-marota",
      "maria-teresa-trifilio"
    ],
    "spouses": [
      "emmanuele-laino"
    ],
    "children": [
      "fernando-marota"
    ],
    "siblings": []
  },
  {
    "id": "emmanuele-laino",
    "name": "Emmanuele (Laino) Marota",
    "shortTitle": "Emmanuele Laino",
    "maidenName": "Laino",
    "nicknames": [],
    "role": "Mother of Ferdinando Marota",
    "generation": -4,
    "x": 1050,
    "y": 3540,
    "w": 245,
    "h": 138,
    "birthDate": "March 23, 1858",
    "birthPlace": "Maierà, Cosenza, Calabria, Italy",
    "deathDate": "Post-1893",
    "deathPlace": "Maierà, Cosenza, Calabria, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "b. 1858 · Maierà, Calabria",
    "cardPlace": "Maierà, Cosenza, Calabria",
    "cardDetail": "FS G3XQ-8YY · Mother of Ferdinando",
    "bio": "Daughter of Pietro Maria Laino and Maria Antonia Pignataro, born March 23, 1858 in Maierà, Cosenza, Calabria. Married Giacomo Marota on November 15, 1877 in Maierà.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch — Italia, Cosenza Civil Acts (G3XQ-8YY)",
        "detail": "15 Nov 1877 Maierà marriage (3QS7-L97V-H99K-C) and 1893 birth of son Ferdinando."
      }
    ],
    "researchLeads": [],
    "parents": [
      "pietro-maria-laino",
      "maria-antonia-pignataro"
    ],
    "spouses": [
      "giacomo-marota"
    ],
    "children": [
      "fernando-marota"
    ],
    "siblings": []
  },
  {
    "id": "vincenzo-de-felice",
    "name": "Vincenzo De Felice",
    "shortTitle": "Vincenzo De Felice",
    "maidenName": "",
    "nicknames": [],
    "role": "Father of Theresa (De Felice) Marota",
    "generation": -4,
    "x": 1348,
    "y": 3540,
    "w": 245,
    "h": 138,
    "birthDate": "c. 1875",
    "birthPlace": "Verbicaro, Cosenza, Calabria, Italy",
    "deathDate": "Post-1950",
    "deathPlace": "San Francisco, California",
    "occupations": [],
    "addresses": [
      "Verbicaro, Cosenza, Calabria, Italy",
      "2033 Larkin St, Russian Hill, San Francisco, CA (1950 Census)"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "c. 1875 – post-1950 · SF",
    "cardPlace": "Verbicaro, Calabria → 2033 Larkin",
    "cardDetail": "Calabrian Immigrant · Larkin St",
    "bio": "Calabrian immigrant from Verbicaro, Province of Cosenza, father of Theresa (De Felice) Marota and one of the beloved 'Calabrasi grandparents' remembered in 106-year centenarian Cecilia Marota Cadelago's obituary. Enumerated in San Francisco in 1930 and living right next door to Fred & Theresa Marota at 2033 Larkin Street in the 1950 Census (age 75).",
    "stories": [],
    "sources": [
      {
        "label": "1930 & 1950 U.S. Censuses — San Francisco",
        "detail": "1930 SF (ARK XCN7-WY8, age 55 with wife Grace & daughter Theresa) and 1950 SF (ARK 6XGK-FXTZ, age 75 at 2033 Larkin St next to Fred & Theresa at 2035 Larkin)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "grazia-raimondi"
    ],
    "children": [
      "theresa-marota"
    ],
    "siblings": []
  },
  {
    "id": "grazia-raimondi",
    "name": "Grazia (Raimondi) De Felice",
    "shortTitle": "Grazia Raimondi",
    "maidenName": "Raimondi",
    "nicknames": [],
    "role": "Mother of Theresa (De Felice) Marota",
    "generation": -4,
    "x": 1656,
    "y": 3540,
    "w": 245,
    "h": 138,
    "birthDate": "c. 1872",
    "birthPlace": "Verbicaro, Cosenza, Calabria, Italy",
    "deathDate": "Post-1930",
    "deathPlace": "San Francisco, California",
    "occupations": [],
    "addresses": [
      "Verbicaro, Cosenza, Calabria, Italy",
      "San Francisco, CA (1920–1930)"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "c. 1872 – post-1930 · SF",
    "cardPlace": "Verbicaro, Calabria → San Francisco",
    "cardDetail": "Calabrian Immigrant · 1920–30 SF",
    "bio": "Wife of Vincenzo De Felice and mother of Theresa (De Felice / Raimondi) Marota, Julia (De Felice) Truscelli, and Joseph De Felice. Sailed with daughter Theresa (who entered New York on Sept 4, 1907 aboard SS Nord America under her mother's maiden name Raimondi) and appears in 1920 and 1930 San Francisco censuses.",
    "stories": [],
    "sources": [
      {
        "label": "1920 & 1930 SF Censuses & Funeral Home Record",
        "detail": "1920 SF (ARK MH4S-XRK as Mary Defilice), 1930 SF (ARK XCN7-WY8 as Grace Defelici), and daughter Theresa's 2001 SF funeral record (ARK XSWF-JMWF)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "vincenzo-de-felice"
    ],
    "children": [
      "theresa-marota"
    ],
    "siblings": []
  },
  {
    "id": "antonia-righotto",
    "name": "Antonia Righotto",
    "shortTitle": "Antonia Righotto",
    "maidenName": "Righotto",
    "nicknames": [],
    "role": "Paternal 2x Great-Grandmother",
    "generation": -4,
    "x": 2367,
    "y": 3540,
    "w": 255,
    "h": 140,
    "birthDate": "Late 19th Century",
    "birthPlace": "Sesta Godano / Liguria, Italy",
    "deathDate": "20th Century",
    "deathPlace": "Italy",
    "occupations": [],
    "addresses": [
      "Sesta Godano, La Spezia (formerly Genova Province), Liguria, Italy (1909)"
    ],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1891 – 1909 · Liguria",
    "cardPlace": "Sesta Godano, Liguria, Italy",
    "cardDetail": "Mother of Alberto · 1909 Manifest",
    "bio": "Mother of paternal great-grandfather Bartolomeo 'Alberto' Cadelago (1891–1990). Explicitly recorded in Column 11 of Bartolomeo's March 8, 1909 Ellis Island ship manifest aboard S.S. La Bretagne ('mother, Antonia Righotto', residing in Sesta Godano, Liguria, Italy).",
    "stories": [],
    "sources": [
      {
        "label": "Ellis Island Passenger Manifest — S.S. La Bretagne (8 Mar 1909)",
        "detail": "List 7, Line 2 (FS ARK JXTZ-657, Image 215): Bartolomeo Cadelago, age 18, names nearest relative in Italy as 'mother, Antonia Righotto' of Sesta Godano."
      }
    ],
    "researchLeads": [
      "Request Bartolomeo Cadelago's Jan 16, 1891 birth act directly from the Comune di Sesta Godano (post-1865 civil registers are not digitized on FamilySearch; Casarza Ligure and Borzonasca 1891 films were inspected and ruled out) to recover his father's given name and Antonia's parents."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "alberto-cadelago"
    ],
    "siblings": []
  },
  {
    "id": "giovanni-domenico-deri-sr",
    "name": "Giovanni Domenico Deri",
    "shortTitle": "Giovanni Dom. Deri",
    "maidenName": "",
    "nicknames": [],
    "role": "Paternal 5x Great-Grandfather",
    "generation": -7,
    "x": 3044,
    "y": 2340,
    "w": 255,
    "h": 138,
    "birthDate": "1767",
    "birthPlace": "Bagni San Giuliano, Pisa, Tuscany, Italy",
    "deathDate": "1837",
    "deathPlace": "Bagni San Giuliano, Pisa, Tuscany, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1767 – 1837 · Pisa, Tuscany",
    "cardPlace": "Bagni San Giuliano, Pisa, Italy",
    "cardDetail": "FS GVWH-5HZ · 13 Tuscan Civil Acts",
    "bio": "Earliest primary-verified patriarch of the Deri lineage in Bagni San Giuliano (modern San Giuliano Terme), Province of Pisa, Tuscany — also indexed as Ranieri Deri in Napoleonic-era records. Husband of Francesca Carubi and father of Sabatino Deri (b. 20 Nov 1809). Documented across 13 primary Tuscan civil acts.",
    "stories": [
      "The Deri surname is an ancient Tuscan patronymic centered in Pisa, Lucca, Florence, and Siena — here traced continuously through Napoleonic and Grand Duchy civil registers back to 1767."
    ],
    "sources": [
      {
        "label": "FamilySearch — Italia, Toscana, Stato Civile (GVWH-5HZ)",
        "detail": "13 primary Tuscan civil registrations including son Sabatino's 20 Nov 1809 birth (ARK XSZH-B6YR) and son Antonio Maria's 1814 birth/death (XSZH-Y8WV / XSJS-WV9R)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "francesca-carubi"
    ],
    "children": [
      "sabatino-deri"
    ],
    "siblings": []
  },
  {
    "id": "francesca-carubi",
    "name": "Francesca (Carubi) Deri",
    "shortTitle": "Francesca Carubi",
    "maidenName": "Carubi",
    "nicknames": [],
    "role": "Paternal 5x Great-Grandmother",
    "generation": -7,
    "x": 3360,
    "y": 2340,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1772",
    "birthPlace": "Bagni San Giuliano, Pisa, Tuscany, Italy",
    "deathDate": "March 4, 1814",
    "deathPlace": "Bagni San Giuliano, Pisa, Tuscany, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1772 – 1814 · Pisa, Tuscany",
    "cardPlace": "Bagni San Giuliano, Pisa, Italy",
    "cardDetail": "FS GV6M-964 · Mother of Sabatino",
    "bio": "Wife of Giovanni Domenico Deri (1767–1837) and mother of Sabatino Deri (1809–1859) in Bagni San Giuliano, Pisa, Tuscany. Died March 4, 1814 shortly after the birth of son Antonio Maria.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch — Italia, Toscana, Stato Civile (GV6M-964)",
        "detail": "5 attached primary Tuscan civil records documenting Francesca Carubi (c. 1772 – 4 Mar 1814)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "giovanni-domenico-deri-sr"
    ],
    "children": [
      "sabatino-deri"
    ],
    "siblings": []
  },
  {
    "id": "giuliano-moni",
    "name": "Giuliano Moni",
    "shortTitle": "Giuliano Moni",
    "maidenName": "",
    "nicknames": [],
    "role": "Paternal 5x Great-Grandfather",
    "generation": -7,
    "x": 3660,
    "y": 2340,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1774",
    "birthPlace": "Ponsacco, Pisa, Tuscany, Italy",
    "deathDate": "December 5, 1857",
    "deathPlace": "Sant'Andrea in Pescaiola, Pisa, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1774 – 1857 · Pisa, Tuscany",
    "cardPlace": "Ponsacco → Sant'Andrea, Pisa",
    "cardDetail": "FS G8W5-4CQ · 30 Tuscan Civil Acts",
    "bio": "Born circa 1774 in Ponsacco, Province of Pisa, Tuscany; married Rosa Puccini on January 29, 1812 at San Martino, Bagni San Giuliano; died December 5, 1857 at Sant'Andrea in Pescaiola. Verified across 30 primary Tuscan civil registrations including daughter Maria Luisa Liberata Moni's October 20, 1813 birth.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch — Italia, Toscana, Stato Civile (G8W5-4CQ)",
        "detail": "30 primary Tuscan civil acts including daughter Luisa Moni's 20 Oct 1813 birth (ARK XSZH-BXX2) and 1818/1825 siblings (6B4G-8KRP, 6B4G-FB28)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "rosa-puccini"
    ],
    "children": [
      "luisa-moni"
    ],
    "siblings": []
  },
  {
    "id": "rosa-puccini",
    "name": "Rosa (Puccini) Moni",
    "shortTitle": "Rosa Puccini",
    "maidenName": "Puccini",
    "nicknames": [],
    "role": "Paternal 5x Great-Grandmother",
    "generation": -7,
    "x": 3976,
    "y": 2340,
    "w": 255,
    "h": 138,
    "birthDate": "1787",
    "birthPlace": "Bagni San Giuliano, Pisa, Tuscany, Italy",
    "deathDate": "1847",
    "deathPlace": "Bagni San Giuliano, Pisa, Tuscany, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1787 – 1847 · Pisa, Tuscany",
    "cardPlace": "Bagni San Giuliano, Pisa, Italy",
    "cardDetail": "FS GV6M-SNM · m. 29 Jan 1812",
    "bio": "Born 1787 in Bagni San Giuliano, Pisa, Tuscany; married Giuliano Moni on January 29, 1812 at San Martino; mother of Luisa Moni (1813–1859). Died 1847 in Tuscany.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch — Italia, Toscana, Stato Civile (GV6M-SNM)",
        "detail": "Recorded as mother alongside Giuliano Moni on daughter Maria Luisa Liberata Moni's 20 Oct 1813 birth (ARK XSZH-BXX2)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "giuliano-moni"
    ],
    "children": [
      "luisa-moni"
    ],
    "siblings": []
  },
  {
    "id": "sabatino-deri",
    "name": "Sabatino Deri",
    "shortTitle": "Sabatino Deri",
    "maidenName": "",
    "nicknames": [],
    "role": "Paternal 4x Great-Grandfather",
    "generation": -6,
    "x": 3352,
    "y": 2700,
    "w": 255,
    "h": 138,
    "birthDate": "November 20, 1809",
    "birthPlace": "Bagni San Giuliano, Pisa, Tuscany, Italy",
    "deathDate": "1859",
    "deathPlace": "Bagni San Giuliano, Pisa, Tuscany, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1809 – 1859 · Pisa, Tuscany",
    "cardPlace": "Bagni San Giuliano & Pappiana, Pisa",
    "cardDetail": "FS GFBX-LC2 · m. 1836 · 12 Children",
    "bio": "Son of Giovanni Domenico Deri and Francesca Carubi, born November 20, 1809 in Bagni San Giuliano, Pisa, Tuscany. Married Luisa Moni on July 12, 1836 in Pappiana and fathered twelve children, including Giovanni Alessandro Deri (1844–1921). Backed by 37 primary Tuscan civil sources.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch & Antenati — Toscana Stato Civile (GFBX-LC2)",
        "detail": "20 Nov 1809 birth (ARK XSZH-B6Y5; Antenati an_ua36253842/wQdb4RY), 12 Jul 1836 Pappiana marriage, and 35 additional Tuscan civil acts."
      }
    ],
    "researchLeads": [],
    "parents": [
      "giovanni-domenico-deri-sr",
      "francesca-carubi"
    ],
    "spouses": [
      "luisa-moni"
    ],
    "children": [
      "giovanni-alessandro-deri"
    ],
    "siblings": []
  },
  {
    "id": "luisa-moni",
    "name": "Maria Luisa Liberata (Moni) Deri",
    "shortTitle": "Luisa Moni",
    "maidenName": "Moni",
    "nicknames": [],
    "role": "Paternal 4x Great-Grandmother",
    "generation": -6,
    "x": 3668,
    "y": 2700,
    "w": 255,
    "h": 138,
    "birthDate": "October 20, 1813",
    "birthPlace": "Pontasserchio, Bagni San Giuliano, Pisa, Italy",
    "deathDate": "July 22, 1859",
    "deathPlace": "San Martino a Ulmiano, Pisa, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1813 – 1859 · Pisa, Tuscany",
    "cardPlace": "Pontasserchio → Pappiana, Pisa",
    "cardDetail": "FS GFBF-F9D · 37 Tuscan Civil Acts",
    "bio": "Daughter of Giuliano Moni and Rosa Puccini, born October 20, 1813 in Pontasserchio, Pisa, Tuscany. Married Sabatino Deri on July 12, 1836 in Pappiana and bore twelve children before dying July 22, 1859 at San Martino a Ulmiano.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch — Toscana Stato Civile (GFBF-F9D)",
        "detail": "20 Oct 1813 birth (ARK XSZH-BXX2), 1836 marriage, 1859 death, and 34 children's Tuscan civil records."
      }
    ],
    "researchLeads": [],
    "parents": [
      "giuliano-moni",
      "rosa-puccini"
    ],
    "spouses": [
      "sabatino-deri"
    ],
    "children": [
      "giovanni-alessandro-deri"
    ],
    "siblings": []
  },
  {
    "id": "giovanni-alessandro-deri",
    "name": "Giovanni Alessandro Deri",
    "shortTitle": "Giovanni A. Deri",
    "maidenName": "",
    "nicknames": [],
    "role": "Paternal 3x Great-Grandfather",
    "generation": -5,
    "x": 3200,
    "y": 3080,
    "w": 255,
    "h": 138,
    "birthDate": "March 27, 1844",
    "birthPlace": "Bagni San Giuliano, Pisa, Tuscany, Italy",
    "deathDate": "January 26, 1921",
    "deathPlace": "Metato, Bagni San Giuliano, Pisa, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1844 – 1921 · Pisa, Tuscany",
    "cardPlace": "Bagni San Giuliano & Metato, Pisa",
    "cardDetail": "FS GVDB-W2K · m. 1870 · 8 Children",
    "bio": "Son of Sabatino Deri and Luisa Moni, born March 27, 1844 in Pisa province, Tuscany. Married Antonia Galligani on February 2, 1870 at Bagni San Giuliano and raised eight children — including California pioneer Giovanni Domenico Augusto Deri (1873–1952) and Aquilino Deri (1892–1938). Died January 26, 1921 in Metato.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch — Toscana Stato Civile (GVDB-W2K)",
        "detail": "27 Mar 1844 birth, 2 Feb 1870 Bagni San Giuliano marriage to Antonia Galligani, and 26 Jan 1921 Metato death."
      }
    ],
    "researchLeads": [],
    "parents": [
      "sabatino-deri",
      "luisa-moni"
    ],
    "spouses": [
      "antonia-galligani"
    ],
    "children": [
      "giovanni-domenico-deri"
    ],
    "siblings": []
  },
  {
    "id": "antonia-galligani",
    "name": "Antonia (Galligani) Deri",
    "shortTitle": "Antonia Galligani",
    "maidenName": "Galligani",
    "nicknames": [],
    "role": "Paternal 3x Great-Grandmother",
    "generation": -5,
    "x": 3518,
    "y": 3080,
    "w": 255,
    "h": 138,
    "birthDate": "1849",
    "birthPlace": "Bagni San Giuliano, Pisa, Tuscany, Italy",
    "deathDate": "Post-1892",
    "deathPlace": "Bagni San Giuliano, Pisa, Tuscany, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "b. 1849 · Pisa, Tuscany",
    "cardPlace": "Bagni San Giuliano, Pisa, Italy",
    "cardDetail": "FS GV6Z-TVR · m. 2 Feb 1870",
    "bio": "Born 1849 in Bagni San Giuliano, Pisa, Tuscany; married Giovanni Alessandro Deri on February 2, 1870; mother of eight children including Giovanni Domenico Augusto Deri.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch — Toscana Stato Civile (GV6Z-TVR)",
        "detail": "2 Feb 1870 Bagni San Giuliano marriage to Giovanni Alessandro Deri and children's birth registrations."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "giovanni-alessandro-deri"
    ],
    "children": [
      "giovanni-domenico-deri"
    ],
    "siblings": []
  },
  {
    "id": "leopoldo-del-corso",
    "name": "Leopoldo Del Corso",
    "shortTitle": "Leopoldo Del Corso",
    "maidenName": "",
    "nicknames": [],
    "role": "Paternal 3x Great-Grandfather",
    "generation": -5,
    "x": 3810,
    "y": 3080,
    "w": 250,
    "h": 138,
    "birthDate": "Mid-19th Century",
    "birthPlace": "Sant'Andrea in Pescaiola, Pisa, Italy",
    "deathDate": "Late 19th / Early 20th c.",
    "deathPlace": "Pisa, Tuscany, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1880 · Pisa, Tuscany",
    "cardPlace": "Sant'Andrea in Pescaiola, Pisa",
    "cardDetail": "FS GG9K-BS8 · Father of Luisa",
    "bio": "Father of Luisa Del Corso (c. 1880–1933) and maternal grandfather of Argene Ottorina 'Jennie' (Deri) Cadelago in Sant'Andrea in Pescaiola, Bagni San Giuliano, Pisa, Tuscany.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch — Toscana Stato Civile (GG9K-BS8)",
        "detail": "Recorded with wife Antonia Sbrana as parents of Luisa Del Corso in Sant'Andrea in Pescaiola, Pisa."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "antonia-sbrana"
    ],
    "children": [
      "luisa-del-corso"
    ],
    "siblings": []
  },
  {
    "id": "antonia-sbrana",
    "name": "Antonia (Sbrana) Del Corso",
    "shortTitle": "Antonia Sbrana",
    "maidenName": "Sbrana",
    "nicknames": [],
    "role": "Paternal 3x Great-Grandmother",
    "generation": -5,
    "x": 4122,
    "y": 3080,
    "w": 250,
    "h": 138,
    "birthDate": "Mid-19th Century",
    "birthPlace": "Pisa, Tuscany, Italy",
    "deathDate": "Late 19th / Early 20th c.",
    "deathPlace": "Pisa, Tuscany, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1880 · Pisa, Tuscany",
    "cardPlace": "Sant'Andrea in Pescaiola, Pisa",
    "cardDetail": "FS GG92-8C7 · Mother of Luisa",
    "bio": "Wife of Leopoldo Del Corso and mother of Luisa Del Corso in Sant'Andrea in Pescaiola, Pisa, Tuscany.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch — Toscana Stato Civile (GG92-8C7)",
        "detail": "Recorded alongside Leopoldo Del Corso as mother of Luisa Del Corso."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "leopoldo-del-corso"
    ],
    "children": [
      "luisa-del-corso"
    ],
    "siblings": []
  },
  {
    "id": "giovanni-domenico-deri",
    "name": "Giovanni Domenico Augusto Deri",
    "shortTitle": "Giovanni D. A. Deri",
    "maidenName": "",
    "nicknames": [],
    "role": "Paternal 2x Great-Grandfather",
    "generation": -4,
    "x": 3502,
    "y": 3540,
    "w": 260,
    "h": 140,
    "birthDate": "July 6, 1873",
    "birthPlace": "Sant'Andrea in Pescaiola, Pisa, Tuscany, Italy",
    "deathDate": "February 19, 1952 (Age 78)",
    "deathPlace": "Sacramento, Sacramento County, California",
    "occupations": [],
    "addresses": [
      "Sant'Andrea in Pescaiola, Pisa, Italy",
      "Brighton, Sacramento County, CA (1920–1950)"
    ],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1873 – 1952 · Pisa → Sacramento",
    "cardPlace": "Pisa, Italy → Brighton, Sacramento",
    "cardDetail": "FS GVGT-CX7 · Immig. 1906 & 1909",
    "bio": "Son of Giovanni Alessandro Deri and Antonia Galligani, born July 6, 1873 in Sant'Andrea in Pescaiola, Bagni San Giuliano, Pisa, Tuscany. Married Luisa Del Corso on October 3, 1897; emigrated to the United States in 1906 and 1909 and settled in Brighton, Sacramento County, California (1920–1950 censuses) — right where his daughter Argene 'Jennie' Deri married Alberto Cadelago in 1916! Died February 19, 1952, buried in Sacramento.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch Tree & California Censuses (GVGT-CX7)",
        "detail": "6 Jul 1873 Pisa birth, 3 Oct 1897 Sant'Andrea marriage, 1906/1909 arrivals, 1920–1950 Brighton/Sacramento censuses, and 19 Feb 1952 Sacramento death/burial."
      }
    ],
    "researchLeads": [],
    "parents": [
      "giovanni-alessandro-deri",
      "antonia-galligani"
    ],
    "spouses": [
      "luisa-del-corso"
    ],
    "children": [
      "jennie-deri"
    ],
    "siblings": []
  },
  {
    "id": "luisa-del-corso",
    "name": "Luisa (Del Corso) Deri",
    "shortTitle": "Luisa Del Corso",
    "maidenName": "Del Corso",
    "nicknames": [],
    "role": "Paternal 2x Great-Grandmother",
    "generation": -4,
    "x": 3824,
    "y": 3540,
    "w": 260,
    "h": 140,
    "birthDate": "c. 1880",
    "birthPlace": "Sant'Andrea in Pescaiola, Pisa, Tuscany, Italy",
    "deathDate": "January 21, 1933",
    "deathPlace": "Stockton, San Joaquin County, California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1880 – 1933 · Pisa → CA",
    "cardPlace": "Pisa, Italy → Sacramento/Stockton",
    "cardDetail": "FS GG92-DZ9 · Mother of Jennie Deri",
    "bio": "Daughter of Leopoldo Del Corso and Antonia Sbrana, born circa 1880 in Sant'Andrea in Pescaiola, Pisa, Tuscany. Married Giovanni Domenico Augusto Deri on October 3, 1897; mother of Argene Ottorina 'Jennie' Deri (b. 1898) and Renato Deri (1900–1903). Immigrated to California and died January 21, 1933 in Stockton, San Joaquin County.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch Tree & CA Vital Records (GG92-DZ9)",
        "detail": "3 Oct 1897 Sant'Andrea in Pescaiola marriage and 21 Jan 1933 Stockton, CA death."
      }
    ],
    "researchLeads": [],
    "parents": [
      "leopoldo-del-corso",
      "antonia-sbrana"
    ],
    "spouses": [
      "giovanni-domenico-deri"
    ],
    "children": [
      "jennie-deri"
    ],
    "siblings": []
  },
  {
    "id": "giovanni-granelli",
    "name": "Giovanni Granelli",
    "shortTitle": "Giovanni Granelli",
    "maidenName": "",
    "nicknames": [],
    "role": "Paternal 2x Great-Grandfather",
    "generation": -4,
    "x": 4181,
    "y": 3540,
    "w": 250,
    "h": 140,
    "birthDate": "Mid-19th Century",
    "birthPlace": "Bedonia, Parma, Emilia-Romagna, Italy",
    "deathDate": "20th Century",
    "deathPlace": "Parma, Emilia-Romagna, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-granelli",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1896 · Bedonia, Parma",
    "cardPlace": "Bedonia, Parma, Italy",
    "cardDetail": "Father of Giuseppe · 1925 NYC Act",
    "bio": "Father of San Francisco immigrant Giuseppe 'Joseph' Granelli (1896–1972) in Bedonia, Province of Parma, Emilia-Romagna, Italy. Explicitly named alongside wife Margherita Mazza on Giuseppe and Clementina Bonardi's July 19, 1925 Manhattan marriage registration.",
    "stories": [],
    "sources": [
      {
        "label": "New York City Marriage Index (19 Jul 1925)",
        "detail": "FS ARK 2478-388 (Manhattan, NYC): Giuseppe Granelli names parents Giovanni Granelli & Margherite Mazza, born Parma, Italy."
      }
    ],
    "researchLeads": [],
    "parents": [
      "house-granelli"
    ],
    "spouses": [
      "margherita-mazza"
    ],
    "children": [
      "giuseppe-granelli"
    ],
    "siblings": []
  },
  {
    "id": "margherita-mazza",
    "name": "Margherita (Mazza) Granelli",
    "shortTitle": "Margherita Mazza",
    "maidenName": "Mazza",
    "nicknames": [],
    "role": "Paternal 2x Great-Grandmother",
    "generation": -4,
    "x": 4493,
    "y": 3540,
    "w": 250,
    "h": 140,
    "birthDate": "Mid-19th Century",
    "birthPlace": "Parma, Emilia-Romagna, Italy",
    "deathDate": "20th Century",
    "deathPlace": "Parma, Emilia-Romagna, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-granelli",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1896 · Bedonia, Parma",
    "cardPlace": "Bedonia, Parma, Italy",
    "cardDetail": "Mother of Giuseppe · 1925 NYC Act",
    "bio": "Wife of Giovanni Granelli and mother of Giuseppe 'Joseph' Granelli (1896–1972) in Bedonia, Province of Parma, Emilia-Romagna, Italy.",
    "stories": [],
    "sources": [
      {
        "label": "New York City Marriage Index (19 Jul 1925)",
        "detail": "FS ARK 2478-388: Names Margherita ('Margherite') Mazza of Parma as mother of Giuseppe Granelli."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "giovanni-granelli"
    ],
    "children": [
      "giuseppe-granelli"
    ],
    "siblings": []
  },
  {
    "id": "angelo-bonardi",
    "name": "Angelo Bonardi",
    "shortTitle": "Angelo Bonardi",
    "maidenName": "",
    "nicknames": [],
    "role": "Paternal 2x Great-Grandfather",
    "generation": -4,
    "x": 4787,
    "y": 3540,
    "w": 250,
    "h": 140,
    "birthDate": "Mid-19th Century",
    "birthPlace": "Bedonia, Parma, Emilia-Romagna, Italy",
    "deathDate": "20th Century",
    "deathPlace": "Italy / United States",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-granelli",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1899 – 1920 · Bedonia",
    "cardPlace": "Bedonia, Parma → Ellis Island 1920",
    "cardDetail": "FS PQW3-ZRF · Father of Clementina",
    "bio": "Father of Clementina Albina Bonardi (1904–1999), Delcisa (Bonardi) Chiesa (1899–1966), and Maria Bonardi in Bedonia, Parma, Italy. Sailed aboard the Giuseppe Verdi from Genoa, arriving at Ellis Island on February 14, 1920 with daughters Clementina and Maria.",
    "stories": [],
    "sources": [
      {
        "label": "Ellis Island Manifest (14 Feb 1920) & NYC Marriage (1925)",
        "detail": "FS ARK J6CM-84F (Giuseppe Verdi), 1925 Manhattan marriage (2478-388), and FamilySearch Tree PQW3-ZRF."
      }
    ],
    "researchLeads": [],
    "parents": [
      "house-bonardi"
    ],
    "spouses": [
      "francesca-ponzini"
    ],
    "children": [
      "albina-bonardi",
      "delcisa-bonardi"
    ],
    "siblings": []
  },
  {
    "id": "francesca-ponzini",
    "name": "Francesca (Ponzini) Bonardi",
    "shortTitle": "Francesca Ponzini",
    "maidenName": "Ponzini",
    "nicknames": [],
    "role": "Paternal 2x Great-Grandmother",
    "generation": -4,
    "x": 5099,
    "y": 3540,
    "w": 250,
    "h": 140,
    "birthDate": "Mid-19th Century",
    "birthPlace": "Bedonia, Parma, Emilia-Romagna, Italy",
    "deathDate": "20th Century",
    "deathPlace": "Parma, Emilia-Romagna, Italy",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-granelli",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1899 – 1904 · Bedonia",
    "cardPlace": "Bedonia, Parma, Italy",
    "cardDetail": "FS PQW3-CQ6 · Mother of Clementina",
    "bio": "Wife of Angelo Bonardi and mother of Clementina Albina Bonardi (1904–1999) and Delcisa (Bonardi) Chiesa (1899–1966) in Bedonia, Parma. Recorded as Francesca Ponzini on Clementina's Social Security NUMIDENT file (and Ponzissi on her 1925 NYC marriage).",
    "stories": [],
    "sources": [
      {
        "label": "U.S. Social Security NUMIDENT & 1925 NYC Marriage",
        "detail": "FS ARK 6K4H-QSB9 (Clementina Granelli NUMIDENT naming mother Francesca Ponzini), 2478-388, and FS Tree PQW3-CQ6."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "angelo-bonardi"
    ],
    "children": [
      "albina-bonardi",
      "delcisa-bonardi"
    ],
    "siblings": []
  },
  {
    "id": "delcisa-bonardi",
    "name": "Delcisa (Bonardi) Chiesa",
    "shortTitle": "Delcisa Bonardi",
    "maidenName": "Bonardi",
    "nicknames": [],
    "role": "Paternal Great-Great-Aunt (Bedonia → CA)",
    "generation": -3,
    "x": 4964,
    "y": 4060,
    "w": 240,
    "h": 138,
    "birthDate": "August 1, 1899",
    "birthPlace": "Bedonia, Parma, Emilia-Romagna, Italy",
    "deathDate": "August 21, 1966 (Age 67)",
    "deathPlace": "San Mateo County, California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-granelli",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1899 – 1966 · Bedonia → CA",
    "cardPlace": "Bedonia, Parma → San Mateo, CA",
    "cardDetail": "FS G2PD-CLB · m. Giovanni Chiesa",
    "bio": "Elder sister of Clementina Albina (Bonardi) Granelli, born August 1, 1899 in Bedonia, Parma to Angelo Bonardi and Francesca Ponzini. Married Giovanni Chiesa on August 3, 1919 in New York City (connecting directly to the Bedonia Chiesa family tree on Geneanet) and later settled in San Mateo County, California, dying August 21, 1966.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch Tree & NYC Marriage (G2PD-CLB)",
        "detail": "Confirms 1 Aug 1899 Bedonia birth, 3 Aug 1919 NYC marriage to Giovanni Chiesa (G256-1JX), and 21 Aug 1966 San Mateo death."
      }
    ],
    "researchLeads": [],
    "parents": [
      "angelo-bonardi",
      "francesca-ponzini"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "albina-bonardi"
    ]
  },
  {
    "id": "clara-cadelago",
    "name": "Clara Lola (Cadelago) Ridella Colgan",
    "shortTitle": "Clara L. Cadelago",
    "maidenName": "Cadelago",
    "nicknames": [
      "Clara Ridella",
      "Clara Colgan"
    ],
    "role": "Paternal Great-Aunt · WWII WAC Veteran",
    "generation": -2,
    "x": 3377,
    "y": 4580,
    "w": 250,
    "h": 138,
    "birthDate": "June 26, 1918",
    "birthPlace": "Sacramento, Sacramento County, California",
    "deathDate": "December 8, 2005 (Age 87)",
    "deathPlace": "Lodi, San Joaquin County, California",
    "occupations": [
      "Private, U.S. Women's Army Corps (WWII, 1944)",
      "Telephone Operator"
    ],
    "addresses": [
      "Perkins / Brighton, Sacramento Co. (1920)",
      "930 Texas St, San Francisco (1930)",
      "Yakima, WA (1946–1950)",
      "Lodi, San Joaquin Co., CA"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1918 – 2005 · WWII WAC",
    "cardPlace": "Sacramento → SF → Yakima → Lodi",
    "cardDetail": "WWII Women's Army Corps · Lodi, CA",
    "bio": "Second daughter of Alberto B. Cadelago and Argene 'Jennie' Deri, born June 26, 1918 in Sacramento, California. Married Frank Julio Ridella (1915–1944) on October 23, 1937 in San Francisco; widowed during WWII, she enlisted on September 18, 1944 in the Women's Army Corps (WAC, Serial #A-905762). On August 26, 1946 she married Walter Charles Colgan (1918–1992) in Yakima, Washington, raising sons Keith and Kenneth Colgan and working as a telephone operator. Buried at Cherokee Memorial Park, Lodi, CA.",
    "stories": [
      "WWII Women's Army Corps Veteran: Widowed at age 26 in 1944, Clara stepped forward to enlist in the U.S. Women's Army Corps in San Francisco — serving alongside her brother Ernest (U.S. Navy recon photographer) during World War II."
    ],
    "sources": [
      {
        "label": "WWII Army Enlistment Records (18 Sep 1944)",
        "detail": "FS ARK K8L4-6SD: Clara L. Ridella, widow, enlisted San Francisco, Private, Women's Army Corps, Serial #A-905762."
      },
      {
        "label": "1920–1950 Censuses, Marriages & 2005 Obituary",
        "detail": "1920 Brighton (MHW3-8VT), 1937 SF m. Frank Ridella (QL4Y-54KX), 1946 Yakima m. Walter Colgan (QP9S-RNZY), 1950 Yakima (6X1Z-QSGG), SSDI (V3RD-CZJ), Lodi News-Sentinel obit 12 Dec 2005 (QK25-C83D), Cherokee Memorial Park (K767-873)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "alberto-cadelago",
      "jennie-deri"
    ],
    "spouses": [],
    "children": [
      "ken-colgan"
    ],
    "siblings": [
      "virginia-cadelago",
      "ernest-cadelago",
      "harry-a-cadelago",
      "angelo-cadelago"
    ]
  },
  {
    "id": "ken-colgan",
    "name": "Kenneth J. \"Ken\" Colgan",
    "shortTitle": "Ken Colgan",
    "maidenName": "",
    "nicknames": [],
    "role": "Paternal First Cousin Once Removed",
    "generation": -1,
    "x": 3557,
    "y": 5100,
    "w": 235,
    "h": 138,
    "birthDate": "c. 1949/1950",
    "birthPlace": "Yakima, Yakima County, Washington",
    "deathDate": "September 29, 2019",
    "deathPlace": "Chico, Butte County, California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "c. 1949 – 2019 · WA → Chico",
    "cardPlace": "Yakima, WA → Chico, CA",
    "cardDetail": "Son of Walter & Clara Colgan",
    "bio": "Younger son of Walter Charles Colgan and Clara Lola (Cadelago) Colgan (brother of Keith C. Colgan), enumerated as an infant in the April 1950 Yakima, Washington census. Settled in Northern California and passed away September 29, 2019 in Chico, Butte County, survived by his wife Vicky, brother Keith, and four children.",
    "stories": [],
    "sources": [
      {
        "label": "1950 U.S. Census & Chico Obituary",
        "detail": "1950 Yakima, WA (FS ARK 6X1Z-QSGG, age <1) and Chico obituary (FS ARK XMP7-HK1R, d. 29 Sep 2019)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "clara-cadelago"
    ],
    "spouses": [],
    "children": [],
    "siblings": []
  },
  {
    "id": "nathan-ewing",
    "name": "Nathan Ewing",
    "shortTitle": "Nathan Ewing",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandfather",
    "generation": -6,
    "x": 5144,
    "y": 2700,
    "w": 255,
    "h": 138,
    "birthDate": "Late 18th Century (pre-1802 est.)",
    "birthPlace": "Virginia / Ireland (unverified)",
    "deathDate": "19th Century",
    "deathPlace": "Virginia / Western Frontier",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1822 · Virginia",
    "cardPlace": "Virginia (Father of Jonathan)",
    "cardDetail": "FS M4XL-DLG · 1912 Death Register",
    "bio": "Father of western pioneer Jonathan Nathan 'John' Ewing (1822–1912), proven directly from Jonathan's October 1912 Lake County, California Death Register (informant daughter Nancy Ellen Ewing Kastner named father 'Nathan', mother unknown). Family censuses conflict on his birthplace (West Virginia vs. Ireland), awaiting Virginia county records.",
    "stories": [],
    "sources": [
      {
        "label": "California Deaths & Burials (5 Oct 1912)",
        "detail": "FS ARK HKS1-3B3Z / HKS1-3BW2 & original death register image 939V-MN52-T (Lake Co., CA): Names 'Nathan' as father of Jonathan Nathan Ewing (b. 22 Feb 1822, Virginia)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [],
    "children": [
      "jonathan-nathan-ewing"
    ],
    "siblings": []
  },
  {
    "id": "james-phillips-iii",
    "name": "James Phillips III",
    "shortTitle": "James Phillips III",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 3x Great-Grandfather",
    "generation": -5,
    "x": 5996,
    "y": 3080,
    "w": 255,
    "h": 140,
    "birthDate": "1795",
    "birthPlace": "Ohio",
    "deathDate": "1855",
    "deathPlace": "Polk County, Iowa",
    "occupations": [],
    "addresses": [
      "Hamilton County, Ohio (1821–1835)",
      "Polk City, Polk County, Iowa (1850 Census)"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1795 – 1855 · OH → Iowa",
    "cardPlace": "Hamilton Co., OH → Polk City, IA",
    "cardDetail": "FS LH3B-DQC · m. 1821 · Father of Luther",
    "bio": "Verified father of Upper Lake pioneer Luther Rose Phillips! Born 1795 in Ohio, James Phillips III married Elizabeth Craig 'Eliza' Douglass on January 11, 1821 in Hamilton County, Ohio, and migrated west to Polk City, Polk County, Iowa by 1850 — where the federal census enumerates James (51, OH), Eliza (49, VA), and children William (21), Charlotte (18), Luther R. (15), and America (9). Earlier legacy links above James lack primary proof and are intentionally omitted.",
    "stories": [],
    "sources": [
      {
        "label": "1821 Hamilton County, Ohio Marriage & 1850 Polk City, IA Census",
        "detail": "11 Jan 1821 Hamilton Co., OH marriage (FS ARK XD2H-B6T / XDNL-TXM) and 1850 Polk City, Polk Co., IA Census (MZ4N-XKM / MZ4N-XK7) listing Luther R. Phillips (age 15, b. OH) in household."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "eliza-douglass"
    ],
    "children": [
      "luther-rose-phillips"
    ],
    "siblings": []
  },
  {
    "id": "eliza-douglass",
    "name": "Elizabeth Craig \"Eliza\" (Douglass) Phillips",
    "shortTitle": "Eliza Douglass",
    "maidenName": "Douglass",
    "nicknames": [
      "Eliza Phillips"
    ],
    "role": "Maternal 3x Great-Grandmother",
    "generation": -5,
    "x": 6314,
    "y": 3080,
    "w": 255,
    "h": 140,
    "birthDate": "1801",
    "birthPlace": "Virginia",
    "deathDate": "1855",
    "deathPlace": "Polk County, Iowa / California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1801 – 1855 · VA → OH → IA",
    "cardPlace": "Virginia → Hamilton Co. → Polk, IA",
    "cardDetail": "FS LH3B-DQW · m. 11 Jan 1821 OH",
    "bio": "Born 1801 in Virginia; married James Phillips III on January 11, 1821 in Hamilton County, Ohio; mother of Luther Rose Phillips, William Milton Phillips (1852 California pioneer), James Phillips (father of Schuyler Douglas Phillips), and America (Phillips) Mendenhall (1837–1921, bur. Upper Lake). Note: Legacy Ancestral File links above Eliza lack primary documentation and are excluded.",
    "stories": [],
    "sources": [
      {
        "label": "1821 Hamilton Co., OH Marriage & 1850 Polk City Census",
        "detail": "FS ARK XD2H-B6T (1821 marriage), MZ4N-XKM (1850 census), son William Milton's 1852 CA Pioneer Index (QPVJ-GQS6), and daughter America Mendenhall's 1921 CA death (HK39-4YN2)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "james-phillips-iii"
    ],
    "children": [
      "luther-rose-phillips"
    ],
    "siblings": []
  },
  {
    "id": "carl-mueller",
    "name": "Carl Mueller",
    "shortTitle": "Carl Mueller",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandfather",
    "generation": -6,
    "x": 6646,
    "y": 2700,
    "w": 245,
    "h": 138,
    "birthDate": "c. 1815",
    "birthPlace": "Prussia, Germany",
    "deathDate": "Post-1880",
    "deathPlace": "Milwaukee, Wisconsin (est.)",
    "occupations": [],
    "addresses": [
      "Prussia, Germany",
      "Milwaukee, Milwaukee County, Wisconsin (1880 Census)"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1815 – post-1880 · Prussia",
    "cardPlace": "Prussia → Milwaukee, Wisconsin",
    "cardDetail": "FS L6SM-JB9 · 1880 Milwaukee Census",
    "bio": "Prussian-born patriarch of the Mueller line, enumerated at age 65 alongside his wife Henrietta (75) right inside son Wilhelm Mueller's household in the 1880 Milwaukee, Wisconsin U.S. Census — providing primary three-generation proof connecting Carl & Henrietta Mueller directly to granddaughter Mathilde Mueller (age 12, b. Prussia).",
    "stories": [],
    "sources": [
      {
        "label": "1880 U.S. Census — Milwaukee, Wisconsin",
        "detail": "FS ARK MNHW-71H (L6SM-JB9): Enumerates Carl Mueller (65, Prussia) and Henrietta Mueller (75, Prussia) in household of Wiliam & Wilhelmine Mueller with daughter Matilde (12, Prussia)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "henrietta-mueller"
    ],
    "children": [
      "wilhelm-mueller"
    ],
    "siblings": []
  },
  {
    "id": "henrietta-mueller",
    "name": "Henrietta (—) Mueller",
    "shortTitle": "Henrietta Mueller",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandmother",
    "generation": -6,
    "x": 6952,
    "y": 2700,
    "w": 245,
    "h": 138,
    "birthDate": "c. 1805",
    "birthPlace": "Prussia, Germany",
    "deathDate": "Post-1880",
    "deathPlace": "Milwaukee, Wisconsin (est.)",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1805 – post-1880 · Prussia",
    "cardPlace": "Prussia → Milwaukee, Wisconsin",
    "cardDetail": "FS L6SM-JBB · 1880 Milwaukee Census",
    "bio": "Prussian-born wife of Carl Mueller and paternal grandmother of Mathilde (Mueller) Atkinson, enumerated at age 75 in the 1880 Milwaukee, Wisconsin U.S. Census.",
    "stories": [],
    "sources": [
      {
        "label": "1880 U.S. Census — Milwaukee, Wisconsin",
        "detail": "FS ARK MNHW-71H (L6SM-JBB): Lists Henrietta Mueller (age 75, b. Prussia) with husband Carl (65) and son Wilhelm's family."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "carl-mueller"
    ],
    "children": [
      "wilhelm-mueller"
    ],
    "siblings": []
  },
  {
    "id": "johann-peter-ackermann",
    "name": "Johann Peter Ackermann",
    "shortTitle": "Johann P. Ackermann",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandfather",
    "generation": -6,
    "x": 7242,
    "y": 2700,
    "w": 250,
    "h": 138,
    "birthDate": "Early 19th Century",
    "birthPlace": "Lüttringhausen, Lennep, Rhein, Prussia",
    "deathDate": "19th Century",
    "deathPlace": "Rheinland, Prussia",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "fl. 1832 · Rhineland, Prussia",
    "cardPlace": "Lüttringhausen, Lennep, Prussia",
    "cardDetail": "FS KH62-29X · 1832 Baptism Record",
    "bio": "Named with wife Wilhelmina Heueser in the June 25, 1832 Evangelical baptism of Wilhelmine Ackermann (born June 16, 1832) at Lüttringhausen, Lennep, Rhineland, Prussia. (Archival note: FamilySearch Tree also attaches an 1868 Homburg, Bayern marriage for a Louise Friederike Ackermann; preserved with secondary confidence pending Prussian emigration reconciliation.)",
    "stories": [],
    "sources": [
      {
        "label": "Germany Births & Baptisms (25 Jun 1832)",
        "detail": "FS ARK NT37-Y4D (KH62-29X): Baptism of Wilhelmine Ackermann (b. 16 Jun 1832, Lüttringhausen, Lennep, Rhein, Prussia), parents Johann Peter Ackermann & Wilhelmina Heueser."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "wilhelmina-heueser"
    ],
    "children": [
      "wilhelmine-ackermann"
    ],
    "siblings": []
  },
  {
    "id": "wilhelmina-heueser",
    "name": "Wilhelmina (Heueser) Ackermann",
    "shortTitle": "Wilhelmina Heueser",
    "maidenName": "Heueser",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandmother",
    "generation": -6,
    "x": 7554,
    "y": 2700,
    "w": 250,
    "h": 138,
    "birthDate": "Early 19th Century",
    "birthPlace": "Lüttringhausen, Lennep, Rhein, Prussia",
    "deathDate": "19th Century",
    "deathPlace": "Rheinland, Prussia",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "fl. 1832 · Rhineland, Prussia",
    "cardPlace": "Lüttringhausen, Lennep, Prussia",
    "cardDetail": "FS K8F8-VH2 · 1832 Baptism Record",
    "bio": "Wife of Johann Peter Ackermann and mother of Wilhelmine Ackermann (b. June 16, 1832, Lüttringhausen, Lennep, Rhineland, Prussia).",
    "stories": [],
    "sources": [
      {
        "label": "Germany Births & Baptisms (25 Jun 1832)",
        "detail": "FS ARK NT37-Y4D (K8F8-VH2): Names mother Wilhelmina Heueser on 1832 Lüttringhausen baptism."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "johann-peter-ackermann"
    ],
    "children": [
      "wilhelmine-ackermann"
    ],
    "siblings": []
  },
  {
    "id": "wilhelm-mueller",
    "name": "Wilhelm \"William\" Mueller",
    "shortTitle": "Wilhelm Mueller",
    "maidenName": "",
    "nicknames": [
      "William Mueller"
    ],
    "role": "Maternal 3x Great-Grandfather",
    "generation": -5,
    "x": 6940,
    "y": 3080,
    "w": 255,
    "h": 140,
    "birthDate": "c. 1833",
    "birthPlace": "Prussia, Germany",
    "deathDate": "Post-1880",
    "deathPlace": "Milwaukee, WI / Chicago, IL (est.)",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1833 – post-1880 · Prussia",
    "cardPlace": "Prussia → Milwaukee, Wisconsin",
    "cardDetail": "FS L6SM-6T7 · Father of Mathilde",
    "bio": "Son of Carl and Henrietta Mueller, born circa 1833 in Prussia, Germany. Immigrated to the Midwest and headed a three-generation Prussian household in Milwaukee, Wisconsin in 1880 with wife Wilhelmine (Ackermann), daughter Mathilde (age 12, later wife of Edwin Victor Atkinson), and his parents Carl & Henrietta. Also confirmed as 'William Mueller' on Mathilde's Social Security NUMIDENT file.",
    "stories": [],
    "sources": [
      {
        "label": "1880 Milwaukee Census & Mathilde NUMIDENT",
        "detail": "1880 Milwaukee, WI (FS ARK MNHW-71H, age 47, Prussia) and daughter Mathilde Campbell's NUMIDENT (6K49-NKLC) naming William Mueller & Louisa Ackerman."
      }
    ],
    "researchLeads": [],
    "parents": [
      "carl-mueller",
      "henrietta-mueller"
    ],
    "spouses": [
      "wilhelmine-ackermann"
    ],
    "children": [
      "mathilde-mueller"
    ],
    "siblings": []
  },
  {
    "id": "wilhelmine-ackermann",
    "name": "Wilhelmine \"Louisa\" (Ackermann) Mueller",
    "shortTitle": "Wilhelmine Ackermann",
    "maidenName": "Ackermann",
    "nicknames": [
      "Louisa Ackerman"
    ],
    "role": "Maternal 3x Great-Grandmother",
    "generation": -5,
    "x": 7257,
    "y": 3080,
    "w": 255,
    "h": 140,
    "birthDate": "June 16, 1832 (bap. June 25, 1832)",
    "birthPlace": "Lüttringhausen, Lennep, Rhein, Prussia",
    "deathDate": "March 15, 1895 (Age 62)",
    "deathPlace": "Chicago, Cook County, Illinois",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1832 – 1895 · Prussia → IL",
    "cardPlace": "Prussia → Milwaukee → Chicago, IL",
    "cardDetail": "FS L6SM-XZW · Oak Woods Cemetery",
    "bio": "Prussian-born wife of Wilhelm Mueller and mother of Mathilde (Mueller) Atkinson. Enumerated at age 47 (b. Prussia) in the 1880 Milwaukee census; died March 15, 1895 in Cook County, Illinois and buried at Oak Woods Cemetery in Chicago. Mathilde's 1958 California Death Index confirms mother's maiden surname Ackerman (and her NUMIDENT gives 'Lousia Ackerman').",
    "stories": [],
    "sources": [
      {
        "label": "1880 Milwaukee Census, 1895 Cook Co. Death & 1958 CA Death",
        "detail": "1880 Milwaukee (MNHW-71H), 15 Mar 1895 Cook Co., IL death & Oak Woods Cemetery (N7KM-N31 / QGN8-GK8Q), and Mathilde's CA Death Index (VPN9-D1K) & NUMIDENT (6K49-NKLC)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "johann-peter-ackermann",
      "wilhelmina-heueser"
    ],
    "spouses": [
      "wilhelm-mueller"
    ],
    "children": [
      "mathilde-mueller"
    ],
    "siblings": []
  },
  {
    "id": "elmer-phillips",
    "name": "Elmer R. Phillips",
    "shortTitle": "Elmer R. Phillips",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal Half-Great-Uncle",
    "generation": -2,
    "x": 6150,
    "y": 4580,
    "w": 235,
    "h": 138,
    "birthDate": "c. 1908–1909",
    "birthPlace": "Lake County, California",
    "deathDate": "20th Century",
    "deathPlace": "California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "b. c. 1908 · Lake Co., CA",
    "cardPlace": "Bachelor Valley, Lake County, CA",
    "cardDetail": "Half-brother of Robert J. Phillips",
    "bio": "Eldest son of Walter Leonidas Phillips and Ida May Kleebauer, half-brother of Robert James Phillips. Enumerated in Bachelor Valley, Lake County, California at age 1 (1910 Census) and age 11 (1920 Census).",
    "stories": [],
    "sources": [
      {
        "label": "1910 & 1920 U.S. Censuses — Bachelor Valley, Lake Co., CA",
        "detail": "FS ARKs MVKB-VMG (1910, age 1) and MHQ3-5VM (1920, age 11) in household of Walter L. & Ida May Phillips."
      }
    ],
    "researchLeads": [],
    "parents": [
      "walter-leonidas-phillips"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "ruby-alice-phillips",
      "loren-phillips",
      "robert-james-phillips"
    ]
  },
  {
    "id": "loren-phillips",
    "name": "Loren Douglas Phillips",
    "shortTitle": "Loren D. Phillips",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal Half-Great-Uncle",
    "generation": -2,
    "x": 6682,
    "y": 4580,
    "w": 235,
    "h": 138,
    "birthDate": "August 25, 1916",
    "birthPlace": "Lake County, California",
    "deathDate": "September 19, 1989 (Age 73)",
    "deathPlace": "California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1916 – 1989 · Lake Co., CA",
    "cardPlace": "Bachelor Valley, Lake County, CA",
    "cardDetail": "Half-brother of Robert J. Phillips",
    "bio": "Son of Walter Leonidas Phillips and Ida May Kleebauer (half-brother of Robert James Phillips), born August 25, 1916 in California and enumerated at age 3 in the 1920 Bachelor Valley census. Died September 19, 1989.",
    "stories": [],
    "sources": [
      {
        "label": "CA Birth Index, 1920 Census & Social Security NUMIDENT",
        "detail": "Birth (FS ARK 4VLP-9NT2), 1920 Lake Co. Census (MHQ3-5VM), and NUMIDENT death 19 Sep 1989 (6K4Q-W1TR)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "walter-leonidas-phillips"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "elmer-phillips",
      "ruby-alice-phillips",
      "robert-james-phillips"
    ]
  },
  {
    "id": "charles-tyson-phillips",
    "name": "Charles Tyson Phillips",
    "shortTitle": "Charles T. Phillips",
    "maidenName": "",
    "nicknames": [
      "Tyson Phillips"
    ],
    "role": "Maternal Uncle",
    "generation": -1,
    "x": 6371,
    "y": 5100,
    "w": 235,
    "h": 138,
    "birthDate": "January 29, 1947",
    "birthPlace": "Solano County (Vallejo), California",
    "deathDate": "March 25, 2022 (Age 75)",
    "deathPlace": "Los Angeles, CA (bur. Forest Lawn, Glendale)",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1947 – 2022 · Vallejo → LA",
    "cardPlace": "Vallejo → Napa → Los Angeles, CA",
    "cardDetail": "FS PHDW-XX1 · m. Elia Phillips",
    "bio": "Eldest child of Robert James Phillips and Sadie 'Paddy' Wilks, born January 29, 1947 in Vallejo, Solano County, California (carrying the middle name 'Tyson' from his great-aunt Alice Emma Phillips Tyson, 1874–1965). Married (1) Kathleen Ann Bates on May 14, 1970 in Carson City, NV (div. Dec 1971 Napa, no children) and married (2) Elia Phillips (named alongside him in his father's 2011 and sister Margery's 2012 Napa obituaries). Resided in San Pedro and Los Angeles; passed away March 25, 2022 and rests at Forest Lawn Memorial Park, Glendale (Sunset Grove, Lot 175, Space 2 — headstone reads 'Beloved Husband and Father').",
    "stories": [],
    "sources": [
      {
        "label": "CA Birth, 1950 Census, Obituaries & Forest Lawn Glendale",
        "detail": "CA Birth (V27Y-4GD), 1950 Vallejo (6XL1-RN2L), 1970 NV m. / 1971 CA div. Kathleen Bates (VVPG-N16 / VPB7-W3T), 2011/2012 NVR obits naming wife Elia (QK2L-VMWN / QKR9-4PTK), Find a Grave #247629168 (6VRF-VFT8), FS Tree PHDW-XX1."
      }
    ],
    "researchLeads": [
      "Headstone at Forest Lawn Glendale reads 'Beloved Husband and Father'; surviving children's names are not indexed in public 1985–2022 CA records and await family confirmation."
    ],
    "parents": [
      "robert-james-phillips",
      "sadie-paddy-wilks"
    ],
    "spouses": [
      "elia-phillips"
    ],
    "children": [],
    "siblings": [
      "margery-phillips-cadelago",
      "rob-phillips",
      "john-alexander-phillips",
      "gwenda-phillips-mcquilkin"
    ]
  },
  {
    "id": "elia-phillips",
    "name": "Elia Phillips",
    "shortTitle": "Elia Phillips",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal Aunt (by Marriage)",
    "generation": -1,
    "x": 6652,
    "y": 5100,
    "w": 220,
    "h": 138,
    "birthDate": "Mid-20th Century",
    "birthPlace": "California (est.)",
    "deathDate": "Living / Unrecorded",
    "deathPlace": "Los Angeles Area, California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Los Angeles, CA · Spouse",
    "cardPlace": "Los Angeles, California",
    "cardDetail": "Wife of Charles Tyson Phillips",
    "bio": "Wife of maternal uncle Charles Tyson Phillips (1947–2022), explicitly named alongside Charles Tyson in both Robert James Phillips's June 2011 Napa Valley Register obituary and Margery Vesta Cadelago's August 2012 obituary.",
    "stories": [],
    "sources": [
      {
        "label": "Napa Valley Register Obituaries (2011 & 2012)",
        "detail": "FS ARKs QK2L-VMWN (28 Jun 2011, child-in-law Elia Phillips) and QKR9-4PTK / QKR9-41DR (30 Aug 2012, paired with Charles Tyson Phillips)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "charles-tyson-phillips"
    ],
    "children": [],
    "siblings": []
  },
  {
    "id": "rob-phillips",
    "name": "Robert Arthur \"Rob\" Phillips",
    "shortTitle": "Rob Phillips",
    "maidenName": "",
    "nicknames": [
      "Rob"
    ],
    "role": "Maternal Uncle",
    "generation": -1,
    "x": 6913,
    "y": 5100,
    "w": 230,
    "h": 138,
    "birthDate": "Mid-20th Century",
    "birthPlace": "Napa County, California",
    "deathDate": "Living",
    "deathPlace": "Northern California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Napa Co., CA · Living",
    "cardPlace": "Napa → Northern California",
    "cardDetail": "Brother of Margery · Father of 2",
    "bio": "Son of Robert James Phillips and Sadie 'Paddy' Wilks, born in Napa County, California and named in Sadie's 1956 naturalization petition and the 1982, 2011, and 2012 Napa obituaries. Married Deborah J. Adkison in Napa County in 1974 (mother of children Michael Thomas and Kelly Marie Phillips); his wife is named as Joy Phillips in the 2011 and 2012 family obituaries. Exact living birth dates and addresses are withheld for privacy.",
    "stories": [],
    "sources": [
      {
        "label": "CA Birth & Marriage Indexes + Napa Obituaries",
        "detail": "CA Birth (V2T7-GD6), 1974 Napa m. Deborah J. Adkison (V628-84X), 1956 Nat. Petition (Q2S5-Y4RM), and 1982/2011/2012 Napa obituaries naming Joy Phillips (QK2L-VMWN / QKR9-4PTK)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "robert-james-phillips",
      "sadie-paddy-wilks"
    ],
    "spouses": [
      "joy-phillips"
    ],
    "children": [
      "michael-thomas-phillips",
      "kelly-marie-phillips"
    ],
    "siblings": [
      "charles-tyson-phillips",
      "margery-phillips-cadelago",
      "john-alexander-phillips",
      "gwenda-phillips-mcquilkin"
    ]
  },
  {
    "id": "joy-phillips",
    "name": "Joy Phillips",
    "shortTitle": "Joy Phillips",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal Aunt (by Marriage)",
    "generation": -1,
    "x": 7192,
    "y": 5100,
    "w": 220,
    "h": 138,
    "birthDate": "Mid-20th Century",
    "birthPlace": "California (est.)",
    "deathDate": "Living",
    "deathPlace": "Northern California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Northern CA · Living",
    "cardPlace": "Northern California",
    "cardDetail": "Wife of Rob Phillips · 2011–12 Obits",
    "bio": "Wife of maternal uncle Robert Arthur 'Rob' Phillips, explicitly named as daughter-in-law / sister-in-law Joy Phillips in both Robert James Phillips's 2011 Napa Valley Register obituary and Margery Vesta Cadelago's 2012 obituary. (Archival note: Rob's 1974 Napa marriage record names Deborah J. Adkison, mother of Michael Thomas and Kelly Marie; whether Joy is a later wife or nickname awaits family clarification.)",
    "stories": [],
    "sources": [
      {
        "label": "Napa Valley Register Obituaries (2011 & 2012)",
        "detail": "FS ARKs QK2L-VMWN (2011) and QKR9-4PTK (2012) naming Joy Phillips."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "rob-phillips"
    ],
    "children": [],
    "siblings": []
  },
  {
    "id": "john-alexander-phillips",
    "name": "John Alexander Phillips",
    "shortTitle": "John A. Phillips",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal Uncle",
    "generation": -1,
    "x": 7456,
    "y": 5100,
    "w": 235,
    "h": 138,
    "birthDate": "Mid-20th Century",
    "birthPlace": "Napa County, California",
    "deathDate": "Living",
    "deathPlace": "Vacaville, Solano County, California",
    "occupations": [
      "Music Teacher (Retired)",
      "Musician, Vallejo Symphony Orchestra"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Napa → Vacaville · Living",
    "cardPlace": "Napa → Castro Valley → Vacaville",
    "cardDetail": "Music Teacher · Vallejo Symphony",
    "bio": "Son of Robert James Phillips and Sadie 'Paddy' Wilks, born in Napa County, California. Married Patty A. Kilpatrick in Monterey County in 1978, raising children Kevin James and Erin Elizabeth Phillips. A retired music teacher who performed with the Vallejo Symphony Orchestra and shared a love of British classic cars (preserving his father Robert's 1949 Riley in Vacaville). Exact living birth dates and home addresses are withheld for privacy.",
    "stories": [],
    "sources": [
      {
        "label": "CA Birth & Marriage Indexes, Obituaries & Public Press",
        "detail": "CA Birth (V2TT-WCS), 1978 Monterey Co. m. Patty A. Kilpatrick (V6X6-KD9), 1982/2011/2012 Napa obituaries, and 2020 Vacaville community press."
      }
    ],
    "researchLeads": [],
    "parents": [
      "robert-james-phillips",
      "sadie-paddy-wilks"
    ],
    "spouses": [
      "patty-kilpatrick-phillips"
    ],
    "children": [
      "kevin-james-phillips",
      "erin-elizabeth-phillips"
    ],
    "siblings": [
      "charles-tyson-phillips",
      "margery-phillips-cadelago",
      "rob-phillips",
      "gwenda-phillips-mcquilkin"
    ]
  },
  {
    "id": "patty-kilpatrick-phillips",
    "name": "Patty A. (Kilpatrick) Phillips",
    "shortTitle": "Patty Kilpatrick",
    "maidenName": "Kilpatrick",
    "nicknames": [],
    "role": "Maternal Aunt (by Marriage)",
    "generation": -1,
    "x": 7746,
    "y": 5100,
    "w": 230,
    "h": 138,
    "birthDate": "Mid-20th Century",
    "birthPlace": "California",
    "deathDate": "Living",
    "deathPlace": "Vacaville, Solano County, California",
    "occupations": [
      "Public School Educator (20 yrs, Vacaville, Ret.)",
      "Board Secretary & Educator, NAMI Solano County"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "m. 1978 · Vacaville · Living",
    "cardPlace": "Monterey → Vacaville, California",
    "cardDetail": "Educator · NAMI Solano · Mother of 2",
    "bio": "Wife of maternal uncle John Alexander Phillips (married in Monterey County, California in 1978) and mother of Kevin James and Erin Elizabeth Phillips. A retired public school educator who taught in Vacaville for 20 years and served as board secretary and family-to-family educator for NAMI Solano County.",
    "stories": [],
    "sources": [
      {
        "label": "1978 CA Marriage Index, Obituaries & NAMI Solano",
        "detail": "CA Marriage Index (V6X6-KD9: Patty A. Kilpatrick × John A. Phillips, 1978 Monterey Co.), 2011/2012 Napa obituaries, and NAMI Solano County leadership profile."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "john-alexander-phillips"
    ],
    "children": [
      "kevin-james-phillips",
      "erin-elizabeth-phillips"
    ],
    "siblings": []
  },
  {
    "id": "gwenda-phillips-mcquilkin",
    "name": "Gwenda Jean (Phillips) McQuilkin",
    "shortTitle": "Gwenda McQuilkin",
    "maidenName": "Phillips",
    "nicknames": [],
    "role": "Maternal Aunt",
    "generation": -1,
    "x": 8015,
    "y": 5100,
    "w": 235,
    "h": 138,
    "birthDate": "Mid-20th Century",
    "birthPlace": "Napa County, California",
    "deathDate": "Living",
    "deathPlace": "East Bay, Rhode Island",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Napa → RI · Living",
    "cardPlace": "Napa → Pasadena → Portsmouth, RI",
    "cardDetail": "m. 1984 · Mother of 3 Daughters",
    "bio": "Youngest child of Robert James Phillips and Sadie 'Paddy' Wilks, born in Napa County, California and named in honor of Sadie's English sister Gwenda (Wilks) Stephenson. Married John Scott McQuilkin in Napa County in August 1984, living in Pasadena and Portland, Oregon before settling in Portsmouth and Bristol, Rhode Island, where they raised three daughters: Lindsey Anne, Hannah, and Sadie McQuilkin. Exact living birth dates and addresses are withheld for privacy.",
    "stories": [],
    "sources": [
      {
        "label": "CA Birth & Marriage Indexes, 1984 Napa Register & Obituaries",
        "detail": "CA Birth (VGCL-M42), 1984 Napa Co. m. John S. McQuilkin (V6LQ-KK1 & 24 Aug 1984 Napa Register 3QSQ-G9JR-G6VG), 1982/2011/2012 Napa obituaries, and RI public school records."
      }
    ],
    "researchLeads": [],
    "parents": [
      "robert-james-phillips",
      "sadie-paddy-wilks"
    ],
    "spouses": [
      "john-scott-mcquilkin"
    ],
    "children": [
      "lindsey-mcquilkin",
      "hannah-mcquilkin",
      "sadie-mcquilkin"
    ],
    "siblings": [
      "charles-tyson-phillips",
      "margery-phillips-cadelago",
      "rob-phillips",
      "john-alexander-phillips"
    ]
  },
  {
    "id": "john-scott-mcquilkin",
    "name": "John Scott McQuilkin",
    "shortTitle": "John S. McQuilkin",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal Uncle (by Marriage)",
    "generation": -1,
    "x": 8305,
    "y": 5100,
    "w": 230,
    "h": 138,
    "birthDate": "Mid-20th Century",
    "birthPlace": "United States",
    "deathDate": "Living",
    "deathPlace": "East Bay, Rhode Island",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "m. 1984 · Rhode Island · Living",
    "cardPlace": "Pasadena → Portland → Bristol, RI",
    "cardDetail": "Husband of Gwenda · Father of 3",
    "bio": "Husband of maternal aunt Gwenda Jean (Phillips) McQuilkin (married in Napa County in August 1984 per CA Marriage Index and the August 24, 1984 Napa Register) and father of Lindsey Anne, Hannah, and Sadie McQuilkin. Named in both Robert James Phillips's 2011 and Margery Cadelago's 2012 obituaries.",
    "stories": [],
    "sources": [
      {
        "label": "1984 CA Marriage Index, Napa Register & Family Obituaries",
        "detail": "CA Marriage Index (V6LQ-KK1 / V6LQ-K2M), 24 Aug 1984 Napa Register marriage notice (3QSQ-G9JR-G6VG), and 2011/2012 Napa obituaries."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "gwenda-phillips-mcquilkin"
    ],
    "children": [
      "lindsey-mcquilkin",
      "hannah-mcquilkin",
      "sadie-mcquilkin"
    ],
    "siblings": []
  },
  {
    "id": "michael-thomas-phillips",
    "name": "Michael Thomas Phillips",
    "shortTitle": "Michael T. Phillips",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal First Cousin",
    "generation": 0,
    "x": 6854,
    "y": 5580,
    "w": 230,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "Napa County, California",
    "deathDate": "Living",
    "deathPlace": "Solano County, California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Napa Co., CA · Living",
    "cardPlace": "Napa → Solano County, CA",
    "cardDetail": "Son of Rob Phillips · First Cousin",
    "bio": "Son of maternal uncle Robert Arthur 'Rob' Phillips and Deborah J. Adkison, born in Napa County, California and later associated with Solano County. Exact living birth date and home address are withheld for privacy.",
    "stories": [],
    "sources": [
      {
        "label": "California Birth Index (1905–1995)",
        "detail": "FS ARK VLT9-9DS (Napa Co., CA, surname Phillips, mother Adkison) & Public Records (K1CZ-LGZ)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "rob-phillips"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "kelly-marie-phillips"
    ]
  },
  {
    "id": "kelly-marie-phillips",
    "name": "Kelly Marie Phillips",
    "shortTitle": "Kelly M. Phillips",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal First Cousin",
    "generation": 0,
    "x": 7108,
    "y": 5580,
    "w": 230,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "Shasta County, California",
    "deathDate": "Living",
    "deathPlace": "Northern California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Shasta Co., CA · Living",
    "cardPlace": "Northern California",
    "cardDetail": "Daughter of Rob Phillips · Cousin",
    "bio": "Daughter of maternal uncle Robert Arthur 'Rob' Phillips and Deborah J. Adkison, born in Shasta County, California. Exact living birth date and residential details are withheld for privacy.",
    "stories": [],
    "sources": [
      {
        "label": "California Birth Index (1905–1995)",
        "detail": "FS ARK VG7Q-84N (Shasta Co., CA, surname Phillips, mother Adkison)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "rob-phillips"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "michael-thomas-phillips"
    ]
  },
  {
    "id": "kevin-james-phillips",
    "name": "Kevin James Phillips",
    "shortTitle": "Kevin J. Phillips",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal First Cousin",
    "generation": 0,
    "x": 7474,
    "y": 5580,
    "w": 230,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "Alameda County, California",
    "deathDate": "Living",
    "deathPlace": "Northern California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Alameda Co., CA · Living",
    "cardPlace": "Bay Area / Solano Co., CA",
    "cardDetail": "Son of John & Patty Phillips",
    "bio": "Son of maternal uncle John Alexander Phillips and Patty A. Kilpatrick, born in Alameda County, California. Exact living birth date and residential details are withheld for privacy.",
    "stories": [],
    "sources": [
      {
        "label": "California Birth Index (1905–1995)",
        "detail": "FS ARK VG3R-5L5 (Alameda Co., CA, surname Phillips, mother Kilpatrick)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "john-alexander-phillips",
      "patty-kilpatrick-phillips"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "erin-elizabeth-phillips"
    ]
  },
  {
    "id": "erin-elizabeth-phillips",
    "name": "Erin Elizabeth Phillips",
    "shortTitle": "Erin E. Phillips",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal First Cousin",
    "generation": 0,
    "x": 7728,
    "y": 5580,
    "w": 230,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "Alameda County, California",
    "deathDate": "Living",
    "deathPlace": "Northern California",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "Alameda Co., CA · Living",
    "cardPlace": "Bay Area / Solano Co., CA",
    "cardDetail": "Daughter of John & Patty Phillips",
    "bio": "Daughter of maternal uncle John Alexander Phillips and Patty A. Kilpatrick, born in Alameda County, California. Exact living birth date and residential details are withheld for privacy.",
    "stories": [],
    "sources": [
      {
        "label": "California Birth Index (1905–1995)",
        "detail": "FS ARK VGMR-RGB (Alameda Co., CA, surname Phillips, mother Kilpatrick)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "john-alexander-phillips",
      "patty-kilpatrick-phillips"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "kevin-james-phillips"
    ]
  },
  {
    "id": "lindsey-mcquilkin",
    "name": "Lindsey Anne McQuilkin-Sweis",
    "shortTitle": "Lindsey McQuilkin",
    "maidenName": "McQuilkin",
    "nicknames": [
      "Lindsey Sweis"
    ],
    "role": "Maternal First Cousin",
    "generation": 0,
    "x": 8000,
    "y": 5580,
    "w": 230,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "United States",
    "deathDate": "Living",
    "deathPlace": "Danville, Kentucky",
    "occupations": [
      "Education Director, Central Kentucky Wildlife Refuge",
      "Science Educator (UChicago Lab Schools & Boyle Co. Schools)"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "RI → Chicago → KY · Living",
    "cardPlace": "Newport → Chicago → Danville, KY",
    "cardDetail": "St. George's '07 · Wildlife Ed. Dir.",
    "bio": "Eldest daughter of maternal aunt Gwenda Jean (Phillips) McQuilkin and John Scott McQuilkin. Graduated from St. George's School in Newport, Rhode Island (Class of 2007) and attended the University of Chicago; taught middle school science at the University of Chicago Lab Schools before relocating to central Kentucky, where she serves as Education Director for the Central Kentucky Wildlife Refuge near Danville and teaches with Boyle County Schools. Married (surname Sweis) with children; spouse's given name and children's private names await family confirmation.",
    "stories": [],
    "sources": [
      {
        "label": "St. George's School Bulletin, UChicago & Central KY Wildlife Refuge",
        "detail": "St. George's School Class of 2007 alumni updates (Lindsey McQuilkin-Sweis / Lindsey Sweis, married with children), University of Chicago Lab Schools, and Central Kentucky Wildlife Refuge (ckwr.org)."
      }
    ],
    "researchLeads": [
      "Spouse's given name (Sweis) and children's names are private in public records and await direct family input."
    ],
    "parents": [
      "gwenda-phillips-mcquilkin",
      "john-scott-mcquilkin"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "hannah-mcquilkin",
      "sadie-mcquilkin"
    ]
  },
  {
    "id": "hannah-mcquilkin",
    "name": "Hannah (McQuilkin) Eaton",
    "shortTitle": "Hannah McQuilkin",
    "maidenName": "McQuilkin",
    "nicknames": [],
    "role": "Maternal First Cousin",
    "generation": 0,
    "x": 8254,
    "y": 5580,
    "w": 225,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "United States",
    "deathDate": "Living",
    "deathPlace": "Seattle, WA → New England",
    "occupations": [
      "Licensed Marriage & Family Therapist (M.S., LMFT)",
      "Founder, Sequoia Immersions & Filmmaker"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "m. 2014 · LMFT · Living",
    "cardPlace": "Portsmouth → Seattle → New England",
    "cardDetail": "St. George's '09 · Sequoia Immersions",
    "bio": "Second daughter of maternal aunt Gwenda Jean (Phillips) McQuilkin and John Scott McQuilkin; alumna of St. George's School in Newport, Rhode Island (Class of 2009). Married Connor Eaton on August 9, 2014. A Licensed Marriage and Family Therapist (M.S., LMFT), filmmaker (The Stewards), and founder of Sequoia Immersions (Seattle & New England), collaborating with Connor and the Gottman Research Lab on relationship workshops including 'Bringing Baby Home.' Parents of a child (private name awaits family confirmation).",
    "stories": [],
    "sources": [
      {
        "label": "St. George's Bulletin (Spring 2015), The Knot & Sequoia Immersions",
        "detail": "Confirms St. George's Class of 2009, August 9, 2014 marriage to Connor Eaton, Sequoia Immersions (Seattle -> New England), and Gottman Research Lab collaboration."
      }
    ],
    "researchLeads": [
      "Child's name is private in public records and awaits direct family input."
    ],
    "parents": [
      "gwenda-phillips-mcquilkin",
      "john-scott-mcquilkin"
    ],
    "spouses": [
      "connor-eaton"
    ],
    "children": [],
    "siblings": [
      "lindsey-mcquilkin",
      "sadie-mcquilkin"
    ]
  },
  {
    "id": "connor-eaton",
    "name": "Connor Eaton",
    "shortTitle": "Connor Eaton",
    "maidenName": "",
    "nicknames": [],
    "role": "Cousin-in-Law (Husband of Hannah)",
    "generation": 0,
    "x": 8534,
    "y": 5580,
    "w": 220,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "United States",
    "deathDate": "Living",
    "deathPlace": "Seattle, WA → New England",
    "occupations": [
      "Relationship Workshop & Retreat Co-Facilitator (Sequoia Immersions)"
    ],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "m. Aug 2014 · Living",
    "cardPlace": "Seattle, WA → New England",
    "cardDetail": "Sequoia Immersions · Gottman Lab",
    "bio": "Husband of maternal first cousin Hannah (McQuilkin) Eaton (married August 9, 2014 per the Spring 2015 St. George's School Bulletin). Works alongside Hannah as a relationship workshop and wilderness retreat co-facilitator with Sequoia Immersions and the Gottman Research Lab (Seattle & New England).",
    "stories": [],
    "sources": [
      {
        "label": "St. George's Bulletin (Spring 2015) & Sequoia Immersions",
        "detail": "Confirms August 9, 2014 marriage to Hannah McQuilkin ('09) and joint relationship-education work in Seattle and New England."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "hannah-mcquilkin"
    ],
    "children": [],
    "siblings": []
  },
  {
    "id": "sadie-mcquilkin",
    "name": "Sadie (McQuilkin) Groskaufmanis",
    "shortTitle": "Sadie McQuilkin",
    "maidenName": "McQuilkin",
    "nicknames": [],
    "role": "Maternal First Cousin",
    "generation": 0,
    "x": 8786,
    "y": 5580,
    "w": 225,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "United States",
    "deathDate": "Living",
    "deathPlace": "New England / East Coast",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "St. George's '12 · Living",
    "cardPlace": "Portsmouth & Newport, RI",
    "cardDetail": "m. Chris Groskaufmanis · Named for Sadie",
    "bio": "Youngest daughter of maternal aunt Gwenda Jean (Phillips) McQuilkin and John Scott McQuilkin, proudly carrying the name of maternal grandmother Sadie 'Paddy' (Wilks) Phillips (1922–1982). Graduated from St. George's School in Newport, Rhode Island (Class of 2012) and married Christopher E. 'Chris' Groskaufmanis (honeymooning on a 120-mile trail run around the Tour du Mont Blanc).",
    "stories": [],
    "sources": [
      {
        "label": "St. George's School Bulletin & Zola Registry",
        "detail": "Confirms St. George's Class of 2012 and marriage to Chris Groskaufmanis."
      }
    ],
    "researchLeads": [],
    "parents": [
      "gwenda-phillips-mcquilkin",
      "john-scott-mcquilkin"
    ],
    "spouses": [
      "chris-groskaufmanis"
    ],
    "children": [],
    "siblings": [
      "lindsey-mcquilkin",
      "hannah-mcquilkin"
    ]
  },
  {
    "id": "chris-groskaufmanis",
    "name": "Christopher E. \"Chris\" Groskaufmanis",
    "shortTitle": "Chris Groskaufmanis",
    "maidenName": "",
    "nicknames": [],
    "role": "Cousin-in-Law (Husband of Sadie)",
    "generation": 0,
    "x": 9070,
    "y": 5580,
    "w": 235,
    "h": 138,
    "birthDate": "Late 20th Century",
    "birthPlace": "United States",
    "deathDate": "Living",
    "deathPlace": "East Coast, United States",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "m. Sadie McQuilkin · Living",
    "cardPlace": "New York / New England",
    "cardDetail": "Husband of Sadie McQuilkin",
    "bio": "Husband of maternal first cousin Sadie (McQuilkin) Groskaufmanis (St. George's School '12), documented via St. George's School alumni records, their Zola wedding registry, and the U.S. Residence Database.",
    "stories": [],
    "sources": [
      {
        "label": "St. George's Alumni Notes, Zola & U.S. Residence Database",
        "detail": "Zola registry & St. George's alumni reference with Sadie McQuilkin; FamilySearch Residence Database ARK 6YHR-CYWL (Christopher E. Groskaufmanis)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "sadie-mcquilkin"
    ],
    "children": [],
    "siblings": []
  },
  {
    "id": "john-gordon-wilks",
    "name": "John Gordon Wilks",
    "shortTitle": "John Gordon Wilks",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal Great-Uncle (Wales → AZ)",
    "generation": -2,
    "x": 7812,
    "y": 4580,
    "w": 245,
    "h": 138,
    "birthDate": "October 24, 1920",
    "birthPlace": "Llanwrtyd Wells, Breconshire, Wales, UK",
    "deathDate": "August 7, 1978 (Age 57)",
    "deathPlace": "Phoenix, Maricopa County, Arizona",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1920 – 1978 · Wales → AZ",
    "cardPlace": "Llanwrtyd Wells → Rhodesia → AZ",
    "cardDetail": "FS PMBS-7Y6 · Brother of Sadie",
    "bio": "Elder brother of Sadie 'Paddy' Wilks, born October 24, 1920 in Llanwrtyd Wells, Breconshire, Wales (FreeBMD Dec 1920 Builth Vol. 11b p. 102, mother Roberts) — the exact same Welsh spa town where Sadie was born two years later! Served overseas in WWII, marrying Daphne May Clack in Salisbury, Southern Rhodesia (Dec 16, 1943); sailed from Durban to Southampton aboard the Edinburgh Castle in 1956; later married Elsie Louise Schnitzler in Nevada (1974) and died August 7, 1978 in Phoenix, Arizona (bur. St. Francis Catholic Cemetery).",
    "stories": [],
    "sources": [
      {
        "label": "FreeBMD Birth Index & FamilySearch Tree (PMBS-7Y6)",
        "detail": "Births Dec 1920 Builth 11b 102 (Wilks, mother Roberts); 1943 Rhodesia marriage (68FL-TQRM); 1974 Clark Co., NV marriage (VVC1-7BF); St. Francis Cemetery Phoenix (73RF-91ZM)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "arthur-george-wilks",
      "margery-roberts"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "sadie-paddy-wilks",
      "gwenda-wilks-stephenson",
      "robert-wilks"
    ]
  },
  {
    "id": "gwenda-wilks-stephenson",
    "name": "Gwenda (Wilks) Stephenson",
    "shortTitle": "Gwenda Stephenson",
    "maidenName": "Wilks",
    "nicknames": [],
    "role": "Maternal Great-Aunt (United Kingdom)",
    "generation": -2,
    "x": 8084,
    "y": 4580,
    "w": 245,
    "h": 138,
    "birthDate": "Early 20th Century (cand. Q3 1918)",
    "birthPlace": "Yorkshire / Wales, United Kingdom",
    "deathDate": "Post-March 1982",
    "deathPlace": "England, United Kingdom",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "collateral-maternal",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "fl. 1918 – 1982 · England",
    "cardPlace": "Yorkshire / England, UK",
    "cardDetail": "Sister of Sadie · 1982 Napa Obit",
    "bio": "Sister of Sadie 'Paddy' (Wilks) Phillips, explicitly named as surviving sister 'Gwenda Stephenson of England' in Sadie's March 9, 1982 Napa Register obituary (and honored as the namesake of Sadie's youngest daughter Gwenda J. Phillips). Strong FreeBMD birth candidate: Florence G. Wilks, Q3 1918, Tadcaster (near Leeds), Vol. 9c p. 1739, mother Roberts.",
    "stories": [],
    "sources": [
      {
        "label": "Napa Register Obituary (9 Mar 1982) & FreeBMD",
        "detail": "Sadie Phillips obit (FS image 3QSQ-G9JR-G83V) names surviving sister Gwenda Stephenson in England; candidate birth FreeBMD Sep 1918 Tadcaster 9c 1739 (Florence G. Wilks, mother Roberts)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "arthur-george-wilks",
      "margery-roberts"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "john-gordon-wilks",
      "sadie-paddy-wilks",
      "robert-wilks"
    ]
  },
  {
    "id": "arthur-george-wilks",
    "name": "Arthur George Wilks",
    "shortTitle": "Arthur George Wilks",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal Great-Grandfather (Wales → Leeds)",
    "generation": -3,
    "x": 8958,
    "y": 4060,
    "w": 270,
    "h": 142,
    "birthDate": "Q3 (Sep) 1893",
    "birthPlace": "Abergavenny, Monmouthshire, Wales, UK",
    "deathDate": "Q3 (Sep) 1950 (Age 57)",
    "deathPlace": "Leeds, West Riding of Yorkshire, England",
    "occupations": [
      "Cloth Pattern Weaver (Yorkshire Woollen Manufacture, 1911)"
    ],
    "addresses": [
      "Abergavenny, Monmouthshire, Wales (1893)",
      "Wortley & Armley, Leeds, Yorkshire (1901–1918)",
      "Llanwrtyd Wells, Breconshire, Wales (1920–1927)",
      "Leeds, West Riding of Yorkshire (1927–1950)"
    ],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1893 – 1950 · Wales → Leeds",
    "cardPlace": "Abergavenny → Armley & Farnley, Leeds",
    "cardDetail": "FS GN89-XM1 · Father of Sadie Wilks",
    "bio": "Father of Sadie 'Paddy' Wilks, John Gordon Wilks, Gwenda Stephenson, and Robert Wilks! Born in the September quarter of 1893 in Abergavenny, Monmouthshire, Wales to Alfred Wilks and Beatrice Alice Pritchard; moved north to Wortley and Armley, Leeds by 1901 and worked as a cloth pattern weaver in the Yorkshire woollen trade (1911 Census). Married Margery Roberts in Bramley (Leeds) in Q1 1918 (GRO Vol. 9b p. 445); resided in Llanwrtyd Wells, Wales when children John (1920) and Sadie (1922) were born before returning to Leeds c. 1927. Named in Margery's 1948 Wakefield probate; died in Leeds in Sep 1950 at age 57.",
    "stories": [],
    "sources": [
      {
        "label": "FreeBMD UK GRO Marriages & Deaths",
        "detail": "Marriages Mar 1918 Bramley Vol. 9b p. 445 (Arthur G. Wilks × Margery Roberts); Deaths Sep 1950 Leeds Vol. 2c p. 313 (age 57)."
      },
      {
        "label": "1901 & 1911 Censuses + 1948 Wakefield Probate (GN89-XM1)",
        "detail": "1901 Wortley (X9T9-86N), 1911 Armley (XWJT-5N1, Cloth Pattern Weaver), and 26 Apr 1948 Wakefield probate of wife Margery Wilks (7XM4-NHMM / 7XM4-NHW2)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "alfred-wilks",
      "beatrice-alice-pritchard"
    ],
    "spouses": [
      "margery-roberts"
    ],
    "children": [
      "sadie-paddy-wilks",
      "john-gordon-wilks",
      "gwenda-wilks-stephenson",
      "robert-wilks"
    ],
    "siblings": []
  },
  {
    "id": "margery-roberts",
    "name": "Margery (Roberts) Wilks",
    "shortTitle": "Margery Roberts",
    "maidenName": "Roberts",
    "nicknames": [
      "Marjorie Wilks"
    ],
    "role": "Maternal Great-Grandmother (Farnley, Leeds)",
    "generation": -3,
    "x": 9290,
    "y": 4060,
    "w": 270,
    "h": 142,
    "birthDate": "Q4 (Dec) 1895",
    "birthPlace": "Farnley, Leeds, West Riding of Yorkshire, England",
    "deathDate": "March 14, 1948 (Age 52)",
    "deathPlace": "Wakefield / Leeds, Yorkshire, England",
    "occupations": [
      "Milliner (1911 Census, Armley, Leeds)"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1895 – 1948 · Farnley, Leeds",
    "cardPlace": "Farnley, Leeds → Llanwrtyd → Leeds",
    "cardDetail": "FS GNZD-2Y8 · Namesake of Margery Vesta",
    "bio": "Mother of Sadie 'Paddy' Wilks and namesake of Michael's mother Margery Vesta Phillips! Born Q4 1895 in Farnley, Leeds (the exact parish where Sadie married Robert J. Phillips in 1944) to farmer Harry Roberts and Florence Emma Walker; worked as a milliner at age 15 at Ings Hall, Armley (1911 Census). Married Arthur George Wilks in Q1 1918 (Bramley 9b 445). Passed away March 14, 1948 (Wakefield probate April 26, 1948, naming husband Arthur George Wilks and brother Douglas Roberts) — just seven weeks before Sadie gave birth in California on May 2, 1948 and named her daughter Margery Vesta Phillips in her honor!",
    "stories": [
      "A Poignant Namesake Across the Atlantic: Margery (Roberts) Wilks passed away in Yorkshire on March 14, 1948 — just 49 days before her daughter Sadie gave birth in Vallejo, California on May 2, 1948 and named her baby Margery Vesta Phillips (honoring both grandmothers: Margery Roberts and Vesta Atkinson).",
      "Origin of 'Paddy': Margery's younger sister was named Padie J. Roberts (b. 1899, FS PFBR-289), offering a compelling family source for Sadie's lifelong nickname 'Paddy'."
    ],
    "sources": [
      {
        "label": "1948 England & Wales National Probate Index",
        "detail": "FS ARK 7XM4-NHMM: Margery or Marjorie Wilks, d. 14 Mar 1948, probate 26 Apr 1948 Wakefield, naming Arthur George Wilks & brother Douglas Roberts."
      },
      {
        "label": "1901 & 1911 Censuses + FreeBMD Marriage (GNZD-2Y8)",
        "detail": "1901 Farnley (X9T9-KBY), 1911 Ings Hall, Armley (XWJT-YDF, Milliner), FreeBMD Mar 1918 Bramley Vol. 9b p. 445."
      }
    ],
    "researchLeads": [],
    "parents": [
      "harry-roberts",
      "florence-emma-walker"
    ],
    "spouses": [
      "arthur-george-wilks"
    ],
    "children": [
      "sadie-paddy-wilks",
      "john-gordon-wilks",
      "gwenda-wilks-stephenson",
      "robert-wilks"
    ],
    "siblings": []
  },
  {
    "id": "alfred-wilks",
    "name": "Alfred Wilks",
    "shortTitle": "Alfred Wilks",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 2x Great-Grandfather (Gloucs. → Leeds)",
    "generation": -4,
    "x": 9398,
    "y": 3540,
    "w": 255,
    "h": 140,
    "birthDate": "June 24, 1869",
    "birthPlace": "Milkwall (Newland/Coleford), Gloucestershire, England",
    "deathDate": "Post-1939",
    "deathPlace": "East Dean, Gloucestershire, England",
    "occupations": [
      "Railway Engine Stoker & Locomotive Driver (Retired by 1939)"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1869 – post-1939 · Gloucs.",
    "cardPlace": "Milkwall → Abergavenny → Leeds",
    "cardDetail": "FS GN89-DBY · Railway Engine Driver",
    "bio": "Son of stone mason George Wilks and Caroline Lusty, born June 24, 1869 at Milkwall in the Forest of Dean, Gloucestershire (christened March 19, 1879 at Whitchurch, Herefordshire). Made his career on the British railways as a locomotive engine stoker and driver, marrying Beatrice Alice Pritchard in Abergavenny, Wales (Q1 1893) before moving to Wortley/Armley, Leeds by 1901. Enumerated widowed as a retired locomotive engineman in East Dean, Gloucestershire in the 1939 Register.",
    "stories": [],
    "sources": [
      {
        "label": "1871–1911 Censuses, 1879 Baptism & 1939 Register (GN89-DBY)",
        "detail": "Baptism 19 Mar 1879 Whitchurch (N151-JQT); 1871 (V55H-BTP), 1881 Whitchurch (Q2WM-RQ4Q), 1901 Wortley (X9T9-86X), 1911 Armley (XWJT-5NY); duplicate PID M294-XCZ."
      }
    ],
    "researchLeads": [],
    "parents": [
      "george-wilks",
      "caroline-lusty"
    ],
    "spouses": [
      "beatrice-alice-pritchard"
    ],
    "children": [
      "arthur-george-wilks"
    ],
    "siblings": []
  },
  {
    "id": "beatrice-alice-pritchard",
    "name": "Beatrice Alice (Pritchard) Wilks",
    "shortTitle": "Beatrice A. Pritchard",
    "maidenName": "Pritchard",
    "nicknames": [],
    "role": "Maternal 2x Great-Grandmother (Wales → Leeds)",
    "generation": -4,
    "x": 9715,
    "y": 3540,
    "w": 255,
    "h": 140,
    "birthDate": "November 19, 1870",
    "birthPlace": "Abergavenny, Monmouthshire, Wales, UK",
    "deathDate": "Pre-1939",
    "deathPlace": "Leeds / England (est.)",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1870 – pre-1939 · Wales → UK",
    "cardPlace": "Abergavenny, Wales → Leeds",
    "cardDetail": "FS GN89-88B · m. 1893 Abergavenny",
    "bio": "Daughter of Monmouthshire railway guard William Pritchard and Sarah Ann Hall, born November 19, 1870 in Abergavenny, Monmouthshire, Wales (christened June 2, 1875). Married Alfred Wilks in Abergavenny (Q1 1893) and raised children Arthur George, Caroline Rose, Doris Beatrice, and Edwin Alfred in Wortley/Armley, Leeds.",
    "stories": [],
    "sources": [
      {
        "label": "1871–1911 Censuses & 1875 Baptism (GN89-88B)",
        "detail": "Baptism 2 Jun 1875 Monmouthshire (KCTD-RKZ); 1871 (V556-FHH), 1881 (Q2WM-T9V5), 1891 Abergavenny (4K7L-LW2), 1901/1911 Leeds; duplicate PIDs 9DNF-6WR / GGHD-BLV."
      }
    ],
    "researchLeads": [],
    "parents": [
      "william-pritchard",
      "sarah-ann-hall"
    ],
    "spouses": [
      "alfred-wilks"
    ],
    "children": [
      "arthur-george-wilks"
    ],
    "siblings": []
  },
  {
    "id": "harry-roberts",
    "name": "Harry Roberts",
    "shortTitle": "Harry Roberts",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 2x Great-Grandfather (Farnley, Leeds)",
    "generation": -4,
    "x": 10034,
    "y": 3540,
    "w": 255,
    "h": 140,
    "birthDate": "c. 1867",
    "birthPlace": "Farnley, Leeds, West Riding of Yorkshire, England",
    "deathDate": "1951 (Tree est.)",
    "deathPlace": "Yorkshire, England",
    "occupations": [
      "Farmer (Ings Hall, Armley)",
      "Gas Rent Collector"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1867 – 1951 · Yorkshire",
    "cardPlace": "Farnley & Ings Hall, Armley, Leeds",
    "cardDetail": "FS GNZD-5SW · Farmer · m. 1895",
    "bio": "Son of Farnley farmer George Roberts and Sarah Jane Dawson, born circa 1867 in Farnley, West Riding of Yorkshire. Married Florence Emma Walker on August 31, 1895 at St. Paul's, Birkenshaw, Yorkshire; worked as a farmer (at Ings Hall, Armley in 1911) and gas rent collector. Verified across six consecutive UK censuses (1871–1921).",
    "stories": [],
    "sources": [
      {
        "label": "1871–1921 England & Wales Censuses (GNZD-5SW)",
        "detail": "1871 (VBCH-W7F), 1881 (Q27T-F3J8), 1891 (7XQT-JMM), 1901 Farnley (X9T9-KBR), 1911 Ings Hall, Armley (XWJT-YD6), and 1921 (XWQ3-GZS6); m. 31 Aug 1895 Birkenshaw."
      }
    ],
    "researchLeads": [],
    "parents": [
      "george-roberts",
      "sarah-jane-dawson"
    ],
    "spouses": [
      "florence-emma-walker"
    ],
    "children": [
      "margery-roberts"
    ],
    "siblings": []
  },
  {
    "id": "florence-emma-walker",
    "name": "Florence Emma (Walker) Roberts",
    "shortTitle": "Florence E. Walker",
    "maidenName": "Walker",
    "nicknames": [],
    "role": "Maternal 2x Great-Grandmother (Tong, Yorkshire)",
    "generation": -4,
    "x": 10351,
    "y": 3540,
    "w": 255,
    "h": 140,
    "birthDate": "c. 1868",
    "birthPlace": "Tong, West Riding of Yorkshire, England",
    "deathDate": "Post-1921",
    "deathPlace": "Yorkshire, England",
    "occupations": [
      "Cashmere Weaver (1891 Census)"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1868 – post-1921 · Yorks.",
    "cardPlace": "Tong → Farnley & Armley, Leeds",
    "cardDetail": "FS GNZD-LBX · Cashmere Weaver",
    "bio": "Daughter of John Walker and Emma, born circa 1868 in Tong, West Riding of Yorkshire. Worked as a cashmere weaver before marrying Harry Roberts on August 31, 1895 at St. Paul's, Birkenshaw; mother of Margery, George, Sarah Jane, Eileen, Padie, and Douglas Roberts.",
    "stories": [],
    "sources": [
      {
        "label": "1871–1921 England & Wales Censuses (GNZD-LBX)",
        "detail": "1871 Tong (VBZS-VL6, age 3), 1891 (Cashmere Weaver), 1901 Farnley (X9T9-KBY), 1911 Armley (XWJT-YDF)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "john-walker",
      "emma-walker"
    ],
    "spouses": [
      "harry-roberts"
    ],
    "children": [
      "margery-roberts"
    ],
    "siblings": []
  },
  {
    "id": "george-wilks",
    "name": "George Wilks",
    "shortTitle": "George Wilks",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 3x Great-Grandfather (Herefordshire)",
    "generation": -5,
    "x": 9030,
    "y": 3080,
    "w": 245,
    "h": 138,
    "birthDate": "c. 1832–1835",
    "birthPlace": "Whitchurch, Herefordshire, England",
    "deathDate": "Post-1881",
    "deathPlace": "Whitchurch, Herefordshire, England",
    "occupations": [
      "Stone Mason (1851–1881 Censuses)"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1832 – post-1881 · Heref.",
    "cardPlace": "Whitchurch, Heref. & West Dean",
    "cardDetail": "FS M294-LJW · Stone Mason · m. 1858",
    "bio": "Son of mason Thomas Wilks and Esther James, born circa 1832 in Whitchurch, Herefordshire along the Wye Valley. Followed his father's craft as a stone mason and married Caroline Lusty on Christmas Day (December 25, 1858) at St. Paul's Church, West Dean, Gloucestershire.",
    "stories": [],
    "sources": [
      {
        "label": "1851, 1871 & 1881 Censuses (M294-LJW)",
        "detail": "1851 Whitchurch (SGTG-DY4), 1871 (V55H-R6C), 1881 Whitchurch (Q2WM-RQ3Y, with mother Hester age 69); m. 25 Dec 1858 St. Paul's, West Dean."
      }
    ],
    "researchLeads": [],
    "parents": [
      "thomas-wilks",
      "esther-james"
    ],
    "spouses": [
      "caroline-lusty"
    ],
    "children": [
      "alfred-wilks"
    ],
    "siblings": []
  },
  {
    "id": "caroline-lusty",
    "name": "Caroline (Lusty) Wilks",
    "shortTitle": "Caroline Lusty",
    "maidenName": "Lusty",
    "nicknames": [],
    "role": "Maternal 3x Great-Grandmother (Gloucestershire)",
    "generation": -5,
    "x": 9336,
    "y": 3080,
    "w": 245,
    "h": 138,
    "birthDate": "c. 1842",
    "birthPlace": "Blakeney / Lydney, Gloucestershire, England",
    "deathDate": "Post-1881",
    "deathPlace": "Whitchurch, Herefordshire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1842 – post-1881 · Gloucs.",
    "cardPlace": "Blakeney, Gloucs. → Whitchurch",
    "cardDetail": "FS M294-LJK · m. 25 Dec 1858",
    "bio": "Daughter of George Lusty and Harriet Evans, born circa 1842 in Blakeney / Lydney, Gloucestershire. Married stone mason George Wilks on December 25, 1858 at St. Paul's, West Dean, Gloucestershire; mother of Alfred Wilks (b. 1869).",
    "stories": [],
    "sources": [
      {
        "label": "1851 & 1881 England Censuses (M294-LJK)",
        "detail": "1851 Lydney (SGTK-2HK) and 1881 Whitchurch (Q2WM-RQQG)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "george-lusty",
      "harriet-evans"
    ],
    "spouses": [
      "george-wilks"
    ],
    "children": [
      "alfred-wilks"
    ],
    "siblings": []
  },
  {
    "id": "william-pritchard",
    "name": "William Pritchard",
    "shortTitle": "William Pritchard",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 3x Great-Grandfather (Monmouthshire)",
    "generation": -5,
    "x": 9624,
    "y": 3080,
    "w": 245,
    "h": 138,
    "birthDate": "c. 1835",
    "birthPlace": "Llanthony (Cwmyoy Upper), Monmouthshire, Wales",
    "deathDate": "Post-1891",
    "deathPlace": "Abergavenny, Monmouthshire, Wales",
    "occupations": [
      "Agricultural Labourer",
      "Railway Breaksman & Guard (1881–1891)"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1835 – post-1891 · Wales",
    "cardPlace": "Llanthony → Abergavenny, Wales",
    "cardDetail": "FS GGHD-T1G · Railway Guard · m. 1863",
    "bio": "Born circa 1835 in Llanthony / Comfort (Cwmyoy Upper), Monmouthshire, Wales (strong 1851 census match as nephew of Thomas Pritchard, ARK SGTV-VR6). Married Sarah Ann Hall in Abergavenny in Q2 1863 (FreeBMD Vol. 11a p. 104) and worked as an agricultural labourer, railway breaksman, and railway guard.",
    "stories": [],
    "sources": [
      {
        "label": "FreeBMD Marriage & 1871–1891 Wales Censuses (GGHD-T1G)",
        "detail": "FreeBMD Jun 1863 Abergavenny Vol. 11a p. 104 (William Pritchard × Hall); 1871 (V556-FHS), 1881 (Q2WM-T9J9), 1891 Abergavenny (4K7L-KMM)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "sarah-ann-hall"
    ],
    "children": [
      "beatrice-alice-pritchard"
    ],
    "siblings": []
  },
  {
    "id": "sarah-ann-hall",
    "name": "Sarah Ann (Hall) Pritchard",
    "shortTitle": "Sarah Ann Hall",
    "maidenName": "Hall",
    "nicknames": [],
    "role": "Maternal 3x Great-Grandmother (Monmouthshire)",
    "generation": -5,
    "x": 9930,
    "y": 3080,
    "w": 245,
    "h": 138,
    "birthDate": "c. 1837",
    "birthPlace": "Llanvetherine, Monmouthshire, Wales",
    "deathDate": "1881 – 1891",
    "deathPlace": "Abergavenny, Monmouthshire, Wales",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1837 – pre-1891 · Wales",
    "cardPlace": "Llanvetherine → Abergavenny",
    "cardDetail": "FS GGHD-2Y1 · m. Jun 1863 GRO 11a 104",
    "bio": "Born circa 1837 in Llanvetherine, Monmouthshire, Wales; married William Pritchard in Q2 1863 in Abergavenny (FreeBMD Vol. 11a p. 104); mother of Beatrice Alice Pritchard (b. 1870). Died before the 1891 census.",
    "stories": [],
    "sources": [
      {
        "label": "FreeBMD Marriage & 1871–1881 Wales Censuses (GGHD-2Y1)",
        "detail": "FreeBMD Jun 1863 Abergavenny 11a 104; 1871 (V556-FH3) & 1881 Abergavenny (Q2WM-T9JX)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "william-pritchard"
    ],
    "children": [
      "beatrice-alice-pritchard"
    ],
    "siblings": []
  },
  {
    "id": "george-roberts",
    "name": "George Roberts",
    "shortTitle": "George Roberts",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 3x Great-Grandfather (Farnley, Leeds)",
    "generation": -5,
    "x": 10224,
    "y": 3080,
    "w": 245,
    "h": 138,
    "birthDate": "c. 1836–1837",
    "birthPlace": "Farnley, Leeds, West Riding of Yorkshire, England",
    "deathDate": "1898",
    "deathPlace": "Wakefield / Farnley, Yorkshire, England",
    "occupations": [
      "Yorkshire Farmer (58 to 110 Acres, Farnley)"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1836 – 1898 · Farnley",
    "cardPlace": "Wood End, Farnley, Yorkshire",
    "cardDetail": "FS GDFC-F22 · Farmer of 110 Acres",
    "bio": "Born circa 1836–37 in Farnley, West Riding of Yorkshire; married Sarah Jane Dawson in Q4 1857 in Hunslet (FreeBMD Vol. 9b p. 264). Farmed 58 acres at Wood End, Farnley in 1861 and expanded to 110 acres by 1871–1881; father of Harry Roberts.",
    "stories": [],
    "sources": [
      {
        "label": "FreeBMD Marriage & 1861–1891 Yorkshire Censuses (GDFC-F22)",
        "detail": "FreeBMD Dec 1857 Hunslet 9b 264; 1861 Wood End, Farnley (M76P-JVV), 1871 (VBCH-W7D), 1881 (Q27T-F3FR)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "sarah-jane-dawson"
    ],
    "children": [
      "harry-roberts"
    ],
    "siblings": []
  },
  {
    "id": "sarah-jane-dawson",
    "name": "Sarah Jane (Dawson) Roberts",
    "shortTitle": "Sarah Jane Dawson",
    "maidenName": "Dawson",
    "nicknames": [],
    "role": "Maternal 3x Great-Grandmother (West Ardsley)",
    "generation": -5,
    "x": 10530,
    "y": 3080,
    "w": 245,
    "h": 138,
    "birthDate": "bap. September 18, 1836",
    "birthPlace": "West Ardsley (Woodkirk) / Gildersome, Yorkshire",
    "deathDate": "bur. October 27, 1897",
    "deathPlace": "Armley, Leeds, Yorkshire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1836 – 1897 · Yorkshire",
    "cardPlace": "West Ardsley → Farnley, Leeds",
    "cardDetail": "FS GDFH-1RP · m. Dec 1857 Hunslet",
    "bio": "Daughter of John and Lucy Dawson, baptized September 18, 1836 at West Ardsley (Woodkirk), Yorkshire; enumerated at age 14 in 1851 living with aunt & uncle Joseph and Sarah Stockwell in Morley cum Churwell. Married Farnley farmer George Roberts in Q4 1857 (Hunslet 9b 264); buried October 27, 1897 at Armley.",
    "stories": [],
    "sources": [
      {
        "label": "1836 Yorkshire Baptism, 1851–1881 Censuses & FreeBMD",
        "detail": "Yorkshire Bishop's Transcripts bap. 18 Sep 1836 (68KY-7249, PID MR71-NQX / GDFH-1RP); 1851 Morley (SPM2-1KW); FreeBMD Dec 1857 Hunslet 9b 264; 1861/1871/1881 Farnley."
      }
    ],
    "researchLeads": [],
    "parents": [
      "john-dawson",
      "lucy-dawson"
    ],
    "spouses": [
      "george-roberts"
    ],
    "children": [
      "harry-roberts"
    ],
    "siblings": []
  },
  {
    "id": "john-walker",
    "name": "John Walker",
    "shortTitle": "John Walker",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 3x Great-Grandfather (Bierley, Yorks.)",
    "generation": -5,
    "x": 10815,
    "y": 3080,
    "w": 240,
    "h": 138,
    "birthDate": "c. 1815–1817",
    "birthPlace": "Bierley, West Riding of Yorkshire, England",
    "deathDate": "Post-1891",
    "deathPlace": "Gomersal / Yorkshire, England",
    "occupations": [
      "Book Keeper",
      "Coal Weighman & Cattle Dealer"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1817 – post-1891 · Yorks.",
    "cardPlace": "Bierley → Tong → Drighlington",
    "cardDetail": "FS PMJB-NCP · Coal Weighman / Dealer",
    "bio": "Born circa 1815–1817 in Bierley, West Riding of Yorkshire. Enumerated single at age 46 in Tong in 1861, then married to Morley-born Emma by 1871; worked as a bookkeeper, coal weighman, and cattle dealer across Tong, Drighlington, and Gomersal.",
    "stories": [],
    "sources": [
      {
        "label": "1861–1891 Yorkshire Censuses (PMJB-NCP)",
        "detail": "1861 Tong (M78F-GKT), 1871 Tong (VBZS-VL6), 1881 Drighlington (Q27R-1BYZ), 1891 Gomersal (7FMG-PN2)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "emma-walker"
    ],
    "children": [
      "florence-emma-walker"
    ],
    "siblings": []
  },
  {
    "id": "emma-walker",
    "name": "Emma (—) Walker",
    "shortTitle": "Emma Walker",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 3x Great-Grandmother (Morley, Yorks.)",
    "generation": -5,
    "x": 11117,
    "y": 3080,
    "w": 240,
    "h": 138,
    "birthDate": "c. 1835",
    "birthPlace": "Morley, West Riding of Yorkshire, England",
    "deathDate": "Post-1891",
    "deathPlace": "Yorkshire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1835 – post-1891 · Yorks.",
    "cardPlace": "Morley → Tong & Gomersal, Yorks.",
    "cardDetail": "FS PMJB-HK5 · Mother of Florence",
    "bio": "Born circa 1835 in Morley, West Riding of Yorkshire; married John Walker by c. 1867; mother of Florence Emma (Walker) Roberts, Rebecca, and John R. Walker.",
    "stories": [],
    "sources": [
      {
        "label": "1871–1891 Yorkshire Censuses (PMJB-HK5)",
        "detail": "1871 Tong (VBZS-VL6, age 36, b. Morley), 1881 Drighlington, 1891 Gomersal."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "john-walker"
    ],
    "children": [
      "florence-emma-walker"
    ],
    "siblings": []
  },
  {
    "id": "thomas-wilks",
    "name": "Thomas Wilks",
    "shortTitle": "Thomas Wilks",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandfather (Bisley, Gloucs.)",
    "generation": -6,
    "x": 9496,
    "y": 2700,
    "w": 245,
    "h": 138,
    "birthDate": "c. 1810–1812",
    "birthPlace": "Bisley, Gloucestershire, England",
    "deathDate": "Post-1861",
    "deathPlace": "Whitchurch, Herefordshire, England",
    "occupations": [
      "Stone Mason (Whitchurch, Herefordshire)"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1810 – post-1861 · Gloucs.",
    "cardPlace": "Bisley, Gloucs. → Whitchurch, Heref.",
    "cardDetail": "FS M294-4RG · Mason · m. 1831",
    "bio": "Earliest primary-verified patriarch of the Wilks surname line! Born circa 1810–1812 in Bisley, Gloucestershire; worked as a mason at Doward Hill, Whitchurch, Herefordshire, where he married Esther 'Hester' James on November 14, 1831.",
    "stories": [],
    "sources": [
      {
        "label": "1831 Whitchurch Marriage & 1841–1861 Censuses (M294-4RG)",
        "detail": "14 Nov 1831 Whitchurch marriage (7KWD-C53Z); 1841 Doward Hill (M776-J5K), 1851 (SGTG-DY7 / SGTG-DY4), 1861 Whitchurch (M7R6-6ZT)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "esther-james"
    ],
    "children": [
      "george-wilks"
    ],
    "siblings": []
  },
  {
    "id": "esther-james",
    "name": "Esther \"Hester\" (James) Wilks",
    "shortTitle": "Esther James",
    "maidenName": "James",
    "nicknames": [
      "Hester Wilks"
    ],
    "role": "Maternal 4x Great-Grandmother (Whitchurch)",
    "generation": -6,
    "x": 9802,
    "y": 2700,
    "w": 245,
    "h": 138,
    "birthDate": "chr. November 3, 1811",
    "birthPlace": "Whitchurch, Herefordshire, England",
    "deathDate": "Post-1881",
    "deathPlace": "Whitchurch, Herefordshire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1811 – post-1881 · Heref.",
    "cardPlace": "Whitchurch, Herefordshire, England",
    "cardDetail": "FS M294-4T9 · chr. 3 Nov 1811",
    "bio": "Daughter of Henry and Ann James, christened November 3, 1811 in Whitchurch, Herefordshire. Married mason Thomas Wilks on November 14, 1831 in Whitchurch; enumerated at age 69 living with son George Wilks's family in the 1881 Whitchurch census.",
    "stories": [],
    "sources": [
      {
        "label": "1811 Whitchurch Baptism, 1831 Marriage & 1851–1881 Censuses",
        "detail": "Bishop's Transcript baptism 3 Nov 1811 (7K3N-5C6Z), marriage 14 Nov 1831 (7KWD-C53Z), 1851 (SGTG-DY4), 1871 (V55H-BT5), 1881 (Q2WM-RQZ7)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "henry-james",
      "ann-james"
    ],
    "spouses": [
      "thomas-wilks"
    ],
    "children": [
      "george-wilks"
    ],
    "siblings": []
  },
  {
    "id": "george-lusty",
    "name": "George Lusty (Jr.)",
    "shortTitle": "George Lusty Jr.",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandfather (Berkeley/Lydney)",
    "generation": -6,
    "x": 10228,
    "y": 2700,
    "w": 245,
    "h": 138,
    "birthDate": "chr. March 12, 1815",
    "birthPlace": "Berkeley, Gloucestershire, England",
    "deathDate": "Post-1851",
    "deathPlace": "Lydney, Gloucestershire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1815 – post-1851 · Gloucs.",
    "cardPlace": "Berkeley → Purton, Lydney, Gloucs.",
    "cardDetail": "FS MJ8X-41X · chr. 12 Mar 1815",
    "bio": "Son of George Lusty Sr. and Hannah Nelmes, christened March 12, 1815 in Berkeley, Gloucestershire. Worked as a labourer in Purton, Lydney (1841 & 1851 censuses) with wife Harriet Evans and children including Caroline (Lusty) Wilks.",
    "stories": [],
    "sources": [
      {
        "label": "1815 Berkeley Baptism & 1841–1851 Lydney Censuses",
        "detail": "Baptism 12 Mar 1815 Berkeley (NY95-J3G / NYBS-CQ2); 1841 Purton, Lydney (M7MX-CGN); 1851 Lydney (SGTK-2HN / SGTK-2HK)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "george-lusty-sr",
      "hannah-nelmes"
    ],
    "spouses": [
      "harriet-evans"
    ],
    "children": [
      "caroline-lusty"
    ],
    "siblings": []
  },
  {
    "id": "harriet-evans",
    "name": "Harriet (Evans) Lusty",
    "shortTitle": "Harriet Evans",
    "maidenName": "Evans",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandmother (Worcestershire)",
    "generation": -6,
    "x": 10534,
    "y": 2700,
    "w": 245,
    "h": 138,
    "birthDate": "c. 1814–1817",
    "birthPlace": "Eldersfield, Worcestershire, England",
    "deathDate": "Post-1851",
    "deathPlace": "Lydney, Gloucestershire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1815 – post-1851 · Worcs.",
    "cardPlace": "Eldersfield, Worcs. → Lydney",
    "cardDetail": "FS MJ6S-56Q · 1841 & 1851 Censuses",
    "bio": "Born circa 1814–1817 in Eldersfield, Worcestershire; wife of George Lusty Jr. in Purton, Lydney, Gloucestershire (1841 & 1851 censuses) and mother of Caroline (Lusty) Wilks.",
    "stories": [],
    "sources": [
      {
        "label": "1841 & 1851 Lydney Censuses (MJ6S-56Q)",
        "detail": "1841 Purton, Lydney (M7MX-CGN) and 1851 Lydney (SGTK-2HK)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "george-lusty"
    ],
    "children": [
      "caroline-lusty"
    ],
    "siblings": []
  },
  {
    "id": "john-dawson",
    "name": "John Dawson",
    "shortTitle": "John Dawson",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandfather (West Ardsley)",
    "generation": -6,
    "x": 11317,
    "y": 2700,
    "w": 240,
    "h": 138,
    "birthDate": "Early 19th Century",
    "birthPlace": "Yorkshire, England",
    "deathDate": "19th Century",
    "deathPlace": "Yorkshire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1836 · West Ardsley",
    "cardPlace": "West Ardsley (Woodkirk), Yorks.",
    "cardDetail": "FS MR71-NQB · 1836 Baptism Record",
    "bio": "Named with wife Lucy in the September 18, 1836 West Ardsley (Woodkirk), Yorkshire parish baptism of daughter Sarah Jane (Dawson) Roberts.",
    "stories": [],
    "sources": [
      {
        "label": "Yorkshire Bishop's Transcripts (18 Sep 1836)",
        "detail": "FS ARK 68KY-7249 (PID MR71-NQB): West Ardsley baptism of Sarah Jane Dawson, parents John & Lucy Dawson."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "lucy-dawson"
    ],
    "children": [
      "sarah-jane-dawson"
    ],
    "siblings": []
  },
  {
    "id": "lucy-dawson",
    "name": "Lucy (—) Dawson",
    "shortTitle": "Lucy Dawson",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 4x Great-Grandmother (West Ardsley)",
    "generation": -6,
    "x": 11619,
    "y": 2700,
    "w": 240,
    "h": 138,
    "birthDate": "Early 19th Century",
    "birthPlace": "Yorkshire, England",
    "deathDate": "19th Century",
    "deathPlace": "Yorkshire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1836 · West Ardsley",
    "cardPlace": "West Ardsley (Woodkirk), Yorks.",
    "cardDetail": "FS MR71-N7C · 1836 Baptism Record",
    "bio": "Wife of John Dawson and mother of Sarah Jane (Dawson) Roberts, baptized September 18, 1836 at West Ardsley (Woodkirk), Yorkshire.",
    "stories": [],
    "sources": [
      {
        "label": "Yorkshire Bishop's Transcripts (18 Sep 1836)",
        "detail": "FS ARK 68KY-7249 (PID MR71-N7C): West Ardsley baptism of Sarah Jane Dawson."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "john-dawson"
    ],
    "children": [
      "sarah-jane-dawson"
    ],
    "siblings": []
  },
  {
    "id": "henry-james",
    "name": "Henry James",
    "shortTitle": "Henry James",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 5x Great-Grandfather (Herefordshire)",
    "generation": -7,
    "x": 9561,
    "y": 2340,
    "w": 240,
    "h": 138,
    "birthDate": "Late 18th Century",
    "birthPlace": "Whitchurch, Herefordshire, England",
    "deathDate": "19th Century",
    "deathPlace": "Herefordshire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1811 · Herefordshire",
    "cardPlace": "Whitchurch, Herefordshire, England",
    "cardDetail": "1811 Whitchurch Baptism · Father",
    "bio": "Named with wife Ann in the November 3, 1811 Whitchurch, Herefordshire Bishop's Transcript baptism of daughter Esther 'Hester' (James) Wilks.",
    "stories": [],
    "sources": [
      {
        "label": "Herefordshire Bishop's Transcripts (3 Nov 1811)",
        "detail": "FS ARK 7K3N-5C6Z: Whitchurch baptism of Esther James, daughter of Henry & Ann James."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "ann-james"
    ],
    "children": [
      "esther-james"
    ],
    "siblings": []
  },
  {
    "id": "ann-james",
    "name": "Ann (—) James",
    "shortTitle": "Ann James",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 5x Great-Grandmother (Herefordshire)",
    "generation": -7,
    "x": 9863,
    "y": 2340,
    "w": 240,
    "h": 138,
    "birthDate": "Late 18th Century",
    "birthPlace": "Whitchurch, Herefordshire, England",
    "deathDate": "19th Century",
    "deathPlace": "Herefordshire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1811 · Herefordshire",
    "cardPlace": "Whitchurch, Herefordshire, England",
    "cardDetail": "1811 Whitchurch Baptism · Mother",
    "bio": "Wife of Henry James and mother of Esther 'Hester' (James) Wilks, christened November 3, 1811 in Whitchurch, Herefordshire.",
    "stories": [],
    "sources": [
      {
        "label": "Herefordshire Bishop's Transcripts (3 Nov 1811)",
        "detail": "FS ARK 7K3N-5C6Z: Whitchurch baptism of Esther James."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "henry-james"
    ],
    "children": [
      "esther-james"
    ],
    "siblings": []
  },
  {
    "id": "george-lusty-sr",
    "name": "George Lusty (Sr.)",
    "shortTitle": "George Lusty Sr.",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 5x Great-Grandfather (Gloucestershire)",
    "generation": -7,
    "x": 10184,
    "y": 2340,
    "w": 245,
    "h": 138,
    "birthDate": "chr. March 4, 1792",
    "birthPlace": "King's Stanley, Gloucestershire, England",
    "deathDate": "bur. July 27, 1836 (Age 44)",
    "deathPlace": "Berkeley, Gloucestershire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1792 – 1836 · Gloucs.",
    "cardPlace": "King's Stanley → Berkeley, Gloucs.",
    "cardDetail": "FS 9X9Z-C47 · 25 Parish Sources",
    "bio": "Son of Arthur and Hannah Lusty, christened March 4, 1792 in King's Stanley, Gloucestershire. Married Hannah Nelmes on June 15, 1812 in Berkeley, Gloucestershire; father of George Lusty Jr. (chr. 1815). Buried July 27, 1836 in Berkeley. Documented across 25 primary parish sources.",
    "stories": [],
    "sources": [
      {
        "label": "Gloucestershire Parish Registers (9X9Z-C47)",
        "detail": "Baptism 4 Mar 1792 King's Stanley (J381-KLR), marriage 15 Jun 1812 Berkeley (N2RG-9MD), and burial 27 Jul 1836 Berkeley (25 attached sources)."
      }
    ],
    "researchLeads": [],
    "parents": [
      "arthur-lusty",
      "hannah-lusty"
    ],
    "spouses": [
      "hannah-nelmes"
    ],
    "children": [
      "george-lusty"
    ],
    "siblings": []
  },
  {
    "id": "hannah-nelmes",
    "name": "Hannah (Nelmes) Lusty",
    "shortTitle": "Hannah Nelmes",
    "maidenName": "Nelmes",
    "nicknames": [],
    "role": "Maternal 5x Great-Grandmother (Berkeley, Gloucs.)",
    "generation": -7,
    "x": 10492,
    "y": 2340,
    "w": 245,
    "h": 138,
    "birthDate": "Late 18th Century",
    "birthPlace": "Berkeley, Gloucestershire, England",
    "deathDate": "19th Century",
    "deathPlace": "Berkeley, Gloucestershire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "m. 1812 · Berkeley, Gloucs.",
    "cardPlace": "Berkeley, Gloucestershire, England",
    "cardDetail": "FS KHL3-1HS · m. 15 Jun 1812",
    "bio": "Married George Lusty Sr. on June 15, 1812 in Berkeley, Gloucestershire; mother of George Lusty Jr. (chr. March 12, 1815, Berkeley).",
    "stories": [],
    "sources": [
      {
        "label": "Gloucestershire Parish Marriages & Baptisms (KHL3-1HS)",
        "detail": "15 Jun 1812 Berkeley marriage (N2RG-9MD) and 12 Mar 1815 baptism of son George Lusty (NY95-J3G)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "george-lusty-sr"
    ],
    "children": [
      "george-lusty"
    ],
    "siblings": []
  },
  {
    "id": "arthur-lusty",
    "name": "Arthur Lusty",
    "shortTitle": "Arthur Lusty",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 6x Great-Grandfather (King's Stanley)",
    "generation": -8,
    "x": 10026,
    "y": 1980,
    "w": 255,
    "h": 138,
    "birthDate": "chr. April 2, 1758",
    "birthPlace": "King's Stanley, Gloucestershire, England",
    "deathDate": "May 11, 1831 (bur. May 15, Age 73)",
    "deathPlace": "King's Stanley, Gloucestershire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1758 – 1831 · Gloucestershire",
    "cardPlace": "King's Stanley, Gloucestershire",
    "cardDetail": "FS L7TY-H5S · 10 Parish Sources",
    "bio": "Deepest primary-verified ancestor on Sadie 'Paddy' Wilks's English maternal line! Christened April 2, 1758 in King's Stanley, Gloucestershire; married Hannah on June 5, 1786 in King's Stanley; father of George Lusty Sr. (chr. 1792). Died May 11, 1831 and buried May 15, 1831 at King's Stanley (10 attached parish sources).",
    "stories": [],
    "sources": [
      {
        "label": "Gloucestershire Parish Registers (L7TY-H5S)",
        "detail": "Christening 2 Apr 1758, marriage 5 Jun 1786, and burial 15 May 1831 at King's Stanley, Gloucestershire (10 primary sources)."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "hannah-lusty"
    ],
    "children": [
      "george-lusty-sr"
    ],
    "siblings": []
  },
  {
    "id": "hannah-lusty",
    "name": "Hannah (—) Lusty",
    "shortTitle": "Hannah Lusty",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 6x Great-Grandmother (King's Stanley)",
    "generation": -8,
    "x": 10342,
    "y": 1980,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1760s",
    "birthPlace": "Gloucestershire, England",
    "deathDate": "19th Century",
    "deathPlace": "King's Stanley, Gloucestershire, England",
    "occupations": [],
    "addresses": [],
    "lineageGroup": "direct-maternal-uk",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "m. 1786 · Gloucestershire",
    "cardPlace": "King's Stanley, Gloucestershire",
    "cardDetail": "FS L71K-334 · m. 5 Jun 1786",
    "bio": "Married Arthur Lusty on June 5, 1786 in King's Stanley, Gloucestershire; mother of George Lusty Sr. (chr. March 4, 1792).",
    "stories": [],
    "sources": [
      {
        "label": "Gloucestershire Parish Registers (L71K-334)",
        "detail": "5 Jun 1786 King's Stanley marriage to Arthur Lusty and 1792 baptism of son George Lusty."
      }
    ],
    "researchLeads": [],
    "parents": [],
    "spouses": [
      "arthur-lusty"
    ],
    "children": [
      "george-lusty-sr"
    ],
    "siblings": []
  }
];

  var UNIONS = [
  {
    "id": "u-vandoveracke-plouvier",
    "p1": "henry-fayson-van-doveracke",
    "p2": "rebecca-plouvier",
    "label": "York Co., VA",
    "isDirectLine": true
  },
  {
    "id": "u-thomas-mary-kerby",
    "p1": "thomas-kerby",
    "p2": "mary-kerby",
    "label": "Charles Parish, VA",
    "isDirectLine": true
  },
  {
    "id": "u-clark-fason",
    "p1": "john-clark",
    "p2": "elizabeth-fason",
    "label": "c. 1671 · VA",
    "isDirectLine": true
  },
  {
    "id": "u-owen-jennings",
    "p1": "bartholomew-owen",
    "p2": "joanna-jennings",
    "label": "Surry Co., VA",
    "isDirectLine": true
  },
  {
    "id": "u-brooke-booth",
    "p1": "robert-brooke-sr",
    "p2": "catherine-booth",
    "label": "by 1689 · VA",
    "isDirectLine": true
  },
  {
    "id": "u-orme-barrow",
    "p1": "james-orme",
    "p2": "elizabeth-barrow",
    "label": "Co. Mayo",
    "isDirectLine": true
  },
  {
    "id": "u-johnston-leslie",
    "p1": "james-johnston",
    "p2": "elizabeth-leslie",
    "label": "Ireland",
    "isDirectLine": true
  },
  {
    "id": "u-robert-catherine",
    "p1": "robert-kerby",
    "p2": "catherine-clarke",
    "label": "m. 1690 · VA",
    "date": "by Jan 1690",
    "place": "Charles Parish, VA",
    "isDirectLine": true,
    "children": [
      "john-kerby"
    ]
  },
  {
    "id": "u-william-lydia",
    "p1": "william-owen",
    "p2": "lydia-lansford",
    "label": "pre-1713 · VA",
    "date": "pre-1713",
    "place": "Colony of Virginia",
    "isDirectLine": true,
    "children": [
      "joanna-owen"
    ]
  },
  {
    "id": "u-leonard-mary",
    "p1": "leonard-tarrant-sr",
    "p2": "mary-brooke",
    "label": "c. 1713 · VA",
    "date": "c. 1713",
    "place": "Essex County, VA",
    "isDirectLine": true,
    "children": [
      "leonard-douthitt-tarrant"
    ]
  },
  {
    "id": "u-john-joanna",
    "p1": "john-kerby",
    "p2": "joanna-owen",
    "label": "m. 1729 · VA",
    "date": "1729",
    "place": "Goochland Co., VA",
    "isDirectLine": true,
    "children": [
      "david-kirby"
    ]
  },
  {
    "id": "u-george-elizabeth",
    "p1": "george-leech",
    "p2": "elizabeth-nicholson",
    "label": "Mayo / Sligo",
    "date": "c. 1690s",
    "place": "Mayo / Sligo, Ireland",
    "isDirectLine": true,
    "children": [
      "john-leech"
    ]
  },
  {
    "id": "u-robert-elizabeth",
    "p1": "robert-orme",
    "p2": "elizabeth-johnston",
    "label": "Co. Mayo",
    "date": "c. 1710s",
    "place": "County Mayo, Ireland",
    "isDirectLine": true,
    "children": [
      "mary-orme"
    ]
  },
  {
    "id": "u-david-elizabeth",
    "p1": "david-kirby",
    "p2": "elizabeth-tarrant",
    "label": "m. 1756 · VA",
    "date": "1756",
    "place": "Henry Co., VA",
    "isDirectLine": true,
    "children": [
      "solomon-kerby"
    ]
  },
  {
    "id": "u-john-mary-orme",
    "p1": "john-leech",
    "p2": "mary-orme",
    "label": "Ireland",
    "date": "1740s",
    "place": "Ireland",
    "isDirectLine": true,
    "children": [
      "robert-leech"
    ]
  },
  {
    "id": "u-solomon-frances",
    "p1": "solomon-kerby",
    "p2": "frances-ellison",
    "label": "m. 1794 · KY",
    "date": "1794",
    "place": "Warren Co., KY",
    "isDirectLine": true,
    "children": [
      "agnes-kirby"
    ]
  },
  {
    "id": "u-robert-julia",
    "p1": "robert-leech",
    "p2": "julia-burke",
    "label": "Sligo",
    "date": "c. 1780s",
    "place": "County Sligo, Ireland",
    "isDirectLine": true,
    "children": [
      "anne-leech"
    ]
  },
  {
    "id": "u-obediah-agnes",
    "p1": "obediah-hudson",
    "p2": "agnes-kirby",
    "label": "m. 1822 · MO",
    "date": "1822",
    "place": "Missouri",
    "isDirectLine": true,
    "children": [
      "louisa-jane-hudson"
    ]
  },
  {
    "id": "u-phillip-anne",
    "p1": "phillip-atkinson-sr",
    "p2": "anne-leech",
    "label": "m. 1811 · Sligo",
    "date": "1811-05-15",
    "place": "Killala & Achonry, Ireland",
    "isDirectLine": true,
    "children": [
      "dr-philip-atkinson"
    ]
  },
  {
    "id": "u-henry-lucinda",
    "p1": "henry-francis-campbell",
    "p2": "lucinda-leach",
    "label": "m. 1824 · Sligo",
    "date": "1824",
    "place": "County Sligo, Ireland",
    "isDirectLine": true,
    "children": [
      "lucy-campbell"
    ]
  },
  {
    "id": "u-jonathan-louisa",
    "p1": "jonathan-nathan-ewing",
    "p2": "louisa-jane-hudson",
    "label": "m. 1848 · IA",
    "date": "1848",
    "place": "Iowa / Missouri",
    "isDirectLine": true,
    "children": [
      "mary-delilah-ewing"
    ]
  },
  {
    "id": "u-philip-lucy",
    "p1": "dr-philip-atkinson",
    "p2": "lucy-campbell",
    "label": "m. 1853 · IL",
    "date": "1853-08-25",
    "place": "Peoria Co., IL",
    "isDirectLine": true,
    "children": [
      "edwin-victor-atkinson"
    ]
  },
  {
    "id": "u-luther-mary",
    "p1": "luther-rose-phillips",
    "p2": "mary-delilah-ewing",
    "label": "m. 1864",
    "date": "c. 1870s",
    "place": "Lake Co., CA",
    "isDirectLine": true,
    "children": [
      "walter-leonidas-phillips"
    ]
  },
  {
    "id": "u-edwin-mathilde",
    "p1": "edwin-victor-atkinson",
    "p2": "mathilde-mueller",
    "label": "c. 1886 · CA",
    "date": "c. 1886",
    "place": "California",
    "isDirectLine": true,
    "children": [
      "vesta-atkinson"
    ]
  },
  {
    "id": "u-walter-vesta",
    "p1": "walter-leonidas-phillips",
    "p2": "vesta-atkinson",
    "label": "Oakland, CA",
    "date": "c. 1919",
    "place": "Oakland, CA",
    "isDirectLine": true,
    "children": [
      "robert-james-phillips"
    ]
  },
  {
    "id": "u-robert-sadie",
    "p1": "robert-james-phillips",
    "p2": "sadie-paddy-wilks",
    "label": "m. Aug 1944 · UK",
    "date": "Jul–Sep 1944 (GRO Q3)",
    "place": "Leeds, West Riding of Yorkshire, England (GRO Vol. 9b, p. 442)",
    "isDirectLine": true,
    "children": [
      "charles-tyson-phillips",
      "margery-phillips-cadelago",
      "rob-phillips",
      "john-alexander-phillips",
      "gwenda-phillips-mcquilkin"
    ]
  },
  {
    "id": "u-marota",
    "p1": "fernando-marota",
    "p2": "theresa-marota",
    "label": "pre-1920 · SF",
    "date": "pre-1920",
    "place": "San Francisco, CA",
    "isDirectLine": false,
    "children": [
      "fred-marota-jr",
      "sal-marota",
      "nick-marota",
      "cecilia-marota"
    ]
  },
  {
    "id": "u-alberto-jennie",
    "p1": "alberto-cadelago",
    "p2": "jennie-deri",
    "label": "m. 1916",
    "date": "pre-1917",
    "place": "Italy or California",
    "isDirectLine": true,
    "children": [
      "virginia-cadelago",
      "clara-cadelago",
      "ernest-cadelago",
      "harry-a-cadelago",
      "angelo-cadelago"
    ]
  },
  {
    "id": "u-giuseppe-albina",
    "p1": "giuseppe-granelli",
    "p2": "albina-bonardi",
    "label": "m. 1925",
    "date": "c. 1920s",
    "place": "Bedonia / San Francisco",
    "isDirectLine": true,
    "children": [
      "helen-granelli"
    ]
  },
  {
    "id": "u-ernest-cecilia",
    "p1": "ernest-cadelago",
    "p2": "cecilia-marota",
    "label": "m. 1942",
    "date": "c. 1942–43",
    "place": "San Francisco, CA",
    "isDirectLine": false,
    "children": [
      "christopher-cadelago",
      "teresa-cadelago",
      "paul-cadelago",
      "jean-cadelago"
    ]
  },
  {
    "id": "u-harry-helen",
    "p1": "harry-a-cadelago",
    "p2": "helen-granelli",
    "label": "m. 1945 · SF",
    "date": "c. 1940s–50s",
    "place": "San Francisco, CA",
    "isDirectLine": true,
    "children": [
      "harry-cadelago-jr",
      "elaine-cadelago-king"
    ]
  },
  {
    "id": "u-harryjr-rosanne",
    "p1": "harry-cadelago-jr",
    "p2": "rosanne-cadelago",
    "label": "Napa",
    "date": "",
    "place": "Napa, CA",
    "isDirectLine": false,
    "children": []
  },
  {
    "id": "u-harryjr-margery",
    "p1": "harry-cadelago-jr",
    "p2": "margery-phillips-cadelago",
    "label": "m. 1974 · Napa",
    "date": "",
    "place": "Napa, CA",
    "isDirectLine": true,
    "children": [
      "angela-cadelago-zullinger",
      "michael-john-cadelago",
      "joseph-cadelago"
    ]
  },
  {
    "id": "u-elaine-jim",
    "p1": "elaine-cadelago-king",
    "p2": "jim-king",
    "label": "m. 1982",
    "date": "",
    "place": "California",
    "isDirectLine": false,
    "children": [
      "robert-king"
    ]
  },
  {
    "id": "u-angela-chad",
    "p1": "angela-cadelago-zullinger",
    "p2": "chad-zullinger",
    "label": "Napa / SF",
    "date": "",
    "place": "California",
    "isDirectLine": false,
    "children": [
      "ellen-zullinger",
      "hannah-zullinger"
    ]
  },
  {
    "id": "u-joe-amanda",
    "p1": "joseph-cadelago",
    "p2": "amanda-cadelago",
    "label": "m. 2003 · St. Helena",
    "date": "June 21, 2003",
    "place": "St. Helena Catholic Church, St. Helena, CA",
    "isDirectLine": false,
    "children": []
  },
  {
    "id": "u-fortunato-rosa",
    "p1": "fortunato-marota",
    "p2": "rosa-imparato",
    "label": "",
    "isDirectLine": false,
    "children": [
      "giuseppe-marota"
    ]
  },
  {
    "id": "u-gennaro-antonia",
    "p1": "gennaro-trifilio",
    "p2": "antonia-benvenuto",
    "label": "",
    "isDirectLine": false,
    "children": [
      "maria-teresa-trifilio"
    ]
  },
  {
    "id": "u-domenico-annarosa",
    "p1": "domenico-laino",
    "p2": "anna-rosa-magurno",
    "label": "",
    "isDirectLine": false,
    "children": [
      "pietro-maria-laino"
    ]
  },
  {
    "id": "u-nicola-innocenza",
    "p1": "nicola-pignataro",
    "p2": "innocenza-vivona",
    "label": "",
    "isDirectLine": false,
    "children": [
      "maria-antonia-pignataro"
    ]
  },
  {
    "id": "u-giuseppe-mariateresa",
    "p1": "giuseppe-marota",
    "p2": "maria-teresa-trifilio",
    "label": "m. 1829",
    "isDirectLine": false,
    "children": [
      "giacomo-marota"
    ]
  },
  {
    "id": "u-pietro-mariaantonia",
    "p1": "pietro-maria-laino",
    "p2": "maria-antonia-pignataro",
    "label": "m. 1844",
    "isDirectLine": false,
    "children": [
      "emmanuele-laino"
    ]
  },
  {
    "id": "u-giacomo-emmanuele",
    "p1": "giacomo-marota",
    "p2": "emmanuele-laino",
    "label": "m. 1877",
    "isDirectLine": false,
    "children": [
      "fernando-marota"
    ]
  },
  {
    "id": "u-vincenzo-grazia",
    "p1": "vincenzo-de-felice",
    "p2": "grazia-raimondi",
    "label": "",
    "isDirectLine": false,
    "children": [
      "theresa-marota"
    ]
  },
  {
    "id": "u-giovanni-francesca-deri",
    "p1": "giovanni-domenico-deri-sr",
    "p2": "francesca-carubi",
    "label": "",
    "isDirectLine": true,
    "children": [
      "sabatino-deri"
    ]
  },
  {
    "id": "u-giuliano-rosa-moni",
    "p1": "giuliano-moni",
    "p2": "rosa-puccini",
    "label": "m. 1812",
    "isDirectLine": true,
    "children": [
      "luisa-moni"
    ]
  },
  {
    "id": "u-sabatino-luisa-deri",
    "p1": "sabatino-deri",
    "p2": "luisa-moni",
    "label": "m. 1836",
    "isDirectLine": true,
    "children": [
      "giovanni-alessandro-deri"
    ]
  },
  {
    "id": "u-giovanni-antonia-deri",
    "p1": "giovanni-alessandro-deri",
    "p2": "antonia-galligani",
    "label": "m. 1870",
    "isDirectLine": true,
    "children": [
      "giovanni-domenico-deri"
    ]
  },
  {
    "id": "u-leopoldo-antonia-delcorso",
    "p1": "leopoldo-del-corso",
    "p2": "antonia-sbrana",
    "label": "",
    "isDirectLine": true,
    "children": [
      "luisa-del-corso"
    ]
  },
  {
    "id": "u-giovanni-luisa-deri",
    "p1": "giovanni-domenico-deri",
    "p2": "luisa-del-corso",
    "label": "m. 1897",
    "isDirectLine": true,
    "children": [
      "jennie-deri"
    ]
  },
  {
    "id": "u-giovanni-margherita-granelli",
    "p1": "giovanni-granelli",
    "p2": "margherita-mazza",
    "label": "",
    "isDirectLine": true,
    "children": [
      "giuseppe-granelli"
    ]
  },
  {
    "id": "u-angelo-francesca-bonardi",
    "p1": "angelo-bonardi",
    "p2": "francesca-ponzini",
    "label": "",
    "isDirectLine": true,
    "children": [
      "albina-bonardi",
      "delcisa-bonardi"
    ]
  },
  {
    "id": "u-james-eliza-phillips",
    "p1": "james-phillips-iii",
    "p2": "eliza-douglass",
    "label": "m. 1821",
    "isDirectLine": true,
    "children": [
      "luther-rose-phillips"
    ]
  },
  {
    "id": "u-carl-henrietta-mueller",
    "p1": "carl-mueller",
    "p2": "henrietta-mueller",
    "label": "",
    "isDirectLine": true,
    "children": [
      "wilhelm-mueller"
    ]
  },
  {
    "id": "u-johann-wilhelmina-ackermann",
    "p1": "johann-peter-ackermann",
    "p2": "wilhelmina-heueser",
    "label": "",
    "isDirectLine": true,
    "children": [
      "wilhelmine-ackermann"
    ]
  },
  {
    "id": "u-wilhelm-wilhelmine-mueller",
    "p1": "wilhelm-mueller",
    "p2": "wilhelmine-ackermann",
    "label": "",
    "isDirectLine": true,
    "children": [
      "mathilde-mueller"
    ]
  },
  {
    "id": "u-arthur-hannah-lusty",
    "p1": "arthur-lusty",
    "p2": "hannah-lusty",
    "label": "m. 1786",
    "isDirectLine": true,
    "children": [
      "george-lusty-sr"
    ]
  },
  {
    "id": "u-henry-ann-james",
    "p1": "henry-james",
    "p2": "ann-james",
    "label": "",
    "isDirectLine": true,
    "children": [
      "esther-james"
    ]
  },
  {
    "id": "u-george-hannah-lusty",
    "p1": "george-lusty-sr",
    "p2": "hannah-nelmes",
    "label": "m. 1812",
    "isDirectLine": true,
    "children": [
      "george-lusty"
    ]
  },
  {
    "id": "u-thomas-esther-wilks",
    "p1": "thomas-wilks",
    "p2": "esther-james",
    "label": "m. 1831",
    "isDirectLine": true,
    "children": [
      "george-wilks"
    ]
  },
  {
    "id": "u-george-harriet-lusty",
    "p1": "george-lusty",
    "p2": "harriet-evans",
    "label": "",
    "isDirectLine": true,
    "children": [
      "caroline-lusty"
    ]
  },
  {
    "id": "u-john-lucy-dawson",
    "p1": "john-dawson",
    "p2": "lucy-dawson",
    "label": "",
    "isDirectLine": true,
    "children": [
      "sarah-jane-dawson"
    ]
  },
  {
    "id": "u-george-caroline-wilks",
    "p1": "george-wilks",
    "p2": "caroline-lusty",
    "label": "m. 1858",
    "isDirectLine": true,
    "children": [
      "alfred-wilks"
    ]
  },
  {
    "id": "u-william-sarah-pritchard",
    "p1": "william-pritchard",
    "p2": "sarah-ann-hall",
    "label": "m. 1863",
    "isDirectLine": true,
    "children": [
      "beatrice-alice-pritchard"
    ]
  },
  {
    "id": "u-george-sarah-roberts",
    "p1": "george-roberts",
    "p2": "sarah-jane-dawson",
    "label": "m. 1857",
    "isDirectLine": true,
    "children": [
      "harry-roberts"
    ]
  },
  {
    "id": "u-john-emma-walker",
    "p1": "john-walker",
    "p2": "emma-walker",
    "label": "",
    "isDirectLine": true,
    "children": [
      "florence-emma-walker"
    ]
  },
  {
    "id": "u-alfred-beatrice-wilks",
    "p1": "alfred-wilks",
    "p2": "beatrice-alice-pritchard",
    "label": "m. 1893",
    "isDirectLine": true,
    "children": [
      "arthur-george-wilks"
    ]
  },
  {
    "id": "u-harry-florence-roberts",
    "p1": "harry-roberts",
    "p2": "florence-emma-walker",
    "label": "m. 1895",
    "isDirectLine": true,
    "children": [
      "margery-roberts"
    ]
  },
  {
    "id": "u-arthur-margery-wilks",
    "p1": "arthur-george-wilks",
    "p2": "margery-roberts",
    "label": "m. 1918",
    "isDirectLine": true,
    "children": [
      "sadie-paddy-wilks",
      "john-gordon-wilks",
      "gwenda-wilks-stephenson",
      "robert-wilks"
    ]
  },
  {
    "id": "u-tyson-elia",
    "p1": "charles-tyson-phillips",
    "p2": "elia-phillips",
    "label": "",
    "isDirectLine": false,
    "children": []
  },
  {
    "id": "u-rob-joy",
    "p1": "rob-phillips",
    "p2": "joy-phillips",
    "label": "",
    "isDirectLine": false,
    "children": []
  },
  {
    "id": "u-john-patty",
    "p1": "john-alexander-phillips",
    "p2": "patty-kilpatrick-phillips",
    "label": "m. 1978",
    "isDirectLine": false,
    "children": [
      "kevin-james-phillips",
      "erin-elizabeth-phillips"
    ]
  },
  {
    "id": "u-gwenda-john-mcquilkin",
    "p1": "gwenda-phillips-mcquilkin",
    "p2": "john-scott-mcquilkin",
    "label": "m. 1984",
    "isDirectLine": false,
    "children": [
      "lindsey-mcquilkin",
      "hannah-mcquilkin",
      "sadie-mcquilkin"
    ]
  },
  {
    "id": "u-hannah-connor-eaton",
    "p1": "hannah-mcquilkin",
    "p2": "connor-eaton",
    "label": "m. 2014",
    "isDirectLine": false,
    "children": []
  },
  {
    "id": "u-sadie-chris-groskaufmanis",
    "p1": "sadie-mcquilkin",
    "p2": "chris-groskaufmanis",
    "label": "",
    "isDirectLine": false,
    "children": []
  }
];

  var EDGES = [
  {
    "fromType": "union",
    "from": "u-vandoveracke-plouvier",
    "to": "elizabeth-fason",
    "kind": "blood",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-thomas-mary-kerby",
    "to": "robert-kerby",
    "kind": "blood",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-clark-fason",
    "to": "catherine-clarke",
    "kind": "blood",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-owen-jennings",
    "to": "william-owen",
    "kind": "blood",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-brooke-booth",
    "to": "mary-brooke",
    "kind": "blood",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-orme-barrow",
    "to": "robert-orme",
    "kind": "blood",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-johnston-leslie",
    "to": "elizabeth-johnston",
    "kind": "blood",
    "isDirectLine": true
  },
  {
    "fromType": "person",
    "from": "lewis-atkinson",
    "to": "phillip-atkinson-sr",
    "kind": "blood",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-jonathan-louisa",
    "to": "allen-ralph-ewing",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-jonathan-louisa",
    "to": "obediah-hudson-ewing",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-jonathan-louisa",
    "to": "beza-leel-ewing",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-philip-lucy",
    "to": "lillie-atkinson",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-philip-lucy",
    "to": "eugene-l-atkinson",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-philip-lucy",
    "to": "george-theodore-atkinson",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-luther-mary",
    "to": "almery-jane-phillips",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-luther-mary",
    "to": "ann-viela-phillips",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-luther-mary",
    "to": "alice-emma-phillips",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-luther-mary",
    "to": "xerxes-alexander-phillips",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-luther-mary",
    "to": "loretta-phillips-brush",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "person",
    "from": "walter-leonidas-phillips",
    "to": "ruby-alice-phillips",
    "kind": "blood",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-robert-catherine",
    "to": "john-kerby",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-william-lydia",
    "to": "joanna-owen",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-leonard-mary",
    "to": "leonard-douthitt-tarrant",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-john-joanna",
    "to": "david-kirby",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "person",
    "from": "leonard-douthitt-tarrant",
    "to": "elizabeth-tarrant",
    "kind": "single-parent",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-george-elizabeth",
    "to": "john-leech",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-robert-elizabeth",
    "to": "mary-orme",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-david-elizabeth",
    "to": "solomon-kerby",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-john-mary-orme",
    "to": "robert-leech",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-solomon-frances",
    "to": "agnes-kirby",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-robert-julia",
    "to": "anne-leech",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-obediah-agnes",
    "to": "louisa-jane-hudson",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-phillip-anne",
    "to": "dr-philip-atkinson",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-henry-lucinda",
    "to": "lucy-campbell",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-jonathan-louisa",
    "to": "mary-delilah-ewing",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-philip-lucy",
    "to": "edwin-victor-atkinson",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-luther-mary",
    "to": "walter-leonidas-phillips",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-edwin-mathilde",
    "to": "vesta-atkinson",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-walter-vesta",
    "to": "robert-james-phillips",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-robert-sadie",
    "to": "margery-phillips-cadelago",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "person",
    "from": "house-cadelago",
    "to": "alberto-cadelago",
    "kind": "horizon",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-marota",
    "to": "fred-marota-jr",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-marota",
    "to": "sal-marota",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-marota",
    "to": "nick-marota",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-marota",
    "to": "cecilia-marota",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-alberto-jennie",
    "to": "ernest-cadelago",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-alberto-jennie",
    "to": "virginia-cadelago",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-alberto-jennie",
    "to": "angelo-cadelago",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-alberto-jennie",
    "to": "harry-a-cadelago",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-alberto-jennie",
    "to": "alfred-cadelago",
    "kind": "unconfirmed",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-giuseppe-albina",
    "to": "helen-granelli",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-ernest-cecilia",
    "to": "christopher-cadelago",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-ernest-cecilia",
    "to": "teresa-cadelago",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-ernest-cecilia",
    "to": "paul-cadelago",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-ernest-cecilia",
    "to": "jean-cadelago",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "person",
    "from": "virginia-cadelago",
    "to": "al-ceresa",
    "kind": "single-parent",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-harry-helen",
    "to": "harry-cadelago-jr",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-harry-helen",
    "to": "elaine-cadelago-king",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-harryjr-margery",
    "to": "angela-cadelago-zullinger",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-harryjr-margery",
    "to": "michael-john-cadelago",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-harryjr-margery",
    "to": "joseph-cadelago",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-elaine-jim",
    "to": "robert-king",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-angela-chad",
    "to": "ellen-zullinger",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-angela-chad",
    "to": "hannah-zullinger",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "person",
    "from": "robert-wilks",
    "to": "stewart-wilks",
    "kind": "unconfirmed",
    "isDirectLine": false,
    "label": "UK Wilks Cousin Branch"
  },
  {
    "fromType": "union",
    "from": "u-robert-sadie",
    "to": "charles-tyson-phillips",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-robert-sadie",
    "to": "rob-phillips",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-robert-sadie",
    "to": "john-alexander-phillips",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-robert-sadie",
    "to": "gwenda-phillips-mcquilkin",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-alberto-jennie",
    "to": "clara-cadelago",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-fortunato-rosa",
    "to": "giuseppe-marota",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-gennaro-antonia",
    "to": "maria-teresa-trifilio",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-domenico-annarosa",
    "to": "pietro-maria-laino",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-nicola-innocenza",
    "to": "maria-antonia-pignataro",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-giuseppe-mariateresa",
    "to": "giacomo-marota",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-pietro-mariaantonia",
    "to": "emmanuele-laino",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-giacomo-emmanuele",
    "to": "fernando-marota",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-vincenzo-grazia",
    "to": "theresa-marota",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-giovanni-francesca-deri",
    "to": "sabatino-deri",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-giuliano-rosa-moni",
    "to": "luisa-moni",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-sabatino-luisa-deri",
    "to": "giovanni-alessandro-deri",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-giovanni-antonia-deri",
    "to": "giovanni-domenico-deri",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-leopoldo-antonia-delcorso",
    "to": "luisa-del-corso",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-giovanni-luisa-deri",
    "to": "jennie-deri",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-giovanni-margherita-granelli",
    "to": "giuseppe-granelli",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-angelo-francesca-bonardi",
    "to": "albina-bonardi",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-angelo-francesca-bonardi",
    "to": "delcisa-bonardi",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-james-eliza-phillips",
    "to": "luther-rose-phillips",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-carl-henrietta-mueller",
    "to": "wilhelm-mueller",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-johann-wilhelmina-ackermann",
    "to": "wilhelmine-ackermann",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-wilhelm-wilhelmine-mueller",
    "to": "mathilde-mueller",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-arthur-hannah-lusty",
    "to": "george-lusty-sr",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-henry-ann-james",
    "to": "esther-james",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-george-hannah-lusty",
    "to": "george-lusty",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-thomas-esther-wilks",
    "to": "george-wilks",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-george-harriet-lusty",
    "to": "caroline-lusty",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-john-lucy-dawson",
    "to": "sarah-jane-dawson",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-george-caroline-wilks",
    "to": "alfred-wilks",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-william-sarah-pritchard",
    "to": "beatrice-alice-pritchard",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-george-sarah-roberts",
    "to": "harry-roberts",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-john-emma-walker",
    "to": "florence-emma-walker",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-alfred-beatrice-wilks",
    "to": "arthur-george-wilks",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-harry-florence-roberts",
    "to": "margery-roberts",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-arthur-margery-wilks",
    "to": "sadie-paddy-wilks",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "union",
    "from": "u-arthur-margery-wilks",
    "to": "john-gordon-wilks",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-arthur-margery-wilks",
    "to": "gwenda-wilks-stephenson",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-arthur-margery-wilks",
    "to": "robert-wilks",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-john-patty",
    "to": "kevin-james-phillips",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-john-patty",
    "to": "erin-elizabeth-phillips",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-gwenda-john-mcquilkin",
    "to": "lindsey-mcquilkin",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-gwenda-john-mcquilkin",
    "to": "hannah-mcquilkin",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "union",
    "from": "u-gwenda-john-mcquilkin",
    "to": "sadie-mcquilkin",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "person",
    "from": "antonia-righotto",
    "to": "alberto-cadelago",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "person",
    "from": "house-granelli",
    "to": "giovanni-granelli",
    "kind": "horizon",
    "isDirectLine": true
  },
  {
    "fromType": "person",
    "from": "house-bonardi",
    "to": "angelo-bonardi",
    "kind": "horizon",
    "isDirectLine": true
  },
  {
    "fromType": "person",
    "from": "clara-cadelago",
    "to": "ken-colgan",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "person",
    "from": "nathan-ewing",
    "to": "jonathan-nathan-ewing",
    "kind": "parent-child",
    "isDirectLine": true
  },
  {
    "fromType": "person",
    "from": "walter-leonidas-phillips",
    "to": "elmer-phillips",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "person",
    "from": "walter-leonidas-phillips",
    "to": "loren-phillips",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "person",
    "from": "rob-phillips",
    "to": "michael-thomas-phillips",
    "kind": "parent-child",
    "isDirectLine": false
  },
  {
    "fromType": "person",
    "from": "rob-phillips",
    "to": "kelly-marie-phillips",
    "kind": "parent-child",
    "isDirectLine": false
  }
];

  var CHRONICLE = [
  {
    "step": 1,
    "year": "1171 – 2026",
    "title": "Carta Geografica: Three Engraved Maps",
    "caption": "Natural Earth 1:50m copperplate geography spanning Ireland, Wales, Yorkshire, Normandy, Tuscany, Liguria, Bedonia, Calabria, Colonial Virginia, the Midwest, and California.",
    "targetId": null,
    "x": 1460,
    "y": 1180,
    "scale": 0.56
  },
  {
    "step": 2,
    "year": "1626 – 1693",
    "title": "Normandy Huguenots & Colonial Founders",
    "caption": "French Huguenot cooper Henry Fayson Van Doveracke (b. 1626 Normandy), Thomas Kerby (arr. 1639 VA), and Robert Brooke of Farmers Hall establish the earliest maternal roots in Virginia.",
    "targetId": "robert-brooke-sr",
    "x": 6566,
    "y": 820,
    "scale": 0.55
  },
  {
    "step": 3,
    "year": "1662 – 1752",
    "title": "Colonial Virginia Parishes",
    "caption": "Robert Kerby & Catherine Clarke, William Owen & Lydia Lansford, and Leonard Tarrant Sr. & Mary Brooke build multi-generational families along the York and Rappahannock rivers.",
    "targetId": "john-kerby",
    "x": 5186,
    "y": 1520,
    "scale": 0.62
  },
  {
    "step": 4,
    "year": "1643 – 1823",
    "title": "Sligo & Mayo Across Killala Bay",
    "caption": "Anglo-Irish ancestors George Leech, Robert Orme, and their descendants hold lands along Killala Bay in Counties Sligo and Mayo, linked by primary 1811 and 1824 Killala marriage bonds.",
    "targetId": "george-leech",
    "x": 8039,
    "y": 1720,
    "scale": 0.62
  },
  {
    "step": 5,
    "year": "1738 – 1811",
    "title": "Patriots of the American Revolution",
    "caption": "Gold-Star Patriots David Kirby (DAR #A065495, 1777 Henry Co. Oath) and Leonard Douthitt Tarrant (DAR #A212262, Guilford Courthouse supplies) anchor the Revolutionary generation.",
    "targetId": "david-kirby",
    "x": 5686,
    "y": 1980,
    "scale": 0.78
  },
  {
    "step": 6,
    "year": "1758 – 1898",
    "title": "Gloucestershire, Wales & Yorkshire Shires",
    "caption": "Newly verified British parish & census records trace Sadie Wilks's ancestry six generations back to Arthur Lusty (chr. 1758 King's Stanley), Thomas Wilks (Bisley), William Pritchard (Llanthony), and George Roberts (Farnley).",
    "targetId": "arthur-lusty",
    "x": 9280,
    "y": 2650,
    "scale": 0.48
  },
  {
    "step": 7,
    "year": "1765 – 1906",
    "title": "Maierà & Verbicaro, Calabria",
    "caption": "Primary Napoleonic and Cosenza civil acts extend the Marota, Trifilio, Laino, and Pignataro families three generations back to Fortunato Marota (c. 1770) and Domenico Laino (c. 1765).",
    "targetId": "giuseppe-marota",
    "x": 944,
    "y": 2950,
    "scale": 0.56
  },
  {
    "step": 8,
    "year": "1767 – 1952",
    "title": "Bagni San Giuliano, Pisa (Tuscany)",
    "caption": "Thirty-plus primary Tuscan civil acts trace Argene 'Jennie' Deri's lineage four generations back to Giovanni Domenico Deri (1767–1837) and Giuliano Moni (c. 1774–1857) outside Pisa.",
    "targetId": "sabatino-deri",
    "x": 3352,
    "y": 2700,
    "scale": 0.64
  },
  {
    "step": 9,
    "year": "1747 – 1909",
    "title": "Genova Catasto & Sesta Godano",
    "caption": "From 1798 Genoa Catasto citizen Franco Cadelago q. Pellegrino to mother Antonia Righotto in Sesta Godano, whence 18-year-old Bartolomeo 'Alberto' Cadelago sailed on S.S. La Bretagne in 1909.",
    "targetId": "house-cadelago",
    "x": 2196,
    "y": 3540,
    "scale": 0.74
  },
  {
    "step": 10,
    "year": "1826 – 1898",
    "title": "Brig Henrietta to Knox College & Electricity",
    "caption": "Dr. Philip Atkinson, Ph.D. crosses the Atlantic as an 8-year-old boy from Co. Sligo (1834), earns his Knox College doctorate, and writes pioneering 1887–1895 textbooks on electricity in Chicago.",
    "targetId": "dr-philip-atkinson",
    "x": 8430,
    "y": 3080,
    "scale": 0.78
  },
  {
    "step": 11,
    "year": "1805 – 1958",
    "title": "Prussia to Milwaukee & San Francisco",
    "caption": "The 1880 Milwaukee census unites three Prussian generations — Carl & Henrietta Mueller, Wilhelm & Wilhelmine Ackermann, and 12-year-old Mathilde Mueller, future wife of Edwin Victor Atkinson.",
    "targetId": "wilhelm-mueller",
    "x": 7060,
    "y": 2980,
    "scale": 0.64
  },
  {
    "step": 12,
    "year": "1795 – 1894",
    "title": "Ohio & Virginia Pioneers to Upper Lake",
    "caption": "James Phillips III & Eliza Douglass (m. 1821 Hamilton Co., OH) and Jonathan Ewing (son of Nathan Ewing) converge through Iowa and Otoe Co., Nebraska to Upper Lake, California.",
    "targetId": "luther-rose-phillips",
    "x": 6444,
    "y": 3350,
    "scale": 0.64
  },
  {
    "step": 13,
    "year": "1871 – 1965",
    "title": "Upper Lake & Oakland Converge",
    "caption": "Walter Leonidas Phillips (1871–1923, Laurel Dell) and Vesta A. Atkinson (1887–1965) unite the Lake County pioneer and Chicago scholar lines with the 1920 Oakland birth of Robert James Phillips.",
    "targetId": "vesta-atkinson",
    "x": 7048,
    "y": 4060,
    "scale": 0.78
  },
  {
    "step": 14,
    "year": "1893 – 1950",
    "title": "Wales & Farnley, Leeds: Wilks & Roberts",
    "caption": "Arthur George Wilks (b. 1893 Abergavenny, Wales) and Margery Roberts (1895–1948, Farnley, Leeds) marry in Bramley (1918) and welcome John Gordon (1920) and Sadie (1922) in Llanwrtyd Wells, Wales.",
    "targetId": "arthur-george-wilks",
    "x": 9118,
    "y": 4060,
    "scale": 0.78
  },
  {
    "step": 15,
    "year": "1891 – 1999",
    "title": "Bedonia & Tuscany to Potrero Hill, SF",
    "caption": "Alberto Cadelago & Argene Deri (930 Texas St) and Bedonia emigrants Giuseppe Granelli (1896–1972) & Clementina Bonardi (1904–1999, 468 Utah St) settle three blocks apart in San Francisco.",
    "targetId": "alberto-cadelago",
    "x": 3463,
    "y": 4060,
    "scale": 0.64
  },
  {
    "step": 16,
    "year": "1917 – 2026",
    "title": "WWII Service: Navy, WAC & Potrero Hill",
    "caption": "Ernest Cadelago (WWII Navy recon, m. 106-year centenarian Cecile Marota), sister Clara Cadelago Colgan (WWII Women's Army Corps), and Harry Sr. (1939 fire rescue hero) lead the San Francisco generation.",
    "targetId": "clara-cadelago",
    "x": 3297,
    "y": 4580,
    "scale": 0.68
  },
  {
    "step": 17,
    "year": "1925 – 2017",
    "title": "Portola District: Harry Sr. & Helen Granelli",
    "caption": "Harry Albert Cadelago Sr. (1925–1992) and Commerce HS '44 Wells Fargo clerk Helen Margaret Granelli (1926–2017) marry in June 1945 and raise Harry Jr. and Elaine at 268 Somerset St.",
    "targetId": "harry-a-cadelago",
    "x": 4486,
    "y": 4580,
    "scale": 0.8
  },
  {
    "step": 18,
    "year": "1920 – 2011",
    "title": "WWII War Bride: Robert Phillips & Sadie Wilks",
    "caption": "Aviator Robert James Phillips marries Sadie 'Paddy' Wilks at Farnley, Leeds on August 26, 1944; Sadie crosses the Atlantic on the SS Santa Paula (Feb 1946) to build their family in Vallejo and Napa.",
    "targetId": "sadie-paddy-wilks",
    "x": 7278,
    "y": 4580,
    "scale": 0.74
  },
  {
    "step": 19,
    "year": "1948 – 2012",
    "title": "Music in Napa: Harry Jr. & Margery Vesta Phillips",
    "caption": "Born May 2, 1948 in Vallejo — seven weeks after her English grandmother Margery Roberts passed — Margery Vesta Phillips unites with Napa High Band Director Harry Cadelago Jr. in summer 1974.",
    "targetId": "margery-phillips-cadelago",
    "x": 5825,
    "y": 5100,
    "scale": 0.74
  },
  {
    "step": 20,
    "year": "1947 – Present",
    "title": "Aunts, Uncles & Maternal First Cousins",
    "caption": "Charles Tyson & Elia, Rob & Joy (Michael Thomas & Kelly Marie), John & Patty Kilpatrick Phillips (Kevin James & Erin Elizabeth), and Gwenda & John McQuilkin (Lindsey, Hannah & Sadie) extend the Phillips–Wilks family across California and Rhode Island.",
    "targetId": "john-alexander-phillips",
    "x": 7376,
    "y": 5320,
    "scale": 0.56
  },
  {
    "step": 21,
    "year": "Present",
    "title": "Opera, Civic Leadership & Family Legacy",
    "caption": "Angela (Director of Finance, Sacramento Philharmonic & Opera; 20 yrs SF Opera Chorus), Joseph (West Sacramento Volunteer of the Year), and Michael carry the Cadelago–Phillips heritage forward.",
    "targetId": "michael-john-cadelago",
    "x": 5770,
    "y": 5580,
    "scale": 0.82
  },
  {
    "step": 22,
    "year": "21st Century",
    "title": "Michael John Cadelago — Complete Parchment",
    "caption": "Ten generations spanning Italy, Wales, England, Prussia, Ireland, Normandy, Colonial Virginia, and California converge in one verified family parchment.",
    "targetId": "michael-john-cadelago",
    "x": 5770,
    "y": 5320,
    "scale": 0.5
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
