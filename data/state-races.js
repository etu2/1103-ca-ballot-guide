// Statewide races, Nov 3 2026. Summarized from the CalMatters 2026 Voter Guide:
// https://calmatters.org/california-voter-guide-2026/
window.CM = "https://calmatters.org/california-voter-guide-2026/";
window.RACES = [
  { name: "Governor", slug: "governor",
    office: "Leads the executive branch, signs or vetoes bills, oversees a roughly $300 billion budget, appoints judges and regulators, and directs emergency response.",
    cands: [
      { name: "Xavier Becerra", party: "Democrat", bg: "Former U.S. Health and Human Services secretary and California attorney general; previously a member of Congress from Los Angeles.",
        pts: ["Declare a state of emergency to freeze utility and insurance rates and crack down on price gouging", "Use state resources to fund 40,000 approved affordable housing units; push cities to zone for more homes", "Ongoing state funding for rental assistance and homelessness prevention", "Supports clean energy goals but open to revising them if they make energy unaffordable"] },
      { name: "Steve Hilton", party: "Republican", bg: "Former senior adviser to UK Prime Minister David Cameron and former Fox News host.",
        pts: ["No state income tax on the first $150,000 of earnings, a flat rate above that, and a halved gas tax", "Suspend certain environmental rules to lower gas prices; end greenhouse gas reduction mandates", "Cut fees and building rules for smaller single-family homes; limit CEQA lawsuits", "Reopen closed prisons, overturn the sanctuary law, and end state-funded Medi-Cal for undocumented immigrants"] } ] },
  { name: "Lieutenant Governor", slug: "lieutenant-governor",
    office: "First in line if the governor is absent or the office is vacant; presides over the state Senate and breaks ties; sits on higher education boards.",
    cands: [
      { name: "Fiona Ma", party: "Democrat", bg: "State treasurer since 2019; previously on the Board of Equalization, San Francisco supervisor, and four terms in the Assembly.",
        pts: ["CalMatters doesn't list specific policy positions", "Endorsed by the California Labor Federation, State Building Trades Council, and AFSCME"] },
      { name: "Gloria Romero", party: "Republican", bg: "Former state senator; nearly 12 years in the Legislature as a Democrat, including Senate majority leader (2005–2008). Registered Republican in 2024.",
        pts: ["Differs with Democrats on school choice, COVID-19 policies, and gender identity", "Endorsed by the California Republican Party and Reform California"] } ] },
  { name: "Attorney General", slug: "attorney-general",
    office: "The state's top law enforcement officer, overseeing matters from criminal justice to the environment, the tech sector, and consumer protection.",
    cands: [
      { name: "Rob Bonta", party: "Democrat · Incumbent", bg: "Appointed attorney general in 2021, elected in 2022; previously an East Bay Assemblymember.",
        pts: ["Enforcing recent housing and criminal justice laws, including requirements that cities build housing", "Has filed or joined 50+ lawsuits against the Trump administration"] },
      { name: "Michael E. Gates", party: "Republican", bg: "Huntington Beach city attorney for a decade; in 2025 a deputy assistant attorney general in the U.S. DOJ Civil Rights Division before returning to Huntington Beach.",
        pts: ["Challenge what he sees as lenient state criminal justice policy", "Oppose state housing laws requiring Huntington Beach to build more affordable housing"] } ] },
  { name: "Secretary of State", slug: "secretary-of-state",
    office: "Runs state and federal elections in California (certifying candidates and initiatives, voter guides, vote counts) and handles business filings, archives, and lobbying and campaign finance disclosures.",
    cands: [
      { name: "Donald P. Wagner", party: "Republican", bg: "Orange County supervisor; former Irvine mayor and Assemblymember.",
        pts: ["Focus on election integrity", "Require voter ID at the polls", "Speed up ballot counting"] },
      { name: "Shirley N. Weber", party: "Democrat · Incumbent", bg: "Secretary of State since 2021 (elected 2022); previously eight years in the Assembly.",
        pts: ["Expand voting access", "Improve transparency in election filings", "Strengthen election cybersecurity"] } ] },
  { name: "Controller", slug: "controller",
    office: "The state's chief accountant: audits state finances and pays state employees.",
    cands: [
      { name: "Malia M. Cohen", party: "Democrat · Incumbent", bg: "State controller since 2023.",
        pts: ["Manage state finances with transparency, efficiency, and fairness", "Has urged cautious state spending in budget talks"] },
      { name: "Herb W. Morgan", party: "Republican", bg: "Chief investment officer; founded a San Diego investment firm later acquired by Cantor Fitzgerald Investment Advisors.",
        pts: ["Use the office to investigate and expose government fraud"] } ] },
  { name: "Treasurer", slug: "treasurer",
    office: "The state's banker: invests idle public money and oversees state borrowing and debt.",
    cands: [
      { name: "Jennifer Hawks", party: "Republican", bg: "Retired businessperson with no prior elected office; most recently an executive at Sacred Heart Schools in Atherton; local Republican activist.",
        pts: ["CalMatters doesn't list specific policy priorities", "Says her business background and independence would make her a check on state government"] },
      { name: "Eleni Kounalakis", party: "Democrat", bg: "Two-term lieutenant governor; former U.S. ambassador to Hungary under President Obama.",
        pts: ["Points to her experience on state boards as preparation", "Voted against proposed tuition increases as a UC Regent and CSU Trustee"] } ] },
  { name: "Insurance Commissioner", slug: "insurance-commissioner",
    office: "Regulates the property and casualty insurance market, including homeowners and auto insurance.",
    cands: [
      { name: "Ben Allen", party: "Democrat", bg: "State senator since 2014.",
        pts: ["More enforcement power and staff for consumer complaints", "Require insurers to report claim delays and explain denials after disasters", "Reduce fire risk by limiting building in high-risk areas and encouraging community mitigation"] },
      { name: "Jane Kim", party: "Democrat", bg: "Consumer advocate and attorney; former San Francisco supervisor.",
        pts: ["Create state-run \"natural disaster insurance for all\" for wildfires and floods, funded by insurer premiums", "Expand the state's low-cost auto insurance program", "Penalize claim delays and publish a public dashboard of insurers' records"] } ] },
  { name: "Superintendent of Public Instruction", slug: "superintendent-of-public-instruction",
    office: "Officially nonpartisan; limited authority since districts control most budgets and curriculum. Starting in 2027 many duties shift to a governor-appointed education commissioner and the state school board.",
    cands: [
      { name: "Richard Barrera", party: "Democrat (nonpartisan office)", bg: "President of the San Diego Unified school board.",
        pts: ["Boost school funding", "Expand early childhood education", "Ease the path to becoming a teacher"] },
      { name: "Sonja Shaw", party: "Republican (nonpartisan office)", bg: "President of the Chino Valley school board.",
        pts: ["Move away from what she calls \"radical ideologies\" in classrooms", "Return to academic basics", "Oppose protections for transgender students"] } ] },
  { name: "Board of Equalization", slug: "board-of-equalization",
    office: "Sets taxable values for utility and railroad property, advises county assessors, and hears some taxpayer appeals. Four seats, one per district.",
    districts: [
      { d: "District 1", cands: [{ name: "Nelson Esparza", party: "Democrat", bg: "Fresno city councilmember." }, { name: "Shannon Grove", party: "Republican", bg: "State senator and businesswoman." }] },
      { d: "District 2", cands: [{ name: "Sally J. Lieber", party: "Democrat · Incumbent", bg: "Current Board of Equalization member." }, { name: "John Pimentel", party: "Democrat", bg: "San Mateo County Community College District trustee." }] },
      { d: "District 3", cands: [{ name: "Mike Gipson", party: "Democrat", bg: "State Assemblymember." }, { name: "Samuel P. Sukaton", party: "Democrat", bg: "Labor union organizer." }] },
      { d: "District 4", cands: [{ name: "Denis Bilodeau", party: "Republican", bg: "Taxpayer association president and Orange city councilmember." }, { name: "Tom Umberg", party: "Democrat", bg: "State senator." }] } ] },
  { name: "Supreme Court", slug: "supreme-court",
    office: "Two justices face separate retention votes. YES keeps the justice on the court; NO removes them. Voters don't choose a replacement.",
    cands: [
      { name: "Kelli M. Evans", party: "Associate Justice", bg: "Appointed by Gov. Gavin Newsom in 2022; former Alameda County Superior Court judge and Newsom's chief deputy for legal affairs." },
      { name: "Joshua Groban", party: "Associate Justice", bg: "Appointed by Gov. Jerry Brown in 2018; previously one of Brown's senior policy advisers." } ] }
];

