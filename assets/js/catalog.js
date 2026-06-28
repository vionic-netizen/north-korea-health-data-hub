
const CATEGORIES = [
  {
    "id": "population",
    "title": "Population & Demography",
    "short": "Population, age structure, fertility, mortality, and life expectancy.",
    "icon": "01",
    "file": "population.html"
  },
  {
    "id": "mortality",
    "title": "Mortality & Survival",
    "short": "Infant, neonatal, under-five, maternal, adult, and cause-specific mortality.",
    "icon": "02",
    "file": "mortality.html"
  },
  {
    "id": "maternal-child",
    "title": "Maternal & Child Health",
    "short": "Reproductive health, skilled birth attendance, antenatal care, and child registration.",
    "icon": "03",
    "file": "maternal-child.html"
  },
  {
    "id": "immunization",
    "title": "Immunization",
    "short": "BCG, DPT, polio, measles, hepatitis B, Hib, and vaccine coverage.",
    "icon": "04",
    "file": "immunization.html"
  },
  {
    "id": "nutrition",
    "title": "Nutrition & Food Security",
    "short": "Stunting, wasting, underweight, undernourishment, anemia, and child nutrition.",
    "icon": "05",
    "file": "nutrition.html"
  },
  {
    "id": "infectious",
    "title": "Infectious Diseases",
    "short": "Tuberculosis, HIV, malaria, and other communicable disease indicators.",
    "icon": "06",
    "file": "infectious.html"
  },
  {
    "id": "health-system",
    "title": "Health System Capacity",
    "short": "Physicians, nurses, beds, service coverage, and workforce indicators.",
    "icon": "07",
    "file": "health-system.html"
  },
  {
    "id": "expenditure",
    "title": "Health Expenditure",
    "short": "Health spending, out-of-pocket spending, government and external financing.",
    "icon": "08",
    "file": "expenditure.html"
  },
  {
    "id": "wash",
    "title": "WASH & Environment",
    "short": "Water, sanitation, hygiene, air pollution, and environmental health context.",
    "icon": "09",
    "file": "wash.html"
  },
  {
    "id": "risk",
    "title": "Risk Factors",
    "short": "Smoking, alcohol, obesity, air pollution exposure, and selected risks.",
    "icon": "10",
    "file": "risk.html"
  }
];
const INDICATORS = [
  {
    "category": "population",
    "code": "SP.POP.TOTL",
    "name": "Population, total",
    "unit": "people",
    "priority": 1
  },
  {
    "category": "population",
    "code": "SP.POP.GROW",
    "name": "Population growth",
    "unit": "annual %",
    "priority": 2
  },
  {
    "category": "population",
    "code": "SP.POP.0014.TO.ZS",
    "name": "Population ages 0–14",
    "unit": "% of total population",
    "priority": 2
  },
  {
    "category": "population",
    "code": "SP.POP.1564.TO.ZS",
    "name": "Population ages 15–64",
    "unit": "% of total population",
    "priority": 3
  },
  {
    "category": "population",
    "code": "SP.POP.65UP.TO.ZS",
    "name": "Population ages 65 and above",
    "unit": "% of total population",
    "priority": 2
  },
  {
    "category": "population",
    "code": "SP.POP.DPND",
    "name": "Age dependency ratio",
    "unit": "% of working-age population",
    "priority": 3
  },
  {
    "category": "population",
    "code": "SP.POP.DPND.YG",
    "name": "Age dependency ratio, young",
    "unit": "% of working-age population",
    "priority": 3
  },
  {
    "category": "population",
    "code": "SP.POP.DPND.OL",
    "name": "Age dependency ratio, old",
    "unit": "% of working-age population",
    "priority": 3
  },
  {
    "category": "population",
    "code": "SP.URB.TOTL.IN.ZS",
    "name": "Urban population",
    "unit": "% of total population",
    "priority": 3
  },
  {
    "category": "population",
    "code": "SP.RUR.TOTL.ZS",
    "name": "Rural population",
    "unit": "% of total population",
    "priority": 3
  },
  {
    "category": "population",
    "code": "SP.DYN.CBRT.IN",
    "name": "Crude birth rate",
    "unit": "per 1,000 people",
    "priority": 1
  },
  {
    "category": "population",
    "code": "SP.DYN.CDRT.IN",
    "name": "Crude death rate",
    "unit": "per 1,000 people",
    "priority": 2
  },
  {
    "category": "population",
    "code": "SP.DYN.TFRT.IN",
    "name": "Total fertility rate",
    "unit": "births per woman",
    "priority": 1
  },
  {
    "category": "population",
    "code": "SP.ADO.TFRT",
    "name": "Adolescent fertility rate",
    "unit": "births per 1,000 women ages 15–19",
    "priority": 2
  },
  {
    "category": "population",
    "code": "SP.DYN.LE00.IN",
    "name": "Life expectancy at birth, total",
    "unit": "years",
    "priority": 1
  },
  {
    "category": "population",
    "code": "SP.DYN.LE00.MA.IN",
    "name": "Life expectancy at birth, male",
    "unit": "years",
    "priority": 2
  },
  {
    "category": "population",
    "code": "SP.DYN.LE00.FE.IN",
    "name": "Life expectancy at birth, female",
    "unit": "years",
    "priority": 2
  },
  {
    "category": "population",
    "code": "SP.DYN.AMRT.MA",
    "name": "Adult mortality rate, male",
    "unit": "per 1,000 male adults",
    "priority": 3
  },
  {
    "category": "population",
    "code": "SP.DYN.AMRT.FE",
    "name": "Adult mortality rate, female",
    "unit": "per 1,000 female adults",
    "priority": 3
  },
  {
    "category": "mortality",
    "code": "SP.DYN.IMRT.IN",
    "name": "Infant mortality rate",
    "unit": "per 1,000 live births",
    "priority": 1
  },
  {
    "category": "mortality",
    "code": "SP.DYN.IMRT.MA.IN",
    "name": "Infant mortality rate, male",
    "unit": "per 1,000 live births",
    "priority": 2
  },
  {
    "category": "mortality",
    "code": "SP.DYN.IMRT.FE.IN",
    "name": "Infant mortality rate, female",
    "unit": "per 1,000 live births",
    "priority": 2
  },
  {
    "category": "mortality",
    "code": "SH.DYN.NMRT",
    "name": "Neonatal mortality rate",
    "unit": "per 1,000 live births",
    "priority": 1
  },
  {
    "category": "mortality",
    "code": "SH.DYN.MORT",
    "name": "Under-5 mortality rate",
    "unit": "per 1,000 live births",
    "priority": 1
  },
  {
    "category": "mortality",
    "code": "SH.DYN.MORT.MA",
    "name": "Under-5 mortality rate, male",
    "unit": "per 1,000 live births",
    "priority": 2
  },
  {
    "category": "mortality",
    "code": "SH.DYN.MORT.FE",
    "name": "Under-5 mortality rate, female",
    "unit": "per 1,000 live births",
    "priority": 2
  },
  {
    "category": "mortality",
    "code": "SH.STA.MMRT",
    "name": "Maternal mortality ratio",
    "unit": "per 100,000 live births",
    "priority": 1
  },
  {
    "category": "mortality",
    "code": "SH.STA.MMRT.NE",
    "name": "Number of maternal deaths",
    "unit": "number",
    "priority": 3
  },
  {
    "category": "mortality",
    "code": "SH.DTH.COMM.ZS",
    "name": "Cause of death, communicable diseases and maternal, prenatal and nutrition conditions",
    "unit": "% of total deaths",
    "priority": 2
  },
  {
    "category": "mortality",
    "code": "SH.DTH.NCOM.ZS",
    "name": "Cause of death, non-communicable diseases",
    "unit": "% of total deaths",
    "priority": 2
  },
  {
    "category": "mortality",
    "code": "SH.DTH.INJR.ZS",
    "name": "Cause of death, injury",
    "unit": "% of total deaths",
    "priority": 2
  },
  {
    "category": "mortality",
    "code": "SH.STA.SUIC.P5",
    "name": "Suicide mortality rate",
    "unit": "per 100,000 population",
    "priority": 2
  },
  {
    "category": "mortality",
    "code": "SH.STA.TRAF.P5",
    "name": "Mortality caused by road traffic injury",
    "unit": "per 100,000 population",
    "priority": 3
  },
  {
    "category": "mortality",
    "code": "SH.STA.POIS.P5",
    "name": "Mortality rate attributed to unintentional poisoning",
    "unit": "per 100,000 population",
    "priority": 3
  },
  {
    "category": "mortality",
    "code": "SH.STA.AIRP.P5",
    "name": "Mortality rate attributed to household and ambient air pollution",
    "unit": "per 100,000 population",
    "priority": 3
  },
  {
    "category": "mortality",
    "code": "SH.STA.WASH.P5",
    "name": "Mortality rate attributed to unsafe water, unsafe sanitation and lack of hygiene",
    "unit": "per 100,000 population",
    "priority": 3
  },
  {
    "category": "maternal-child",
    "code": "SH.STA.BRTC.ZS",
    "name": "Births attended by skilled health staff",
    "unit": "% of total",
    "priority": 1
  },
  {
    "category": "maternal-child",
    "code": "SH.STA.ANVC.ZS",
    "name": "Pregnant women receiving prenatal care",
    "unit": "%",
    "priority": 2
  },
  {
    "category": "maternal-child",
    "code": "SH.STA.BFED.ZS",
    "name": "Exclusive breastfeeding",
    "unit": "% of children under 6 months",
    "priority": 3
  },
  {
    "category": "maternal-child",
    "code": "SP.DYN.CONU.ZS",
    "name": "Contraceptive prevalence, any method",
    "unit": "% of married women ages 15–49",
    "priority": 2
  },
  {
    "category": "maternal-child",
    "code": "SP.DYN.CONM.ZS",
    "name": "Contraceptive prevalence, modern methods",
    "unit": "% of married women ages 15–49",
    "priority": 3
  },
  {
    "category": "maternal-child",
    "code": "SH.FPL.SATM.ZS",
    "name": "Demand for family planning satisfied by modern methods",
    "unit": "% of married women ages 15–49",
    "priority": 3
  },
  {
    "category": "maternal-child",
    "code": "SP.REG.BRTH.ZS",
    "name": "Completeness of birth registration",
    "unit": "%",
    "priority": 3
  },
  {
    "category": "maternal-child",
    "code": "SH.HIV.PMTC.ZS",
    "name": "Antiretroviral therapy coverage for PMTCT",
    "unit": "% of pregnant women living with HIV",
    "priority": 3
  },
  {
    "category": "immunization",
    "code": "SH.IMM.IBCG",
    "name": "Immunization, BCG",
    "unit": "% of one-year-old children",
    "priority": 1
  },
  {
    "category": "immunization",
    "code": "SH.IMM.IDPT",
    "name": "Immunization, DPT",
    "unit": "% of children ages 12–23 months",
    "priority": 1
  },
  {
    "category": "immunization",
    "code": "SH.IMM.MEAS",
    "name": "Immunization, measles",
    "unit": "% of children ages 12–23 months",
    "priority": 1
  },
  {
    "category": "immunization",
    "code": "SH.IMM.POL3",
    "name": "Immunization, Pol3",
    "unit": "% of one-year-old children",
    "priority": 1
  },
  {
    "category": "immunization",
    "code": "SH.IMM.HEPB",
    "name": "Immunization, HepB3",
    "unit": "% of one-year-old children",
    "priority": 2
  },
  {
    "category": "immunization",
    "code": "SH.IMM.HIB3",
    "name": "Immunization, Hib3",
    "unit": "% of children ages 12–23 months",
    "priority": 3
  },
  {
    "category": "immunization",
    "code": "SH.IMM.MEAS2",
    "name": "Immunization, second dose of measles-containing vaccine",
    "unit": "% of children by nationally recommended age",
    "priority": 2
  },
  {
    "category": "nutrition",
    "code": "SH.STA.STNT.ZS",
    "name": "Prevalence of stunting",
    "unit": "% of children under 5",
    "priority": 1
  },
  {
    "category": "nutrition",
    "code": "SH.STA.WAST.ZS",
    "name": "Prevalence of wasting",
    "unit": "% of children under 5",
    "priority": 1
  },
  {
    "category": "nutrition",
    "code": "SH.STA.MALN.ZS",
    "name": "Prevalence of underweight",
    "unit": "% of children under 5",
    "priority": 1
  },
  {
    "category": "nutrition",
    "code": "SH.STA.OWGH.ZS",
    "name": "Prevalence of overweight",
    "unit": "% of children under 5",
    "priority": 3
  },
  {
    "category": "nutrition",
    "code": "SN.ITK.DEFC.ZS",
    "name": "Prevalence of undernourishment",
    "unit": "% of population",
    "priority": 1
  },
  {
    "category": "nutrition",
    "code": "SH.ANM.CHLD.ZS",
    "name": "Prevalence of anemia among children",
    "unit": "% of children ages 6–59 months",
    "priority": 2
  },
  {
    "category": "nutrition",
    "code": "SH.PRG.ANEM",
    "name": "Prevalence of anemia among pregnant women",
    "unit": "%",
    "priority": 2
  },
  {
    "category": "nutrition",
    "code": "SH.ANM.ALLW.ZS",
    "name": "Prevalence of anemia among women of reproductive age",
    "unit": "% of women ages 15–49",
    "priority": 3
  },
  {
    "category": "infectious",
    "code": "SH.TBS.INCD",
    "name": "Incidence of tuberculosis",
    "unit": "per 100,000 people",
    "priority": 1
  },
  {
    "category": "infectious",
    "code": "SH.TBS.MORT",
    "name": "Tuberculosis death rate",
    "unit": "per 100,000 people",
    "priority": 1
  },
  {
    "category": "infectious",
    "code": "SH.TBS.DTEC.ZS",
    "name": "Tuberculosis case detection rate",
    "unit": "%",
    "priority": 2
  },
  {
    "category": "infectious",
    "code": "SH.HIV.INCD.TL.P3",
    "name": "Incidence of HIV",
    "unit": "per 1,000 uninfected population",
    "priority": 3
  },
  {
    "category": "infectious",
    "code": "SH.DYN.AIDS.ZS",
    "name": "Prevalence of HIV, total",
    "unit": "% of population ages 15–49",
    "priority": 3
  },
  {
    "category": "infectious",
    "code": "SH.HIV.ARTC.ZS",
    "name": "Antiretroviral therapy coverage",
    "unit": "% of people living with HIV",
    "priority": 3
  },
  {
    "category": "infectious",
    "code": "SH.MLR.INCD.P3",
    "name": "Incidence of malaria",
    "unit": "per 1,000 population at risk",
    "priority": 2
  },
  {
    "category": "infectious",
    "code": "SH.MLR.NETS.ZS",
    "name": "Use of insecticide-treated bed nets",
    "unit": "% of children under 5",
    "priority": 3
  },
  {
    "category": "infectious",
    "code": "SH.MLR.TRET.ZS",
    "name": "Children with fever receiving antimalarial drugs",
    "unit": "% of children under 5 with fever",
    "priority": 3
  },
  {
    "category": "health-system",
    "code": "SH.MED.PHYS.ZS",
    "name": "Physicians",
    "unit": "per 1,000 people",
    "priority": 1
  },
  {
    "category": "health-system",
    "code": "SH.MED.NUMW.P3",
    "name": "Nurses and midwives",
    "unit": "per 1,000 people",
    "priority": 1
  },
  {
    "category": "health-system",
    "code": "SH.MED.BEDS.ZS",
    "name": "Hospital beds",
    "unit": "per 1,000 people",
    "priority": 1
  },
  {
    "category": "health-system",
    "code": "SH.MED.CMHW.P3",
    "name": "Community health workers",
    "unit": "per 1,000 people",
    "priority": 3
  },
  {
    "category": "health-system",
    "code": "SH.UHC.SRVS.CV.XD",
    "name": "UHC service coverage index",
    "unit": "index, 0–100",
    "priority": 1
  },
  {
    "category": "health-system",
    "code": "SH.MED.SAOP.P5",
    "name": "Specialist surgical workforce",
    "unit": "per 100,000 population",
    "priority": 3
  },
  {
    "category": "health-system",
    "code": "SH.SGR.CRSK.ZS",
    "name": "Risk of catastrophic expenditure for surgical care",
    "unit": "% of people at risk",
    "priority": 3
  },
  {
    "category": "health-system",
    "code": "SH.SGR.PROC.P5",
    "name": "Number of surgical procedures",
    "unit": "per 100,000 population",
    "priority": 3
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.CHEX.PC.CD",
    "name": "Current health expenditure per capita",
    "unit": "current US$",
    "priority": 1
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.CHEX.PP.CD",
    "name": "Current health expenditure per capita, PPP",
    "unit": "current international $",
    "priority": 1
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.CHEX.GD.ZS",
    "name": "Current health expenditure",
    "unit": "% of GDP",
    "priority": 1
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.OOPC.CH.ZS",
    "name": "Out-of-pocket expenditure",
    "unit": "% of current health expenditure",
    "priority": 1
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.OOPC.PC.CD",
    "name": "Out-of-pocket expenditure per capita",
    "unit": "current US$",
    "priority": 2
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.OOPC.PP.CD",
    "name": "Out-of-pocket expenditure per capita, PPP",
    "unit": "current international $",
    "priority": 2
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.GHED.CH.ZS",
    "name": "Domestic general government health expenditure",
    "unit": "% of current health expenditure",
    "priority": 2
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.GHED.GE.ZS",
    "name": "Domestic general government health expenditure",
    "unit": "% of general government expenditure",
    "priority": 2
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.GHED.GD.ZS",
    "name": "Domestic general government health expenditure",
    "unit": "% of GDP",
    "priority": 2
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.EHEX.CH.ZS",
    "name": "External health expenditure",
    "unit": "% of current health expenditure",
    "priority": 2
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.EHEX.PC.CD",
    "name": "External health expenditure per capita",
    "unit": "current US$",
    "priority": 3
  },
  {
    "category": "expenditure",
    "code": "SH.XPD.PVTD.CH.ZS",
    "name": "Domestic private health expenditure",
    "unit": "% of current health expenditure",
    "priority": 3
  },
  {
    "category": "wash",
    "code": "SH.H2O.BASW.ZS",
    "name": "People using at least basic drinking water services",
    "unit": "% of population",
    "priority": 1
  },
  {
    "category": "wash",
    "code": "SH.H2O.SMDW.ZS",
    "name": "People using safely managed drinking water services",
    "unit": "% of population",
    "priority": 2
  },
  {
    "category": "wash",
    "code": "SH.STA.BASS.ZS",
    "name": "People using at least basic sanitation services",
    "unit": "% of population",
    "priority": 1
  },
  {
    "category": "wash",
    "code": "SH.STA.SMSS.ZS",
    "name": "People using safely managed sanitation services",
    "unit": "% of population",
    "priority": 2
  },
  {
    "category": "wash",
    "code": "SH.STA.HYGN.ZS",
    "name": "People with basic handwashing facilities",
    "unit": "% of population",
    "priority": 2
  },
  {
    "category": "wash",
    "code": "SH.STA.ODFC.ZS",
    "name": "People practicing open defecation",
    "unit": "% of population",
    "priority": 3
  },
  {
    "category": "wash",
    "code": "EN.ATM.PM25.MC.M3",
    "name": "PM2.5 air pollution, mean annual exposure",
    "unit": "micrograms per cubic meter",
    "priority": 2
  },
  {
    "category": "wash",
    "code": "EN.ATM.PM25.MC.ZS",
    "name": "Population exposed to PM2.5 above WHO guideline",
    "unit": "% of population",
    "priority": 3
  },
  {
    "category": "wash",
    "code": "EG.CFT.ACCS.ZS",
    "name": "Access to clean fuels and technologies for cooking",
    "unit": "% of population",
    "priority": 3
  },
  {
    "category": "risk",
    "code": "SH.ALC.PCAP.LI",
    "name": "Total alcohol consumption per capita",
    "unit": "liters of pure alcohol",
    "priority": 2
  },
  {
    "category": "risk",
    "code": "SH.PRV.SMOK",
    "name": "Smoking prevalence, total",
    "unit": "% of adults",
    "priority": 2
  },
  {
    "category": "risk",
    "code": "SH.PRV.SMOK.MA",
    "name": "Smoking prevalence, males",
    "unit": "% of adults",
    "priority": 2
  },
  {
    "category": "risk",
    "code": "SH.PRV.SMOK.FE",
    "name": "Smoking prevalence, females",
    "unit": "% of adults",
    "priority": 2
  },
  {
    "category": "risk",
    "code": "SH.STA.OB18.ZS",
    "name": "Prevalence of obesity among adults",
    "unit": "% of adults",
    "priority": 2
  },
  {
    "category": "risk",
    "code": "SH.STA.OWAD.ZS",
    "name": "Prevalence of overweight among adults",
    "unit": "% of adults",
    "priority": 3
  },
  {
    "category": "risk",
    "code": "SH.PRV.SMOK.YG",
    "name": "Smoking prevalence among youth",
    "unit": "% of youth",
    "priority": 3
  }
];
const COUNTRY_CODE = 'PRK';
const COUNTRY_NAME = 'North Korea';
const API_BASE = 'https://api.worldbank.org/v2';
function getCategory(id) { return CATEGORIES.find(c => c.id === id); }
function getIndicatorsByCategory(categoryId) { return INDICATORS.filter(ind => ind.category === categoryId); }
function formatValue(value) { if(value===null||value===undefined||Number.isNaN(value)) return ''; const abs=Math.abs(value); if(abs>=1000000) return value.toLocaleString(undefined,{maximumFractionDigits:0}); if(abs>=1000) return value.toLocaleString(undefined,{maximumFractionDigits:1}); if(abs>=100) return value.toFixed(1); if(abs>=10) return value.toFixed(2); return value.toFixed(3); }
function statusForRows(rows) { if(!rows || rows.length===0) return 'none'; if(rows.length<5) return 'limited'; return 'available'; }
function statusLabel(status) { if(status==='available') return "<span class='status available'>Available</span>"; if(status==='limited') return "<span class='status limited'>Limited</span>"; return "<span class='status none'>No data</span>"; }
async function fetchWorldBankIndicator(indicator) {
  const url = `${API_BASE}/country/${COUNTRY_CODE}/indicator/${indicator.code}?format=json&per_page=20000`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    if(!response.ok) throw new Error(`HTTP ${response.status}`);
    const json = await response.json();
    const values = (json[1] || []).filter(item => item.value !== null && item.value !== undefined).map(item => ({
      country: COUNTRY_NAME, country_code: COUNTRY_CODE, year: Number(item.date), category: indicator.category,
      indicator_code: indicator.code, indicator_name: indicator.name, value: Number(item.value), unit: indicator.unit,
      source: 'World Bank', downloaded_at: new Date().toISOString().slice(0,10)
    })).sort((a,b)=>a.year-b.year);
    return {...indicator, rows: values, error: null};
  } catch(error) { clearTimeout(timeoutId); return {...indicator, rows: [], error: String(error.name === 'AbortError' ? 'Timeout' : (error.message || error))}; }
}
function downloadRowsAsCSV(rows, filename) {
  if(!rows || rows.length===0) { alert('No data loaded yet.'); return; }
  const columns = ['country','country_code','year','category','indicator_code','indicator_name','value','unit','source','downloaded_at'];
  const csv = [columns.join(','), ...rows.map(row => columns.map(col => `"${String(row[col] ?? '').replaceAll('"','""')}"`).join(','))].join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'}); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
}
function downloadJson(obj, filename) { const blob = new Blob([JSON.stringify(obj,null,2)], {type:'application/json;charset=utf-8;'}); const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url); }
