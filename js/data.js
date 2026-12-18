(function (global) {
  'use strict';

  var NS = (global.CadelagoTree = global.CadelagoTree || {});

  var WORLD = {
  "width": 8800,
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
    "subtitle": "Normandy (1626) \u2192 Charles Parish, Virginia",
    "years": "1626 \u2013 1693"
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
    "subtitle": "York \u00b7 Surry \u00b7 Essex Cos., VA \u00b7 Co. Mayo",
    "years": "1637 \u2013 1750"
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
    "subtitle": "Charles Parish \u00b7 Goochland \u00b7 Essex Co., VA",
    "years": "1662 \u2013 1752"
  },
  {
    "id": "era-colonial-ireland",
    "tier": 4,
    "y": 1620,
    "bandTop": 1440,
    "bandBottom": 1800,
    "lineStartX": 2740,
    "roman": "IV",
    "title": "Virginia Patriots & Anglo-Irish Sligo\u2013Mayo",
    "subtitle": "Pittsylvania VA \u00b7 Greenville SC \u00b7 Ballina \u00b7 Kilglass",
    "years": "1668 \u2013 1795"
  },
  {
    "id": "era-revolution",
    "tier": 5,
    "y": 1980,
    "bandTop": 1800,
    "bandBottom": 2160,
    "lineStartX": 2740,
    "roman": "V",
    "title": "American Revolution Patriots & Irish Gentry",
    "subtitle": "Henry Co. VA \u00b7 Warren Co. KY \u00b7 Co. Mayo",
    "years": "1694 \u2013 1811"
  },
  {
    "id": "era-frontier-ky",
    "tier": 6,
    "y": 2340,
    "bandTop": 2160,
    "bandBottom": 2520,
    "lineStartX": 2740,
    "roman": "VI",
    "title": "Kentucky Frontier & County Sligo",
    "subtitle": "Pittsylvania VA \u00b7 Alvaton KY \u00b7 Rinroe",
    "years": "1748 \u2013 1823"
  },
  {
    "id": "era-atlantic-mo",
    "tier": 7,
    "y": 2700,
    "bandTop": 2520,
    "bandBottom": 2880,
    "lineStartX": 2740,
    "roman": "VII",
    "title": "Missouri Frontier & Atlantic Crossings",
    "subtitle": "Putnam Co. MO \u00b7 Peoria IL \u00b7 Ontario \u00b7 England",
    "years": "1782 \u2013 1878"
  },
  {
    "id": "era-scholars-pioneers",
    "tier": 8,
    "y": 3080,
    "bandTop": 2880,
    "bandBottom": 3280,
    "lineStartX": 2740,
    "roman": "VIII",
    "title": "Midwest Scholars & Overland Pioneers",
    "subtitle": "Chicago \u00b7 Knox College \u00b7 West Virginia \u2192 Lake Co. CA",
    "years": "1822 \u2013 1912"
  },
  {
    "id": "era-horizon-ca",
    "tier": 9,
    "y": 3540,
    "bandTop": 3280,
    "bandBottom": 3780,
    "lineStartX": 145,
    "roman": "IX",
    "title": "Old-World Italian Houses & 19th-c. California",
    "subtitle": "Liguria \u00b7 Parma \u00b7 Toscana \u00b7 Calabria \u00b7 Upper Lake \u00b7 Chicago \u2192 SF",
    "years": "1171 \u2013 1958"
  },
  {
    "id": "era-great-grandparents",
    "tier": 10,
    "y": 4060,
    "bandTop": 3780,
    "bandBottom": 4320,
    "lineStartX": 145,
    "roman": "X",
    "title": "Great-Grandparents & Lake County Kin",
    "subtitle": "Perkins \u00b7 Potrero Hill \u00b7 Upper Lake \u00b7 Oakland \u00b7 Napa",
    "years": "1867 \u2013 1972"
  },
  {
    "id": "era-grandparents",
    "tier": 11,
    "y": 4580,
    "bandTop": 4320,
    "bandBottom": 4840,
    "lineStartX": 145,
    "roman": "XI",
    "title": "Grandparents & Extended San Francisco Elders",
    "subtitle": "Potrero \u00b7 Portola \u00b7 Oakland \u00b7 Leeds (UK) \u00b7 Napa",
    "years": "1910 \u2013 2026"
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
    "subtitle": "San Francisco \u00b7 Napa Valley \u00b7 Sacramento \u00b7 UK",
    "years": "1940s \u2013 Present"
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
    "subtitle": "Napa Valley \u00b7 San Francisco \u00b7 Sacramento Valley",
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
    "x": 3440,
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
    "cardDates": "1626 \u2013 1693 \u00b7 Normandy \u2192 VA",
    "cardPlace": "Douveria, Normandy \u2192 York Co.",
    "cardDetail": "French Huguenot cooper \u00b7 Father of Elizabeth",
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
    "x": 3780,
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
    "cardDates": "c. 1634 \u2013 1671 \u00b7 York Co., VA",
    "cardPlace": "Charles Parish, York Co., VA",
    "cardDetail": "Daughter of Peter Plouvier (1615\u20131677)",
    "bio": "Rebecca Plouvier was born around 1634 in York County, Virginia, daughter of early Poquoson settler Peter Plouvier (1615\u20131677). She married French Huguenot cooper Henry Fayson Van Doveracke and was buried in Charles Parish on May 10, 1671.",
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
    "x": 2940,
    "y": 900,
    "w": 255,
    "h": 140,
    "birthDate": "c. 1618\u20131628",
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
    "cardDates": "arr. 1639 \u2013 d. 1668 \u00b7 VA",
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
    "relicCaption": "1906 William & Mary College Quarterly (Vol. 14, No. 3, p. 154) \u2014 Primary chronicle of Thomas Kerby (d. 1668) & Robert Kerby (1662\u20131727)",
    "relicCredit": "William & Mary Quarterly / WikiTree Kirby-544"
  },
  {
    "id": "mary-kerby",
    "name": "Mary (\u2014) Kerby",
    "shortTitle": "Mary (\u2014) Kerby",
    "maidenName": "",
    "nicknames": [],
    "role": "Maternal 9x Great-Grandmother",
    "generation": -11,
    "x": 3260,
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
    "cardDates": "bur. Feb 8, 1666 \u00b7 VA",
    "cardPlace": "Charles Parish, York Co., VA",
    "cardDetail": "Wife of Thomas Kerby \u00b7 Mother of Robert",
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
    "x": 3610,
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
    "cardDates": "b. c. 1652 \u00b7 York Co., VA",
    "cardPlace": "Charles Parish, York Co., VA",
    "cardDetail": "Father of Catherine (Clarke) Kerby",
    "bio": "John Clark lived in Charles Parish, York County, Virginia, where he married Elizabeth Fason (daughter of Huguenot cooper Henry Fayson Van Doveracke). Together they were the parents of Catherine (Clarke) Kerby (1672\u20131745).",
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
    "x": 3920,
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
    "cardDates": "1652 \u2013 1698 \u00b7 York Co., VA",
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
    "x": 4340,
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
    "cardDates": "c. 1637 \u2013 1677 \u00b7 Surry VA",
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
    "x": 4660,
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
    "cardDates": "c. 1650 \u2013 1710 \u00b7 VA",
    "cardPlace": "Surry \u2192 Henrico Co., VA",
    "cardDetail": "Daughter of John Jennings (1617\u20131679)",
    "bio": "Born around 1650 in Surry County, Virginia, Joanna was the daughter of English immigrant John Jennings (1617\u20131679, Isle of Wight Co., VA). After Bartholomew Owen's death in 1677, she lived until 1710 in Henrico County, Virginia.",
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
    "x": 5140,
    "y": 900,
    "w": 265,
    "h": 142,
    "birthDate": "c. 1653",
    "birthPlace": "Virginia or England",
    "deathDate": "1714",
    "deathPlace": "Farmers Hall, Essex County, Virginia",
    "occupations": [
      "Gentleman Justice of the Old Court (1692\u20131706)",
      "Planter"
    ],
    "addresses": [],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1653 \u2013 1714 \u00b7 Essex VA",
    "cardPlace": "Farmers Hall, Essex Co., VA",
    "cardDetail": "Gentleman Justice (1692\u20131706) \u00b7 Plaque",
    "bio": "Robert Brooke of Farmers Hall (aged 40 when witnessing a 1693 deed) served as Gentleman Justice of the Old Court of Essex County, Virginia from 1692 to 1706. His marble memorial plaque in Essex County commemorates him alongside his son Robert Brooke Jr. (Clerk of the Court 1700 and 1716 Knight of the Golden Horseshoe) and Judge Francis T. Brooke of the Virginia Supreme Court of Appeals. His daughter Mary Brooke married Leonard Tarrant Sr.",
    "stories": [
      "Commemorated on a historic marble courthouse plaque in Essex County, Virginia as 'Gentleman Justice of ye old Court, 1692\u20131706'."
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
    "relicCaption": "Marble Memorial Plaque \u2014 'IN MEMORIAM \u00b7 ROBERT BROOKE, Gentleman Justice of ye old Court, 1692\u20131706' (with son Robert Brooke Jr., 1716 Horse-shoe Knight)",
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
    "x": 5470,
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
    "cardDates": "c. 1664 \u2013 1701 \u00b7 VA",
    "cardPlace": "Old Rappahannock \u2192 Essex",
    "cardDetail": "Proved by June 19, 1689 Power of Atty.",
    "bio": "Catherine Booth was born around 1664 in Old Rappahannock County, Virginia, sister of Humphrey Booth (1635 London \u2013 1685 VA). Her marriage to Robert Brooke of Farmers Hall is proved by a June 19, 1689 power of attorney recorded in Old Rappahannock County.",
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
    "x": 7140,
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
    "cardDates": "c. 1643 \u2013 1707 \u00b7 Mayo",
    "cardPlace": "County Mayo, Ireland",
    "cardDetail": "Settled in Co. Mayo by 1671",
    "bio": "James Orme settled in County Mayo, Ireland by 1671 and died there in 1707. He and his wife Elizabeth Barrow were parents of Robert Orme (1680\u20131769) of County Mayo. (Note: While Burke's Landed Gentry speculated a connection to William Orme and Anne Brudenell of Staffordshire, modern genealogists treat that link as unproved and it is intentionally excluded here.)",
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
    "x": 7460,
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
    "cardDates": "c. 1650 \u2013 1718 \u00b7 Ireland",
    "cardPlace": "Cork \u2192 County Mayo",
    "cardDetail": "Daughter of Thomas Barrow (1610\u20131680)",
    "bio": "Born around 1650 in County Cork, Ireland, daughter of Thomas Barrow (1610 Middlesex \u2013 1680 Ireland), Elizabeth married James Orme and died in County Mayo in July 1718.",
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
    "x": 7860,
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
    "cardDates": "c. 1650 \u2013 1707 \u00b7 Ireland",
    "cardPlace": "Ireland",
    "cardDetail": "Father of Elizabeth (Johnston) Orme",
    "bio": "James Johnston (c. 1650\u20131707) and Elizabeth Leslie were the parents of Elizabeth (Johnston) Orme (1685\u20131761) of County Mayo, Ireland.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Johnston-29040",
        "detail": "Documents marriage to Elizabeth Leslie and daughter Elizabeth (Johnston) Orme (1685\u20131761)."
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
    "x": 8180,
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
    "cardDates": "c. 1658 \u2013 1750 \u00b7 Ireland",
    "cardPlace": "Ireland",
    "cardDetail": "Mother of Elizabeth (Johnston) Orme",
    "bio": "Elizabeth Leslie (c. 1658\u20131750) married James Johnston in Ireland and lived into her nineties; their daughter Elizabeth married Robert Orme of County Mayo.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Leslie-4978",
        "detail": "Documents lifespan c. 1658\u20131750 in Ireland and daughter Elizabeth (Johnston) Orme."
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
    "x": 3240,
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
    "cardDates": "1662 \u2013 1727 \u00b7 York Co., VA",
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
    "x": 3600,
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
    "cardDates": "1672 \u2013 1745 \u00b7 York Co., VA",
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
    "x": 4340,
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
      "Surry County \u2192 Henrico/Goochland \u2192 Halifax Co., VA"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1672 \u2013 1752 \u00b7 Surry \u2192 Halifax",
    "cardPlace": "Colonial Virginia",
    "cardDetail": "Son of Gentleman Colonist Bartholomew Owen",
    "bio": "William Owen (who used the Welsh surname spelling Owens in his will) was born c. 1672 in Southwark Parish, Surry County, Virginia, son of gentleman colonist Bartholomew Owen (d. 1677, Surry Co., VA; first recorded in Virginia by 1658 and 1661 land indenture at Grayes Creek) and Joanna Jennings (daughter of John Jennings, Isle of Wight Co., VA). He married Lydia Lansford and died in Halifax County on October 23, 1752.",
    "stories": [
      "Surname Transition: WikiTree Owen-1906 notes that William consistently used 'Owens' in his will while some branches kept 'Owen'\u2014reflecting the classic Welsh patronymic addition of '-s'."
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
    "x": 4680,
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
    "cardDates": "d. 1745 \u00b7 Goochland Co., VA",
    "cardPlace": "Henrico \u2192 Goochland, VA",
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
    "x": 5060,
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
    "cardDates": "c. 1660s \u2013 1718 \u00b7 Essex Co., VA",
    "cardPlace": "Middlesex \u2192 Essex Co., VA",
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
    "x": 5420,
    "y": 1260,
    "w": 255,
    "h": 138,
    "birthDate": "c. 1674 \u2013 1684",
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
    "cardDates": "c. 1684 \u2013 1748 \u00b7 Essex Co., VA",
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
    "x": 3760,
    "y": 1620,
    "w": 260,
    "h": 138,
    "birthDate": "July 19, 1698",
    "birthPlace": "Charles Parish, York County, Colony of Virginia",
    "deathDate": "November 19, 1772",
    "deathPlace": "Pittsylvania County, Colony of Virginia",
    "occupations": [
      "Planter (South side of Pigg River, Snow & Turkey Creeks)",
      "Quaker (South River MM) \u2192 Baptist (1767)"
    ],
    "addresses": [
      "Charles Parish, York Co. \u2192 Goochland \u2192 Lunenburg \u2192 Pittsylvania Co., VA"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1698 \u2013 1772 \u00b7 York \u2192 Pittsylvania",
    "cardPlace": "Charles Parish \u2192 Pigg River, VA",
    "cardDetail": "12 children with Joanna Owen",
    "bio": "Born July 19, 1698, and baptized at Charles Church in Charles Parish, York County, Virginia (recorded verbatim in the Charles Parish Register, FHL microfilm 1033913), John Kerby married Joanna Owen in Goochland County in 1729. Moving west as Virginia's Piedmont frontier opened\u2014from Goochland (1729\u201340) to Lunenburg (1748) and the Pigg River in present-day Pittsylvania/Franklin County (1750\u201372)\u2014John and Joanna raised twelve children. Affiliated with the South River Monthly Meeting of Friends until May 16, 1767, when they joined the Baptist Church.",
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
    "x": 4140,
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
      "Henrico \u2192 Goochland \u2192 Pittsylvania County, VA"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1713 \u2013 1795 \u00b7 Henrico \u2192 Pittsylvania",
    "cardPlace": "Pittsylvania County, Virginia",
    "cardDetail": "Mother of Patriot David Kirby & 11 siblings",
    "bio": "Born January 3, 1713, in Henrico County, Virginia to William Owens and Lydia Lansford, Joanna Owen married John Kerby in Goochland County in 1729. Over nineteen years she gave birth to twelve children, including Revolutionary War Patriot David Kirby, before passing away in Pittsylvania County in 1795.",
    "stories": [],
    "sources": [
      {
        "label": "Alberta Dennstedt, 'The Owen-Kearby-Turley Connection' (Virginia Genealogist 23, 1979) & WikiTree Owen-1155",
        "detail": "Published scholarly treatment in Virginia Genealogist pp. 259\u2013265."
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
    "role": "Maternal 7x Great-Grandfather \u00b7 Revolutionary War Patriot",
    "generation": -9,
    "x": 5240,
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
      "Essex & Henry Counties, Virginia \u2192 Greenville, South Carolina"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "isPatriot": true,
    "confidence": "verified-primary",
    "cardDates": "1713 \u2013 1791 \u00b7 \u2605 DAR #A212262",
    "cardPlace": "Essex VA \u2192 Greenville, SC",
    "cardDetail": "Patriot: Supplied troops for Guilford Courthouse",
    "bio": "Son of Leonard Tarrant Sr. and Mary Brooke of Essex County, Virginia, Leonard Douthitt Tarrant rendered recognized Patriotic Service during the American Revolution. Public service claims establish that he furnished 375 pounds of beef to troops marching from Henry County, Virginia toward the pivotal Battle of Guilford Courthouse, and was paid by the Commonwealth on September 13, 1783 (DAR Ancestor #A212262). After his first wife Mary (mother of 8 children including Elizabeth Tarrant Kirby), he married Mary Hargrove on May 6, 1771 in Amherst County (FHL microfilm 30,273), later settling in Greenville, South Carolina.",
    "stories": [
      "American Revolution Honor: Marked on this parchment with a Golden Patriot Star\u2014Leonard supplied Continental and militia forces before the Battle of Guilford Courthouse (1781), while his son-in-law David Kirby swore the 1777 Henry County Oath of Allegiance!"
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
      "Verify exact birth/maiden identity of his first wife Mary (mother of Elizabeth Tarrant, b. c. 1740\u201342)."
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
    "relicCaption": "Last Will & Testament of Leonard Tarrant Sr. (Feb. 23, 1791, Ninety Six District, SC) \u2014 'thirdly I give to my Daughter Elizabeth Kirby, five pound'",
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
    "x": 6460,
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
    "cardDates": "c. 1668 \u2013 1741 \u00b7 Mayo \u2192 Sligo",
    "cardPlace": "Ballina \u2192 Kilglass, Ireland",
    "cardDetail": "Crowned early Sligo\u2013Mayo Leech progenitor",
    "bio": "George Leech (b. c. 1668 in Ballina, County Mayo, Ireland; d. c. 1741 in Kilglass, County Sligo) married Elizabeth Nicholson and anchored the Leech family along the tidal Moy estuary between Mayo and County Sligo, documented in Burke's Landed Gentry of Great Britain and Ireland.",
    "stories": [
      "Notice the geography of Michael's Irish ancestors: Ballina (Co. Mayo), Castleconor, Kilglass, and Easky/Rathlee (Co. Sligo) all cluster within roughly 12 miles along Killala Bay!"
    ],
    "sources": [
      {
        "label": "Burke's Landed Gentry of Ireland & WikiTree Leech-1762",
        "detail": "Records George Leech (c. 1668\u20131741) and wife Elizabeth Nicholson across Ballina & Kilglass."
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
    "x": 6800,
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
    "cardDates": "c. 1669 \u2013 1733 \u00b7 Co. Sligo",
    "cardPlace": "Castleconor \u2192 Kilglass, Ireland",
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
    "x": 7320,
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
    "cardDates": "c. 1680 \u2013 1769 \u00b7 Co. Mayo",
    "cardPlace": "County Mayo, Ireland",
    "cardDetail": "Son of James Orme & Elizabeth Barrow",
    "bio": "Robert Orme was born circa 1672\u20131680 in County Mayo, Ireland, son of James Orme (c. 1643\u20131707, County Mayo landowner by c. 1671) and Elizabeth Barrow (c. 1650\u20131718, Cork/Mayo), and died in County Mayo in 1769. He married Elizabeth Johnston. Critical Evidentiary Caveat: While 19th-century Burke's Landed Gentry claimed his father James Orme was a younger son of William Orme & Anne Brudenell of Hanch Hall, Staffordshire, contemporary Staffordshire parish registers and stone family memorials omit James entirely\u2014so this chart stops cleanly with the verified Irish Mayo generation.",
    "stories": [
      "Strict Verification Standard: Rather than repeating an unverified Burke's Landed Gentry noble pedigree back to medieval Brudenell/Throckmorton/Hussey lines, this parchment transparently preserves the unproven Staffordshire claim strictly as an archival research note."
    ],
    "sources": [
      {
        "label": "WikiTree Orme-811 & Orme Name Study (Critical Primary-Evidence Review)",
        "detail": "Documents Robert (1680\u20131769) as son of James & Elizabeth (Barrow) Orme in Co. Mayo while flagging the Staffordshire Hanch Hall Burke's pedigree as unproven."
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
    "x": 7680,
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
    "cardDates": "c. 1685 \u2013 1761 \u00b7 Co. Mayo",
    "cardPlace": "County Mayo, Ireland",
    "cardDetail": "Daughter of James Johnston & Elizabeth Leslie",
    "bio": "Elizabeth Johnston (c. 1685\u20131761, daughter of James Johnston and Elizabeth Leslie) married Robert Orme of County Mayo, Ireland, becoming the mother of Mary (Orme) Leech.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Johnston-23687 & Orme-811",
        "detail": "Records Elizabeth Johnston (1685\u20131761) and Mayo marriage to Robert Orme."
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
    "name": "David Kirby (Kerby) \u2014 Revolutionary Patriot",
    "shortTitle": "David Kirby",
    "maidenName": "",
    "nicknames": [
      "Kerby"
    ],
    "role": "Maternal 6x Great-Grandfather \u00b7 Revolutionary War Patriot",
    "generation": -8,
    "x": 4260,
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
      "Warren County, Kentucky (1800\u20131811)"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "isPatriot": true,
    "confidence": "verified-primary",
    "cardDates": "1738 \u2013 1811 \u00b7 \u2605 DAR #A065495",
    "cardPlace": "Virginia \u2192 Warren Co., KY",
    "cardDetail": "1777 Oath of Allegiance \u00b7 200-ac KY grant",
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
        "label": "Warren County, KY Will Book A (1799\u20131813, p. 236) & Kentucky Land Grants Book 1",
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
    "relicCaption": "Sons of the American Revolution (SAR) Patriot Application \u2014 'David Kirby took Oath of Allegiance in Henry Co., Va. 9-13-1777, aged 39'",
    "relicCredit": "NSSAR Records / WikiTree Kirby-136",
    "relicPhoto2": "assets/photos/david-kirby-will-1811.jpg",
    "relicCaption2": "Warren County, Kentucky Will of David Kerby (April 26, 1811, p. 236) \u2014 naming son Solomon Kerby alongside his brothers and sisters",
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
    "x": 4720,
    "y": 1980,
    "w": 265,
    "h": 138,
    "birthDate": "c. 1739 \u2013 1742 (June 7, 1742 / c. 1740)",
    "birthPlace": "Virginia (Essex / Henry County)",
    "deathDate": "April 1811",
    "deathPlace": "Warren County, Kentucky",
    "occupations": [
      "Frontier Pioneer & Mother of Ten"
    ],
    "addresses": [
      "Henry County, VA \u2192 Warren County, Kentucky"
    ],
    "lineageGroup": "direct-maternal-va",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1740 \u2013 1811 \u00b7 VA \u2192 KY",
    "cardPlace": "Warren County, Kentucky",
    "cardDetail": "Daughter of Patriot L.D. Tarrant \u00b7 10 children",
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
    "x": 6840,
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
      "Killala Bay / Sligo\u2013Mayo Border, Ireland"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1694 \u2013 1770 \u00b7 Ireland",
    "cardPlace": "Co. Mayo / Co. Sligo, Ireland",
    "cardDetail": "Father of Robert Leech of Frankfort & Rinroe",
    "bio": "John Leech (c. 1694\u20131770), son of George Leech and Elizabeth Nicholson of Ballina and Kilglass, married Mary Orme of County Mayo. Together they became parents of Robert Leech of Frankfort and Rinroe, County Sligo.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Leech-1047 & Burke's Landed Gentry of Ireland",
        "detail": "Connects George Leech (1668\u20131741) \u2192 John Leech \u2192 Robert Leech."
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
    "x": 7220,
    "y": 1980,
    "w": 260,
    "h": 138,
    "birthDate": "c. 1715 \u2013 1716",
    "birthPlace": "County Mayo, Ireland",
    "deathDate": "December 10, 1796",
    "deathPlace": "Frankford, Ballyboy, County Offaly, Ireland",
    "occupations": [],
    "addresses": [
      "County Mayo \u2192 Frankford, Ballyboy, Co. Offaly, Ireland"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "c. 1716 \u2013 1796 \u00b7 Mayo \u2192 Offaly",
    "cardPlace": "Frankford, County Offaly, Ireland",
    "cardDetail": "Daughter of Robert Orme & Elizabeth Johnston",
    "bio": "Mary Orme (c. 1716\u20131796), daughter of Robert Orme and Elizabeth Johnston of County Mayo, married John Leech and died on December 10, 1796 at Frankford, Ballyboy, County Offaly (formerly King's County), Ireland.",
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
    "x": 4300,
    "y": 2340,
    "w": 265,
    "h": 138,
    "birthDate": "1762 \u2013 1763",
    "birthPlace": "Pittsylvania County, Colony of Virginia",
    "deathDate": "May 16, 1816",
    "deathPlace": "Alvaton, Warren County, Kentucky",
    "occupations": [
      "Kentucky Frontier Farmer (Warren County 1792 Tax List & 1810 Census)"
    ],
    "addresses": [
      "Pittsylvania Co., VA \u2192 Alvaton, Warren Co., KY (1792\u20131816)"
    ],
    "lineageGroup": "direct-maternal-frontier",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1763 \u2013 1816 \u00b7 VA \u2192 Alvaton, KY",
    "cardPlace": "Warren County, Kentucky",
    "cardDetail": "1810 KY Census \u00b7 Warren Will Book A",
    "bio": "Born c. 1763 in Pittsylvania County, Virginia to David Kirby and Elizabeth Tarrant, Solomon Kerby settled in Warren County, Kentucky by 1792\u2014the year Kentucky achieved statehood\u2014and married Frances Ellison in Alvaton in 1794. Enumerated in the 1810 U.S. Census for Warren County and bequeathed a share of his father's estate on April 26, 1811 (Will Book A, p. 236), Solomon left eight documented children (recorded by granddaughter Martha Elizabeth 'Mat' Kerby in 1934), including Agnes (b. 1808).",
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
    "x": 4680,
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
    "cardDates": "d. 1815 \u00b7 Alvaton, KY",
    "cardPlace": "Warren County, Kentucky",
    "cardDetail": "m. Solomon Kerby 1794 \u00b7 Mother of 8",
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
    "x": 6280,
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
    "cardDates": "b. c. 1755 \u00b7 Ireland",
    "cardPlace": "Ireland / Scotland \u2192 Co. Sligo",
    "cardDetail": "Father of Phillip Atkinson Sr.",
    "bio": "Recorded in the Atkinson family WikiTree lineage (Atkinson-3586) as born circa 1755 in Ireland or Scotland and father of Phillip Atkinson Sr. (1783\u20131849) of County Sligo and Peoria County, Illinois. Marked secondary confidence pending Irish parish verification.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Atkinson-3586",
        "detail": "Atkinson family GEDCOM pedigree recording Lewis Atkinson (b. c. 1755) as father of Phillip Atkinson Sr. (1783\u20131849)."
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
    "x": 6840,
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
    "cardDates": "1748 \u2013 1823 \u00b7 Co. Sligo",
    "cardPlace": "Frankfort & Rinroe, Sligo, Ireland",
    "cardDetail": "Father of Anne Leech Atkinson",
    "bio": "Born in 1748 in Frankfort, County Sligo, Ireland to John Leech and Mary Orme, Robert Leech lived at Rinroe townland near Killala Bay along the Sligo\u2013Mayo border, where he died in 1823. With his wife Julia Burke, he was the father of Anne Leech (who married Phillip Atkinson Sr. in 1811).",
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
    "x": 7220,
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
    "cardDates": "b. c. 1753 \u00b7 Co. Sligo",
    "cardPlace": "Rinroe, Sligo, Ireland",
    "cardDetail": "Mother of Anne Leech Atkinson",
    "bio": "Julia Burke (b. c. 1753 in Ireland) married Robert Leech of Frankfort and Rinroe, County Sligo, and became the mother of Anne Leech (b. c. 1782).",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Burke-9058",
        "detail": "Documents marriage to Robert Leech (1748\u20131823) in County Sligo."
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
    "x": 4120,
    "y": 2700,
    "w": 265,
    "h": 138,
    "birthDate": "March 18, 1782",
    "birthPlace": "Tennessee (then western North Carolina frontier)",
    "deathDate": "May 18, 1857 (Age 75)",
    "deathPlace": "Livonia, Putnam County, Missouri (Mitchell Cemetery)",
    "occupations": [
      "Frontier Farmer & Pioneer (TN \u2192 KY/MO)"
    ],
    "addresses": [
      "Tennessee \u2192 Missouri (Putnam County)"
    ],
    "lineageGroup": "direct-maternal-frontier",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1782 \u2013 1857 \u00b7 TN \u2192 Putnam Co., MO",
    "cardPlace": "Livonia, Putnam Co., Missouri",
    "cardDetail": "Bur. Mitchell Cemetery \u00b7 Father of Louisa Jane",
    "bio": "Born March 18, 1782, in Tennessee, Obediah H. Hudson married Agnes Kirby in 1822 and settled along Missouri's northern border in Putnam County. Father of Louisa Jane Hudson Ewing and Dillion Burch 'Dellia' Prince (1830\u20131910), Obediah died May 18, 1857, and rests at Mitchell Cemetery in Livonia, Putnam County, Missouri (near the Iowa line where his daughter Louisa and Jonathan Nathan Ewing lived in 1850).",
    "stories": [
      "Namesake Trail: Louisa Jane Hudson named her second son Obediah Hudson Ewing (b. 1852) after her father\u2014a classic 19th-century generational anchor across Appanoose Co., Iowa and Putnam Co., Missouri."
    ],
    "sources": [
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
    "x": 4500,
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
      "Alvaton, Warren Co., KY \u2192 Putnam Co., Missouri"
    ],
    "lineageGroup": "direct-maternal-frontier",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1808 \u2013 1878 \u00b7 KY \u2192 Putnam Co., MO",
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
    "x": 6280,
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
      "Easky / Rathlee, Co. Sligo, Ireland \u2192 Brimfield, Peoria Co., IL"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1783 \u2013 1849 \u00b7 Sligo \u2192 Peoria, IL",
    "cardPlace": "Easky, Sligo \u2192 Brimfield, IL",
    "cardDetail": "1834 Ship 'Howard' \u00b7 80-ac IL homestead",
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
    "x": 6660,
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
      "Rinroe & Easky, Co. Sligo \u2192 Brimfield, Peoria Co., IL"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1782 \u2013 1839 \u00b7 Sligo \u2192 Brimfield, IL",
    "cardPlace": "Brimfield, Peoria County, Illinois",
    "cardDetail": "1811 Killala Marriage Bond \u00b7 6 sons",
    "bio": "Anne Leech (b. c. 1782 at Rinroe, County Sligo, daughter of Robert Leech and Julia Burke) married Phillip Atkinson in the Killala & Achonry Diocese on May 15, 1811. She raised six sons in County Sligo\u2014John, Robert, Lewis, Charles, and young Philip\u2014before joining her family on the Illinois prairie in Peoria County, where she died in 1839.",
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
    "x": 7300,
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
      "Kilglass, Co. Sligo \u2192 Bradford, Simcoe Co., Ontario, Canada"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1794 \u2013 1877 \u00b7 Sligo \u2192 Ontario",
    "cardPlace": "Bradford, Simcoe Co., Ontario",
    "cardDetail": "Ontario Death Reg. \u00b7 Father of Lucy Campbell",
    "bio": "Henry Francis Campbell was born in 1794 in Kilglass, County Sligo, Ireland, and married English-born Lucinda Leach in County Sligo in 1824. After raising daughter Lucy (b. 1827) in Kilglass, Henry emigrated to North America, settling in Bradford, Simcoe County, Ontario, Canada, where he passed away on July 30, 1877.",
    "stories": [],
    "sources": [
      {
        "label": "Ontario Deaths 1869\u20131937 (FHL #1853222) & Find a Grave (WikiTree Campbell-35094)",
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
    "x": 7680,
    "y": 2700,
    "w": 265,
    "h": 138,
    "birthDate": "Christened May 11, 1806",
    "birthPlace": "Campton, Bedfordshire, England",
    "deathDate": "August 27, 1874 (Age 68)",
    "deathPlace": "Traverse City, Grand Traverse County, Michigan",
    "occupations": [
      "English-Born Emigrant (England \u2192 Ireland \u2192 North America)"
    ],
    "addresses": [
      "Campton, Bedfordshire \u2192 Co. Sligo \u2192 Ontario \u2192 Traverse City, MI"
    ],
    "lineageGroup": "direct-maternal-ireland",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1806 \u2013 1874 \u00b7 England \u2192 Michigan",
    "cardPlace": "Bedfordshire \u2192 Traverse City, MI",
    "cardDetail": "1806 Campton Christening \u00b7 m. Henry Campbell",
    "bio": "Lucinda Leach was christened May 11, 1806, in Campton, Bedfordshire, England (England Births & Christenings). She married Henry Francis Campbell in County Sligo, Ireland in 1824, crossed the Atlantic with family, and died August 27, 1874, in Traverse City, Grand Traverse County, Michigan.",
    "stories": [],
    "sources": [
      {
        "label": "England Births & Christenings (1538\u20131975) & Find a Grave (WikiTree Leach-5453)",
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
    "x": 3920,
    "y": 3080,
    "w": 275,
    "h": 140,
    "birthDate": "February 22, 1822",
    "birthPlace": "Virginia (now West Virginia)",
    "deathDate": "October 5, 1912 (Age 90)",
    "deathPlace": "Lake County, California (Buried Upper Lake Cemetery)",
    "occupations": [
      "Western Pioneer Farmer (WV \u2192 IA \u2192 MO \u2192 OK \u2192 Lake Co., CA)"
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
    "cardDates": "1822 \u2013 1912 \u00b7 WV \u2192 Upper Lake",
    "cardPlace": "WV \u2192 IA \u2192 MO \u2192 Upper Lake, CA",
    "cardDetail": "Pioneer father of 11 \u00b7 Bur. Upper Lake",
    "bio": "Born February 22, 1822 in western Virginia (present West Virginia), Jonathan Nathan 'John' Ewing married Louisa Jane Hudson in 1848. Federal censuses chart an epic 19th-century westward odyssey across the American heartland: 1850 in Caldwell, Appanoose County, Iowa (bordering Putnam Co., MO), 1870 in Jackson County, Missouri, and 1900 with son Beza Leel in Kickapoo, Oklahoma\u2014finally joining daughters in Lake County, California, where he passed on October 5, 1912, at age 90, buried at Upper Lake Cemetery.",
    "stories": [
      "Five States in Ninety Years: Jonathan and Louisa raised eleven children along the Iowa\u2013Missouri\u2013Oklahoma frontier before resting beside Lake County pioneers at Upper Lake."
    ],
    "sources": [
      {
        "label": "1850/1870/1900 U.S. Federal Censuses & Upper Lake Cemetery / WikiTree Ewing-5123",
        "detail": "Documents exact Feb 22, 1822 \u2013 Oct 5, 1912 lifespan, 11 children, and census household progression."
      }
    ],
    "researchLeads": [
      "Pull Oct 1912 Lake County CA death certificate to uncover Jonathan Nathan Ewing's parents in Virginia/West Virginia."
    ],
    "parents": [],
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
    "x": 4310,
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
      "Appanoose Co., IA (1850) \u2192 Jackson Co., MO (1870) \u2192 Upper Lake, CA"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1829 \u2013 1905 \u00b7 MO \u2192 Upper Lake",
    "cardPlace": "Missouri \u2192 Upper Lake, CA",
    "cardDetail": "Find a Grave #229912737 \u00b7 Mother of 11",
    "bio": "Born November 1829 in Missouri and connected in compiled genealogies to Obediah H. Hudson and Agnes Kirby of adjacent Putnam County, Missouri, Louisa Jane Hudson married Jonathan Nathan Ewing in 1848. Together they raised eleven children\u2014Mary Delilah, Allen Ralph, Obediah Hudson, Jane, Lucretia, Beza Leel, George Franklin, Jonathan, Nancy Ellen, Joanna, and William\u2014and migrated west to California, where she died in 1905 and was buried in Upper Lake Cemetery.",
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
    "role": "Maternal 3x Great-Grandfather \u00b7 Author & Physicist",
    "generation": -5,
    "x": 6780,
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
      "Rathlee, Co. Sligo \u2192 Peoria & Galesburg, IL \u2192 Chicago, IL"
    ],
    "lineageGroup": "direct-maternal-midwest",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1826 \u2013 1898 \u00b7 Ireland \u2192 Chicago",
    "cardPlace": "Knox College \u2192 Chicago, Illinois",
    "cardDetail": "Ph.D. \u00b7 Author of 19th-c. Electricity Books",
    "bio": "Born June 15, 1826 at Rathlee, County Sligo, Ireland to Phillip Atkinson Sr. and Anne Leech, young Philip sailed from Halifax, Nova Scotia aboard the Brig Henrietta, arriving in New York on June 14, 1834\u2014the eve of his eighth birthday. Growing up on the Illinois prairie, he declared U.S. citizenship in Knox County in April 1853, graduated from Knox College in June 1853, married fellow Sligo native Lucy Campbell on August 25, 1853 in Peoria County (License #2506), and earned his Doctor of Philosophy from Knox College on June 27, 1884. Settling in Chicago with three sons and three daughters, Dr. Atkinson authored widely read textbooks introducing Gilded-Age Americans to modern electricity\u2014including 'Elements of Static Electricity' (1887), 'Elements of Electric Lighting,' 'Dynamic Electricity and Magnetism,' and 'Electricity for Everybody' (1895).",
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
        "label": "Open Library & Google Books \u2014 Works by Philip Atkinson (1887\u20131895)",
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
    "photoCaption": "Dr. Philip Atkinson, A.M., Ph.D. (1826\u20131898) \u2014 Chicago Studio Portrait, c. 1895",
    "photoCredit": "Public Domain / WikiTree Atkinson-3587",
    "signaturePhoto": "assets/photos/philip-atkinson-sig.jpg",
    "relicPhoto": "assets/photos/atkinson-1895-book.jpg",
    "relicCaption": "Title Page of 'Electricity for Everybody' (New York: The Century Co., 1895) \u2014 Library of Congress Copyright Stamp, July 9, 1895",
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
    "x": 7220,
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
      "Pekin, Tazewell Co. (1850) \u2192 Worth Twp (1860) \u2192 15th Ward, Chicago (1870+)"
    ],
    "lineageGroup": "direct-maternal-midwest",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1827 \u2013 1911 \u00b7 Sligo \u2192 Chicago",
    "cardPlace": "Kilglass \u2192 Rosehill, Chicago",
    "cardDetail": "Find a Grave #188028156 \u00b7 m. Dr. Philip Atkinson",
    "bio": "Born April 23, 1827 in Kilglass, County Sligo, Ireland (the parish right beside Easky/Rathlee!) to Henry Francis Campbell and Lucinda Leach, Lucy Campbell appeared in Pekin, Illinois by 1850 and married Dr. Philip Atkinson in Peoria County on August 25, 1853. Censuses track their household in Worth Township (1860) and Chicago (1870+), where they raised six children including Edwin Victor. She died September 8, 1911 in Chicago and rests at Rosehill Cemetery.",
    "stories": [],
    "sources": [
      {
        "label": "Cook County Deaths (FHL #1287611), 1850\u20131870 IL Censuses & Find a Grave #188028156 (WikiTree Campbell-13394)",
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
    "id": "house-marota",
    "isHouse": true,
    "name": "House of Marota",
    "shortTitle": "House of Marota",
    "maidenName": "",
    "nicknames": [
      "Calabrian Roots"
    ],
    "role": "Ancestral Origin \u00b7 Marota Lineage",
    "generation": -4,
    "x": 680,
    "y": 3540,
    "w": 300,
    "h": 144,
    "birthDate": "19th Century \u2013 Early 20th c.",
    "birthPlace": "Calabria, Southern Italy",
    "deathDate": "",
    "deathPlace": "North Beach & Russian Hill, San Francisco",
    "occupations": [
      "Immigrant Pioneers",
      "San Francisco Trades"
    ],
    "addresses": [
      "Kearny & Green Sts, North Beach, SF",
      "2035 Larkin St, Russian Hill, SF"
    ],
    "lineageGroup": "horizon-italy",
    "isDirectLine": false,
    "confidence": "surname-heritage",
    "cardDates": "19th \u2013 20th c. \u00b7 Calabria \u2192 SF",
    "cardPlace": "Calabria, Italy",
    "cardDetail": "Calabrian grandparents of Cecilia Marota Cadelago",
    "bio": "The Marota branch connected to the Cadelago family traces its Italian roots to Calabria. In her 2026 obituary, Cecilia Marota Cadelago recalled growing up in a bustling, multi-generational Italian-American household on Larkin Street in San Francisco alongside her beloved mother and Calabrian grandparents. Her parents, Ferdinando and Theresa Marota, first settled at Kearny and Green Streets in North Beach before establishing the longtime Marota family home at 2035 Larkin Street.",
    "stories": [
      "Cecilia remembered an era when three generations filled the flat on Larkin Street and Italian hospitality anchored every Sunday table.",
      "Her brother Nicholas V. Marota was born right in the heart of North Beach at Kearny and Green in January 1923."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Cecilia Marota Cadelago Obituary (2026)",
        "detail": "Explicitly cites her upbringing with her mother and \"Calabrasi grandparents\" and the large family flat on Larkin Street."
      },
      {
        "label": "Dignity Memorial \u2014 Nicholas V. Marota Obituary (2018)",
        "detail": "Confirms birth at Kearny & Green Streets in North Beach to Ferdinando and Theresa Marota."
      }
    ],
    "researchLeads": [
      "Search 1920 & 1930 U.S. Federal Censuses for Ferdinando/Fred Marota on Larkin or Green Streets to identify the exact Calabrian comune.",
      "Check San Francisco passenger arrival manifests and WWII draft registrations for Ferdinando Marota."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "fernando-marota",
      "theresa-marota"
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
      "C\u00e0 del Lago",
      "Ligurian Line"
    ],
    "role": "Patrilineal Ancestral Horizon",
    "generation": -4,
    "x": 1340,
    "y": 3540,
    "w": 315,
    "h": 146,
    "birthDate": "Documented by 1747",
    "birthPlace": "Genova & Levanto (Lizza), Liguria, Italy",
    "deathDate": "",
    "deathPlace": "Liguria \u2192 California & Argentina",
    "occupations": [
      "Genoese Burghers & Writers",
      "Ligurian Villagers",
      "Resistance Partisans"
    ],
    "addresses": [
      "Vico Largo di Pr\u00e8 / Fondaco n. 317 (Parish of Santa Fede), Genova (1798 Catasto)",
      "Lizza & Groppo di Levanto, Liguria",
      "Cimitero di Staglieno, Genova (1892)"
    ],
    "lineageGroup": "horizon-italy",
    "isDirectLine": true,
    "confidence": "surname-heritage",
    "cardDates": "1747 \u2013 1945 \u00b7 Genova & Levanto",
    "cardPlace": "Liguria, Italy",
    "cardDetail": "Morphological etymology: \"C\u00e0 del Lago\"",
    "bio": "Cadelago is an exceptionally rare Northern Italian surname recorded chiefly between Genoa and the eastern Ligurian Riviera (especially Levanto and the hillside hamlet of Lizza), with only ~16 households remaining across Italy (Cognomix). Onomastically, it follows a classic Northern Italian morphological reading\u2014from \"C\u00e0\" (Ligurian/Northern Italian for casa, house) + \"del lago\" (\"of the lake\"), alongside real Northern Italian place-names called C\u00e0 del Lago in Brallo di Pregola (Pavia) and Cerea (Verona)\u2014though no medieval Ligurian frazione of that exact name or authenticated noble family crest is attested. In primary Genoese archives, FamilySearch records Francesco Cadelago and daughter Maria Cadelago (b. c. 1747, Genova, m. Giovanni Battista Peluffo c. 1765); the 1798 Catasto of Genoa (Comune di Genova / Ligure) documents Francesco (\"Franco\") Cadelago q. Pellegrino (quondam = son of the late Pellegrino Cadelago) owning properties at Vico Largo di Pr\u00e8 / Fondaco n. 317 (Parish of Santa Fede) plus nos. 318 and 348; the Archivio di Stato di Genova (Magistrato di Sanit\u00e0) preserves 19th-century Ligurian departures (e.g., Domenico Cadelago & Seraffina Demarchi); in 1843 Dottore Francesco Cadelago published \"Lucrezia e Atreo\"; in 1892 Giuseppe commemorated Carlo at Staglieno; and in Levanto, Resistance partisan Manrico Cadelago (1915\u20131945) earned the Bronze Medal of Military Valor.",
    "stories": [
      "Etymological Clarification: Unlike territorial noble houses, \"C\u00e0 del Lago\" is a linguistic/morphological reading (\"house by the lake\") rather than an attested medieval crest\u2014making the red-and-gold shield on this parchment a respectful artistic emblem while anchoring history strictly in the 1747 Genoa parish acts and 1798 Catasto.",
      "Cognomix distribution maps confirm only ~16 Cadelago households remain in Italy, clustered overwhelmingly in Liguria\u2014making California and Argentine branches closely linked around a shared Ligurian origin."
    ],
    "sources": [
      {
        "label": "Comune di Genova \u2014 Catasto Ligure (1798)",
        "detail": "Documents Francesco ('Franco') Cadelago q. Pellegrino (son of the late Pellegrino Cadelago) at Vico Largo di Pr\u00e8 / Fondaco n. 317 (Parish of Santa Fede) and nearby properties n. 318 & 348."
      },
      {
        "label": "Archivio di Stato di Genova (Magistrato di Sanit\u00e0) & FamilySearch Genova",
        "detail": "Records Maria Cadelago (b. c. 1747, daughter of Francesco Cadelago) and 19th-century Ligurian passenger departures."
      },
      {
        "label": "Internet Archive (1843) & Memorie Digitali Liguri \u2014 Staglieno (1892)",
        "detail": "Dott. Francesco Cadelago tragedies ('Lucrezia e Atreo'); Staglieno monument by Giuseppe for Carlo Cadelago."
      },
      {
        "label": "Istituto Storico della Resistenza (ISR La Spezia) & Cognomix",
        "detail": "Partisan Manrico Cadelago (1915\u20131945, Lizza di Levanto); ~16 Cadelago households in modern Italy; toponym comparison to C\u00e0 del Lago (Brallo di Pregola & Cerea)."
      }
    ],
    "researchLeads": [
      "Pull Alberto B. Cadelago's WWI/WWII U.S. Draft Registration Card and NARA California Naturalization Petition to confirm his exact birth comune (Genova, Levanto, or nearby Liguria) and arrival ship.",
      "Search FamilySearch \"California, San Mateo County, Colma, Italian Cemetery Records, 1899\u20132011\" for Alberto B. & Jennie Cadelago.",
      "Browse Archivio di Stato di Genova & La Spezia civil records (1866\u20131910) and Portale Antenati once interactive access is opened."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "alberto-cadelago"
    ],
    "siblings": [],
    "relicPhoto": "assets/photos/cadelago-1843-titlepage.jpg",
    "relicCaption": "Title Page of 'Lucrezia e Atreo: Tragedie del Dottore Francesco Cadelago' (Firenze, 1843) \u2014 University of California Library Archival Copy",
    "relicCredit": "University of California Library / Internet Archive"
  },
  {
    "id": "house-deri",
    "isHouse": true,
    "name": "House of Deri",
    "shortTitle": "House of Deri",
    "maidenName": "",
    "nicknames": [
      "Gli Deri",
      "Desiderio"
    ],
    "role": "Ancestral Origin \u00b7 Deri Lineage",
    "generation": -4,
    "x": 1780,
    "y": 3540,
    "w": 300,
    "h": 144,
    "birthDate": "Attested 13th Century+",
    "birthPlace": "Tuscany (Florence, Pisa, Lucca) \u2192 Liguria",
    "deathDate": "",
    "deathPlace": "Northern Italy \u2192 California",
    "occupations": [
      "Tuscan Merchants & Notables",
      "Poets",
      "Maritime Traders"
    ],
    "addresses": [
      "Florence & Siena (13th c.+)",
      "Lucca (18th c.)",
      "Pisa & Ligurian Coast"
    ],
    "lineageGroup": "horizon-italy",
    "isDirectLine": true,
    "confidence": "surname-heritage",
    "cardDates": "13th c.+ \u00b7 Tuscany & Liguria",
    "cardPlace": "Tuscany \u2192 Liguria",
    "cardDetail": "Tuscan patronymic from Derio / Desiderio",
    "bio": "The surname Deri is an ancient Central-Northern Italian patronymic rooted primarily in Tuscany (Florence, Pisa, Lucca, and Siena) with historical coastal spillover into neighboring Liguria. In medieval Italian naming conventions, the \"-i\" ending denoted the genitive plural (\"the sons/family of Dero or Derio\")\u2014a shortened hypocoristic form of Desiderio (from the Latin Desiderius, \"the desired one\") or compressed noble prefixes (\"De'\"). Archives record Deri families in Florence and Siena as early as the 13th century, including late-15th-century poet Matteo Deri and 18th-century Lucca merchant households.",
    "stories": [
      "Maritime commerce between Pisa, Lucca, and Genoa carried Tuscan families northward along the Riviera di Levante into Liguria, where Jennie Deri's path likely intersected with Alberto Cadelago's.",
      "California's Sacramento Valley\u2014particularly Folsom, Perkins, and Stockton\u2014hosted tight-knit Tuscan and Ligurian agricultural communities in the 1910s."
    ],
    "sources": [
      {
        "label": "Italian Onomastic & Archival Surveys (NameCensus / IAGI / Ministero della Cultura)",
        "detail": "Documents medieval Tuscan origins in Florence and Siena (13th c.), Lucca merchants (18th c.), and distribution across Pisa, Pistoia, and Liguria."
      },
      {
        "label": "Tulocay Cemetery Obituary \u2014 Virginia Garibaldi (2013)",
        "detail": "Confirms Jennie Deri and Albert Cadelago were both Italian immigrants living in Perkins, CA by 1917."
      }
    ],
    "researchLeads": [
      "Search 1920 & 1930 U.S. Census records for Alberto & Jennie (Deri) Cadelago to recover Jennie's birth year, arrival year, and native province in Italy.",
      "Cross-check Sacramento County marriage indexes (c. 1910\u20131916) for Albert Cadelago and Jennie Deri."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "jennie-deri"
    ],
    "siblings": []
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
    "role": "Ancestral Origin \u00b7 Granelli Lineage",
    "generation": -4,
    "x": 2360,
    "y": 3540,
    "w": 300,
    "h": 144,
    "birthDate": "Attested 1171 / Parish 1613+",
    "birthPlace": "Bedonia & Val di Taro, Parma, Emilia-Romagna",
    "deathDate": "",
    "deathPlace": "Apennines \u2192 Potrero Hill, SF",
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
    "cardDates": "1171 / 1613+ \u00b7 Bedonia, Parma",
    "cardPlace": "Bedonia, Emilia-Romagna",
    "cardDetail": "Val di Taro parish archives & grain etymology",
    "bio": "The Granelli surname is deeply rooted in Northern Italy across the Parma and Piacenza Apennines, Lombardy, and neighboring Liguria. Etymologically derived from Latin granum (\"grain\" or \"seed\") with the diminutive/patronymic suffix \"-elli,\" it denoted either grain merchants/millers or descendants of a medieval forebear named Granellus\u2014attested in Verona as early as 1171 and Modena in 1190. In the upper Taro River valley around Bedonia, Parma (from which Giuseppe Granelli emigrated), FamilySearch preserves ecclesiastical records for Sant'Antonino parish back to 1613 and Alpe (Santa Maria Assunta) to 1743, alongside neighboring hamlets Tasola, Montarsiccio, Porcigatone, and Tornolo.",
    "stories": [
      "Bedonia sits astride the historic Apennine passes linking Parma to the Ligurian coast and Genoa\u2014explaining how mountain families from Bedonia forged enduring marriages and neighborhoods with Ligurian families in San Francisco's Potrero District.",
      "At least half a dozen Granelli branches from the Parma Apennines settled in San Francisco by the 1920s\u20131950s."
    ],
    "sources": [
      {
        "label": "FamilySearch Catalog \u2014 Italy, Parma, Bedonia",
        "detail": "Holdings include Sant'Antonino church records (1613\u20131916), Alpe church records (1743\u20131941), and Stato Civile civil registration (1806\u20131910)."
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
      "Inspect the Bedonia civil registries (Stato Civile, 1806\u20131910) on FamilySearch for the 1896 birth act of Giuseppe Granelli to reveal his parents' and four grandparents' names.",
      "Access the full vchiesa tree on Geneanet to trace Giuseppe Granelli's Bedonia ancestors back through the 1700s."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "giuseppe-granelli"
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
    "role": "Ancestral Origin \u00b7 Bonardi Lineage",
    "generation": -4,
    "x": 2780,
    "y": 3540,
    "w": 300,
    "h": 144,
    "birthDate": "Medieval Roots \u2013 1900",
    "birthPlace": "Bedonia (Parma) & Lombardy, Italy",
    "deathDate": "",
    "deathPlace": "Bedonia \u2192 San Francisco",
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
    "cardDates": "Medieval \u2013 1900 \u00b7 Bedonia",
    "cardPlace": "Bedonia & Lombardy",
    "cardDetail": "Bonardo (\"Good & Brave\") \u00b7 Bedonia \u2192 SF",
    "bio": "Bonardi is a classic Northern Italian patronymic reflecting the early-medieval fusion of Latin and Lombard cultures in the Po Valley and Northern Apennines: it derives from the personal name Bonardo, uniting Italian buono (\"good\") with Germanic hard (\"brave, hardy, strong\"). Concentrated historically in Lombardy and Piedmont and established in the mountain valleys of Parma, the Bonardi family of Bedonia participated in remarkable transatlantic chain migration to San Francisco\u2014captured in Bedoniese local histories (such as Esvaso.it) describing sister Albina calling relatives over from Bedonia because \"here there is plenty of work, and Italian craftsmanship is prized.\"",
    "stories": [
      "Local Bedonia chronicles recount how the Bonardi sisters settled permanently in California, married, and raised families while keeping memories alive through photographs and letters mailed back to the Apennines."
    ],
    "sources": [
      {
        "label": "Geneanet Tree (vchiesa / Vitt Chiesa)",
        "detail": "Records Clementina Albina Bonardi in Bedonia, Parma, Italy, married to Giuseppe Granelli."
      },
      {
        "label": "Esvaso.it \u2014 \"Io sono quella del puntino\" (Bedonia Emigration Chronicle)",
        "detail": "Documents the Bonardi family's 20th-century chain migration from Bedonia to San Francisco."
      },
      {
        "label": "Italian Surname Etymology Dictionaries",
        "detail": "Confirms derivation from medieval Germanic-Latin compound personal name Bonardo (buono + hard)."
      }
    ],
    "researchLeads": [
      "Pull Clementina Albina Bonardi's c. 1896 birth record in Bedonia Stato Civile on FamilySearch to uncover her Bonardi parents and maternal line.",
      "Check New York / Ellis Island passenger lists for Clementina Albina Bonardi arriving c. 1913\u20131925."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "albina-bonardi"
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
    "x": 3440,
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
    "cardDates": "1850 \u2013 1917 \u00b7 IA \u2192 KS",
    "cardPlace": "Appanoose, IA \u2192 Kansas",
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
    "x": 3715,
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
    "cardDates": "b. 1852 \u00b7 Appanoose, IA",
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
    "x": 3995,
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
    "cardDates": "1857 \u2013 1914 \u00b7 IA \u2192 OK",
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
    "x": 4380,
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
    "cardDates": "1849 \u2013 1929 \u00b7 IA \u2192 Upper Lake",
    "cardPlace": "Upper Lake, Lake County, CA",
    "cardDetail": "Find a Grave #110888344 \u00b7 Mother of Walter L.",
    "bio": "Born January 14, 1849 (listed at age 1 in Caldwell, Appanoose County, Iowa in 1850), Mary Delilah Ewing was the eldest child of Jonathan Nathan Ewing and Louisa Jane Hudson. She moved to Lake County, California, marrying Luther Rose Phillips (having Almery Jane, Ann Viela, Xerxes Alexander, Walter Leonidas, Alice Emma, and Loretta S. Phillips). Eight years after Luther's 1894 passing, she married Schuyler Douglas Phillips on November 5, 1902 in Lake County. She died June 20, 1929 and rests at Upper Lake Cemetery. Upper Lake Cemetery records (Block 8, Lot 1, deed received March 19, 1898) document the tall PHILLIPS obelisk where she rests beside Luther Rose Phillips, her father Jonathan Nathan Ewing (d. 1912, aged 91), her daughter Ann Viela Creighton, and her second husband Schuyler Douglas Phillips (married 1902, d. 1915).",
    "stories": [
      "Three Generations in Upper Lake: Upper Lake Cemetery holds Jonathan & Louisa Ewing, Mary Delilah Ewing Phillips & Luther Rose Phillips\u2014and generations later, great-grandson Robert James Phillips (d. 2011)!"
    ],
    "sources": [
      {
        "label": "Find a Grave #110888344, 1850 Appanoose IA Census & WikiTree Ewing-7404",
        "detail": "Verifies Jan 14, 1849 \u2013 Jun 20, 1929 dates, Ewing parentage, all 6 Phillips children, and 1902 Lake County remarriage."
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
    "x": 4780,
    "y": 3540,
    "w": 275,
    "h": 140,
    "birthDate": "August 2, 1833",
    "birthPlace": "United States (Virginia / Ohio pioneer Phillips cluster)",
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
    "cardDates": "1833 \u2013 1894 \u00b7 Upper Lake, CA",
    "cardPlace": "Upper Lake Cemetery, Lake Co., CA",
    "cardDetail": "Find a Grave #110888515 \u00b7 Father of Walter L.",
    "bio": "Born August 2, 1833, Luther Rose Phillips was the first husband of Mary Delilah Ewing and father of Walter Leonidas Phillips alongside siblings Almery Jane ('Alma'), Ann Viela ('Annie'), Xerxes Alexander, Alice Emma, and Loretta S. ('Laura', b. May 29, 1877 at Saratoga Springs, Lake County). He died September 6, 1894 (age 61 years, 1 month, 4 days) and is buried beneath a Phillips family obelisk in Upper Lake Cemetery (Block 8, Lot 1). Browser Research Lead: Upper Lake Cemetery (CAGenWeb Block 8 / Find a Grave) also memorializes James Phillips (b. c. 1824, OH \u2013 d. 1889) & Jane (Shelton) Phillips / Eliza (Douglas) Phillips alongside America (Phillips) Mendenhall (b. 1840, IA) and Mary Delilah's 1902 second husband Schuyler Douglas Phillips (1850\u20131915); interactive census lookup is needed to verify Luther's exact birth state and parental placement within that Phillips pioneer cluster.",
    "stories": [
      "Avoiding Conflation: Notice carefully that Mary Delilah Ewing married Luther Rose Phillips (d. 1894) first\u2014raising all six children including Walter\u2014and married Schuyler Douglas Phillips second on November 5, 1902."
    ],
    "sources": [
      {
        "label": "Find a Grave #110888515, CAGenWeb Upper Lake Cemetery & WikiTree Phillips-63188",
        "detail": "Confirms Aug 2, 1833 \u2013 Sep 6, 1894 dates, Upper Lake Block 8 burial, and marriage to Mary Delilah Ewing."
      },
      {
        "label": "Upper Lake Cemetery Block 8, Lot 1 (CaGenWeb Lake County)",
        "detail": "Tall PHILLIPS obelisk inscribed 'Died Sept. 6, 1894, 61 Yrs. 1 Mo. 4 Ds.'"
      }
    ],
    "researchLeads": [
      "Use browser on FamilySearch 1850\u20131880 US Censuses (Saratoga Springs/Upper Lake & Iowa/Ohio) to confirm Luther Rose Phillips's birth state and exact relationship to James, Eliza, Jane, and Schuyler Douglas Phillips."
    ],
    "parents": [],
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
    "x": 6360,
    "y": 3540,
    "w": 270,
    "h": 140,
    "birthDate": "November 1868",
    "birthPlace": "Illinois (German/Prussian heritage notes)",
    "deathDate": "June 15, 1958 (Age 89)",
    "deathPlace": "Santa Clara County, California",
    "occupations": [],
    "addresses": [
      "Illinois \u2192 San Francisco (1900) \u2192 Oakland (1910) \u2192 Santa Clara Co., CA"
    ],
    "lineageGroup": "direct-maternal-midwest",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1868 \u2013 1958 \u00b7 IL \u2192 CA",
    "cardPlace": "SF \u2192 Oakland \u2192 Santa Clara, CA",
    "cardDetail": "German-Illinois Roots \u00b7 Vesta's mother",
    "bio": "Mathilde Mueller (b. November 1868 in Illinois, with German/Prussian family origins noted in census citations) married Edwin Victor Atkinson and raised daughter Vesta A. Atkinson in San Francisco and Oakland before passing on June 15, 1958 in Santa Clara County, California.",
    "stories": [],
    "sources": [
      {
        "label": "WikiTree Mueller-1923 & 1900/1910 U.S. Censuses",
        "detail": "Confirms Nov 1868 birth, 1900 SF & 1910 Oakland residence with Vesta, and June 15, 1958 Santa Clara death."
      }
    ],
    "researchLeads": [
      "Inspect California Death Index (1958) for Mathilde's parents' exact German/Illinois names."
    ],
    "parents": [],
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
    "x": 6740,
    "y": 3540,
    "w": 275,
    "h": 140,
    "birthDate": "February 1858",
    "birthPlace": "Worth Township, Cook County, Illinois",
    "deathDate": "c. 1910 (post-1907 est.)",
    "deathPlace": "San Francisco, California",
    "occupations": [
      "Newspaper Man \u2014 Worked for the San Francisco Chronicle (c. 1887)"
    ],
    "addresses": [
      "Chicago & Geneva, Kane Co., IL (1880)",
      "San Francisco, CA (c. 1887, 1904\u20131907)"
    ],
    "lineageGroup": "direct-maternal-midwest",
    "isDirectLine": true,
    "confidence": "verified-secondary",
    "cardDates": "1858 \u2013 c. 1910 \u00b7 IL \u2192 SF",
    "cardPlace": "Chicago \u2192 San Francisco, CA",
    "cardDetail": "Worked at SF Chronicle (1887) \u00b7 Vesta's father",
    "bio": "Born February 1858 in Worth Township, Cook County, Illinois to Dr. Philip Atkinson, Ph.D. and Lucy Campbell, Edwin Victor Atkinson grew up in Chicago, lived in Geneva, Illinois in 1880, and came west to California\u2014working for the San Francisco Chronicle around 1887 (the year daughter Vesta was born!) and appearing in San Francisco directories through 1904\u20131907.",
    "stories": [
      "A Newspaper Echo Across Centuries: Over a century before San Francisco Bay journalism touched modern branches of the family, Michael's maternal 2x great-grandfather Edwin Victor Atkinson worked at the San Francisco Chronicle in 1887!"
    ],
    "sources": [
      {
        "label": "WikiTree Atkinson-3601 & 1860\u20131880 IL Censuses / SF Voter Lists (1904, 1907)",
        "detail": "Documents parents Philip & Lucy Atkinson, Feb 1858 Worth IL birth, 1887 SF Chronicle employment, and 1904\u201307 SF residence."
      }
    ],
    "researchLeads": [
      "Search San Francisco City Directories (1886\u20131910) on Internet Archive & California Death Index for Edwin Victor Atkinson's exact San Francisco death date."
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
    "x": 7120,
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
    "cardDates": "b. 1856 \u00b7 Illinois",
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
    "x": 7395,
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
    "cardDates": "1864 \u2013 1931 \u00b7 Chicago, IL",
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
    "x": 7675,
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
    "cardDates": "b. Jan 1869 \u00b7 Illinois",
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
    "x": 620,
    "y": 4060,
    "w": 250,
    "h": 138,
    "birthDate": "Late 19th Century",
    "birthPlace": "Italy (Calabrian family roots)",
    "deathDate": "Post-1963",
    "deathPlace": "San Francisco, California",
    "occupations": [
      "Co-Proprietor, Marota & Silvestri Shoe Shiners (44 & 48 Leidesdorff St, SF)"
    ],
    "addresses": [
      "Kearny & Green Sts, North Beach, SF (1923)",
      "2035 Larkin St, Russian Hill, SF (1940\u20131963)"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "fl. 1920 \u2013 1963 \u00b7 SF",
    "cardPlace": "North Beach & 2035 Larkin St",
    "cardDetail": "Partner, Marota & Silvestri \u00b7 Father of Cecilia",
    "bio": "Ferdinando (often recorded as Fernando or Fred C.) Marota and his wife Theresa established their family in San Francisco's North Beach neighborhood\u2014living near Kearny and Green Streets in 1923\u2014before moving to 2035 Larkin Street on Russian Hill. For decades (verified in Polk's San Francisco City Directories from 1935 through 1963), he was co-proprietor of \"Marota & Silvestri\" with Saml Silvestri at 48 and 44 Leidesdorff Street in downtown San Francisco.",
    "stories": [
      "Polk's 1940, 1942, 1955, and 1963 San Francisco City Directories trace Ferdinando's multi-decade constancy at 44 Leidesdorff Street and 2035 Larkin Street, where two of his sons (Salvatore and Nicholas) and daughter Cecilia launched their lives."
    ],
    "sources": [
      {
        "label": "Polk's Crocker-Langley San Francisco City Directories (1935, 1940, 1942, 1955, 1963)",
        "detail": "Lists Fred / Fred C. (Theresa) Marota, shoe shiner (Marota & Silvestri), 44\u201348 Leidesdorff St, residence 2035 Larkin St."
      },
      {
        "label": "Dignity Memorial \u2014 Nicholas V. Marota Obituary (2018)",
        "detail": "Names parents Ferdinando and Theresa Marota of North Beach (Kearny & Green)."
      }
    ],
    "researchLeads": [
      "Check 1920\u20131950 U.S. Federal Censuses for 2035 Larkin St and Kearny/Green to find Ferdinando's exact birth year and Italian birthplace."
    ],
    "parents": [
      "house-marota"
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
    "name": "Theresa Marota",
    "shortTitle": "Theresa Marota",
    "maidenName": "",
    "nicknames": [],
    "role": "Matriarch of 2035 Larkin St (Marota Line)",
    "generation": -3,
    "x": 940,
    "y": 4060,
    "w": 250,
    "h": 138,
    "birthDate": "Late 19th / Early 20th c.",
    "birthPlace": "Italian-Calabrian Heritage",
    "deathDate": "20th Century",
    "deathPlace": "San Francisco, California",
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
    "cardDates": "fl. 1920 \u2013 1963+ \u00b7 SF",
    "cardPlace": "2035 Larkin St, San Francisco",
    "cardDetail": "Mother of Cecilia, Nick, Sal & Fred",
    "bio": "Theresa Marota was the wife of Ferdinando (\"Fred\") Marota and mother of Cecilia, Nicholas V., Salvatore F., and Fred Marota. Together with her husband, she anchored the multi-generational Italian-American home at 2035 Larkin Street in San Francisco\u2014commemorated decades later in property records under the \"Cecelia M. Cadelago and Theresa M. Marota Trust.\"",
    "stories": [
      "When daughter Cecilia reached 106 years of age in 2026, her obituary fondly remembered the packed family flat on Larkin Street led by her mother and Calabrian grandparents."
    ],
    "sources": [
      {
        "label": "Polk's San Francisco City Directories (1935\u20131963)",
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
      "house-marota"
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
    "name": "Alberto B. \"Albert\" Cadelago",
    "shortTitle": "Alberto B. Cadelago",
    "maidenName": "",
    "nicknames": [
      "Albert",
      "Albt B."
    ],
    "role": "Paternal Great-Grandfather",
    "generation": -3,
    "x": 1520,
    "y": 4060,
    "w": 275,
    "h": 142,
    "birthDate": "Late 19th Century (pre-1897 est.)",
    "birthPlace": "Italy (Liguria region origin)",
    "deathDate": "Post-1942",
    "deathPlace": "California",
    "occupations": [
      "Laborer (1930, 1931, 1935 SF Directories)",
      "Watchman (1936\u20131942 SF Directories)",
      "Watchman, Fruit Industries (1939 SF Directory)"
    ],
    "addresses": [
      "Perkins, Sacramento County, CA (1917)",
      "930 Texas St, Potrero Hill, San Francisco (1930\u20131942+)"
    ],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1917 \u2013 1942+ \u00b7 Italy \u2192 CA",
    "cardPlace": "Perkins \u2192 930 Texas St, SF",
    "cardDetail": "Watchman \u00b7 Father of Harry A., Ernie, Virginia & Angelo",
    "bio": "Alberto B. (\"Albert\") Cadelago is Michael's earliest individually documented Cadelago ancestor in California. An Italian immigrant married to fellow Italian immigrant Jennie Deri, Alberto first appears in family records in Perkins, California (a rural agricultural community near Folsom and Sacramento), where their eldest daughter Virginia was born in January 1917. Sometime between 1923 and 1930 (not yet listed in 1920 or 1923 directories), the family relocated to San Francisco's Potrero Hill, settling permanently at 930 Texas Street. Across Polk's San Francisco City Directories from 1930 through 1942, Alberto worked first as a laborer and later as a watchman\u2014specifically recorded in 1939 as a watchman for Fruit Industries.",
    "stories": [
      "The 1939 Potrero Hill Fire Rescue (Oakland Tribune, Feb 1939): During an early-morning residential fire at 930 Texas Street, the family dog's frantic barking woke 13-year-old Harry Cadelago, who roused his father Alberto. Together, father and son alerted the neighboring Valverdi family and nearby tenants in the endangered flats, preventing tragedy."
    ],
    "sources": [
      {
        "label": "Tulocay Cemetery Obituary \u2014 Virginia Garibaldi (2013)",
        "detail": "Confirms Virginia was born Jan 25, 1917 in Perkins, CA, \"the first child of Italian immigrants Albert Cadelago and Jennie Deri,\" moving as a young girl to San Francisco."
      },
      {
        "label": "Polk's Crocker-Langley San Francisco City Directories (1930, 1931, 1935, 1936, 1939, 1940, 1942)",
        "detail": "1930: \"Cadelago Albt (Jennie) lab h930 Texas\" | 1935: \"Cadelago Alberto (Geni) lab r930 Texas\" | 1939: \"Cadelago Albt B wtchmn Fruit Industries\" | 1940\u201342: \"Cadelago Albt B wtchmn h930 Texas\"."
      },
      {
        "label": "Oakland Tribune (February 1939, via NewspaperArchive)",
        "detail": "News dispatch detailing Alberto Cadelago and 13-year-old son Harry escaping and rescuing neighbors during a night fire at 930 Texas St."
      }
    ],
    "researchLeads": [
      "Retrieve the 1920 & 1930 U.S. Federal Censuses (Sacramento County / San Francisco Potrero Hill) and the newly opened 1950 Census for 930 Texas St to determine Alberto's exact birth year, arrival ship, and Ligurian hometown.",
      "Check NARA Northern District of California Naturalization Index and WWI/WWII Draft Cards for \"Alberto Cadelago\"."
    ],
    "parents": [
      "house-cadelago"
    ],
    "spouses": [
      "jennie-deri"
    ],
    "children": [
      "virginia-cadelago",
      "ernest-cadelago",
      "harry-a-cadelago",
      "angelo-cadelago",
      "alfred-cadelago"
    ],
    "siblings": []
  },
  {
    "id": "jennie-deri",
    "name": "Jennie (\"Geni\") Deri",
    "shortTitle": "Jennie Deri",
    "maidenName": "Deri",
    "nicknames": [
      "Geni"
    ],
    "role": "Paternal Great-Grandmother",
    "generation": -3,
    "x": 1900,
    "y": 4060,
    "w": 275,
    "h": 142,
    "birthDate": "Late 19th Century",
    "birthPlace": "Italy (Tuscan/Ligurian Deri lineage)",
    "deathDate": "Post-1936",
    "deathPlace": "California",
    "occupations": [
      "Homemaker & Pioneer Mother"
    ],
    "addresses": [
      "Perkins, Sacramento County, CA (1917)",
      "930 Texas St, Potrero Hill, San Francisco (1930\u20131936+)"
    ],
    "lineageGroup": "direct-deri",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "fl. 1917 \u2013 1936+ \u00b7 Italy \u2192 CA",
    "cardPlace": "Perkins \u2192 930 Texas St, SF",
    "cardDetail": "Wife of Alberto B. Cadelago \u00b7 Mother of 4",
    "bio": "Jennie Deri (recorded phonetically as \"Geni\" in the 1935 San Francisco City Directory) was an Italian immigrant who married Alberto B. Cadelago. Beginning their California life in Perkins near Folsom and Sacramento\u2014where daughter Virginia was born in January 1917\u2014Jennie and Alberto moved to 930 Texas Street in San Francisco's Potrero Hill by 1930, raising Virginia, Ernest, Harry A., and Angelo.",
    "stories": [
      "The 1935 Polk's Directory spelling \"Alberto (Geni)\" preserves how San Francisco clerks transcribed Jennie's Italian pronunciation of her name."
    ],
    "sources": [
      {
        "label": "Tulocay Cemetery Obituary \u2014 Virginia Garibaldi (2013)",
        "detail": "Identifies Italian immigrant parents Albert Cadelago and Jennie Deri."
      },
      {
        "label": "Polk's Crocker-Langley San Francisco City Directories (1930, 1931, 1935, 1936)",
        "detail": "Recorded as spouse \"(Jennie)\" in 1930, 1931, 1936 and \"(Geni)\" in 1935 at 930 Texas St."
      }
    ],
    "researchLeads": [
      "Search FamilySearch Italian Cemetery (Colma) records (1899\u20132011) and California Death Index for Jennie Cadelago.",
      "Check whether San Francisco residents listed under \"Deri\" in 1930\u20131940 directories (e.g., Michael Deri, fisherman at 2631 Hyde) were cousins or brothers."
    ],
    "parents": [
      "house-deri"
    ],
    "spouses": [
      "alberto-cadelago"
    ],
    "children": [
      "virginia-cadelago",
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
    "x": 2480,
    "y": 4060,
    "w": 275,
    "h": 142,
    "birthDate": "c. May 5, 1896 (per Geneanet)",
    "birthPlace": "Bedonia, Province of Parma, Emilia-Romagna, Italy",
    "deathDate": "c. Dec 29, 1972 (per Geneanet)",
    "deathPlace": "San Francisco, California",
    "occupations": [
      "Mattress Maker & Upholsterer (1928\u20131942 SF Directories)",
      "Factory Worker (1940) & Machinist (1943 SF Directory)",
      "Janitor, SF Public Library (1955 SF Directory)",
      "Bright Building Maintenance (1963 SF Directory)"
    ],
    "addresses": [
      "Bedonia, Parma, Italy",
      "534 Utah St, Potrero District, SF (1928\u20131930)",
      "468 Utah St, Potrero District, SF (1940\u20131963+, homeowner \u00a9, Tel. KL 2-2055)"
    ],
    "lineageGroup": "direct-granelli",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1896 \u2013 c. 1972 \u00b7 Bedonia \u2192 SF",
    "cardPlace": "534 & 468 Utah St, Potrero Hill",
    "cardDetail": "Mattress maker \u00b7 SF Public Library \u00b7 Father of Helen",
    "bio": "Giuseppe (\"Joseph\") Granelli emigrated from Bedonia in the mountains of Parma, Italy, to San Francisco's Potrero District, where he and his wife Clementina Albina Bonardi raised their daughter Helen Margaret (born April 22, 1926). Primary Polk's San Francisco City Directories trace Giuseppe step-by-step across four decades on Utah Street\u2014literally just three blocks west of the Cadelagos on Texas Street! In 1928\u20131930 he lived at 534 Utah St working as a mattress maker and upholsterer; by 1940 he had moved to 468 Utah St, purchasing the home by 1942 (marked with the homeowner symbol \u00a9). During WWII (1943) he worked as a machinist, later serving as janitor at the San Francisco Public Library (1955) and in maintenance for the Bright Building (1963).",
    "stories": [
      "Potrero Neighbors Before Marriage: In 1930\u20131942, Giuseppe Granelli's home at 468/534 Utah Street and Alberto Cadelago's home at 930 Texas Street stood less than a ten-minute walk apart on Potrero Hill\u2014where young Harry A. Cadelago and Helen Granelli grew up blocks from one another!",
      "Archival Note on Geneanet Dates: The Geneanet user tree \"vchiesa\" indexes both Giuseppe Granelli and spouse Clementina Albina Bonardi under May 5, 1896 \u2013 Dec 29, 1972 in public snippet previews; cross-checking Bedonia civil records and California Death Index will verify whether one date pair was mirrored across the couple's linked entries."
    ],
    "sources": [
      {
        "label": "Polk's Crocker-Langley San Francisco City Directories (1928\u20131963)",
        "detail": "1928\u201330: \"Granelli Jos (Albina) / Giuseppi (Elbina) mattress mkr h534 Utah\" | 1940\u201363: \"Granelli Jos (Clementina) h468 Utah \u00a9\" (machinist 1943; janitor SF Pub Lib 1955; Bright Bldg Mtce 1963)."
      },
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Helen Cadelago Obituary (2017)",
        "detail": "Names parents \"the late Giussepi and Albina Granelli\" of San Francisco's Potrero District."
      },
      {
        "label": "Geneanet Family Tree (vchiesa)",
        "detail": "Identifies Giuseppe Granelli (Bedonia, Parma, Italy \u2192 San Francisco, CA) and spouse Clementina Albina Bonardi."
      }
    ],
    "researchLeads": [
      "Verify Giuseppe Granelli's exact Bedonia birth record and California Death Index entry (1972 vs. 1963\u20131985) to confirm his individual vital dates apart from Albina's.",
      "Search FamilySearch Italian Cemetery (Colma) records for Giuseppe and Clementina Albina Granelli."
    ],
    "parents": [
      "house-granelli"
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
    "x": 2860,
    "y": 4060,
    "w": 275,
    "h": 142,
    "birthDate": "May 5, 1896 (per Geneanet)",
    "birthPlace": "Bedonia, Province of Parma, Emilia-Romagna, Italy",
    "deathDate": "December 29, 1972 (per Geneanet)",
    "deathPlace": "San Francisco, California",
    "occupations": [
      "Seamstress (1928 SF Directory)",
      "Homemaker"
    ],
    "addresses": [
      "Bedonia, Parma, Italy",
      "538 / 534 Utah St, Potrero District, SF (1928\u20131930)",
      "468 Utah St, Potrero District, SF (1940\u20131963+)"
    ],
    "lineageGroup": "direct-bonardi",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1896 \u2013 1972 \u00b7 Bedonia \u2192 SF",
    "cardPlace": "534 & 468 Utah St, Potrero Hill",
    "cardDetail": "Seamstress \u00b7 Maiden name Bonardi \u00b7 Mother of Helen",
    "bio": "Clementina Albina Bonardi was born in Bedonia, Province of Parma, Italy, and married fellow Bedoniese Giuseppe Granelli. An extraordinary primary-source confirmation bridges Italian and American archives: Geneanet (vchiesa) names Giuseppe Granelli's wife \"Clementina Albina Bonardi,\" while Helen Cadelago's obituary names her mother \"Albina Granelli\"\u2014and Polk's San Francisco City Directories record her as \"Albina\" (1928\u201329, including \"Granelli Albina Mrs smstrs r538 Utah\"), \"Elbina\" (1930), and \"Clementina\" (1940\u20131963) living at 534 and 468 Utah Street with Giuseppe and daughter Helen! She passed away in San Francisco on December 29, 1972.",
    "stories": [
      "Triangulating Three Archives: Without reading the 1928, 1930, and 1940\u201363 San Francisco City Directories side-by-side, a researcher might never realize that \"Albina Granelli\" of Helen's obituary and \"Clementina Albina Bonardi\" of the Bedonia parish records were the exact same seamstress on Utah Street."
    ],
    "sources": [
      {
        "label": "Geneanet Family Tree (vchiesa)",
        "detail": "Records Clementina Albina Bonardi (b. May 5, 1896, Bedonia, Parma, Italy; d. Dec 29, 1972, San Francisco, CA), spouse of Giuseppe Granelli."
      },
      {
        "label": "Polk's San Francisco City Directories (1928, 1929, 1930, 1940, 1942, 1943, 1955, 1963)",
        "detail": "1928: \"Granelli Albina Mrs smstrs r538 Utah\" & \"Jos (Albina)\" at 534 Utah | 1930: \"(Elbina)\" | 1940\u201363: \"Jos (Clementina)\" at 468 Utah."
      },
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Helen Cadelago Obituary (2017)",
        "detail": "Names mother Albina Granelli."
      }
    ],
    "researchLeads": [
      "Confirm whether Albina Bonardi of Esvaso.it's Bedonia chronicle (\"who left in 1933\") is a cousin/namesake or relative of Clementina Albina Bonardi (already in SF by 1926)."
    ],
    "parents": [
      "house-bonardi"
    ],
    "spouses": [
      "giuseppe-granelli"
    ],
    "children": [
      "helen-granelli"
    ],
    "siblings": []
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
    "x": 3580,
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
    "cardDates": "fl. Late 19th c. \u00b7 Lake Co.",
    "cardPlace": "Lake County, California",
    "cardDetail": "m. Thompson \u00b7 Sister of Walter",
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
    "x": 3855,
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
    "cardDates": "1867 \u2013 1948 \u00b7 Age 81",
    "cardPlace": "Upper Lake, Lake Co., CA",
    "cardDetail": "m. W. M. Creighton \u00b7 Block 8",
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
    "x": 4135,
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
    "cardDates": "1874 \u2013 1965 \u00b7 Age 90",
    "cardPlace": "Upper Lake, Lake Co., CA",
    "cardDetail": "m. Charles E. Tyson \u00b7 Block C",
    "bio": "Born February 22, 1874 to Luther Rose Phillips and Mary Delilah Ewing; married Charles E. Tyson (1874\u20131964) and lived to age 90, dying January 7, 1965. Buried in Upper Lake Cemetery Block C, Lot 47 alongside her husband and daughter Melba (Tyson) Morrison.",
    "stories": [],
    "sources": [
      {
        "label": "Upper Lake Cemetery Block C, Lot 47 (CaGenWeb Lake County)",
        "detail": "Joint Tyson monument recording Alice E. (Feb. 22, 1874 \u2013 Jan. 7, 1965) and Charles E. Tyson (1874\u20131964)."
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
    "x": 4415,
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
    "cardDates": "fl. 1875 \u2013 1910+ \u00b7 CA",
    "cardPlace": "Upper Lake \u2192 Crescent City",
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
    "x": 4700,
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
    "cardDates": "1877 \u2013 1963 \u00b7 Age 85",
    "cardPlace": "Saratoga Springs, Lake Co.",
    "cardDetail": "m. Orrin H. Brush \u00b7 Sister of Walter",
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
    "x": 5140,
    "y": 4060,
    "w": 285,
    "h": 142,
    "birthDate": "October 12, 1871 (headstone; c. 1877 on 1920 birth record)",
    "birthPlace": "Lake County (Saratoga Springs area), California",
    "deathDate": "June 20, 1923",
    "deathPlace": "Lake County / Northern California (bur. Upper Lake Cemetery, Block 3, Lot 21)",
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
    "cardDates": "1871 \u2013 1923 \u00b7 Upper Lake",
    "cardPlace": "Lake County & Oakland, CA",
    "cardDetail": "Son of Luther & Mary \u00b7 Upper Lake Block 3",
    "bio": "Son of Upper Lake pioneers Luther Rose Phillips and Mary Delilah Ewing. His inscribed monument in Upper Lake Cemetery (Block 3, Lot 21, 'son of Luther R. & Mary D. (Ewing) Phillips') records his lifespan as October 12, 1871 \u2013 June 20, 1923. He married first Katie W. (1864\u20131904) and second Ida May Kleebauer (1884\u20131968, mother of Ruby Alice Phillips, b. 1910), before his union with Vesta A. Atkinson produced Michael's maternal grandfather Robert James Phillips in Oakland on May 23, 1920 (where Walter gave his age as 42, c. 1877\u201378). Walter died when baby Robert was just three years old, after which Vesta remarried Robert Riley Rice.",
    "stories": [],
    "sources": [
      {
        "label": "FamilySearch Tree & WikiTree Ewing-7404",
        "detail": "Identifies Walter Leonidas/Leondus Phillips as son of Luther Rose Phillips & Mary Delilah Ewing, spouse of Vesta Atkinson, and father of Robert James Phillips (b. May 23, 1920)."
      },
      {
        "label": "Upper Lake Cemetery Block 3, Lot 21 (CaGenWeb Lake County)",
        "detail": "Joint monument owned by Walt Phillips: Walter L. Phillips (Oct. 12, 1871 \u2013 June 20, 1923), Katie W. (1864\u20131904), and Ida May Kleebauer Phillips (1884\u20131968)."
      }
    ],
    "researchLeads": [
      "Use browser on FamilySearch 1920/1930 US Censuses (Alameda/Lake Counties) and Oakland City Directories to locate Walter Leonidas Phillips's occupation and exact death date."
    ],
    "parents": [
      "luther-rose-phillips",
      "mary-delilah-ewing"
    ],
    "spouses": [
      "vesta-atkinson"
    ],
    "children": [
      "ruby-alice-phillips",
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
    "x": 5640,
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
    "cardDates": "1887 \u2013 1965 \u00b7 Oakland \u2192 Napa",
    "cardPlace": "SF \u2192 Oakland \u2192 Sonoma \u2192 Napa",
    "cardDetail": "WikiTree Atkinson-3645 \u00b7 Mother of Robert James",
    "bio": "Born February 12, 1887 in California to Edwin Victor Atkinson and Mathilde Mueller, Vesta A. Atkinson grew up in San Francisco (1900 Census) and Oakland (listed under family surname 'Hite' in 1910 and living there in 1920 when son Robert James Phillips was born with Walter Leondus Phillips). Later census and family records show Vesta in Santa Maria (1930), Graton/Analy Township in Sonoma County, and later married to Robert Riley Rice before settling in Napa\u2014where she passed away on June 26, 1965. Granddaughter Margery V. Phillips's middle initial 'V.' preserves Grandmother Vesta's legacy in Napa!",
    "stories": [
      "First Root in Napa Valley: Decades before Harry Cadelago Jr. led Napa High bands, Michael's maternal great-grandmother Vesta A. Atkinson lived out her final years in Napa (d. 1965) just as granddaughter Margery V. Phillips attended Napa High School!"
    ],
    "sources": [
      {
        "label": "WikiTree Atkinson-3645 & FamilySearch (1900/1910/1920/1930 Censuses, CA Death Index 1965)",
        "detail": "Confirms Feb 12, 1887 \u2013 Jun 26, 1965 (Napa, CA), Atkinson/Mueller parentage, and son Robert James Phillips."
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
    "x": 460,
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
    "cardDates": "fl. 1955 \u2013 2026 \u00b7 SF",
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
    "x": 710,
    "y": 4580,
    "w": 228,
    "h": 138,
    "birthDate": "20th Century",
    "birthPlace": "San Francisco, California",
    "deathDate": "Living as of June 2026",
    "deathPlace": "",
    "occupations": [
      "San Francisco Police Officer (SFPD, 1955\u20131963+ Directories)"
    ],
    "addresses": [
      "2035 Larkin St, SF (1963)",
      "464 43rd Ave, Apt 306, SF (1955)"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "fl. 1955 \u2013 2026 \u00b7 SF",
    "cardPlace": "San Francisco, CA",
    "cardDetail": "SFPD Police Officer \u00b7 Brother of Cecilia",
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
    "x": 965,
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
      "2035 Larkin St, SF (1940\u201342)",
      "77 Cervantes Blvd, SF (1955)",
      "Daly City, CA (1963)"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1923 \u2013 2018 \u00b7 Age 95",
    "cardPlace": "North Beach SF \u2192 Santa Rosa",
    "cardDetail": "USS Cambria (WWII) \u00b7 25-yr SFPD Veteran",
    "bio": "Nicholas V. (\"Nick\") Marota was born in North Beach at Kearny and Green Streets on January 19, 1923, graduated from Galileo High School in 1941, and started as an usher at San Francisco's Alhambra Theatre (1940 Directory). During WWII he served in the U.S. Coast Guard aboard the attack transport USS Cambria. After operating \"Nick & Toots Fountain\" in the Marina with his beloved wife of 58 years, Doris Mae \"Dody\" Marota (d. 2005), Nick served 25 years as a San Francisco Police Officer.",
    "stories": [
      "Married to Doris Mae \"Dody\" for 58 years; survived by daughters Valerie Marota and Nicole (Jerry) Walker (preceded by daughter Barbara Rommel)."
    ],
    "sources": [
      {
        "label": "Dignity Memorial & SFPD Widows and Orphans \u2014 Nicholas V. Marota Obituary (2018)",
        "detail": "Full biography: Jan 19, 1923 \u2013 May 22, 2018; parents Ferdinando & Theresa; Galileo HS '41; USS Cambria; 25-year SFPD; Holy Cross Cemetery, Colma."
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
    "x": 1245,
    "y": 4580,
    "w": 245,
    "h": 138,
    "birthDate": "May 16, 1920",
    "birthPlace": "San Francisco, California",
    "deathDate": "June 21, 2026 (Age 106)",
    "deathPlace": "San Francisco, California",
    "occupations": [
      "Stenographer & Bookkeeper, Bear Photo Service (1942\u201343 SF Directories)",
      "Co-Owner & Business Partner, Cadelago Downtown SF Photo Studios & AAA Photos"
    ],
    "addresses": [
      "2035 Larkin St, Russian Hill, SF",
      "34 Rossi Ave, Lone Mountain, SF (1955\u20131963+)",
      "Clear Lake (Glenhaven), Lake County, CA"
    ],
    "lineageGroup": "collateral-marota",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1920 \u2013 2026 \u00b7 Age 106!",
    "cardPlace": "San Francisco & Clear Lake",
    "cardDetail": "Centenarian \u00b7 72 yrs wed to Ernie \u00b7 Photo studios",
    "bio": "Born Arcelia Manuela Marota on May 16, 1920, in San Francisco, \"Auntie Cece\" (named Cecile by her husband Ernie) lived an extraordinary 106 years, passing on June 21, 2026\u2014remarkably the same calendar day (June 21) as her sister-in-law Helen Cadelago nine years earlier! She attended St. Bridget's, worked as a stenographer and bookkeeper for Bear Photo Service (already listed under her married name Cecilia M. Cadelago in 1942\u201343 SF City Directories), and shared 72 years of marriage and business partnership with Ernie Cadelago running their downtown San Francisco photography studios.",
    "stories": [
      "Bear Photo Service Romance: By 1942\u201343, Cecilia was already keeping the books for Bear Photo Service at 2035 Larkin St\u2014the photographic world that soon grew into her and Ernie's own downtown studio at First & Market Streets.",
      "At 106, Cecilia remained the cherished matriarch bridging Michael's generation back to 1920s North Beach and Russian Hill."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Cecilia Marota Cadelago Obituary (June 2026)",
        "detail": "May 16, 1920 \u2013 June 21, 2026 (age 106); born Arcelia Manuela Marota; 72-yr marriage to Ernie; children Christopher, Terry, Paul, Jean; Evergreen Mortuary of McAvoy O'Hara."
      },
      {
        "label": "Polk's San Francisco City Directories (1942, 1943, 1955, 1963)",
        "detail": "1942: \"Marota Cecilia M sten Bear Photo Serv r2035 Larkin\" | 1943: \"Cadelago Cecilia M bkpr Bear Photo Serv r2035 Larkin\" | 1955\u201363: \"(Cecilia M)\" at 34 Rossi Ave."
      },
      {
        "label": "Legacy.com \u2014 Helen Cadelago Obituary (2017)",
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
    "x": 1570,
    "y": 4580,
    "w": 245,
    "h": 138,
    "birthDate": "Prior to 1925 (c. 1918\u20131924 est.)",
    "birthPlace": "California",
    "deathDate": "September 24, 2015",
    "deathPlace": "San Francisco, California",
    "occupations": [
      "WWII U.S. Navy Reconnaissance Photographer",
      "Photographer & Proprietor, AAA Photos / AAA Blueprint & Photographic Studio (15 1st St & 833 Market St R410, SF)"
    ],
    "addresses": [
      "930 Texas St, Potrero Hill, SF (1944 SF Directory)",
      "34 Rossi Ave, Lone Mountain, SF (1955\u20132015, Tel. SK 2-3696)",
      "Clear Lake (Glenhaven), CA"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "pre-1925 \u2013 2015 \u00b7 SF",
    "cardPlace": "930 Texas St \u2192 34 Rossi Ave",
    "cardDetail": "WWII Navy Photo \u00b7 AAA Photos (1st & Market)",
    "bio": "Ernest C. (\"Ernie\") Cadelago was the son of Alberto B. Cadelago and Jennie Deri, and older brother of Harry A. Cadelago. During World War II, he served as a U.S. Navy reconnaissance photographer. Returning to San Francisco after living at 930 Texas Street (recorded in the 1944 City Directory), Ernie and his wife of 72 years, Cecilia (\"Cecile\"), built AAA Photos\u2014a beloved San Francisco Financial District fixture at 15 First Street and 833 Market Street. Away from the darkroom, Ernie piloted small private airplanes, captained his motorboat with family at Clear Lake (Glenhaven), and was a gifted self-taught tradesman.",
    "stories": [
      "Ernie and Cecile lived at 34 Rossi Avenue near USF for over sixty years\u2014a house still listed in the 1955 and 1963 directories right alongside their daughter Teresa Ann's 1968 USF Sociology graduation."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Ernest \"Ernie\" Cadelago Obituary (2015)",
        "detail": "Died Sept 24, 2015 in SF; WWII Navy reconnaissance photographer; downtown SF photo studios at 1st & Market; Clear Lake motorboating & private pilot; survived by Cecile & 4 children."
      },
      {
        "label": "Polk's San Francisco City Directories (1944, 1955, 1963)",
        "detail": "1944: \"Cadelage Ernest h930 Texas\" | 1955: \"Cadelago Ernest C (Cecilia) photog h34 Rossi av\" | 1963: \"AAA Photos (Ernest C Cadelago) photog 15 1st / 833 Market R410\"."
      },
      {
        "label": "Tulocay Cemetery Obituary \u2014 Virginia Garibaldi (2013)",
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
      "angelo-cadelago",
      "harry-a-cadelago"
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
    "x": 1900,
    "y": 4580,
    "w": 250,
    "h": 138,
    "birthDate": "January 25, 1917",
    "birthPlace": "Perkins (near Folsom/Sacramento), CA",
    "deathDate": "October 12, 2013 (Age 96)",
    "deathPlace": "Napa, CA (Tulocay Cemetery / Carmelite Monastery Oakville)",
    "occupations": [
      "Community Leader \u00b7 St. John's Institute #26 (YLI)",
      "St. Apollinaris Parish Member"
    ],
    "addresses": [
      "Perkins, CA (1917)",
      "San Francisco, CA (childhood through mid-life)",
      "Saratoga, CA",
      "Napa, CA (c. 1988\u20132013)"
    ],
    "lineageGroup": "collateral-cadelago",
    "isDirectLine": false,
    "confidence": "verified-primary",
    "cardDates": "1917 \u2013 2013 \u00b7 Age 96",
    "cardPlace": "Perkins \u2192 SF \u2192 Saratoga \u2192 Napa",
    "cardDetail": "Eldest child of Alberto & Jennie \u00b7 Mother of Al Ceresa",
    "bio": "Virginia Garibaldi (n\u00e9e Cadelago) was the eldest child of Italian immigrants Alberto B. Cadelago and Jennie Deri, born in Perkins, California on January 25, 1917. Moving to San Francisco as a young girl, she spent half her life in the city, later lived in Saratoga, and spent her final 25 years in Napa (overlapping closely with her nephew Harry Jr.'s family there!). She married into the Ceresa family (having son Al Ceresa) and later the Garibaldi family, and was deeply active in the Young Ladies' Institute (St. John's Institute #26) and St. Apollinaris Parish.",
    "stories": [
      "Virginia's 2013 Napa obituary is the keystone genealogical bridge connecting the Napa Cadelagos, San Francisco's Ernie & Cecile and Helen Cadelago, and the family's Italian immigrant founders Alberto Cadelago & Jennie Deri back to Perkins in 1917!"
    ],
    "sources": [
      {
        "label": "Tulocay Cemetery Funeral Home \u2014 Virginia Garibaldi Obituary (Oct 2013)",
        "detail": "Born Jan 25, 1917, Perkins, CA; died Oct 12, 2013, Napa, CA (age 96); eldest child of Albert Cadelago & Jennie Deri; survived by son Al (Pat) Ceresa, brother Ernest (Cecile) Cadelago, sister-in-law Helen Cadelago."
      }
    ],
    "researchLeads": [
      "Check California Birth Index (1905\u20131995) under surname phonetic variants or Sacramento County birth records for Virginia Cadelago (Jan 25, 1917)."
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
      "ernest-cadelago",
      "angelo-cadelago",
      "harry-a-cadelago"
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
    "x": 2190,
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
    "cardDates": "1931 \u2013 2019 \u00b7 Age 87",
    "cardPlace": "San Francisco \u2192 Redwood City",
    "cardDetail": "Sacred Heart HS '49 \u00b7 Youngest brother",
    "bio": "Angelo Thomas Cadelago was born on November 8, 1931, and grew up in San Francisco, where he appears in the 1949 Sacred Heart High School yearbook (sophomore class). In June 2017, he was named among the surviving relatives (brother-in-law) in Helen Margaret Cadelago's obituary. He lived on the Peninsula in Redwood City and passed away on March 28, 2019, at age 87.",
    "stories": [
      "Appearing as a sophomore in Sacred Heart High School's 1949 San Francisco yearbook places Angelo right alongside his brother Harry A. and sister-in-law Helen's Potrero generation."
    ],
    "sources": [
      {
        "label": "Crippen & Flynn Chapels Memorial \u2014 Redwood City (2019)",
        "detail": "Records Angelo Thomas Cadelago: November 8, 1931 \u2013 March 28, 2019 (age 87)."
      },
      {
        "label": "SFgenealogy.org \u2014 Sacred Heart High School Yearbook (1949)",
        "detail": "Lists Angelo Cadelago among the 1949 student body."
      },
      {
        "label": "Legacy.com \u2014 Helen Cadelago Obituary (2017)",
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
    "role": "Archival Directory Record \u00b7 Kinship Unconfirmed",
    "generation": -2,
    "x": 2475,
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
    "cardDates": "fl. 1940 \u00b7 SF Directory",
    "cardPlace": "171 Fell St, San Francisco",
    "cardDetail": "Unconfirmed kinship \u00b7 1940 SF Directory entry",
    "bio": "In the 1940 Polk's San Francisco City Directory (p. 222), a single entry\u2014\"Cadelago Alf r171 Fell\"\u2014appears immediately beneath \"Cadelago Albt B wtchmn h930 Texas.\" Because Alfred is not named among surviving siblings in Virginia Garibaldi's 2013 obituary or Helen Cadelago's 2017 obituary, his exact kinship to Alberto B. Cadelago (possibly another son who predeceased them, a younger brother/cousin of Alberto, or an unrelated namesake) awaits verification in the 1940 U.S. Census.",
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
    "name": "Harry A. Cadelago (Sr.)",
    "shortTitle": "Harry A. Cadelago Sr.",
    "maidenName": "",
    "nicknames": [
      "Harry"
    ],
    "role": "Paternal Grandfather",
    "generation": -2,
    "x": 2860,
    "y": 4580,
    "w": 275,
    "h": 142,
    "birthDate": "c. 1925 (age 13 in Feb 1939)",
    "birthPlace": "California (est.)",
    "deathDate": "Prior to June 2017",
    "deathPlace": "San Francisco / Colma, CA",
    "occupations": [
      "Gardener (1955 & 1963 Polk's SF City Directories)",
      "Distance Runner (Napa Valley Marathon)"
    ],
    "addresses": [
      "930 Texas St, Potrero Hill, SF (1939)",
      "268 Somerset St, Portola District, SF (1955\u20131963+, homeowner \u00a9, Tel. JU 7-9564)"
    ],
    "lineageGroup": "direct-cadelago",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "c. 1925 \u2013 pre-2017 \u00b7 SF",
    "cardPlace": "930 Texas St \u2192 268 Somerset St, SF",
    "cardDetail": "Gardener \u00b7 1939 Fire Hero \u00b7 Marathoner \u00b7 Grandfather",
    "bio": "Harry A. Cadelago Sr. was the son of Alberto B. Cadelago and Jennie Deri, and Michael's paternal grandfather. Growing up at 930 Texas Street on Potrero Hill, Harry first made headlines at age 13 in February 1939 when his barking dog alerted him to a midnight fire\u2014and he woke his father Alberto to help save their neighbors. He married Potrero neighbor Helen Margaret Granelli, settled down as a gardener and homeowner at 268 Somerset Street in San Francisco's Portola District (verified in the 1955 & 1963 Polk's Directories, near St. Elizabeth Church), and raised two children: Harry Jr. and Elaine. A passionate long-distance runner, Harry A. also ran the Napa Valley Marathon alongside his son Harry Jr.",
    "stories": [
      "The Boy and the Barking Dog (1939): According to the February 1939 Oakland Tribune, 13-year-old Harry Cadelago's dog barked furiously when flames broke out at 930 Texas Street, waking Harry and Alberto in time to rescue the Valverdi family and other tenants.",
      "Passing the Torch of Running: Historical Napa Valley Marathon results list both Harry Cadelago of San Francisco and Harry Cadelago Jr. of Napa\u2014linking grandfather, father, and brother Joe across generations of Napa Valley miles!"
    ],
    "sources": [
      {
        "label": "Polk's San Francisco City Directories (1955 & 1963)",
        "detail": "1955: \"Cadelago Harry A (Helen M) gdnr h268 Somerset\" (JU 7-9564, homeowner \u00a9) | 1963: \"Cadelago Harry A (Helen M) gdnr h268 Somerset\"."
      },
      {
        "label": "Oakland Tribune (February 1939, via NewspaperArchive)",
        "detail": "Identifies 13-year-old Harry Cadelago and father Alberto Cadelago at 930 Texas Street."
      },
      {
        "label": "Legacy.com \u2014 Helen Cadelago Obituary (2017)",
        "detail": "Names \"the late Harry A. Cadelago,\" children Harry (Rosanne) and Elaine (Jim) King, and grandchildren."
      },
      {
        "label": "Napa Valley Marathon Historical Results",
        "detail": "Documents both Harry Cadelago (San Francisco) and Harry Cadelago Jr. (Napa) in race records."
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
    "x": 3260,
    "y": 4580,
    "w": 275,
    "h": 142,
    "birthDate": "April 22, 1926",
    "birthPlace": "San Francisco, California (Potrero District)",
    "deathDate": "June 21, 2017 (Age 91)",
    "deathPlace": "San Francisco, CA (Buried The Italian Cemetery, Colma)",
    "occupations": [
      "Clerk, Wells Fargo Bank & Union Trust Co. (1944 SF Directory)",
      "St. Elizabeth Over 50 Club Member \u00b7 Cook, Seamstress & Crafter"
    ],
    "addresses": [
      "534 & 468 Utah St, Potrero District, SF (childhood\u20131944)",
      "268 Somerset St, Portola District, SF (1955\u20132017)",
      "466 Utah St (Helen M. Cadelago Trust)"
    ],
    "lineageGroup": "direct-granelli",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1926 \u2013 2017 \u00b7 Age 91",
    "cardPlace": "Potrero \u2192 268 Somerset St, SF",
    "cardDetail": "Wells Fargo Clerk '44 \u00b7 Colma Italian Cemetery",
    "bio": "Born in San Francisco on April 22, 1926, to Bedonia immigrants Giuseppe and Clementina Albina (Bonardi) Granelli, Helen Margaret Granelli grew up in the Potrero District on Utah Street. She attended Daniel Webster Grammar School and graduated from Commerce High School in 1944\u2014listed that very year in Polk's San Francisco City Directory as a clerk at Wells Fargo Bank & Union Trust Co. She married Potrero neighbor Harry A. Cadelago, raising Harry Jr. and Elaine on Somerset Street in the Portola District. Devoted to St. Elizabeth Church (Somerset & Wayland Sts) and her Commerce HS alumni circle, Helen loved cooking, sewing, crafting, and travel, and was laid to rest at The Italian Cemetery in Colma in June 2017.",
    "stories": [
      "Commerce High '44 to Wells Fargo: The 1944 Polk's San Francisco Directory preserves a snapshot of 18-year-old Helen right at graduation: \"Granelli Helen M clk WFB&UTCo r468 Utah.\"",
      "Her 2017 obituary explicitly celebrates all four of her grandchildren: Angela (Chad) Zullinger, Joseph (Amanda) Cadelago, Michael Cadelago, and Robert King."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Helen Cadelago Obituary (June 2017)",
        "detail": "Born April 22, 1926, SF; died June 21, 2017 (age 91); parents Giussepi & Albina Granelli; Daniel Webster & Commerce HS '44; St. Elizabeth Church; Italian Cemetery, Colma; names children, grandchildren, and great-grandchildren."
      },
      {
        "label": "Polk's San Francisco City Directories (1942, 1943, 1944, 1955, 1963)",
        "detail": "1942\u201343: \"Helen r468 Utah\" | 1944: \"Granelli Helen M clk WFB&UTCo r468 Utah\" | 1955\u201363: \"Cadelago Harry A (Helen M) gdnr h268 Somerset\"."
      },
      {
        "label": "San Francisco Property Records \u2014 466 Utah St",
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
    "x": 4840,
    "y": 4580,
    "w": 245,
    "h": 138,
    "birthDate": "1910",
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
    "cardDates": "b. 1910 \u00b7 Lake Co., CA",
    "cardPlace": "Lake County, California",
    "cardDetail": "Half-sister of Robert \u00b7 m. E. V. Snook",
    "bio": "Daughter of Walter Leonidas Phillips and Ida May Kleebauer (1884\u20131968), born in Lake County, California in 1910; older half-sister of Michael's grandfather Robert James Phillips. Married Earl Victor Snook.",
    "stories": [],
    "sources": [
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
    "x": 5360,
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
      "Napa, CA (c. 1953\u20132011) \u00b7 bur. Upper Lake Cemetery"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1920 \u2013 2011 \u00b7 Age 91",
    "cardPlace": "Oakland \u2192 Leeds (WWII) \u2192 Napa",
    "cardDetail": "WWII Aviator \u00b7 m. Sadie Wilks (1944)",
    "bio": "Born May 23, 1920 in Oakland, Alameda County, California to Walter Leonidas Phillips and Vesta A. Atkinson, Robert James Phillips grew up in Northern California and lived in Analy Judicial Township (Sebastopol area, Sonoma County) during the 1940 Census before serving as a World War II aviator in England. Official UK General Register Office civil records prove that during the third quarter of 1944 (Jul\u2013Sep 1944), Robert J. Phillips married British war bride Sadie \"Paddy\" Wilks in Leeds, West Riding of Yorkshire, England (GRO Vol. 9b, Page 442)\u2014a union independently echoed in his Napa Valley Register obituary. Returning to Northern California, he built the Napa family home around 1953 where he and Sadie raised daughter Margery Vesta Phillips, and where Robert passed away peacefully on June 23, 2011 at age 91 (\"in the home he built 58 years ago\"), resting at Upper Lake Cemetery beside three generations of Ewing and Phillips pioneers.",
    "stories": [
      "Wartime Romance in Leeds (1944): Stationed in England during World War II as an airman (captured in his classic leather flying helmet and goggles portrait), Robert met and married Sadie \"Paddy\" Wilks in Leeds, West Riding of Yorkshire in the summer of 1944 (GRO Vol. 9b, p. 442).",
      "The Home He Built (c. 1953\u20132011): Described in his June 28, 2011 Napa Valley Register obituary as \"one who cared for all he knew,\" Robert lived out his 91 years in the Napa home he built himself 58 years earlier.",
      "Returning to Ancestral Soil: Nearly a century after his great-grandparents Jonathan & Louisa Ewing and grandparents Luther & Mary Delilah Phillips were laid to rest at Upper Lake Cemetery in Lake County, Robert returned to the same historic cemetery."
    ],
    "sources": [
      {
        "label": "UK General Register Office (FreeBMD) \u2014 Marriages Sep 1944, Leeds, Vol. 9b, Page 442",
        "detail": "Official England & Wales Civil Registration double-keyed entry: PHILLIPS, Robert J & WILKS, Sadie, Registration District Leeds (West Riding of Yorkshire), Q3 1944, Vol. 9b, p. 442."
      },
      {
        "label": "Napa Valley Register \u2014 Obituary: 'Robert J. Phillips' (June 28, 2011)",
        "detail": "Confirms death June 23, 2011 at age 91 in the Napa home he built 58 years earlier (c. 1953), WWII air service portrait, and public index references to Paddy Wilks, Leeds, England, and daughter Margery Cadelago."
      },
      {
        "label": "California Birth Index (1920), 1940 U.S. Census (Sonoma Co.), & Upper Lake Cemetery",
        "detail": "Confirms birth May 23, 1920 in Alameda County (mother Atkinson), 1940 residence in Analy Township, and Upper Lake Cemetery burial."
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
      "margery-phillips-cadelago"
    ],
    "siblings": [
      "ruby-alice-phillips"
    ],
    "photo": "assets/photos/robert-phillips.jpg",
    "photoCaption": "Robert James Phillips (1920\u20132011) \u2014 World War II Aviator Portrait in Flying Helmet & Goggles",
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
    "x": 5940,
    "y": 4580,
    "w": 310,
    "h": 144,
    "birthDate": "c. 1920s (United Kingdom)",
    "birthPlace": "United Kingdom (married in Leeds, West Riding of Yorkshire, 1944)",
    "deathDate": "Deceased (CA/UK vital date pending)",
    "deathPlace": "Northern California (est.)",
    "occupations": [
      "British WWII War Bride",
      "Matriarch of the Napa Phillips Line"
    ],
    "addresses": [
      "Leeds, West Riding of Yorkshire, England (1944)",
      "Napa, California"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "m. Sep 1944 \u00b7 Leeds, England",
    "cardPlace": "Leeds, Yorkshire \u2192 Napa, CA",
    "cardDetail": "WWII War Bride \u00b7 GRO 9b 442 \u00b7 Sis. of Robert",
    "bio": "Maternal grandmother of Michael John Cadelago, wife of WWII aviator Robert James Phillips (1920\u20132011), and sister of Robert Wilks in the United Kingdom. Official England & Wales General Register Office civil registration records prove that Sadie Wilks married Robert J. Phillips during the September quarter of 1944 (Jul\u2013Sep 1944) in Leeds, West Riding of Yorkshire, England (GRO Vol. 9b, Page 442). Affectionately known as \"Paddy\" (she appears as \"Paddy Wilks\" in Robert's 2011 obituary and \"Sadie Wilks\" in daughter Margery's 2012 obituary), she crossed the Atlantic after World War II as a British war bride to build a life in Napa, California. Her UK Wilks kin\u2014including brother Robert Wilks and Michael's UK cousin Stewart Wilks\u2014remain connected across the Atlantic.",
    "stories": [
      "1944 Leeds Civil Registration Breakthrough: Cross-checking Michael's UK family clues against the official England & Wales GRO index uncovered the exact wartime marriage record: WILKS, Sadie & PHILLIPS, Robert J \u2014 Leeds, West Riding of Yorkshire, Q3 (Sep) 1944, Vol. 9b, Page 442\u2014independently verified by references to both 'Leeds' and 'England' in Robert J. Phillips's 2011 Napa obituary.",
      "Why \"Paddy\" & Why Not in Leeds Birth Indexes? Exhaustive FreeBMD searches across all 1910\u20131932 Leeds/Bramley/Hunslet/Holbeck births found zero Sadie, Sarah, or Robert Wilks entries\u2014and only two Sadie Wilks births in all of England & Wales (Liverpool 1909; Builth, Wales Dec 1922, mother Roberts). Combined with her lifelong nickname \"Paddy\" and the Scottish/Ulster naming of UK cousin Stewart Wilks, Sadie and brother Robert may have been born in Scotland, Northern Ireland, or another English district before moving to Leeds during WWII."
    ],
    "sources": [
      {
        "label": "UK General Register Office (FreeBMD) \u2014 Marriages Sep 1944, Leeds, Vol. 9b, Page 442",
        "detail": "Official civil registration: WILKS, Sadie married PHILLIPS, Robert J in Leeds Registration District (West Riding of Yorkshire), Jul\u2013Sep 1944, Vol. 9b, p. 442."
      },
      {
        "label": "Napa Valley Register \u2014 Obituaries of Robert J. Phillips (2011) & Margery Cadelago (2012)",
        "detail": "Independently confirm 'Paddy Wilks' with 'Leeds' & 'England' (2011) and 'Sadie Wilks' as Margery's mother (2012)."
      },
      {
        "label": "Direct Family Testimony (Michael John Cadelago)",
        "detail": "Confirmed maternal grandmother Sadie Wilks, UK great-uncle Robert Wilks (her brother), and UK cousin Stewart Wilks."
      }
    ],
    "researchLeads": [
      "HIGHEST-VALUE SINGLE RECORD (\u00a38 Digital PDF at gro.gov.uk): Order Marriage Certificate \u2014 Sep Quarter 1944, District: Leeds, Volume: 9b, Page: 442 (Sadie Wilks & Robert J. Phillips). This single document gives Sadie's exact age, her father's full name & occupation, her exact Leeds street address, and wedding witnesses (often brother Robert Wilks!).",
      "Once the 1944 certificate names her father, check the 1921 UK Census, 1939 Register, ScotlandsPeople, and GRONI (Northern Ireland) to trace the Wilks family back through the 19th century."
    ],
    "parents": [
      "house-wilks"
    ],
    "spouses": [
      "robert-james-phillips"
    ],
    "children": [
      "margery-phillips-cadelago"
    ],
    "siblings": [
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
    "x": 880,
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
    "cardDates": "SF \u00b7 Son of Ernie & Cecile",
    "cardPlace": "San Francisco, CA",
    "cardDetail": "Named in 2015 & 2026 family obituaries",
    "bio": "Christopher Cadelago is named as a child of Ernest \"Ernie\" and Cecilia \"Cecile\" Cadelago in both Ernie's 2015 obituary and Cecilia's 2026 obituary. Archival & Identity Note: Prominent San Francisco native and UC Berkeley alumnus Christopher (\"Chris\") Cadelago (California Bureau Chief / Executive Editor at POLITICO, formerly San Francisco Chronicle & Sacramento Bee) is a well-known public figure in California media; public obituaries identify Ernie & Cecile's son by name without explicitly confirming whether he is the journalist or a father/namesake across generations.",
    "stories": [
      "Consistent with our strict verification standards, both the verified obituary placement and the archival note on POLITICO's Chris Cadelago are recorded without assuming an unverified identity match."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Obituaries of Ernest (2015) & Cecilia Cadelago (2026)",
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
    "x": 1140,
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
    "cardDates": "USF Class of '68 \u00b7 SF",
    "cardPlace": "San Francisco, CA",
    "cardDetail": "B.A. Sociology, USF \u00b7 Daughter of Ernie & Cecile",
    "bio": "Teresa Ann (\"Terry\" / \"Terri\") Cadelago is the daughter of Ernest and Cecilia Cadelago. Listed as a Sociology major from San Francisco in the University of San Francisco Class of 1968 roster (published on SFgenealogy.org), she grew up just blocks from USF's Lone Mountain campus on Rossi Avenue.",
    "stories": [],
    "sources": [
      {
        "label": "SFgenealogy.org \u2014 University of San Francisco Class of 1968 Roster",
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
    "x": 1400,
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
    "cardDates": "SF \u00b7 Son of Ernie & Cecile",
    "cardPlace": "San Francisco, CA",
    "cardDetail": "Named in 2015 & 2026 family obituaries",
    "bio": "Paul Cadelago is the son of Ernest \"Ernie\" and Cecilia \"Cecile\" Cadelago, named among their four children in both the 2015 San Francisco Chronicle obituary for Ernest and the 2026 obituary for Cecilia.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Obituaries of Ernest (2015) & Cecilia Cadelago (2026)",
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
    "x": 1660,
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
    "cardDates": "SF \u00b7 Daughter of Ernie & Cecile",
    "cardPlace": "San Francisco, CA",
    "cardDetail": "Named in 2015 & 2026 family obituaries",
    "bio": "Jean Cadelago is the daughter of Ernest \"Ernie\" and Cecilia \"Cecile\" Cadelago, named among their four children in both Ernie's 2015 obituary and Cecilia's 2026 obituary.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Obituaries of Ernest (2015) & Cecilia Cadelago (2026)",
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
    "x": 1960,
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
    "cardDates": "CA \u00b7 Son of Virginia",
    "cardPlace": "California",
    "cardDetail": "Married to Pat Ceresa \u00b7 Virginia's son",
    "bio": "Al Ceresa is the son of Virginia (Cadelago) Ceresa Garibaldi and grandson of Italian immigrants Alberto B. Cadelago and Jennie Deri. He and his wife Pat Ceresa are named as Virginia's surviving son and daughter-in-law in her October 2013 Tulocay Cemetery obituary in Napa.",
    "stories": [],
    "sources": [
      {
        "label": "Tulocay Cemetery Obituary \u2014 Virginia Garibaldi (Oct 2013)",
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
    "name": "Elaine (Cadelago) King",
    "shortTitle": "Elaine Cadelago King",
    "maidenName": "Cadelago",
    "nicknames": [],
    "role": "Paternal Aunt",
    "generation": -1,
    "x": 2560,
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
    "cardDates": "SF \u00b7 Living",
    "cardPlace": "San Francisco Bay Area",
    "cardDetail": "Daughter of Harry A. & Helen \u00b7 Mother of Robert King",
    "bio": "Elaine (Cadelago) King is the daughter of Harry A. Cadelago Sr. and Helen Margaret Granelli, and sister of Harry Cadelago Jr. She married Jim King, and together they raised their son Robert King.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Helen Cadelago Obituary (2017)",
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
    "name": "Jim King",
    "shortTitle": "Jim King",
    "maidenName": "",
    "nicknames": [],
    "role": "Paternal Uncle (by Marriage)",
    "generation": -1,
    "x": 2890,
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
    "cardDates": "Bay Area \u00b7 Living",
    "cardPlace": "California",
    "cardDetail": "Husband of Elaine Cadelago King",
    "bio": "Jim King is the husband of Elaine (Cadelago) King and father of Robert King, named in Helen Margaret Cadelago's June 2017 San Francisco obituary.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Helen Cadelago Obituary (2017)",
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
    "x": 3520,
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
    "cardDates": "Napa, CA \u00b7 Living",
    "cardPlace": "Napa, California",
    "cardDetail": "Wife of Harry Cadelago Jr.",
    "bio": "Rosanne Cadelago is named as the wife of Harry Cadelago Jr. (\"Harry (Rosanne) Cadelago\") in the June 2017 San Francisco obituary of Helen Margaret Cadelago. Following the addition of Michael's mother Margery V. (Phillips) Cadelago to the parchment, Rosanne is charted cleanly as Harry Jr.'s later spouse in Napa.",
    "stories": [
      "Scribe's Note: Both spouses in Harry Cadelago Jr.'s Napa family story are respectfully distinguished on this parchment\u2014Margery V. Phillips as mother of Angela, Michael, and Joe, and Rosanne as Harry Jr.'s wife named in 2017."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Helen Cadelago Obituary (2017)",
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
    "x": 4000,
    "y": 5100,
    "w": 340,
    "h": 146,
    "birthDate": "Mid-20th Century",
    "birthPlace": "San Francisco, California (est.)",
    "deathDate": "Living",
    "deathPlace": "",
    "occupations": [
      "Band & Instrumental Music Director, Napa High School (1993\u20132009; 30+ yrs Napa public schools)",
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
    "cardDates": "SF \u2192 Napa, CA \u00b7 Living",
    "cardPlace": "Napa High Band Dir. (1993\u20132009)",
    "cardDetail": "\"Mr. C\" \u00b7 Composer \u00b7 Marathon Legacy",
    "bio": "Harry Cadelago Jr.\u2014son of Harry A. Cadelago Sr. and Helen Margaret Granelli, and father of Angela, Michael John, and Joseph Phillips Cadelago (with Margery Vesta \"Margie\" Phillips)\u2014is one of Northern California's most beloved music educators and conductors. Known affectionately to generations of students as \"Mr. C\" and \"Skippy,\" he taught music in Napa public schools for more than 30 years and served as Napa High School Band Director from 1993 to 2009 (succeeding William B. Crane Jr. and preceding Mike Riendeau), leading ensembles on memorable tours from Hawaii to England. He also conducted the Napa Valley College Orchestra and Wind Ensemble, composed original concert band works published by Gantt Music, and continues performing on tuba and serving as Assistant Conductor of the Sonoma Hometown Band. Outside the concert hall, he is a celebrated long-distance runner honored in the Napa Valley Marathon Legacy Program. Later in life, he married Rosanne Cadelago (named in Helen's 2017 obituary).",
    "stories": [
      "A Family Symphony: Music and endurance athletics run hand-in-hand in Harry Jr.'s branch\u2014from Harry Sr.'s San Francisco marathon starts and Harry Jr.'s Napa High School podium to daughter Angela's San Francisco Opera career and son Joe & Michael's running and cycling pursuits."
    ],
    "sources": [
      {
        "label": "Napa Valley Register \u2014 'The Valley of the Musical Vine' & \"'Skippy'\" (March 4, 2009)",
        "detail": "Documents Harry Cadelago Jr.'s exact tenure as Napa High Band Director (1993\u20132009), 30+ years as a Napa public schools music teacher, student nicknames 'Mr. C' and 'Skippy', and portrait alongside fellow Napa High directors."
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
        "label": "Legacy.com \u2014 Helen Cadelago Obituary (2017) & NVR 'Broderick-Cadelago' (2003)",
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
    "photoCaption": "Harry Cadelago Jr. (\"Mr. C\" / \"Skippy\") \u2014 Napa High School Band Director (1993\u20132009)",
    "photoCredit": "Napa Valley Register \u2014 'The Valley of the Musical Vine' (cropped portrait)"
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
    "x": 4660,
    "y": 5100,
    "w": 340,
    "h": 146,
    "birthDate": "January 1948",
    "birthPlace": "Napa, California",
    "deathDate": "August 30, 2012 (Age 64)",
    "deathPlace": "Napa, California",
    "occupations": [
      "Beloved Napa Vocalist & Musician",
      "Napa High School Alumna (Class of 1966)"
    ],
    "addresses": [
      "Napa, California (lifelong resident, 1948\u20132012)"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "confidence": "verified-primary",
    "cardDates": "1948 \u2013 2012 \u00b7 Napa, CA",
    "cardPlace": "Napa, California \u00b7 Napa HS '66",
    "cardDetail": "Vocalist \u00b7 Angela, Michael & Joe",
    "bio": "Born in January 1948 and remembered in the Napa Valley Register as \"one of Napa's most beautiful voices [who] now sings in heaven,\" Margery Vesta (\"Margie\") Phillips Cadelago was a lifelong resident of Napa, California, and Michael John Cadelago's mother. Daughter of WWII aviator Robert James Phillips (1920\u20132011) and British war bride Sadie \"Paddy\" Wilks (who wed in Leeds, Yorkshire in 1944), Margery carried the middle name Vesta in honor of her paternal grandmother Vesta A. (Atkinson) Phillips. A proud Napa High School Class of 1966 alumna (honored In Memory), she married Napa music educator Harry Cadelago Jr. and raised Angela (Cadelago) Zullinger, Michael John Cadelago, and Joseph Phillips Cadelago\u2014even helping organize the 2009 Napa scrapbook celebrating Harry's 30+ years teaching music\u2014before passing away in Napa on August 30, 2012 at age 64.",
    "stories": [
      "\"One of Napa's Most Beautiful Voices\": Her August 30, 2012 Napa Valley Register obituary opened with a tribute to her celebrated singing voice\u2014a musical gift shared directly with husband Harry Jr. and passed on to daughter Angela's 20-year San Francisco Opera Chorus career.",
      "Honoring Grandmother Vesta: A March 4, 2009 Napa Valley Register community notice confirmed her full middle name Vesta, preserving the name of her grandmother Vesta A. (Atkinson) Phillips (1887\u20131965), who settled in Napa just as Margery was attending Napa High School.",
      "Completing the Parchment: Tracing Margery's ancestry unlocked ten verified generations on this chart\u2014from Napa Valley and Leeds, Yorkshire back through Upper Lake pioneers, Chicago physicist Dr. Philip Atkinson, Revolutionary Patriots David Kirby and Leonard Douthitt Tarrant, 1668 County Sligo/Mayo, and 1626 Norman Huguenots in Virginia."
    ],
    "sources": [
      {
        "label": "Napa Valley Register \u2014 Obituary: 'Margery \"Margie\" Phillips Cadelago' (Aug. 30, 2012)",
        "detail": "Public obituary archive confirms lifelong Napa residency, passing date August 30, 2012 (age 64), musical tribute ('One of Napa's most beautiful voices now sings in heaven'), and linkage to parents Robert J. Phillips and Sadie Wilks."
      },
      {
        "label": "Napa High School Alumni Registry (Class of 1966, ClassCreator)",
        "detail": "Lists Margery V. Phillips (Cadelago) under Class of 1966 with 'In Memory' memorial status."
      },
      {
        "label": "Napa Valley Register \u2014 \"'Skippy'\" (March 4, 2009) & 'Broderick-Cadelago' (Sept. 28, 2003)",
        "detail": "Confirms full middle name Vesta, organizing Harry Cadelago's 2009 Napa High retirement tribute, and parents Harry & Margie Cadelago of Napa at son Joseph Phillips Cadelago's June 21, 2003 wedding."
      }
    ],
    "researchLeads": [
      "Order the 1944 UK GRO marriage certificate (Leeds Vol. 9b, p. 442) for her parents Robert J. Phillips & Sadie Wilks to unlock Margery's maternal UK Wilks grandparents."
    ],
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
    "siblings": [],
    "photo": "assets/photos/margery-cadelago.jpg",
    "photoCaption": "Margery Vesta \"Margie\" (Phillips) Cadelago (1948\u20132012) \u2014 Napa Valley Register Memorial Portrait",
    "photoCredit": "Napa Valley Register Obituary Archive (August 30, 2012)"
  },
  {
    "id": "robert-king",
    "name": "Robert King",
    "shortTitle": "Robert King",
    "maidenName": "",
    "nicknames": [],
    "role": "First Cousin of Michael John Cadelago",
    "generation": 0,
    "x": 2725,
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
    "cardDates": "Bay Area \u00b7 Living",
    "cardPlace": "California",
    "cardDetail": "Son of Elaine & Jim King \u00b7 Cousin of Michael",
    "bio": "Robert King is Michael's first cousin, the son of Elaine (Cadelago) King and Jim King, and grandson of Harry A. and Helen Margaret Cadelago.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Helen Cadelago Obituary (2017)",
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
    "x": 3320,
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
    "cardDates": "Bay Area \u00b7 Living",
    "cardPlace": "California",
    "cardDetail": "Husband of Angela \u00b7 Father of Ellen & Hannah",
    "bio": "Chad Zullinger is the husband of Angela (Cadelago) Zullinger and father of Ellen and Hannah Zullinger, named in Helen Margaret Cadelago's June 2017 obituary.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Helen Cadelago Obituary (2017)",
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
    "x": 3730,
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
    "cardDates": "Napa \u2192 SF \u00b7 Living",
    "cardPlace": "Napa & San Francisco, CA",
    "cardDetail": "Dir. of Finance, Sac Phil \u00b7 SF Opera Chorus",
    "bio": "A native of Napa and daughter of Harry Cadelago Jr. and Margery V. (Phillips) Cadelago, Angela (Cadelago) Zullinger is an accomplished coloratura soprano, Certified Public Accountant, and arts executive serving as Director of Finance for the Sacramento Philharmonic & Opera. Trained locally in voice with Carolyn Bisel and piano with Marian Long, Angela sang for twenty years with the San Francisco Opera Chorus as well as regional symphony orchestras, Jarvis Conservatory, and Music in the Vineyards. She married Chad Zullinger, and they have two daughters, Ellen and Hannah.",
    "stories": [
      "Continuing the family's San Francisco-Napa bond, Angela returned from Napa to perform on the historic stage of the San Francisco Opera\u2014just across town from where her grandparents Helen and Harry A. built their family home."
    ],
    "sources": [
      {
        "label": "Jarvis Conservatory, Music in the Vineyards & AudienceAccess Biographies",
        "detail": "Confirms Napa native Angela Cadelago, daughter of Napa HS Music Director Harry Cadelago, San Francisco Opera Chorus soprano & CPA."
      },
      {
        "label": "Legacy.com \u2014 Helen Cadelago Obituary (2017)",
        "detail": "Lists granddaughter Angela (Chad) Zullinger and great-granddaughters Ellen and Hannah Zullinger."
      },
      {
        "label": "Sacramento Philharmonic & Opera \u2014 Staff Biography",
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
    "photoCaption": "Angela (Cadelago) Zullinger, CPA \u2014 Director of Finance, Sacramento Philharmonic & Opera",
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
    "role": "Proband \u00b7 Subject of This Chart",
    "generation": 0,
    "x": 4330,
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
    "cardDates": "Proband \u00b7 Living",
    "cardPlace": "California \u2192 Pacific Northwest",
    "cardDetail": "Son of Harry Jr. & Margery V. Phillips \u00b7 Proband",
    "bio": "Michael John Cadelago is the subject (proband) of this hand-sketched genealogical chart\u2014uniting his father Harry Cadelago Jr.'s Northern Italian heritage (Alberto B. Cadelago of Liguria, Jennie Deri of Tuscany/Liguria, and Giuseppe Granelli & Clementina Albina Bonardi of Bedonia, Parma \u2192 Potrero Hill, San Francisco \u2192 Napa) with his mother Margery V. (Phillips) Cadelago's multi-century American, Anglo-Irish, and Huguenot ancestry (Phillips, Ewing, Atkinson, Wilks, Kirby, Tarrant, Hudson, Leech, Orme, Campbell, Owen, Brooke & Van Doveracke\u2014stretching from 1626 Normandy and 17th-century Colonial Virginia and County Sligo/Mayo through Revolutionary War Patriots, Knox College scholar Dr. Philip Atkinson, and pioneer Lake County homesteaders to Oakland, Upper Lake, and Napa). Public athletic logs note his participation in Northern California and Pacific Northwest cycling and cyclocross racing.",
    "stories": [
      "Two Hemispheres Converging in Napa: Through his parents Harry Jr. and Margery, Michael's verified ancestry spans both 18th\u201319th century Ligurian and Apennine Italy (1747 Genoa, 1171 Verona) and 17th-century Colonial Virginia, 1626 Huguenot Normandy, and western Ireland (1668 Ballina/Kilglass)."
    ],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Helen Cadelago Obituary (2017)",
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
    "x": 4910,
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
    "cardDates": "VHS '97 \u00b7 Napa \u2192 Sac Valley",
    "cardPlace": "Sacramento / Yolo, CA",
    "cardDetail": "Civic Leader \u00b7 Marathoner \u00b7 Husband of Amanda",
    "bio": "Joseph (\"Joe\") Cadelago is Michael's brother, son of Harry Cadelago Jr. and Margery V. (Phillips) Cadelago, and grandson of Harry A. & Helen Cadelago and Robert James & Sadie (Wilks) Phillips. A 1997 graduate of Vintage High School in Napa, Joe attended Chico State\u2014where he met his wife Amanda (Broderick) Cadelago\u2014and serves as Public Sector Manager at Waste Management for Sacramento and Yolo Counties. A dedicated civic volunteer serving on the Davis and Woodland Chambers of Commerce boards and Rotary Club, Joe was named 2025 Volunteer of the Year by the West Sacramento Chamber of Commerce and has run the Napa Valley Marathon alongside the family's multi-generation running tradition.",
    "stories": [
      "Full Circle to the Sacramento Valley: Working across Sacramento and Yolo Counties, Joe returned his career to the very valley where great-grandfather Alberto and great-grandmother Jennie first welcomed Virginia in 1917!"
    ],
    "sources": [
      {
        "label": "Napa Valley Register \u2014 'Broderick-Cadelago' Wedding Announcement (Sept. 28, 2003)",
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
        "label": "Legacy.com \u2014 Helen Cadelago Obituary (2017)",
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
    "photoCaption": "Joseph \"Joe\" Cadelago \u2014 Civic Leader, Woodland & Davis Rotary / All Leaders Must Serve Advisor",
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
    "x": 5340,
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
    "cardDates": "Sac Valley \u00b7 Living",
    "cardPlace": "Northern California",
    "cardDetail": "Wife of Joe Cadelago (m. June 21, 2003)",
    "bio": "Amanda Sue (Broderick) Cadelago met her husband Joseph Phillips (\"Joe\") Cadelago while attending California State University, Chico. They married on June 21, 2003 at St. Helena Catholic Church in Napa Valley\u2014with Angela Zullinger as bridesmaid and Michael Cadelago and Chad Zullinger as ushers\u2014and are named together in Helen Margaret Cadelago's June 2017 obituary.",
    "stories": [],
    "sources": [
      {
        "label": "Napa Valley Register \u2014 'Broderick-Cadelago' Wedding Announcement (Sept. 28, 2003)",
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
    "x": 3360,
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
    "cardDetail": "Daughter of Angela & Chad \u00b7 Great-granddaughter",
    "bio": "Ellen Zullinger is the daughter of Angela (Cadelago) and Chad Zullinger, niece of Michael John Cadelago, and one of the two great-granddaughters celebrated in Helen Margaret Cadelago's June 2017 San Francisco obituary.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Helen Cadelago Obituary (2017)",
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
    "x": 3700,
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
    "cardDetail": "Daughter of Angela & Chad \u00b7 Great-granddaughter",
    "bio": "Hannah Zullinger is the daughter of Angela (Cadelago) and Chad Zullinger, niece of Michael John Cadelago, and great-granddaughter of Harry A. and Helen Margaret (Granelli) Cadelago.",
    "stories": [],
    "sources": [
      {
        "label": "San Francisco Chronicle / Legacy.com \u2014 Helen Cadelago Obituary (2017)",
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
    "id": "house-wilks",
    "name": "House of Wilks (United Kingdom)",
    "shortTitle": "House of Wilks (UK)",
    "maidenName": "",
    "nicknames": [
      "Wilks of Leeds / UK"
    ],
    "role": "Maternal Great-Grandparents Anchor (UK)",
    "generation": -3,
    "x": 6340,
    "y": 4060,
    "w": 315,
    "h": 144,
    "birthDate": "Late 19th / Early 20th Century",
    "birthPlace": "United Kingdom (Leeds, Yorkshire / UK)",
    "deathDate": "20th Century",
    "deathPlace": "United Kingdom",
    "occupations": [
      "British Ancestral Household of Sadie & Robert Wilks"
    ],
    "addresses": [
      "Leeds, West Riding of Yorkshire, England (1944 marriage record)"
    ],
    "lineageGroup": "direct-maternal-ca",
    "isDirectLine": true,
    "isHouse": true,
    "confidence": "verified-primary",
    "cardDates": "fl. Early 20th c. \u00b7 Leeds, UK",
    "cardPlace": "Leeds, Yorkshire / United Kingdom",
    "cardDetail": "Parents of Sadie & Robert \u00b7 GRO 9b 442",
    "bio": "Old-World anchor plaque representing the British parents of Sadie \"Paddy\" Wilks (who married WWII U.S. aviator Robert J. Phillips in Leeds, West Riding of Yorkshire in Jul\u2013Sep 1944, GRO Vol. 9b, Page 442) and her brother Robert Wilks. Because England & Wales civil birth indexes for Leeds/Bramley/Hunslet/Holbeck (1910\u20131932) contain zero births for Sadie, Sarah, or Robert Wilks\u2014and because UK civil marriage indexes do not list fathers' names until the full certificate is ordered\u2014this plaque honestly preserves the verified 1944 Leeds gateway without inventing unverified parents.",
    "stories": [
      "One \u00a38 Certificate Unlocks Centuries: Ordering the digital PDF of England & Wales Marriage Certificate Q3 1944, Leeds Vol. 9b Page 442 (gro.gov.uk) immediately reveals Sadie's father's full name, his occupation, Sadie's exact age, her Leeds residence, and witnesses\u2014opening the 1921, 1911, and 1901 UK censuses in one step.",
      "Scottish or Ulster-Scots Clue: Neither 'Sadie Wilks' nor 'Robert Wilks' appears in 1910\u20131932 Leeds birth indexes, while Sadie's lifelong nickname 'Paddy' and UK cousin 'Stewart Wilks' point strongly toward checking Scottish (ScotlandsPeople) and Northern Irish (GRONI) statutory registers alongside England & Wales."
    ],
    "sources": [
      {
        "label": "UK General Register Office (FreeBMD) \u2014 Marriages Sep 1944, Leeds, Vol. 9b, Page 442",
        "detail": "Verifies Sadie Wilks's wartime marriage in Leeds, West Riding of Yorkshire to Robert J. Phillips."
      },
      {
        "label": "Exhaustive FreeBMD England & Wales Sweep (1900\u20131935)",
        "detail": "Checked all Leeds/Bramley/Hunslet/Holbeck Wilks births (1910\u20131932) and nationwide Sadie/Sarah/Robert Wilks births to prevent any false conflation."
      }
    ],
    "researchLeads": [
      "Order GRO digital PDF: Marriages Sep 1944 \u00b7 Leeds \u00b7 Vol. 9b \u00b7 Page 442 (WILKS, Sadie \u00d7 PHILLIPS, Robert J) at https://www.gro.gov.uk/gro/content/certificates/",
      "Cross-check candidate Leeds Wilks families (including James W. Wilks \u00d7 Margaret Greig, married Leeds Sep 1943 Vol. 9b p. 715\u2014parents of Stewart J. Wilks b. 1958) once father's name is confirmed."
    ],
    "parents": [],
    "spouses": [],
    "children": [
      "sadie-paddy-wilks",
      "robert-wilks"
    ],
    "siblings": []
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
    "x": 6620,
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
    "confidence": "verified-secondary",
    "cardDates": "20th Century \u00b7 United Kingdom",
    "cardPlace": "United Kingdom (Wilks Branch)",
    "cardDetail": "Brother of Sadie \"Paddy\" Wilks (Family)",
    "bio": "Brother of Michael's maternal grandmother Sadie \"Paddy\" (Wilks) Phillips in the United Kingdom, documented through Michael John Cadelago's direct family knowledge. An exhaustive sweep of the England & Wales FreeBMD birth index (1910\u20131935) found no Robert Wilks born in Leeds itself\u2014only two in wider Yorkshire (Robert Wilks b. Mar 1923 Barnsley, mother Smith; and Robert Wilks b. Jun 1919 Guisborough, mother Welsh)\u2014reinforcing that ordering Sadie's 1944 Leeds GRO marriage certificate (Vol. 9b, p. 442) and checking Scottish/Northern Irish registers is the surest way to confirm his exact birth date and parents without false conflation.",
    "stories": [
      "Transatlantic Kinship: While sister Sadie crossed the Atlantic to Napa after marrying WWII aviator Robert J. Phillips in Leeds (1944), brother Robert Wilks remained the anchor of the Wilks family in the United Kingdom."
    ],
    "sources": [
      {
        "label": "Direct Family Testimony (Michael John Cadelago)",
        "detail": "Identifies Robert Wilks in the UK as Sadie Wilks's brother and connects the UK Wilks cousin branch (including Stewart Wilks)."
      },
      {
        "label": "FreeBMD England & Wales Civil Index Sweep (1900\u20131992)",
        "detail": "Cataloged all 17 England & Wales Robert Wilks births (1910\u20131935) and marriages (1935\u20131968); held back from attaching an unproven birth entry until Sadie's 1944 GRO certificate names their father."
      }
    ],
    "researchLeads": [
      "Check the witness signatures on the Q3 1944 Leeds marriage certificate (Vol. 9b, p. 442) \u2014 Robert Wilks may appear directly as a witness to his sister Sadie's wedding!",
      "Match father's name from the 1944 certificate against 1921 UK Census, ScotlandsPeople, and GRONI Northern Ireland records to pinpoint Robert's exact birth entry."
    ],
    "parents": [
      "house-wilks"
    ],
    "spouses": [],
    "children": [],
    "siblings": [
      "sadie-paddy-wilks"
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
    "x": 6620,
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
    "cardDates": "United Kingdom \u00b7 Living",
    "cardPlace": "United Kingdom",
    "cardDetail": "UK Cousin on Grandmother Sadie's Line",
    "bio": "United Kingdom cousin of Michael John Cadelago on maternal grandmother Sadie \"Paddy\" Wilks's side of the family. An exhaustive sweep of the England & Wales GRO birth index (1935\u20131992) revealed only two exact 'Stewart Wilks' births nationwide: (1) Stewart J. Wilks (b. Mar 1958, Bury St. Edmunds, Suffolk; m. 1979 Bedford), whose parents James W. Wilks and Margaret Greig married in Leeds in Sep 1943 (GRO Vol. 9b, p. 715)\u2014literally one year before Sadie Wilks married Robert J. Phillips in Leeds (Sep 1944, Vol. 9b, p. 442); and (2) Stewart Wilks (b. Mar 1950, Staincross near Barnsley, Yorkshire, son of Harold Wilks & Florence Hulson). Because a Scottish or Northern Irish birth is also possible, this chart keeps Stewart cleanly on the UK Wilks branch without prematurely assuming which civil birth record is his.",
    "stories": [
      "Remarkable Leeds Coincidence to Verify: Out of all England & Wales births from 1935 to 1992, one of only two 'Stewart Wilks' entries (Stewart J. Wilks, b. 1958) was the son of James W. Wilks & Margaret Greig\u2014who married in Leeds (Sep 1943, Vol. 9b p. 715) one year before Sadie Wilks married Robert J. Phillips in Leeds (Sep 1944, Vol. 9b p. 442). Confirming with Stewart directly\u2014or via the 1944 GRO certificate\u2014will immediately reveal whether James W. Wilks or Robert Wilks is his father/grandfather!"
    ],
    "sources": [
      {
        "label": "Direct Family Testimony (Michael John Cadelago)",
        "detail": "Confirms Stewart Wilks among Michael's UK cousins on maternal grandmother Sadie Wilks's branch."
      },
      {
        "label": "FreeBMD England & Wales Civil Index Sweep (1935\u20131992)",
        "detail": "Documents the only two England & Wales Stewart Wilks births (1950 Staincross, Yorkshire; 1958 Bury St. Edmunds / 1943 Leeds marriage 9b 715) as research leads without conflating."
      }
    ],
    "researchLeads": [
      "Ask Stewart Wilks (or confirm via family records) his parents' and grandparents' names and exact link to Great-Uncle Robert Wilks and Grandmother Sadie Wilks."
    ],
    "parents": [],
    "spouses": [],
    "children": [],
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
    "label": "c. 1671 \u00b7 VA",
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
    "label": "by 1689 \u00b7 VA",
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
    "label": "m. 1690 \u00b7 VA",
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
    "label": "pre-1713 \u00b7 VA",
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
    "label": "c. 1713 \u00b7 VA",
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
    "label": "m. 1729 \u00b7 VA",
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
    "label": "m. 1756 \u00b7 VA",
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
    "label": "m. 1794 \u00b7 KY",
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
    "label": "m. 1822 \u00b7 MO",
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
    "label": "m. 1811 \u00b7 Sligo",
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
    "label": "m. 1824 \u00b7 Sligo",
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
    "label": "m. 1848 \u00b7 IA",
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
    "label": "m. 1853 \u00b7 IL",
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
    "label": "Lake Co., CA",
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
    "label": "c. 1886 \u00b7 CA",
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
    "label": "m. 1944 \u00b7 Leeds, UK",
    "date": "Jul\u2013Sep 1944 (GRO Q3)",
    "place": "Leeds, West Riding of Yorkshire, England (GRO Vol. 9b, p. 442)",
    "isDirectLine": true,
    "children": [
      "margery-phillips-cadelago"
    ]
  },
  {
    "id": "u-marota",
    "p1": "fernando-marota",
    "p2": "theresa-marota",
    "label": "pre-1920 \u00b7 SF",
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
    "label": "pre-1917",
    "date": "pre-1917",
    "place": "Italy or California",
    "isDirectLine": true,
    "children": [
      "ernest-cadelago",
      "virginia-cadelago",
      "angelo-cadelago",
      "harry-a-cadelago"
    ]
  },
  {
    "id": "u-giuseppe-albina",
    "p1": "giuseppe-granelli",
    "p2": "albina-bonardi",
    "label": "Bedonia \u2192 SF",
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
    "label": "72 yrs \u00b7 SF",
    "date": "c. 1942\u201343",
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
    "label": "Portola, SF",
    "date": "c. 1940s\u201350s",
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
    "label": "Napa Valley",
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
    "label": "Bay Area",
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
    "label": "m. 2003 \u00b7 St. Helena",
    "date": "June 21, 2003",
    "place": "St. Helena Catholic Church, St. Helena, CA",
    "isDirectLine": false,
    "children": []
  }
];

  var EDGES = [
  {
    "from": "u-vandoveracke-plouvier",
    "fromType": "union",
    "to": "elizabeth-fason",
    "isDirectLine": true,
    "kind": "blood"
  },
  {
    "from": "u-thomas-mary-kerby",
    "fromType": "union",
    "to": "robert-kerby",
    "isDirectLine": true,
    "kind": "blood"
  },
  {
    "from": "u-clark-fason",
    "fromType": "union",
    "to": "catherine-clarke",
    "isDirectLine": true,
    "kind": "blood"
  },
  {
    "from": "u-owen-jennings",
    "fromType": "union",
    "to": "william-owen",
    "isDirectLine": true,
    "kind": "blood"
  },
  {
    "from": "u-brooke-booth",
    "fromType": "union",
    "to": "mary-brooke",
    "isDirectLine": true,
    "kind": "blood"
  },
  {
    "from": "u-orme-barrow",
    "fromType": "union",
    "to": "robert-orme",
    "isDirectLine": true,
    "kind": "blood"
  },
  {
    "from": "u-johnston-leslie",
    "fromType": "union",
    "to": "elizabeth-johnston",
    "isDirectLine": true,
    "kind": "blood"
  },
  {
    "from": "lewis-atkinson",
    "fromType": "person",
    "to": "phillip-atkinson-sr",
    "isDirectLine": true,
    "kind": "blood"
  },
  {
    "from": "u-jonathan-louisa",
    "fromType": "union",
    "to": "allen-ralph-ewing",
    "isDirectLine": false,
    "kind": "blood"
  },
  {
    "from": "u-jonathan-louisa",
    "fromType": "union",
    "to": "obediah-hudson-ewing",
    "isDirectLine": false,
    "kind": "blood"
  },
  {
    "from": "u-jonathan-louisa",
    "fromType": "union",
    "to": "beza-leel-ewing",
    "isDirectLine": false,
    "kind": "blood"
  },
  {
    "from": "u-philip-lucy",
    "fromType": "union",
    "to": "lillie-atkinson",
    "isDirectLine": false,
    "kind": "blood"
  },
  {
    "from": "u-philip-lucy",
    "fromType": "union",
    "to": "eugene-l-atkinson",
    "isDirectLine": false,
    "kind": "blood"
  },
  {
    "from": "u-philip-lucy",
    "fromType": "union",
    "to": "george-theodore-atkinson",
    "isDirectLine": false,
    "kind": "blood"
  },
  {
    "from": "u-luther-mary",
    "fromType": "union",
    "to": "almery-jane-phillips",
    "isDirectLine": false,
    "kind": "blood"
  },
  {
    "from": "u-luther-mary",
    "fromType": "union",
    "to": "ann-viela-phillips",
    "isDirectLine": false,
    "kind": "blood"
  },
  {
    "from": "u-luther-mary",
    "fromType": "union",
    "to": "alice-emma-phillips",
    "isDirectLine": false,
    "kind": "blood"
  },
  {
    "from": "u-luther-mary",
    "fromType": "union",
    "to": "xerxes-alexander-phillips",
    "isDirectLine": false,
    "kind": "blood"
  },
  {
    "from": "u-luther-mary",
    "fromType": "union",
    "to": "loretta-phillips-brush",
    "isDirectLine": false,
    "kind": "blood"
  },
  {
    "from": "walter-leonidas-phillips",
    "fromType": "person",
    "to": "ruby-alice-phillips",
    "isDirectLine": false,
    "kind": "blood"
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
    "isDirectLine": true,
    "note": "First wife Mary"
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
    "from": "house-marota",
    "to": "fernando-marota",
    "kind": "horizon",
    "isDirectLine": false
  },
  {
    "fromType": "person",
    "from": "house-marota",
    "to": "theresa-marota",
    "kind": "horizon",
    "isDirectLine": false
  },
  {
    "fromType": "person",
    "from": "house-cadelago",
    "to": "alberto-cadelago",
    "kind": "horizon",
    "isDirectLine": true
  },
  {
    "fromType": "person",
    "from": "house-deri",
    "to": "jennie-deri",
    "kind": "horizon",
    "isDirectLine": true
  },
  {
    "fromType": "person",
    "from": "house-granelli",
    "to": "giuseppe-granelli",
    "kind": "horizon",
    "isDirectLine": true
  },
  {
    "fromType": "person",
    "from": "house-bonardi",
    "to": "albina-bonardi",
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
    "isDirectLine": false,
    "note": "Ceresa marriage"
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
    "from": "house-wilks",
    "to": "sadie-paddy-wilks",
    "kind": "horizon",
    "isDirectLine": true
  },
  {
    "fromType": "person",
    "from": "house-wilks",
    "to": "robert-wilks",
    "kind": "horizon",
    "isDirectLine": false
  },
  {
    "fromType": "person",
    "from": "robert-wilks",
    "to": "stewart-wilks",
    "kind": "unconfirmed",
    "isDirectLine": false,
    "label": "UK Wilks Cousin Branch"
  }
];

  var CHRONICLE = [
  {
    "step": 1,
    "year": "Atlas \u00b7 1626\u20132026",
    "title": "Carta Geografica: Three Engraved Maps",
    "caption": "Survey the high-precision Natural Earth copperplate atlas linking Ireland, England, Normandy & Italy to Colonial Virginia, the Midwest frontier, and California.",
    "targetId": null,
    "x": 1460,
    "y": 1180,
    "scale": 0.54
  },
  {
    "step": 2,
    "year": "1626 \u2013 1714",
    "title": "1626 Normandy Huguenots & Colonial Founders",
    "caption": "Henry Fayson Van Doveracke (b. 1626 Normandy), Thomas Kerby (arr. VA 1639), Bartholomew Owen, and Gentleman Justice Robert Brooke of Farmers Hall (marble courthouse plaque).",
    "targetId": "robert-brooke-sr",
    "x": 4200,
    "y": 820,
    "scale": 0.6
  },
  {
    "step": 3,
    "year": "1171 \u2013 1652",
    "title": "Italian Roots & Norman Huguenots",
    "caption": "From medieval Granellus (1171 Verona) and 13th-century Tuscan Deris to Huguenot cooper Henry Fayson Van Doveracke (b. 1626, Normandy) and Thomas Kirby's 1639 arrival in Virginia.",
    "targetId": "catherine-clarke",
    "x": 3600,
    "y": 1260,
    "scale": 0.62
  },
  {
    "step": 4,
    "year": "1662 \u2013 1748",
    "title": "Colonial Virginia Parishes",
    "caption": "Robert Kerby & Catherine Clarke in Charles Parish (York Co.), William Owen in Surry, and Leonard Tarrant & Mary Brooke of Farmers Hall (Essex Co., VA).",
    "targetId": "john-kerby",
    "x": 3760,
    "y": 1620,
    "scale": 0.54
  },
  {
    "step": 5,
    "year": "1668 \u2013 1796",
    "title": "Sligo & Mayo Across Killala Bay",
    "caption": "George Leech (b. c. 1668, Ballina) & Elizabeth Nicholson (Castleconor), and Robert Orme & Elizabeth Johnston anchor the Irish line along County Sligo & Mayo.",
    "targetId": "george-leech",
    "x": 6460,
    "y": 1620,
    "scale": 0.58
  },
  {
    "step": 6,
    "year": "1777 \u2013 1783",
    "title": "Patriots of the American Revolution",
    "caption": "Maternal ancestors Leonard Douthitt Tarrant (DAR #A212262, supplying 375 lbs beef for Guilford Courthouse) and David Kirby (DAR #A065495, 1777 Oath of Allegiance).",
    "targetId": "david-kirby",
    "x": 4260,
    "y": 1980,
    "scale": 0.68
  },
  {
    "step": 7,
    "year": "1747 \u2013 1798",
    "title": "Genova Catasto & Levanto",
    "caption": "Maria Cadelago (b. c. 1747, Genova) and Franco Cadelago q. Pellegrino in the 1798 Genoa Catasto (Vico Largo di Pr\u00e8 n. 317), followed by Dott. Francesco (1843) and partisan Manrico (1945).",
    "targetId": "house-cadelago",
    "x": 1340,
    "y": 3540,
    "scale": 0.66
  },
  {
    "step": 8,
    "year": "1834 \u2013 1898",
    "title": "Brig Henrietta to Knox College & Electricity",
    "caption": "Phillip Atkinson Sr. sails to NY (1834) with 8-year-old son Philip\u2014who earns a Knox College Ph.D. (1884) and writes foundational textbooks on static and dynamic electricity in Chicago.",
    "targetId": "dr-philip-atkinson",
    "x": 6780,
    "y": 3080,
    "scale": 0.72
  },
  {
    "step": 9,
    "year": "1848 \u2013 1912",
    "title": "Overland to Upper Lake, California",
    "caption": "Jonathan Nathan Ewing & Louisa Jane Hudson migrate from Appanoose Co. (IA), Missouri & Oklahoma to Upper Lake, where daughter Mary Delilah Ewing marries Luther Rose Phillips.",
    "targetId": "mary-delilah-ewing",
    "x": 4380,
    "y": 3540,
    "scale": 0.7
  },
  {
    "step": 10,
    "year": "1887 \u2013 1920",
    "title": "San Francisco Chronicle to Oakland",
    "caption": "Edwin Victor Atkinson works for the SF Chronicle as daughter Vesta A. Atkinson is born (1887); in 1920 Vesta & Walter Leonidas Phillips welcome Robert James Phillips in Oakland.",
    "targetId": "vesta-atkinson",
    "x": 5640,
    "y": 4060,
    "scale": 0.7
  },
  {
    "step": 11,
    "year": "1896 \u2013 1917",
    "title": "Bedonia & First Arrival in Perkins, CA",
    "caption": "Clementina Albina Bonardi & Giuseppe Granelli trace roots to Bedonia, Parma; Alberto B. Cadelago & Jennie Deri welcome eldest child Virginia in Perkins near Sacramento (Jan 25, 1917).",
    "targetId": "alberto-cadelago",
    "x": 1520,
    "y": 4060,
    "scale": 0.68
  },
  {
    "step": 12,
    "year": "1926 \u2013 1939",
    "title": "Potrero Hill Neighbors & Texas St Fire",
    "caption": "Helen Margaret Granelli (b. Apr 22, 1926) grows up on Utah St three blocks from Texas St\u2014where 13-year-old Harry Cadelago & father Alberto save neighbors in a Feb 1939 night fire.",
    "targetId": "harry-a-cadelago",
    "x": 2860,
    "y": 4580,
    "scale": 0.66
  },
  {
    "step": 13,
    "year": "1942 \u2013 1955",
    "title": "WWII Photo Recon & SF City Trades",
    "caption": "Ernie serves as Navy recon photographer and weds Cecilia Marota (72 years, AAA Photos); Harry A. & Helen raise Harry Jr. & Elaine at 268 Somerset St; Nick & Sal Marota serve in SFPD.",
    "targetId": "ernest-cadelago",
    "x": 1570,
    "y": 4580,
    "scale": 0.7
  },
  {
    "step": 14,
    "year": "1944 \u2013 1966",
    "title": "WWII Leeds War Bride: Robert Phillips & Sadie Wilks",
    "caption": "WWII aviator Robert James Phillips marries Sadie \"Paddy\" Wilks in Leeds, Yorkshire (GRO Sep 1944, Vol. 9b p. 442), linking UK Wilks kin (brother Robert & cousin Stewart) to Napa, where daughter Margery Vesta graduates Napa High in 1966.",
    "targetId": "robert-james-phillips",
    "x": 5880,
    "y": 4580,
    "scale": 0.68
  },
  {
    "step": 15,
    "year": "1970s \u2013 2012",
    "title": "Music in Napa: Harry Jr. & Margie Phillips Cadelago",
    "caption": "Harry Cadelago Jr. (\"Mr. C\" / \"Skippy\") leads Napa High bands (1993\u20132009) across 30+ years of music education, while Margery Vesta \"Margie\" Phillips (1948\u20132012) is remembered as \"one of Napa's most beautiful voices.\"",
    "targetId": "margery-phillips-cadelago",
    "x": 4330,
    "y": 5100,
    "scale": 0.78
  },
  {
    "step": 16,
    "year": "1997 \u2013 2025",
    "title": "Opera, Civic Halls & Cyclocross",
    "caption": "Angela directs Finance at Sacramento Philharmonic & Opera after 20 years in the SF Opera Chorus; Joe wins 2025 West Sacramento Volunteer of the Year; Michael John carries both heritages forward.",
    "targetId": "michael-john-cadelago",
    "x": 4330,
    "y": 5580,
    "scale": 0.8
  },
  {
    "step": 17,
    "year": "2011 \u2013 2026",
    "title": "Honoring Elders & Beloved Family",
    "caption": "Remembering Robert James Phillips (June 23, 2011, age 91), Margery \"Margie\" Phillips Cadelago (Aug. 30, 2012, age 64), Virginia (2013, age 96), Ernie (2015), Helen (June 21, 2017), and Auntie Cece (June 21, 2026, age 106).",
    "targetId": "margery-phillips-cadelago",
    "x": 4660,
    "y": 5100,
    "scale": 0.72
  },
  {
    "step": 18,
    "year": "Present Day",
    "title": "Michael John Cadelago \u2014 Your Complete Parchment",
    "caption": "Navigate 108 plaques across 14 historical tiers (1171 \u2013 2026)\u2014complete with 6 verified portraits, 7 primary archival plates, the UK Leeds Wilks branch, and the Natural Earth copperplate Carta Geografica.",
    "targetId": "michael-john-cadelago",
    "x": 4330,
    "y": 5580,
    "scale": 0.96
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