// Board of Equalization district(s) for each county, per the Secretary of State's 2026 map:
// https://voterguide.sos.ca.gov/voter-info/boe-map.htm  (San Bernardino is split between Districts 1 and 4.)
window.BOE_DISTRICTS = (() => {
  const d = {
    1: ["Alpine","Amador","Butte","Calaveras","Colusa","El Dorado","Fresno","Glenn","Inyo","Kern","Kings","Lassen","Madera","Mariposa","Merced","Modoc","Mono","Nevada","Placer","Plumas","Sacramento","San Bernardino","San Joaquin","Shasta","Sierra","Siskiyou","Solano","Stanislaus","Sutter","Tehama","Tulare","Tuolumne","Yolo","Yuba"],
    2: ["Alameda","Contra Costa","Del Norte","Humboldt","Lake","Marin","Mendocino","Monterey","Napa","San Benito","San Francisco","San Luis Obispo","San Mateo","Santa Barbara","Santa Clara","Santa Cruz","Sonoma","Trinity","Ventura"],
    3: ["Los Angeles"],
    4: ["Imperial","Orange","Riverside","San Bernardino","San Diego"]
  };
  const out = {};
  for (const [n, list] of Object.entries(d)) for (const c of list) (out[c] = out[c] || []).push(Number(n));
  return out;
})();
