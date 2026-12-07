// County races for the November 3, 2026 General Election.
// Each county's list comes from its official candidate list or results report where available; otherwise a labeled outside source (see source / sourceLabel / official).
// races: one contest per line -> "Contest | Candidate (ballot designation) ; Candidate ..."
window.COUNTIES = {
"Alameda": { source: "https://www.kqed.org/elections/results/alameda", sourceLabel: "KQED election results, Alameda County", official: false, more: 38, note: "Combined: KQED results page (truncates some candidate lists), NBC Bay Area Alameda County results page (fuller city candidate lists), and Ballotpedia Municipal elections in Alameda County 2026 (special district incumbents). Per Ballotpedia, November contests for County Superintendent, District Attorney, Supervisors D2 and D3, and Superior Court were canceled (decided in June), so no county-office races appear. County ROV results page (alamedacountyca.gov/rovresults/260) could not be fetched.", races: `Oakland Mayor | Barbara Lee ; Julius Robinson ; Brenda Grisham ; Mindy Pechenuk
Oakland City Council, District 2 | Charlene Wang ; Nate Adams
Oakland City Council, District 4 | Janani Ramachandran
Oakland City Council, District 6 | Kevin Jenkins ; Nancy Sidebotham
Oakland City Auditor | Michael Houston
Alameda Mayor | Malia Vella ; Tracy Jensen ; Tony Daysog
Alameda City Council | Thushan Amarasiriwardena ; Tyler Savage ; Amos White ; Marcie Johnson ; Maria Bondonno ; Steve Slauson
Albany City Council | Robin D. Lopez ; Jon Destin ; Aaron Tiedemann ; Chris McDaniels ; Katherine Enos
Berkeley City Council, District 1 | Daria Wrubel ; Laura Babitt ; Ross Bernet ; Moni Gangopadhyay ; Steve Kromer
Berkeley City Council, District 4 | Igor A. Tregub ; Majdi "Gaith" Abuhamdieh
Berkeley City Council, District 7 | Syrak Micael ; Aidan Hill
Berkeley City Council, District 8 | Mark Humbert ; Michael Wallman ; Mari Mendonca ; Fred M. Feller
Berkeley Auditor | Jenny Wong
Berkeley Rent Stabilization Board | Ida Martinac ; Avery Arbaugh ; Nathan Mizell ; Vylma Ortiz ; Derek Rodriguez
Dublin Mayor | Sherry Hu ; Michael McCorriston ; Kiran Mohammad
Dublin City Council, District 2 | Richard Thornbury ; Steve Lorey ; Daniel Hor ; Tejpreet Singh
Dublin City Council, District 4 | Kashef Qaadri ; Shivraj Singh
Emeryville City Council | David Mourra ; Kalimah Atreyu Priforce ; Corry Frydlewicz ; Brandon Soublet
Fremont City Council, District 2 | Desrie Campbell ; Keith Parker
Fremont City Council, District 3 | Kathy Kimberlin ; Vipin Sharma
Fremont City Council, District 4 | Ying Min Li ; Aziz Akbari ; Manisha Pathak ; Anurag Mishra
Hayward Mayor | Mark Salinas ; Tom Wong
Hayward City Council, District 1 | George Syrop ; Brian M. Schott
Hayward City Council, District 6 | Julie Roche
Livermore City Council, District 2 | Ben Barrientos ; Narayan Tadimeti
Newark Mayor | Michael K. Hannon
Newark City Council | Eve Marie Little ; Matthew Jorgens ; Tonya Connolly ; Noah Grushkin
Piedmont City Council | Nancy Beninati ; Tom Ramsey ; Bill Reichle ; Adam Hundt ; N. Bostrom-Fleming
Pleasanton Mayor | Jack Balch ; Julie Testa
Pleasanton City Council, District 1 | Kathy Narum ; Vin Kruttiventi
Pleasanton City Council, District 3 | Jamie Yee ; Reena Gupta
San Leandro Mayor | Juan Gonzalez III ; James Maes
San Leandro City Council, District 3 | Lee Thomas ; Joseph Trujillo
Union City City Council, District 2 | Victor Lopez Pulido ; Jaime Patino
Union City City Council, District 3 | Jeff Wang ; Cheris Crocker-Root
Union City City Council, District 4 | Vipan S. Bajwa ; Sarabjit Kaur Cheema ; Ann Yap-Jequinto ; Qasim Lodhi
Oakland Unified School Director, District 2 | Jennifer Brouhard ; Arielle Fleisher
Oakland Unified School Director, District 4 | Kathryn Camp ; Mike Hutchinson ; Sylvia Williams
Oakland Unified School Director, District 6 | Alexandra Williams ; Valarie Bachelor ; LeAna Powell
Berkeley Unified School Director | Ka'dijah A. Brown ; Jennifer Shanoski ; Sandy Park
Peralta Community College District, Area 5 | Cindi Reiss (Incumbent) ; Sandra Weese
Ohlone Community College District, Area 6 | Suzanne "Sue" Lee Chan (Incumbent) ; Sonia Salwan
Chabot-Las Positas Community College District, Area 3 | Harris Mojadedi ; Wendy Huang ; Mark Fay
BART Board, District 4 | Robert Raburn (Incumbent) ; Luis Reynoso
East Bay Municipal Utility District, Ward 7 | April Chan (Incumbent) ; Joseph Grcar ; Luis Reynoso ; Gary Wolff
AC Transit Board, Ward 5 | Murphy McCalley (Incumbent) ; Joseph Grcar ; Luis Reynoso
East Bay Regional Park District, Ward 3 | Joseph Grcar ; Rebecca Lewington ; William Yragui` },
"Alpine": { source: "https://alpinecountyca.gov/799/General-Election-11032026", sourceLabel: "Alpine County Clerk, General Election 11/03/2026 page", official: true, more: 0, note: "No local contests were on the ballot. The county's unofficial results report lists only state, federal and measure contests. The Alpine County Unified School District trustee seats had too few candidates, so they will be filled by appointment instead of an election.", races: `` },
"Amador": { source: "https://www.amadorcounty.gov/home/showpublisheddocument/58366", races: `Amador County Unified School District Trustee Area 1 | Shane Crowe (Incumbent) ; Keith Lynch (Father/Businessman/Coach)
Amador County Unified School District Trustee Area 2 | Patricia A. Angeja (Fiscal Analyst/Mom) ; Ronnie Jean Gold (Parent/Business Owner)
City of Ione Councilmember | Wes Windley (Casino Facilities Director) ; Dave Johnson (HVAC Professional) ; Amanda M. Fisher-Naranjo (Nonprofit Program Coordinator) ; Linda Smylie (Retired Office Administrator) ; Jack Mitchell (Incumbent)
City of Jackson Councilmember | Steve Oneto (Business Owner) ; Connie Gonsalves (Incumbent) ; Sierra McLean (Appointed Incumbent)
City of Plymouth Councilmember | Wendy J. Bottomley (Appointed Incumbent) ; Raymond Estey (Administrator/Chiropractor/Businessman) ; Stephanie Moreno (District Manager/Consultant)` },
"Butte": { source: "https://ballotpedia.org/Butte_County,_California,_elections,_2026", sourceLabel: "Ballotpedia, Butte County elections 2026", official: false, more: 0, note: "Ballotpedia lists only nonpartisan candidate names (no ballot designations or incumbent markers) and shows no county office, supervisor or judicial contests on the November ballot (those were decided in June). Chico City Council names confirmed against the City of Chico certified candidates page (chicoca.gov). Ballotpedia coverage of smaller special districts may be incomplete.", races: `Chico City Council, District 2 | Shelby Hebert ; Kasey Reynolds
Chico City Council, District 4 | Tracy Vincent ; Addison Winslow
Chico City Council, District 6 | Megan Thomas Petty ; Tom van Overbeek
Mayor of Oroville | David Pittman ; Charles Reynolds ; Shawn Webber
Oroville City Council, District A | Louise Redden ; Trevor Smith
Oroville City Council, District B | Eric Smith
Oroville City Council, District F | Gina Garcia ; Natalie Sheard
Paradise Town Council (vote for 2) | Alexandra Bern ; Serra Blaine ; Steve Crowder ; William Flores ; Ron Lassonde ; Shelley Silva ; Andrew Waldrop
Butte-Glenn Community College District, Trustee Area 5 | John S. Blacklock ; Kim McCall
Chico Unified School District, Trustee Area 5 | Lance Atkins ; Caitlin Dalby ; Amy Ford
Oroville City Elementary School District, Trustee Area 3 | Bill LaGrone Jr. ; Michael Paul
Oroville Union High School District, Trustee Area 2 | Edward V. Chesser ; Bonnie King
Oroville Union High School District, Trustee Area 5 | Ashley Johnson ; Tyler Smith
Marysville Joint Unified School District, Trustee Area 3 | James L. Carpenter ; Chong Yang
Chico Area Recreation and Park District, Area 1 | Mary Chin ; Chris Norden
Chico Area Recreation and Park District, Area 4 | Suzie Lawry-Hall ; Suzy McCreary
Chico Area Recreation and Park District, Area 5 | Dave Donnan ; Betina Wildhaber
Feather River Recreation and Park District (vote for 2) | Scott Fowler ; Greg A. Passmore ; Dacoda E. Quinn
Paradise Recreation and Park District (vote for 3) | Jacob Clifford ; Al McGreehan ; Steve Rodowick ; Brian Wilson
South Feather Water & Power District, Division 1 | Vince Carano ; Brad Hemstalk
South Feather Water & Power District, Division 5 | Doyle Carter ; Maurice Miller` },
"Calaveras": { source: "https://mymotherlode.com/news/local-news/election-results", sourceLabel: "myMotherLode.com election results page", official: false, more: 0, note: "County candidate list and voter guide PDFs are blocked to automated fetch. Supervisor District 5 candidate Bruce Giudici died Aug. 31, 2026 but remains on the ballot (per Yahoo/news reports). The trustee-area contest is listed by the source as Calaveras Trustee Area 5 (Calaveras Unified School board per myMotherLode election-night article).", races: `Calaveras County Supervisor, District 5 | Bruce Giudici ; Clyde Clapp
Angels Camp City Council (2 seats) | Kara Scott ; Michael Ziehlke ; Nathan Young
Bret Harte Union High School District (2 seats) | Kate Darby ; Nicolas Valente ; Fred Haubensak
Calaveras Trustee Area 5 (school board, as listed by source) | Rochelle Sweet ; Scott Crisp
Mokelumne Hill Fire Protection District (3 seats) | Kent Lambert ; William Fischer ; Scott Olmstead ; Clayton Pebley ; Michael Dell'Orto
Union Public Utility District (3 seats) | Gregory Rasmussen ; Ralph Emerson ; Thomas Edward Quincy ; Ralph Oscar Chick III` },
"Colusa": { office: "https://www.countyofcolusaca.gov/1092/Elections", source: "https://www.countyofcolusaca.gov/DocumentCenter/View/20413/2026-Nov-Candidate-Watch", note: "Candidate Filing Status Report (Candidate Watch), updated 8/13/26. City council contests marked (from Corning Observer) come from its Nov. 11, 2026 results article: https://www.appeal-democrat.com/corning_observer/election-results-so-far/article_46ea64fe-ebeb-4b09-9e00-166559d6a487.html", races: `Colusa County Board of Education, TA 3 | Serena Morrow (Incumbent)
Colusa County Board of Education, TA 4 | Cristy Jayne Edwards (Incumbent)
Colusa County Board of Education, TA 5 | Edward Conrado (Incumbent)
Glenn County Board of Education, TA C | Corinne Enos (Incumbent)
Glenn County Board of Education, TA D | Janice Canon (Incumbent)
Colusa Unified School District | Christopher McCallister (Incumbent) ; Roberta James (Incumbent)
Maxwell Unified School District | Mark Sutton (Incumbent) ; Russell Jones (2-year term, Incumbent)
Pierce Joint Unified School District | Melissa Ehrke Doherty (Incumbent) ; Illuixochitl Perez Dudley (Incumbent)
Princeton Joint Unified School District | Cathy Woodrow (Incumbent) ; Troy Hansen (Incumbent)
Stony Creek Joint Unified School District, TA 5 | Robert "Bob" Johnson (Incumbent)
Stony Creek Joint Unified School District, TA 4 | Forrest Teran (2-year partial term, Incumbent)
Williams Unified School District | Heather Covarrubias (Incumbent) ; Edward Davis (Incumbent)
Arbuckle College City Fire Protection District | David Burgess (Incumbent)
Arbuckle Park & Recreation District | Kade Wilson (Incumbent)
Arbuckle Public Utility District | Johnathan Ring (full term, Incumbent) ; Kevin Wood (Incumbent)
Bear Valley-Indian Valley Fire Protection District | Francis Elliott (Incumbent) ; Bridget Kaplan (Incumbent)
Colusa County Water District | Scott Rominger (Incumbent) ; Shandon Griffin Smith (Incumbent)
Maxwell Fire Protection District | Allen Beck (full term, Incumbent)
Maxwell Park & Recreation District | Kyle Miller (partial term, Incumbent) ; Crystal Hill (full term, Incumbent)
Colusa City Council (from Corning Observer) | Ryan Codorniz ; Jerry Gonzales ; Dave Markss ; John M. Martin
Williams City Council (from Corning Observer) | Guillermo Hernandez, Jr. ; Janet Escalante-Ramos ; Brayan Antonio Velazquez` },
"Contra Costa": { source: "https://www.nbcbayarea.com/news/local/contra-costa-county-november-2026-election-results/4164699/", sourceLabel: "NBC Bay Area, Contra Costa County election results", official: false, more: 13, note: "City contests from NBC Bay Area results page; school, college and special district contests from KQED results page (kqed.org/elections/results/contracosta), which may show only the top few candidates per contest; Concord treasurer, Pittsburg treasurer, San Pablo and Walnut Creek contests from KQED, with San Pablo 4th candidate from Contra Costa News Aug 7, 2026 qualified-candidate list. No county-office or judicial contests appeared in sources.", races: `Richmond Mayor | Claudia Jiménez ; Ahmad Anderson
Antioch City Council, District 1 | Joy Motts ; Tamisha Torres-Walker
Antioch City Council, District 4 | Monica Wilson ; Sandra White ; Matty Alappat ; Andrew Becker
Brentwood City Council, District 2 | Tammy Zickuhr ; Kris Brand ; Vinoy Mereddy
Brentwood City Council, District 4 | Stephanie Williams-Rogers ; Holley Bishop-Mello ; Sheree Shannon
Clayton City Council | Charles Schmidt ; Amy Callaghan ; Kim Trupiano ; Marie Shulman
Concord City Council, District 1 | Laura Hoffmeister ; Maria Bagley ; Trish Brazil
Concord City Council, District 3 | Robyn Kuslits ; Dena Beere ; Don Seta ; Douglas Lezameta
Concord City Council, District 5 | Laura Nakamura ; Aeysha Corio
Concord City Treasurer | Patti Barsotti
Danville Town Council | Robert Storer ; Denton Carlson ; Pratima Sonavne
El Cerrito City Council | Kimberly White ; Carolyn Wysinger ; Wally Nowinski ; Gabe Quinto ; Mary Jawili ; Forrest Lanning
Hercules City Council | John Delgado ; Dion Bailey ; Preet Sidhu ; Adrena Breckenridge
Martinez City Council, District 1 | Jay Howard ; Nakenya Allen
Moraga Town Council | Steve Woehleke ; Kerry Hillis ; Alexis Mapel ; Bill Carman
Orinda City Council | Latika Malkani ; Janet Riley ; Brandyn Iverson ; Juana Rudati
Pinole City Council | Gabriel Sandoval ; Matt Avery ; Truc Lam-Julian ; Tina Brown ; Libby Duarte
Pittsburg City Clerk | Angel Rodriguez ; Alice Evenson ; Latoyya Bordelon ; Melaine Venenciano
Pittsburg City Council | Dionne Adams ; Arlene Ling ; Sonja Shephard ; Wolf Croskey ; Iztaccuauhtli Gonzalez ; Pauline Johnson ; Alvin Nelson ; Amhari Perkins ; C.C. Cardinalli-Macaluso ; Carolynne Born ; Mark Linde
Pittsburg City Treasurer | Nancy Parent
Pleasant Hill City Council, District 3 | Zac Shess ; Jason Seto
Pleasant Hill City Council, District 4 | Sue Noack ; Quy Tran
San Pablo City Council | Anna Villalobos ; Elizabeth Pabon Alvarado ; Rita Xavier ; Caden Cotton-Blake
San Ramon Mayor | Mark Armstrong ; Paschalis Ntatsos ; Emma Chigbu
San Ramon City Council, District 2 | Richard Adler ; Chirag Kathrani
San Ramon City Council, District 4 | Marisol Rubio ; Jeffrey Joh
Walnut Creek City Council | Brendan Moran ; Cherise Marie Khaund
Walnut Creek City Treasurer | Ronald Cassano
Contra Costa County Board of Education, Area 2 | Sarah Butler ; Pamela West ; Sibyl Minighini
Contra Costa Community College District, Ward 1 | Raquel Donoso ; Cameron Sasai
Contra Costa Community College District, Ward 3 | Becca Barrett ; Allyse Tanovitz
Mt. Diablo Unified School District, Area 2 | Jane Baulch-Enloe ; Dorothy Weisenberger
Mt. Diablo Unified School District, Area 4 | Brian Thomas Lawrence ; Al Anderson
San Ramon Valley Unified School District, Area 5 | Rachel Hurd ; Joel Woods
Antioch Unified School District, Area 5 | Mary H Rocha ; Brandon Dawkins
Acalanes Union High School District, Area 1 | Stacey Schweppe ; Nithin Iyengar
Liberty Union High School District, Area 4 | Tamara Weber ; Hillary Fairbairn Pedrotti
Walnut Creek School District | Heidi Hernandez Gatty ; Eryn Holl King ; Geetha Ganti
East Bay Municipal Utility District, Ward 7 | April Chan ; Gary Wolff ; Luis Reynoso
East Bay Regional Park District, Ward 7 | Colin J. Coffey ; Inderprit "Indy Rishi Singh" Sekhon
Contra Costa Water District, Division 2 | Daniel T. Fitzpatrick ; Allison Picard
Central Contra Costa Sanitary District, Area 2 | Michael Robert McGill ; Brian Henderson
Moraga-Orinda Fire Protection District, Division 3 | John Donnelly ; Steve Cohn
Moraga-Orinda Fire Protection District, Division 4 | Mike Roemer ; Linda Stevens
Dublin San Ramon Services District, Division 2 | Donald Downey ; Kismat Kathrani` },
"Del Norte": { source: "https://triplicate.com/elections/2026-general", sourceLabel: "Del Norte Triplicate 2026 general election guide", official: false, more: 5, note: "Supplemented by Redwood Voice (Aug. 11, 2026) filing article. Other contests mentioned without candidate names: College of the Redwoods trustee (Don Olson filed for open seat per Redwood Voice), Fairgrounds Rec and Park, Library District, Smith River Cemetery, water and fire districts. Healthcare District seat count unclear in source.", races: `Crescent City Council, Full Term (2 seats) | Steve Shamblin (Incumbent) ; David Sedgwick ; Roger Gitlin
Crescent City Council, Short Term | Isaiah Wright (Incumbent)
Crescent City Harbor District, Board of Harbor Commissioners (2 seats) | Rick Shepherd (Incumbent) ; Gerhard Weber (Incumbent) ; Joe "Hank" Akin ; Linda Sutter
Del Norte Healthcare District | Robert C. Duncan ; Shellie Babich (Incumbent) ; Monica Arlene Sperling (Incumbent) ; Ellie Popadic ; Robert DeRego
Del Norte Unified School District, Trustee Area 5 | Briannon Fraley ; Ronald Arlen Bates Sr.
Del Norte Unified School District, Trustee Area 2 | Abbie Crist (Incumbent)` },
"El Dorado": { office: "https://www.eldoradocounty.ca.gov/County-Government/Elections/Upcoming-Elections", source: "https://www.eldoradocounty.ca.gov/files/assets/county/v/29/documents/government/elections/20261103/candidate-information/cfmcfmr009_nominationlist.pdf", note: "Qualified Candidate List printed 8/21/2026.", races: `County Supervisor, 4th District | Ted Gaines (Small Business Owner) ; Gina Posey (Community Volunteer)
City of Placerville City Council Member | Spencer Stevenson (Productivity Analyst) ; Terri Carr (Local Business Owner) ; John Clerici (Incumbent) ; Tony Windle (Placerville Business Owner) ; Evan Quirk (Master Business Administration) ; Dennis Thomas (Local Businessman) ; Sean Briggs (IT Supervisor/Teacher)
City of South Lake Tahoe City Council Member | Gantt W Miller (Architectural Window Representative) ; Erika Gonzalez (Public Interest Attorney) ; Kelly O'Haire (Retired Government Attorney) ; Dina Ramaha-Pino (Social Worker/Entrepreneur) ; Dyna Boen (Market Research Executive) ; Nick Piliae ; Douglas Williams (Business Owner) ; Veronica Morales (Local Business Owner) ; John Friedrich (Business Development Executive) ; Aimi Xistra (Director of Development) ; Heather Horgan (Registered Nurse) ; Scott Robbins (Incumbent) ; Grant McCracken (Cybersecurity Founder/CEO)
City of South Lake Tahoe City Clerk | Michelle Elaine Davis (Assistant City Clerk) ; Brandi Bannister (Nonprofit Executive Director)
City of South Lake Tahoe City Treasurer | David W Olivo (City Treasurer)
County Board of Education Trustee Area 1 | John G Hensill (Parent/Education Attorney) ; Rachel Librach (Incumbent)
County Board of Education Trustee Area 2 | Adam Clark (Incumbent) ; Caiva Randall (Small Business Owner)
Sierra Joint Community College District Trustee Area 2 | Laura Abbey Brown (Education Foundation Consultant) ; Judy Gilmore (Small Business Owner)
Tahoe Truckee Unified School District Trustee Area 1 | Craig Shaffer (Parent/Business Owner) ; Patrick Mooney (Incumbent)
Gold Oak Union School District | Rudy Oberhauser (Business Owner/Father) ; Courtney Waldie (Parent/Community Volunteer) ; Brijette Bergman (Teacher) ; Heather Robertson (Parent/School Administrator)
Gold Trail Union School District | Julie Akin Bauer (Incumbent) ; Greg Clark (Incumbent) ; Danny Lulla (Flower Farmer/Rancher) ; Gwyn Lamar Dellinger (Public School Administrator)
Mother Lode Union School District | Steph Carlson (Community Educator) ; Nancy Cahill (Incumbent) ; Valerie Baker (Incumbent) ; Bridgett Hartshorn (Incumbent)
Placerville Union School District | Chris J Belmer (Incumbent) ; Katie Stabler (Incumbent) ; Misty Divittorio (Incumbent) ; Ruth Carter (Grandmother)
Rescue Union School District | Jamie Hunter (Incumbent) ; Michelle Bebout (Incumbent) ; Kim White (Incumbent) ; Jenney Robles (Accountant)
Cameron Estates Community Services District Director | Richard R Thomson (Incumbent) ; Charles King (Cameron Estates Community Services District Director) ; Peter Reese (Incumbent) ; Barry Tyler (Cameron Estates Resident) ; James C Coxeter (Retired)
El Dorado Hills Community Services District Director | Steve Ferry (Incumbent) ; Josh Ziese (Water Financing Manager) ; Steve Gutierrez (Retired Military) ; Ben Glickman (Government Attorney) ; Wayne A Lowery (Retired Park Director)
Garden Valley Fire Protection District Director | Ken Pauley (Retired) ; Frank Clark (Incumbent) ; Frank Edwards (Incumbent) ; Ronald Nail (Incumbent)
North Tahoe Fire Protection District Director | Korinne Kromydas (Insurance Broker) ; Heidi K Doyle (Incumbent) ; Luke Ragan (Incumbent) ; Tim Rantz (Small Business Owner) ; Paul Joslin (Small Business Owner)
Mosquito Fire Protection District Director - Unexpired Short Term | William M Buhnerkempe (Appointed Incumbent) ; Linnea Ugglia (Mosquito Fire Protection District Director)
Mosquito Fire Protection District Director | Meredith Blain (Grant Administrator) ; Trent Williams (Appointed Incumbent) ; Jackie LeMasters (Investigator) ; Selah Valiente (Home Defense Assessor) ; Jamae Lacey (Baker) ; Scott Laing (Business Owner/Electrician)
Pioneer Fire Protection District Director | Candance Flaming (Incumbent) ; Tony Marcaccio (Retired) ; Brian Randall (Businessman)
El Dorado Irrigation District Division 2 Director | Lauren Hernandez (Rural Economic Director) ; Rick Blodgett (Water Scientist/Businessowner) ; Greg Prada (Retired Business Executive)
El Dorado Irrigation District Division 4 Director | Lori Godsey Anzini (El Dorado Irrigation District Board Member) ; Eric Mettler (Retired CEO)
South Tahoe Public Utility District Director | Nick Exline (Incumbent) ; Nick Haven (Incumbent) ; Shane Romsos (Incumbent) ; Mike Fedor (Retired Advertising Representative)
Tahoe City Public Utility District Director | John Pang (Incumbent) ; Matthew J Plunkett (CFO/Businessowner) ; Gail Scoville (Incumbent)` },
"Fresno": { source: "https://www2.fresnocountyca.gov/2850/post/2026NOV/Contests%20on%20Ballot%20with%20Qualified%20Candidates.pdf", more: 15, note: "Contests on Ballot with Qualified Candidates (Contest/Candidate Proof List dated 10/12/2026). The more count is a minimum; the last part of the PDF was not reviewed.", races: `County Supervisor District 1 | Mike Karbassi ; Maria Pacheco
Superior Court Judge No. 6 | Ashley S. Paulson ; Steven R. Ueltzen
Superior Court Judge No. 7 | Jeff Hammerschmidt ; Jose L. Salazar
Fresno County Superintendent of Schools | Michele Cantwell-Copher (Incumbent) ; Eimear O'Brien
Kerman Mayor | Gary Yep ; Yazmine Enriquez
Orange Cove Mayor | Gilbert Garcia (Incumbent)
Parlier Mayor | Lionel Lopez Jr. ; Fernando Bañuelos ; Alma M. Beltrán (Incumbent)
Sanger Mayor | Gavino Barrera ; Victor Ruiz ; Frank Gonzalez (Incumbent)
Clovis City Council District 1 | Maeketah Sayasane ; Mason L. Magsig
Clovis City Council District 4 | Brian Wilson ; Matt Basgall
Clovis City Council District 5 | Des Haus ; Sarah Almond ; Drew Bessinger
Coalinga City Council District 1 | Roger Schindler (Incumbent)
Coalinga City Council District 2 Short Term | Jeremy Lowder (Incumbent)
Coalinga City Council District 3 | Nathan Vosburg (Incumbent)
Coalinga City Council District 5 | Abel Arroyo (Incumbent)
Firebaugh City Council | Felipe Perez (Incumbent) ; Silvia Renteria (Incumbent) ; James "Big Jim" Fraser
Fowler City Council | Eric Hadden ; Gurjant S. Khosa ; Patric Jones ; Amarjeet Gill (Incumbent)
Fresno City Council District 1 | Naindeep Singh ; Rob Fuentes
Fresno City Council District 3 | Joaquin Arambula ; Keshia Thomas
Fresno City Council District 7 | Ariana Martinez Lott ; Nav Gurm
Huron City Council | Roberto C. Pimentel ; Joel Mora ; Mike A. Morales (Incumbent) ; David Mercado
Kerman City Council District 1 | Charles "Charlie" Jones ; Mayra Galvez ; Michael Mudgett
Kerman City Council District 3 | Maria Berber Orozco
Kingsburg City Council District 5 | Vince Palomar ; Charlie Soto
Mendota City Council | Libertad "Liberty" Lopez ; Joseph R. Riofrio (Incumbent) ; Victor M. Martinez (Incumbent) ; Oscar H. Rosales
Orange Cove City Council | Jaime Casillas ; Isaiah Lopez ; Alex Garcia ; Derek Greenwood
Parlier City Council District 2 | Trinidad "Trino" Pimentel ; Marcie Villalpando ; Yesenia "Yesi" Flores
Parlier City Council District 4 | Andrew Lopez ; Diego Garza (Incumbent)
Reedley City Council District 2 | Lee Ky ; Luis Plaza Muniz ; Eddie Jimenez ; Joe Garza ; Sara M. Montemayor
Reedley City Council District 4 | June Bracamontes ; Scott Friesen (Incumbent)
Reedley City Council District 5 Short Term | Dustin Brook Dobbins
Merced County Board of Education, Trustee Area 5 | Jesse D. Perez ; Geneva Marie Brett (Incumbent)
State Center Community College District, Trustee Area 1 | Omair Javaid ; Nicholás Salinas ; Destiny Rodriguez (Incumbent)
State Center Community College District, Trustee Area 5 | Terance Frazier ; Miguel Castaneda Sanchez ; Marcos Osorio
Central Unified School District, Trustee Area 1 | John Nale ; Joshua Sellers (Incumbent)
Central Unified School District, Trustee Area 3 (Short Term) | Harman Singh (Incumbent) ; Lavera Smith ; Erica Gonzalez Piedra
Central Unified School District, Trustee Area 4 | Jomar Rushdan ; Carmen Flores
Central Unified School District, Trustee Area 7 | Diljot Singh Rai ; Richard Martinez Jr.
Firebaugh-Las Deltas Unified School District, Trustee Area 1 | Rayan Octavio Gonzalez ; Eliseo V. Gamino (Incumbent) ; Javier Marquez
Firebaugh-Las Deltas Unified School District, Trustee Area 4 | Tony Gonzales ; Rene Munoz
Fresno Unified School District, Trustee Area 1 | Miguel Arias ; Michelle Escobar Longoria ; Rizpah Bellard ; Deshunna Monay Ricks ; Daren Miller
Fresno Unified School District, Trustee Area 3 | Riley Talford ; Valerie F. Davis (Incumbent)
Fresno Unified School District, Trustee Area 4 | Genoveva "Veva" Islas (Incumbent) ; Karen Steed ; Mirna Garcia
Kerman Unified School District, Trustee Area 4 | Louie Y. Vallejo ; Kindra A. Melgoza (Incumbent)
Sanger Unified School District, Trustee Area 2 | Peter Filippi (Incumbent) ; David "Pat" Biddy Jr.` },
"Glenn": { source: "https://www.appeal-democrat.com/corning_observer/election-results-so-far/article_46ea64fe-ebeb-4b09-9e00-166559d6a487.html", sourceLabel: "Corning Observer, election results article (Nov. 11, 2026)", official: false, more: 0, note: "Contests match the Glenn County Elections Office's 1st Unofficial Report for November 3, 2026 (Willows Unified, Orland City Council 4-year and partial term, Willows City Council). Candidate names are from the Corning Observer; Decision Desk HQ lists the same Orland 4-year candidates.", races: `Orland City Council, Four-Year Seats (Vote for 2) | John McDermott ; Alex Enriquez ; Andy Ramirez ; Sharon Lazorko
Orland City Council, Two-Year Seat | Wade Elliott
Willows City Council (Vote for 2) | Michelle Knight ; Lorri Pride ; Caitlin Ehorn
Willows Unified School District (Vote for 3) | Brenden L. Boise ; Kristin Gray ; Gina Marie Taylor ; Lordes Ruiz` },
"Humboldt": { source: "https://lostcoastoutpost.com/elections/", sourceLabel: "Lost Coast Outpost election guide", official: false, more: 0, note: "Combined with Lost Coast Outpost election-night report (https://lostcoastoutpost.com/2026/nov/3/election-day-keep-this-link-handy-because-well-be/) for incumbent notes and Harbor District race, and voteorelse.com Humboldt city-race list for Blue Lake, Ferndale, Fortuna, Rio Dell and Trinidad. No county official list found; county supervisor/school board contests not covered by these sources. Races in Ferndale, Fortuna, Rio Dell, Trinidad and Blue Lake are not included because they could only be found on a site whose sourcing could not be verified.", races: `Eureka Mayor | Kim Bergel ; Anil Dwivedi ; Casey Dresser
Eureka City Council, Ward 1 | Victor E. Garcia Jr. ; Audra Sisson ; Jason McCutcheon
Eureka City Council, Ward 3 | G. Mario Fernandez ; Janelle Jackson
Eureka City Council, Ward 5 | Jeff Leonard ; Kathy Herrera
Arcata City Council (2 seats) | Kimberley White (Incumbent) ; Blase Bonpane ; Daniel John Shahin ; Abigail Strickland ; Genevieve Serna ; Reese Halter
Humboldt Community Services District Board of Directors | Julie Ryan (Incumbent) ; Gregg Gardiner (Incumbent) ; Alan Bongio
Humboldt Bay Harbor, Recreation and Conservation District, Division 4 | Craig Benson (Incumbent) ; Chris Honar` },
"Imperial": { source: "https://www.ivpressonline.com/news/democrats-lead-top-of-ticket-races-as-local-contests-reshape-imperial-valley-governance/article_39120b2a-b8df-46dc-b8b8-f2a9027b2dd0.html", sourceLabel: "Imperial Valley Press election results article", official: false, more: 15, note: "Cross-checked with the Calexico Chronicle (Nov. 4, 2026). The article may not name every candidate in some races (for example El Centro and Calexico councils). Contests on the county list but not covered (Brawley and Holtville councils, County Board of Education, other school and special districts) are omitted; the official Candidate Status PDF text was scrambled.", races: `County Supervisor, District 1 | Enrique "Kiki" Alvarado ; Jesus Eduardo Escobar (Incumbent)
County Supervisor, District 5 | Patricia "Patty" Lizarraga ; John Hawk (Incumbent)
El Centro City Council | Rick Lopez ; Sonia Carter ; Jason Jackson
Calexico City Council | Joong Kim ; Camilo Garcia ; Blanca Morales
Imperial City Council | James Tucker ; Victor Lopez ; Sara Solorzano ; Robert C. Shields
Imperial City Clerk | Kristina Shields
Calipatria City Council | Hector H. Cervantes ; Javier Lorenzo Amezcua ; Graciela Castaneda ; Michael J. Luellen II
Westmorland City Council | Angela M. Rivera ; Sonia F. Castaneda ; Judi Rivera ; Ana Beltran
Imperial Community College District, Trustee Area 5 | Lizzie Cardenas ; Betsy Lindbergh (Incumbent)
Calexico Unified School District | Michael Castillo ; Ciro C. Calderon ; Carlos J. Contreras
Calipatria Unified School District | Timothy A. Morales ; Michael Fong ; Raul Navarro (Incumbent) ; April Ochoa
Imperial Unified School District | Victor "Chino" Torres ; Jill Tucker (Incumbent) ; Madeline George Ross (Educator)
Brawley Union High School District | Estella Sanchez-Galvan (Incumbent) ; Raymond Leon ; Joseph Adrian Salazar
Central Union High School District | Edgar Aguilar (Incumbent) ; Norma Tabarez
Brawley Elementary School District | Armando Padilla ; Carmen Sanchez
El Centro Elementary School District | Eddie N. Hernandez (Incumbent) ; Angie M. Peña ; LeRoy Rojas Jr. (Retired Teacher)
Heber Elementary School District | Patty G. Marcial ; Diana Melissa Navarro Barrios ; Manuel Rivera
Coachella Valley Unified School District, Trustee Area 1 | Loretta Perez ; Valerie Garcia
San Pasqual Valley Unified School District | Richard Anthony DeCorse ; Angelo Derma ; Sofia Dominguez (Incumbent)
Meadows Union Elementary School District | Beatriz B. Rodriguez ; Ernesto O. Pinedo ; Agustin Meza
Seeley Union Elementary School District | Miroslava "Miros" Cline ; Sarah Khan Garcia
Imperial Valley Healthcare District, District 2 | Karla Flores ; Raul Urena Raggio
Imperial Valley Healthcare District, District 3 | Ashley Contreras De La Vega ; Gregory Gelman ; Jacob Nicholas Rodriguez
Imperial Valley Healthcare District, District 7 | Christina M. Rojas ; Javier "JG" Gonzalez ; Lorena Minor-Montes
Heber Public Utility District | Perla Sandoval ; Ernesto (Ernie) Gutierrez ; Sarah J. Curry (Incumbent)
Salton Community Services District | Irene Hernandez ; Elvira Herrera ; Michelle M. Gilmore` },
"Inyo": { source: "https://sierrawave.net/4th-report-election-results-summary-inyo-general-election-november-3-2026/", sourceLabel: "Sierra Wave, Inyo General Election results summary (4th report)", official: false, more: 0, note: "News reprint of the county results summary. Other district offices listed on the county elections page (County Board of Education, healthcare, CSD and fire districts) did not appear in the results summary.", races: `County Supervisor, District 3 | Steven Orihuela ; Scott E. Marcellin
Bishop City Council (2 seats) | Karen Schwartz ; Aaron Schat ; Tyler Beadle ; Stephen JC Muchovej
Kern Community College District, Trustee Area 2 | Christina Scrivner ; Paula E. Bray
Big Pine Unified School District (2 seats) | Katy Carrington ; Kami Bayer ; Mary Rossi ; Adelina Rico
Bishop Unified School District (3 seats) | Joshua R. Nicholson ; Scott Gadea ; Virginia Figueroa ; Tyler McManus ; Claudia Moya-Tanner
Lone Pine Unified School District (2-year term) | Sally Clausen ; Dominic P. Smith ; Alex Quezada
Lone Pine Unified School District (3 seats) | Cord Hunter ; Scott W. Kemp ; Joseph Beaton ; Greg Rickets ; Rachel Yourgules
Owens Valley Unified School District (3 seats) | Jenna M. Horiuchi ; Alisa M. Lynch ; Alisa Lee ; Kaysi Scott
Trona Joint Unified School District (3 seats) | Cathy Heseman ; Dennis Gale Benadom ; Ahmed Abdel Elhawary ; Skylar Wayne McCullar` },
"Kern": { source: "https://www.turnto23.com/news/in-your-neighborhood/bakersfield/kern-residents-to-weigh-city-council-elections-in-november-2026-general-election", sourceLabel: "KERO 23ABC News city council candidate list + Ballotpedia", official: false, more: 30, note: "City races from KERO 23ABC; county Board of Education, Kern County Water Agency, East Niles CSD and Kern Community College District races from Ballotpedia (Municipal elections in Kern County, California (2026)). Kern CCD district name inferred from page order on Ballotpedia. Ballotpedia says Nov. races for assessor-recorder, auditor-controller-county clerk, superintendent of schools, treasurer-tax collector, Supervisor Districts 2 and 3, Board of Ed Areas 1 and 2, and Water Agency Divisions 1 and 5 were canceled (unopposed). Kern High School District and many elementary district races exist but candidate names were not retrieved.", races: `Kern County Board of Education, Area 3 | Mary Little (Incumbent) ; Anastasia Hopper ; Regina Velasquez
Kern County Board of Education, Area 7 | Lori Cisneros (Incumbent) ; Jeanine Adams ; Ernest Bell Jr.
Bakersfield City Council, Ward 1 | Mercy Peña ; Eric Arias (Incumbent)
Bakersfield City Council, Ward 3 | Kathryn Halling ; Juan Carlos "JC" Llamas ; Pedro Naveiras ; Cassie Bittle ; Seth M. Hewett ; Johnny Olaguez
Bakersfield City Council, Ward 4 | Ryan Crowl ; Bob Smith (Incumbent)
Bakersfield City Council, Ward 7 | Manpreet Kaur (Incumbent) ; Angie Valdez
Arvin City Council, At-large (3 seats) | Nora Perez ; Lissette Medina ; Susanna Reyes (Incumbent) ; Anabel "Quintino" Rubio ; Gabriel Garcia ; Jose Luis Garcia, Jr.
California City Mayor | Marquette Hawkins (Incumbent) ; Isaac Barcelona
California City Council, At-Large #1 | Ron Smith (Incumbent) ; Jeanie O'Laughlin ; Karina Perez
California City Council, At-Large (Short-Term) | Dawn Ferguson ; Elexis Shaw ; John Fischer
California City Treasurer | Keith Middleton (Incumbent) ; Inishia White
Delano City Council, At-large (2 seats) | Mario Nunez Jr. (Incumbent) ; Liz Morris (Incumbent) ; Elizabeth Arteaga-Gonzalez ; Carlton M. Lennon
Maricopa City Council, At-large (2 seats) | Cory Morse (Incumbent) ; John Crump Jr. ; Malinda Adams ; Richard W. Albright ; Virgil Bell (Incumbent)
McFarland Mayor | Ricardo Cano
McFarland City Council, District 1 | Maria Perez
McFarland City Council, District 2 | Martin Gutierrez
McFarland City Council, District 3 | M. Anita Gonzalez
Ridgecrest Mayor | Megan Washington ; Jeremy "JV" Vaughn
Ridgecrest City Council, At-large | Brenda Licitra ; John P. "Skip" Gorman (Incumbent) ; Ron Strand ; Debilyn Kinzler ; Lawrence C. Gaceta ; Tamara "Charlon" Bouyer
Shafter City Council, At-large (2 seats) | Malachi Gonzales ; Dusti McDaris ; Gustavo Olvera Jr. (Incumbent) ; Nelson Salinas ; Dale A. Scadron ; Rafael S. Zamudio ; Cathy Prout (Incumbent)
Taft City Council, At-large (3 seats) | Bob Leikam ; Ronald Waldrop (Incumbent) ; Dennis Schertz ; Josh Bryant (Incumbent) ; Jeremy Gregory
Tehachapi City Council, District 1 | Kim Nixon
Tehachapi City Council, District 3 | Marianna Gutierrez
Tehachapi City Council, District 4 | Joan Pogon-Cord
Tehachapi City Council, District 5 | Hannah Chung
Tehachapi City Treasurer | Coty DeArmond
Wasco City Council, District 1 | Gilberto Reyna (Incumbent) ; Aubrey E. Wimberly
Wasco City Council, District 3 | Valentin Medina (Incumbent)
Kern Community College District, Trustee Area 1 | Kyle Carter (Incumbent) ; Wesley Crawford Sr.
Kern Community College District, Trustee Area 2 | Christina Scrivner (Incumbent) ; Paula Bray
Kern Community College District, Trustee Area 3 | Nan Gomez-Heitzeberg (Incumbent) ; Paula Dahl ; Douglas Thompson
Kern Community College District, Trustee Area 5 | John Corkins (Incumbent) ; Juan Figueroa Jr.
Kern County Water Agency, Division 2 | Laura Cattani (Incumbent) ; Daneya Williams
Kern County Water Agency, Division 4 | Tamara Johnson (Incumbent) ; Mary Parada
East Niles Community Services District, At-large (2 seats) | Nicholas Hernandez Jr. (Incumbent) ; Sally Ruiz (Incumbent) ; Larry White` },
"Kings": { source: "https://abc30.com/politics/elections/local/", sourceLabel: "ABC30 Fresno local election results", official: false, more: 10, note: "Kings County Elections results page and candidate list for Nov. 3, 2026 were not reachable. ABC30 showed only some candidates (Avenal lists had Show More links, so lists may be incomplete). Other contests mentioned in news coverage (Hanford District D, Lemoore and Corcoran councils, school and water boards) had no candidate names available.", races: `Hanford City Council, District A | Travis Paden ; Sheldon Blackwell
Hanford City Council, District E | Victor Chavarin Jr. ; Cheyne Strawn
Avenal City Council, Full Term (2 seats) | Jose Barrera ; Alex Ramirez
Avenal City Council, Short Term (2 seats) | Jessica Enriquez ; Frank Lopez` },
"Lake": { source: "https://www.lakeconews.com/en/85644-preliminary-vote-counts-reported-in-council-school-board-special-districts-races", sourceLabel: "Lake County News, Nov. 4 2026 local races report", official: false, more: 0, note: "Incumbent status and designations from Lake County News Sept. 10, 2026 article (https://lakeconews.com/en/85345-fields-in-city-council-races-for-clearlake-and-lakeport-set). Clearlake City Treasurer had no qualified candidates.", races: `Clearlake City Council (2 seats) | Russell Cremer (Incumbent) ; Dean Clark (Education specialist) ; Zabdy Neria (Clinical social worker) ; Carlos Ramos (Business owner) ; Alvaro Valencia (Business owner)
Lakeport City Council (2 seats) | Brandon Disney (Incumbent) ; Stacey Mattina (Incumbent) ; Carl Ross Porter (Retired teacher)
Lakeport Unified School District Governing Board (2 seats) | Elizabeth A. Horat ; Camille Rose Sanchez ; Jared Himenes ; Bob Bridges (write-in)
Upper Lake Unified School District Governing Board (3 seats) | Valerie J. Duncan ; Sara M. Sanchez ; Ben Guenther ; Diane Tomkins Plante ; Caitlynn Decker ; Joanne Breton
Mendocino-Lake Community College District, Trustee Area 6 | Lorree Ellen Lewis Crandell ; Derek Tippitt
Lake County Fire Protection District (2 seats) | Adam Wade Clanton ; Diane M. Watson ; Denise Loustalot
Northshore Fire Protection District, Nice Zone | John T. Barnette ; Alicia Russell
Clearlake Oaks County Water District, Full Term (2 seats) | Christine "Chris" Gardas ; A. Donald Whittier ; Stan Archacki
Clearlake Oaks County Water District, Short Term | Mary Oyler ; James L. Crozier ; Jeff LaFrance` },
"Lassen": { source: "https://susanvillestuff.com/november-3rd-general-election-unofficial-results-from-the-lassen-county-elections-office/", sourceLabel: "SusanvilleStuff, Lassen County Elections Office unofficial results (Nov 3, 2026)", official: false, more: 0, note: "The news post reproduces the county's unofficial results and shows only these three contested local races; no designations or incumbent markers given. Other offices noticed for the election (school boards, CSDs, fire districts, LMUD, etc.) were apparently uncontested or appointed in lieu. Susanville City Council appeared on the June 2 primary ballot, not November.", races: `Lassen Community College District, Trustee Area 1 (vote for 2) | Robin M Hanson ; Sophia A. Wages ; Angela C Reed
Westwood Unified School District, Full Term (vote for 2) | Jerilyn Cleeves ; Deborah "Debbie" Ceaglio ; Clint Berg ; Elizabeth Gurnee
Westwood Unified School District, Short Term | Talina Schier ; Jodi Griffin` },
"Los Angeles": { office: "https://www.lavote.gov", source: "https://content.lavote.gov/docs/rrcc/documents/final-list-of-qualified-candidates-to-appear-on-the-ballot9fcf3b64-1a33-4882-9e17-8cbc3b3c8d76.pdf", more: 160, note: "City, school and district contests come from the county's final list of qualified candidates for the Nov 3, 2026 General Election (dated 9/2/2026), which was only partly readable. County contests marked (from Wikipedia) come from the 2026 Los Angeles County elections article (https://en.wikipedia.org/wiki/2026_Los_Angeles_County_elections), which also says two Board of Supervisors seats were on the November ballot but doesn't name the candidates.", races: `Sheriff (from Wikipedia) | Robert Luna (Incumbent) ; Alex Villanueva
Superior Court Judge No. 64 (from Wikipedia) | Maria Ghobadi ; Rhonda A. Haymon
Superior Court Judge No. 65 (from Wikipedia) | Justin Allen Clayton ; Anna Slotky
Superior Court Judge No. 87 (from Wikipedia) | Anthony (A.J.) Bayne ; David DeJute
Superior Court Judge No. 131 (from Wikipedia) | Donna Tryfman ; David Ross
Mayor, City of Los Angeles | Nithya Raman (Councilmember/Urban Planner) ; Karen Ruth Bass (Mayor, City of Los Angeles, Incumbent)
City Attorney, City of Los Angeles | John McKinney (Deputy District Attorney) ; Marissa Roy (Deputy Attorney General)
Los Angeles City Council, 3rd District | Timothy K. Gaspar (Valley Businessman/Parent) ; Barri Worth Girvan (Valley Community Advocate)
Los Angeles City Council, 9th District | Estuardo Mazariegos (Director, Community Organization) ; Jose Ugarte (Community Outreach Director)
Los Angeles Community College District, Seat 2 | Steven F. Veres (Board of Trustees Member, Incumbent) ; Robert Payne (Researcher/Writer/Environmentalist) ; Kristina Irwin (Parent/Business Owner) ; Roy Payan (Disabled Student Advocate) ; Adriana Cabrera (Educator)
Los Angeles Community College District, Seat 4 | Nancy Pearlman (Environmentalist/Anthropologist/Educator) ; Darryn Harris (Community College Educator) ; Adam Bruno ; Elaine Alaniz (Healthcare Workforce Specialist) ; Isidro J. Armenta (Fire Department Employee) ; Priscilla Umana (ASL Educational Interpreter) ; Jason R. Aula (Business Owner/Journalist)
Los Angeles Community College District, Seat 6 | Gabriel Buelna (Board of Trustees Member) ; Tonia Arey (Realtor) ; Randall Winston (Architect) ; Roberto David Lacarra (Community College Professor)
Santa Monica City Council (vote for 3) | Wade Kelley (Singer/Songwriter) ; Ashley Oelsen (Scientist/Commissioner) ; Ericka Lesley (Rent Control Boardmember) ; Lana Negrete (Councilmember/Businesswoman/Mother) ; Phil Brock (Businessperson/Board Member) ; Daniel Ivanov (Rent Control Board Chair/Attorney) ; Eli Gill (Business Operations Manager) ; Brett Morrow (Health Official/Commissioner) ; Derrick Townsend (Healthcare/Rehabilitation Specialist) ; Caroline M. Torosis (Mayor/Attorney) ; Doug Trussler (Businessman/Coach/Parent) ; Lindsay Davis (Yoga Instructor)
Burbank City Council (vote for 3) | Jackie Waltman (Retired) ; Samantha Wick (Nonprofit Grant Writer) ; Eddy Polon (Community Advocate/Screenwriter) ; JT Parr (Comedian) ; Nikki Perez (Burbank City Council Member) ; Jonathan Ontiveros (Civil Engineering Professional) ; David Phillip Donahue (Small Business Owner) ; Nolan Southerland (Film Editor) ; Robbie Brody (Administrative Law Judge) ; Chris Yoosefi (Small Business Owner) ; Mike Van Gorder (Housing Policy Analyst) ; Hovanes "Hov" Tonoyan (Cybersecurity Project Manager) ; Tamala Takahashi (Incumbent)
Santa Clarita City Council, District 2 | Brett Haddoak (Small Business Owner) ; Denise Lite (Family Legal Advocate) ; Gloria Mercado-Fortine (Educator/Business Consultant)
Santa Clarita City Council, District 4 | Jeffrey Berman (Screenwriter/Producer) ; Valerie Bradford (Nonprofit Boardmember) ; Peter Yahiayan ; Nick Somers (Small Business Owner) ; Laurene Weste (Mayor City of Santa Clarita)
Santa Clarita City Council, District 5 | Liliia Chernova (Software Development Executive) ; Kelvin Driscoll (Nonprofit Executive/Educator) ; Bob Khalsa (Business Owner)
Palmdale City Council, District 3 | Laura Bettencourt (Councilmember/Crime Analyst) ; Carlos D. Cordero (Sales Associate) ; Jeremiah Farrell (Teacher/Land Surveyor) ; Franzelle Louis Johnson Jr. (Small Business Owner) ; Anain Robles (Small Business Owner)
Palmdale City Council, District 4 | Getro Elize (Analyst) ; Mark Maldonado (Small Business Owner) ; Eric Ohlsen (Councilmember/Business Owner) ; Francisco Sanchez (Community Volunteer)
Palmdale City Council, District 5 | Raycine Ector (Community Volunteer) ; Cynthia "Cyndi" D. Garcia (Executive Assistant) ; V. Jesse Smith (Union Representative)
Mayor, City of Inglewood | Fre'Drisha "Sha" Dixion (Lawyer/Community Organizer) ; James T. Butts Jr. (Mayor of Inglewood, Incumbent) ; Arturo Martinez (IT Director) ; Gloria D. Gray (Councilwoman) ; Raina Carrillo (Inglewood Community Leader) ; Joe Soto (Small Business Owner)
Inglewood City Council, District 1 | Keokia Childress (Inglewood Commissioner/Businessowner) ; Leonard Redway (Inglewood Commissioner/Businessowner) ; Yolanda Davidson (Business Owner) ; William Perez (Business Owner)
Inglewood City Council, District 2 | Alex Padilla (Councilman District 2, Incumbent) ; Subrina Miller (Community Liaison Specialist)
Pomona City Council, District 2 | Victor Preciado (Councilmember/Garey Coach) ; Jacky Elizalde (Nonprofit Director/Mother)
Norwalk City Council | Tony Ayala (Incumbent) ; Richard Legaspi (Business Manager/Commissioner) ; Daniel Moreno (Environmental Advocate) ; Leonard Shryock (Retired Teacher) ; Nikolas Woods (Teacher) ; Rachell Jaimes (Student)
Downey City Council, District 2 | Hector Sosa (Downey Councilmember) ; Maria Zaragoza (Fiscal Analyst/Mother)
Downey City Council, District 4 | Martha Camacho Rodriguez (Teacher) ; Lissette Rivera (Business Woman/CEO) ; Carrie Uva (Attorney/Planning Commissioner)
West Covina City Council, District 2 | Leslie H. Garcia (Atmospheric Scientist) ; Letty Lopez (Director/Mayor/Councilwoman) ; Carlos Yado (Fire Safety Executive)
West Covina City Council, District 4 | Ollie Cantos (West Covina Councilman/Attorney) ; Pauline Pezza (Executive/Nonprofit Director) ; Danny Roman (Retired LAPD Sergeant)
Mayor, City of Compton | Andre Spicer (Councilperson) ; Emma Sharif (Mayor)
Compton City Council, District 2 | Bennie Tinson (Executive Director/Educator) ; Anthony Perry (Teacher/Business Owner)
Huntington Park City Council, District 2 | Karina Macias (Healthcare Provider/City Councilmember, Incumbent) ; Nancy Cindy Martiz (Employees Benefits Professional) ; Karina Miketta (Childcare Business Owner)
Hermosa Beach City Council | Raymond "Ray" Jackson (Councilmember, Hermosa Beach/Colonel, Army (Retired)) ; Dean Francois (Hermosa Beach Councilmember) ; Elka Worner (City Commissioner) ; Maggie Bove-Lamonica (Boardmember, Hermosa Beach City School District) ; Eric Horne (Wildfire Policy Director) ; Rob Saemann (Councilmember/Retired Business Owner)
Hawthorne City Council | Katrina Manning (Incumbent) ; Alexandre "Alex" Monteiro (Incumbent) ; Sergio Roberto Mortara (School Board Member)
Mayor, City of El Monte | Jessica Ancona (Mayor/Educator) ; Viviana Longoria (Councilwoman) ; Christine Sarmiento
Mayor, City of Lawndale | Robert Pullen-Miles (Incumbent) ; Francisco M. Talavera
Mayor, City of Monrovia | Becky A. Shevlin (Incumbent)
Long Beach Community College District, Trustee Area 5 | Huy "Henry" Nguyen (School District Administrator) ; Susana Gonzalez Edmond (Education Consultant/Businesswoman)
Pasadena Area Community College District, Trustee Area 1 | Geoff Baum (Educator/NonProfit Executive) ; Francis Pollara (Businessman/City Commissioner)
Pasadena Area Community College District, Trustee Area 3 | Steve Gibson (Governing Board Member) ; David Coher (City Boardmember/Businessman)
Pasadena Area Community College District, Trustee Area 5 | Kristine E. Kwong (Governing Board Member) ; Jennifer Thompson (Media Marketing Executive)
Santa Clarita Community College District, Trustee Area 1 | Darlene Trevino (Incumbent) ; Reza Rassool
Pasadena Unified School District, District 1 | Kimberly Kenne (Board of Education Member) ; Felita Kealing (School Student Recruiter)
Pasadena Unified School District, District 3 | Michelle Richardson Bailey (Board Member) ; Veronica Elias (Educator/Parent)
Pasadena Unified School District, District 7 | Cynthia Torres (Education Services Consultant) ; Dennis J. McNamara (Retired Finance Executive)
Pomona Unified School District, Trustee Area 1 | Christine Raquel Cruz-Arvayo (Retired School Administrator) ; Lisa C. Nashua (School Board President, Incumbent) ; John Mendoza (Tax Payer Advocate)
Pomona Unified School District, Trustee Area 4 | Pawn Kongkosonkichkan (Senior Technical Recruiter) ; Roberta Perlman (School Boardmember/Optometrist, Incumbent)
Torrance Unified School District, Trustee Area D | Jennifer Mak (Retired School Administrator) ; Ryan Rauzon (Small Business Owner)
Hacienda La Puente Unified School District, Trustee Area 2 | Nancy Loera (Teacher/Parent/Boardmember, Incumbent) ; Carmen Eulalia Basso (Retired Reservation Agent) ; Richard Rodriguez ; Johnathon "Johnny" Yoder (Teacher/Administrator)
Hacienda La Puente Unified School District, Trustee Area 4 | Gino Kwok (Boardmember/Attorney/Parent, Incumbent) ; Melissa C. Smith (Retired Elementary Teacher) ; Tran Bao Satter (Parent)` },
"Madera": { source: "https://votemadera.com/wp-content/uploads/2026/10/cfmcfmr001_contcanddataproof.pdf", more: 2, races: `County Supervisor, District 5 | Frank Bigelow (Rancher/Businessman) ; Melanie "Mel" Barker (Small Business Owner) ; Edward "Beau" Campbell (Write-in)
Chowchilla Mayor | Waseem Ahmed (Chowchilla Businessman/Councilmember) ; Kelly Smith (Mayor, City of Chowchilla)
Madera City Council, District 1 | Rohi Zacharia
Madera City Council, District 3 | Steve Montes (Incumbent)
Madera City Council, District 5 | Alvina Miguel-Leon
Chowchilla City Council, District 1 | Dennis Haworth (Executive Director) ; Chad Middleton (Nursing Home Administrator)
Chowchilla City Council, District 2 | Josh D. Moore (Maintenance Director) ; Carlos Celedon (Write-in)
Madera County Board of Education, Area 2 | Tammy Loveland (Incumbent)
Madera County Board of Education, Area 3 | Alfred Soares Jr. (Incumbent)
Madera County Board of Education, Area 6 | Brent A. Fernandes
Chowchilla Memorial Healthcare District Director (2 seats) | Kelby Hooper (Incumbent) ; Mary Gaumnitz (Incumbent)
Madera Irrigation District, Division 1 | Dave Loquaci
Madera Irrigation District, Division 3 | Brian Davis (Incumbent)
Fresno County Board of Education, Area 1 | Kimberly Tapscott-Munson (Incumbent)
State Center CCD, Area 1 | Destiny Rodriguez (Businesswoman/Board Trustee) ; Nicholás Salinas (Business Owner/Contractor) ; Omair Javaid (Insurance Agent)
West Hills CCD, Area 2 | Salvador Raygoza Godoy (Incumbent)
Chawanakee USD, Area 1 | Elisabeth Parish (School Board Member) ; Lori Isenhart (Teacher/Case Manager)
Chawanakee USD, Area 2 | Barbara Bigelow (Incumbent)
Chawanakee USD, Area 3 | Jessie Moore (Disabled) ; Kelly Green, II
Golden Valley USD, Area 1 | Michael S. Hartley (Incumbent)
Golden Valley USD, Area 2 | Maria I. Knobloch (Incumbent)
Golden Valley USD, Area 4 | Shelley Johnson (Incumbent)
Madera USD, Area 2 | Gladys A. Diebert (Incumbent)
Madera USD, Area 4 | Joetta Fleak (Incumbent) ; John Jasper (Supervising Correctional Officer)
Madera USD, Area 5 | Lucy Salazar (Incumbent)
Madera USD, Area 7 | Analí Manzano (Finance Operations Coordinator) ; Nadeem Ahmad (Incumbent)
Yosemite USD, Area 1 | Marc Gilchrist (Incumbent)
Yosemite USD, Area 5 | Charles "Brook" Allen (Incumbent)
Chowchilla UHSD, Area 2 | Charlene Espinola (Incumbent)
Chowchilla UHSD, Area 4 | Mike Cargill (Incumbent)
Chowchilla UHSD, Area 5 | Patrick Dewall (Incumbent)
Alview-Dairyland SD, Area 1 | Tom Fry (Incumbent)
Alview-Dairyland SD, Area 2 | Kelsey Bruecker (Incumbent)
Alview-Dairyland SD, Area 4 | Reis M. Soares (Incumbent)
Bass Lake JUSD, Area 1 | Denise Cudd (Incumbent)
Bass Lake JUSD, Area 2 | Diane Hagood
Bass Lake JUSD, Area 4 | Carrie Jenkins (Bookkeeper/Photographer) ; Steven High (Incumbent)
Chowchilla ESD, Area 2 | Leslie Rogers (Incumbent)
Chowchilla ESD, Area 3 | Conrad Gaunt (Retired Teacher) ; Michael Eggert (Service Maintenance Specialist)
Chowchilla ESD, Area 4 | Kenneth N. Lasiter (Incumbent) ; Michelle Linhares (Personal Banker)` },
"Marin": { office: "https://www.marincounty.gov/departments/elections/november-3-2026-general-election", source: "https://www.marincounty.gov/departments/elections/november-3-2026-general-election/information-and-about-candidates-110326/local-candidates-ballot-110326", note: "Local candidates on the ballot, per Marin County Elections. No county supervisor contest listed on this page.", races: `Marin County Board of Education Trustee Area 3 | Cynthia Johanson Irish (Appointed Incumbent) ; Craig Stuart Adams (Realtor / Author)
Marin County Board of Education Trustee Area 5 | Marilyn Nemzer (Incumbent) ; Avery Lieberman (Dentist / Inventor / Parent)
Marin County Board of Education Trustee Area 6 | Curtis F. Robinson (Incumbent) ; James Goddard (Chief Financial Officer)
Sonoma County Board of Education Trustee Area 2 | Jonathan Lenz (Educator) ; Caitlin Quinn (Nonprofit Union President)
City of Belvedere Council | Peter Mark (Incumbent) ; Jane Cooper (Incumbent)
Town of Corte Madera Council | Eli Beckman (Councilmember / Architect) ; Pat Ravasio (Incumbent) ; David C. Bell (Environmental Engineer) ; Ava Fruin (School Board Trustee) ; Deborah E. Gallegos (Deputy Controller)
Town of Fairfax Council | Larry Bragman (Attorney) ; Susan Denise Adams (Retired Environmental Attorney) ; Matt Da Cunha (Retired Firefighter) ; Aubrey Harmon (Therapist / Parent) ; Doug Kelly (Director, Ross Valley Sanitary District) ; Cheryl Scorza (Nursing Assistant / Mother)
City of Larkspur Council | Stephanie Andre (Incumbent) ; Sarah Margulies (Larkspur Councilmember) ; Gareth Walter (Nonprofit President / Parent) ; Aaron Burnett (Policy Director / Father) ; Spencer Doyle (Technology Business Executive) ; Jeanne Friedel (Operations Manager) ; Brian H. Jaffe (Homebuilder / Energy Consultant)
City of Mill Valley Council | Stephen Burke (Incumbent) ; Max Perrey (Mill Valley Councilmember)
City of Novato Council District 2 | Rachel Farac (Incumbent) ; Mike Little (Distribution Design Engineer) ; Bob Rasmussen (Electric Incident Investigator)
City of Novato Council District 4 | Pat Eklund (Novato Councilmember) ; Luiggino Galletto (Entertainment Development Strategist) ; Chris Carpiniello (Homebuilder / Business Owner) ; Dan Christian (Pastor / Educator / Commissioner)
Town of Ross Council | Robert Herbst (Real Estate Executive) ; Jeffrey Kuhn (Ross Town Treasurer) ; Julie A McMillan (Incumbent) ; Paul J. Roesler (Business Executive)
Town of San Anselmo Council | Steve Burdo (San Anselmo Councilmember) ; Philip Chigos (Father / Businessowner) ; Will Dittmar (Nonprofit CEO)
City of San Rafael Council District 2 | Eli Hill (Incumbent)
City of San Rafael Council District 3 | Daryoush Davidi (San Rafael Businessowner) ; Robert Sandoval (Planning Commissioner / Attorney)
City of Sausalito Council | Joan Cox (Incumbent) ; Jill James Hoffman (Incumbent) ; Nastassya Saad (Consultant / Planning Commissioner) ; Adrian Brinton (Community Advocate)
Town of Tiburon Council | Kathleen Defever (Attorney / Business Owner) ; Alice Fredericks (Tiburon Town Councilmember) ; Chuck Hornbrook (Consultant) ; Jack Ryan (Tiburon Town Councilmember) ; Faris Jafar (Hedge Fund Founder)
Town of Fairfax Town Clerk | Deborah Benson (Accountant / Management Consultant) ; Bruce Ackerman (Engineer)
Town of Fairfax Town Treasurer | Talia Friedman (Appointed Incumbent)
Town of San Anselmo Town Clerk | Cecily T. Wilson (Incumbent)
Town of San Anselmo Town Treasurer | Lori J. Lopin (Chief Financial Officer)
Tamalpais Union High School District Governing Board (3 seats) | Cynthia C. Roenisch (Incumbent) ; Kevin C. Saavedra (Incumbent) ; Maria D. Sandoval (Spanish Teacher) ; Joy Scully Koo (Community Advocate / Parent) ; Brian A. Sutherland (Constitutional Lawyer / Parent) ; Valerie Wynn (Retired District Teacher) ; Leslie J. Harlander (Retired Civil Engineer)
Petaluma Joint Union High School District Trustee Area 3 | John Garcia (Physician / Medical Director) ; Laura Holmes (Parent / HR Consultant)
Miller Creek School District (3 seats) | Brad Honsberger (Incumbent) ; Megan Roberts Hutchinson (Incumbent) ; Caitlin McShane (Incumbent) ; Adam Compton (Software Engineer / Parent) ; Matt Dance (Parent / School Volunteer)
Lagunitas School District (3 seats) | Aaron Michelson (Incumbent) ; Charlotte Burger Troy (Mother) ; Ally Dukkers Wilson (Parent) ; David Cort (Retired)
Novato Unified School District Trustee Area 4 | Abbey Picus (Incumbent) ; Francis Drouillard (Registered Professional Engineer)
Reed Union School District (3 seats) | Mike Ghaffary (Appointed Incumbent) ; Shelby Pasarell Tsai (Incumbent) ; Krupa Antani (Parent / School Volunteer) ; Lina Godfrey (Nonprofit Director / Mother)
Ross School District (3 seats) | Darius Mozaffarian (Incumbent) ; Gabriella "Gabby" Solar (Parent / School Volunteer) ; Elizabeth "Beth" Sutro (Parent / School Volunteer) ; David Allen-Hughes (School Administrator / Parent) ; Brad Hill (Parent / School Volunteer)
Sausalito Marin City School District (3 seats) | Lauren J. Walters (Incumbent) ; Leshawn Holcomb (Educator / Nonprofit Director) ; Alena Maunder (Registered Nurse) ; Eduardo Vazquez (Social Worker / Parent)
Bel Marin Keys Community Services District (2 seats) | Vincent P. Lattanzio (Incumbent) ; Steven Nash (Incumbent) ; Kevin Dugan
Marin City Community Services District (3 seats) | Kevin Douglas (Incumbent) ; Angela Haynes (Incumbent) ; Eboni McKinley ; Royce McLemore ; Derek Morgan ; Capri M. Price (Behavior Technician) ; La Tanya J. Wiggins (Childcare Provider / Parent) ; Beatra Hall (Marin City Library Assistant)
Marin City Community Services District Short Term | Sarah Elizabeth Canson (Appointed Incumbent) ; Terrie Harris Green (CSD Director)
Southern Marin Fire Protection District (4 seats) | Kurt Chun (Incumbent) ; Cristine Soto Deberry (Incumbent) ; Peter Fleming (Incumbent) ; Thomas W. Perazzo (Incumbent) ; Eric Steinhofer (Energy Consultant) ; Amy Svendberg (Small Business Owner) ; Thomas Clark (Retired)
Marin Healthcare District Division 1 | Clayton Hess (Public Health Physician) ; Kendra Hoepper (Administrator / Professor / Nurse)
Marin Healthcare District Division 3 | Brian Su (Incumbent) ; Jonathan Goff (Orthopedic Surgeon)
Bolinas Community Public Utility District (3 seats) | Andrew Alexander Green (Incumbent) ; Grace Godino (Incumbent) ; Mickey Murch (Farmstand Farmer) ; Nathan Siedman (School Board Trustee)
Strawberry Recreation District (3 seats) | Sohrab Saghezchi (Incumbent) ; Peter Teese (Incumbent) ; Sarah G. Waterfield (Incumbent) ; David T. Morgenthaler (Father / Community Advocate)
Strawberry Recreation District Short Term | Doug Twillman (Appointed Incumbent) ; Aliza Hawkins (Businesswoman / Mother)
Richardson Bay Sanitary District (3 seats) | Mark Fitzgerald (Incumbent) ; Peter McIntosh (Incumbent) ; Patrick Walravens (Incumbent) ; John Turnacliff (Equipment Financing Executive)
North Marin Water District Division 5 | Marc Hunter Lewis (Community Policy Advocate) ; Laurie L. Williams (Principal Planner)` },
"Mariposa": { source: "https://www.mariposagazette.com/articles/election-officials-all-set-to-go/", sourceLabel: "Mariposa Gazette", official: false, more: 0, note: "Per the Mariposa Gazette (Oct. 29, 2026), Supervisor District 1 is the only contested local race; the judge, hospital and other board seats were unopposed and do not appear on the ballot. Incumbent Rosemarie Smallcombe did not seek reelection.", races: `Mariposa County Supervisor, District 1 | Lisa Edelheit ; Stan Bissmeyer` },
"Mendocino": { office: "https://www.mendocinocounty.gov/All-Departments/Assessor-County-Clerk-Recorder-Elections/Elections", source: "https://www.mendocinocounty.gov/files/assets/public/v/1/acre/elections/candidate-list-nov-3-2026-to-election.pdf", note: "Local candidate list (contests going to election). Ballot measures omitted.", races: `Supervisor, 3rd District | Buffey Wright Bourassa (Program Manager) ; Eric Hart (Nonprofit/Business Advisor)
City of Fort Bragg Council (3 seats) | Jason Godeke (Incumbent) ; Marcia Rafanan (Incumbent) ; Tess Albin-Smith (Incumbent) ; Mary Rose Kaczorowski (Journalist/Artist) ; Scott J. Mayberry (Task Force Commander) ; Levi W. Cooke (College Student) ; Mary Ann Schmidt (Retired Teacher) ; Richard Ulveling (Business Owner)
City of Point Arena Council (2 seats) | Barbara Burkey (Incumbent) ; Anna Dobbins ; Joshua Karlin Resnick (City Planner)
City of Ukiah Council (3 seats) | Susan Sher (Ukiah City Councilmember) ; Juan V. Orozco (Incumbent) ; Mari Rodin (Incumbent) ; Sean K. White (Water Resources Manager) ; Robert Bazzani (Small Business Owner) ; Mia L. Uribe (Retail Associate) ; John Strangio (Business Owner) ; Matt Froneberger (Chief Plant Operator)
City of Willits Council (2 seats) | Bruce Burton ; Larry Stranske ; Robin Leler (Teacher) ; Sherrie Ebyam (Retired Finance Director)
Mendocino County Board of Education, Trustee Area 1 | Marilyn Puget (Incumbent) ; Craig Perry (Accountant)
Ukiah Unified School District, Trustee Area 1 | Beatriz "Bea" Arkin (Incumbent) ; Gabriel Baca Meza (Caregiver)
Willits Unified School District (3 seats) | Jeanne King (Incumbent) ; Paula Nunez (Incumbent) ; Jennifer M. Sookne ; Mason Neil Rescina (Instructional Aide) ; Nicole Karkar (Business Owner)
Potter Valley Irrigation District, Division 4 (short term) | Steven Giuntini (Appointed Incumbent) ; Jarred Hildebrand (Rancher / Vineyard Manager)` },
"Merced": { source: "https://ballotpedia.org/Merced_County,_California,_elections,_2026", sourceLabel: "Ballotpedia", official: false, more: 0, note: "Ballotpedia did not mark incumbents. Merced County Elections results page was not found in search.", races: `Merced County Superintendent of Schools | Ana Boyenga ; Richard Lopez
Merced County Board of Education, Area 1 | Peg Larson ; John Magneson
Merced County Board of Education, Area 2 | Guadalupe M. Gonzalez ; Ryan Richard Heller
Merced County Board of Education, Area 5 | Geneva Marie Brett ; Jesse D. Perez
Merced City Council, District 2 | Felipe Rojas-Flores ; Yang Pao Thao
Merced City Council, District 4 | Shane Smith
Merced City Council, District 6 | John G. Bliss Jr. ; Fue Xiong ; Yader Zeledon
Atwater Mayor | Roberto Montes-Yepez ; Mike Nelson
Atwater City Council, District 3 | Shawn Conour
Atwater City Council, District 4 | Adam R. Conour
Los Banos Mayor | Michael S. Amabile
Los Banos City Council, District 2 | Refugio Morales Llamas
Los Banos City Council, District 3 | Marcus Chavez ; Erasmo Viveros
Los Banos City Clerk | Lucy Mallonee
Los Banos City Treasurer | Lucy Lawrence
Livingston Mayor | Jason E. Roth ; Japjeet Singh Uppal
Livingston City Council, At-large (2 seats, term ending 2030) | Terika DeGraw ; Mohinder Kanda ; Gurpal S. Samra ; Parwinder Singh Uppal
Livingston City Council, At-large (special, term ending 2028) | Robert S. Wallis
Gustine Mayor | Patrick Nagy
Gustine City Council, At-large (2 seats) | Rich Ford ; Sherri Marsigli
Merced Community College District, Trustee Area 4 | Mary Camper ; Rich Randall
Merced Community College District, Trustee Area 5 | Joe G. Gutierrez ; Sarai Jimenez-Robertson
Merced Community College District, Trustee Area 7 | Bob Geyer ; John Pedrozo
Yosemite Community College District, Trustee Area 1 | Don Davis ; William Andrew Dunn
Yosemite Community College District, Trustee Area 2 | Debra Hendricks ; David Rico
Yosemite Community College District, Trustee Area 4 | Jenny Nicolau ; Ryan Segoviano
Atwater Elementary School District, Area 1 | Mary Ellen Arana ; Barbara A. Dutra
Delhi Unified School District, At-large (4 seats) | Francisca Briones ; Ismael S. Macias Jr. ; Edna Desiree Rodriguez Reyna ; Hayde Berenice Sanchez-Lozano ; Alex Misty Toth ; Claudia Aispuro Vargas ; Mary E. Worthington
Dos Palos-Oro Loma Joint Unified School District, Trustee Area 5 | David Langley ; Moy Meraz
El Nido Elementary School District, At-large (3 seats) | Robert Borba ; Connor Erickson ; Barbara Jean Greninger ; Liliana Rojas
Gustine Unified School District, Area 1 | Evelin Gimlett ; Gary Silva
Hilmar Unified School District, Trustee Area 1 | Camy Honore ; Talena Perry ; Erika S. Tremble
Hilmar Unified School District, Trustee Area 2 (2 seats) | Marco Alvares ; Rob Machado ; Kelly Vincent
Le Grand Union Elementary School District, Trustee Area 5 | Jacqueline Aguilar ; Freddie R. Chavez
Le Grand Union High School District, At-large (2 seats) | Monica Avila Iniguez ; Aide Marchini ; Amanda Zaragoza
Livingston Union School District, Area 1 | Margarita A. Aguilar ; Rigo Espinoza
Livingston Union School District, Area 4 | Johnny Guillen ; Yolanda Pulido-Correia
Los Banos Unified School District, Trustee Area 7 | Myriam J. Gonzalez ; Dayna Valadao
McSwain Union Elementary School District, At-large (3 seats) | Amy Atwal ; Cindy Bell ; Brock Pisacco ; Scott Roduner
Merced River School District, At-large (3 seats) | Liz Reyes Johnston ; Babette Pareira ; Jenni Reel ; Stephanie Sexauer ; Holly Tucker
Turlock Unified School District, Trustee Area 4 | Jayden Betbabanta ; Mary Jackson
Weaver Union School District, Area 4 | Jesse F. Ornelas ; Louis Smith` },
"Modoc": { source: "https://votes.decisiondeskhq.com/elections/2026-11-03/california/modoc", sourceLabel: "Decision Desk HQ, Modoc County results", official: false, more: 0, note: "Full candidate names for Modoc County's November 3, 2026 local contests could not be found. Decision Desk HQ lists two school-board contests (Lassen Community College District Trustee Area 1 and Fall River Joint Unified) but shows candidates only by initials, and the Modoc County Record's election coverage is paywalled. City of Alturas and county offices were on the June 2026 primary ballot.", races: `` },
"Mono": { source: "https://ballotpedia.org/Mono_County,_California,_elections,_2026", sourceLabel: "Ballotpedia", official: false, more: 0, note: "Ballotpedia lists only these three local contests. The county candidates guide (pre-filing) lists other offices, but no November 2026 county candidate list or results report could be found, so other contests may be missing.", races: `Mono County Board of Education, Trustee Area 3 (2 seats) | Lara Kaylor ; Drea Perry ; Dave Titus
Southern Mono Healthcare District (2 seats) | Sophie Bidet ; Matthew Hall ; Joanne Hunt ; Yuri Parisky ; Daniel Ranson
Mammoth Lakes Town Council (3 seats) | Mark Barrow ; Danielle Bauman ; Jason Elwell ; Lakota Mikulicich ; Tarek Nuttall ; Cory Rice ; Steve Shatkin ; Stacey Slichta` },
"Monterey": { source: "https://kingcityrustler.com/general-election-2026-south-monterey-county-voters-decide-local-races-measures/", sourceLabel: "King City Rustler (South County races), plus KSBW and Monterey County Weekly", official: false, more: 5, note: "Combined from King City Rustler (South Monterey County cities, schools, Hartnell), KSBW mayoral-races results article (Salinas), and Monterey County Weekly (Seaside mayor, Pacific Grove, Marina mayor). Salinas council district numbers not given by KSBW. Missing: Monterey city, Carmel-by-the-Sea and Soledad mayor races and Peninsula school/special districts. County official candidate list and results pages could not be fetched.", races: `Salinas Mayor | Dennis Donohue (Incumbent) ; Hezekiah Gonzalez ; Daniel Muñoz ; Peter Szalai
Salinas City Council (seat 1 as listed by KSBW) | Irma Lopez ; Andrew Sandoval (Incumbent)
Salinas City Council (seat 2 as listed by KSBW) | Margarete D'Arrigo (Incumbent) ; Tony Barrera (Incumbent)
Seaside Mayor | Ian Oglesby (Incumbent) ; Alex Miller
Pacific Grove Mayor | Nick Smith (Incumbent) ; Luke Coletti
Pacific Grove City Council, At-Large | Lori McDonnell (Incumbent) ; James Ogle
Pacific Grove City Council, District 1 | Cynthia Garfield (Incumbent) ; Kevin Hanley
Pacific Grove City Council, District 3 | Tara Leweling ; Susan Goldbeck ; Andrew Kubica
Pacific Grove City Council, District 5 | Chris Thomas
Gonzales Mayor | Elizabeth Silva ; Andrew Castillo ; Henry Laizure McDowell
Gonzales City Council, District 1 | Delia Gutierrez ; Maria Orozco
Gonzales City Council, District 3 | Adrian Paco
Gonzales City Council, District 4 (two-year term) | Constance "Connie" Arellano ; Henry Martinez Sr.
Greenfield Mayor | Robert "Bob" White
Greenfield City Council, District 1 | Belen Garcia
Greenfield City Council, District 3 | David H. Godoy ; Rachel M. Ortiz
King City City Council, District 1 | Jonas Lalehzadeh ; Oscar Avalos (write-in)
King City City Council, District 2 | Mike LeBarre
Soledad City Council, District 2 | Eugene Ivey ; Don J. Bolin
Hartnell College, Trustee Area 6 | Sofia Ramirez ; Rosalie C. Sanchez
Hartnell College, Trustee Area 7 | Nancy Reyes ; John Huerta Jr.
South Monterey County Joint Union High School District | Sonia Valerio-Quiroz ; Leslie Girard ; Miguel R. Lomeli ; Paul Dake
King City Union School District | Yesenia Zavala ; Susan E. King ; Monique D. Ross ; Sonia Valerio-Quiroz ; Franky Lopez Jr.
Proposed King City Joint Unified School District | Linda Benway ; David Gaboni ; Leslie Girard ; Susan E. King ; Yesenia Zavala ; Mindy Hunt ; Sonia Valerio-Quiroz ; Monique D. Ross ; Miguel Lomeli ; Franky Lopez Jr.
Greenfield Union School District, Area 1 | Josefina Silva ; David Kong
Greenfield Union School District, Area 2 | Lucila Ayala ; Juergen B. Smith
Greenfield Union School District, Area 3 | Denise Jaime ; Gabriela Mora
Proposed Greenfield Unified School District | Josefina Silva ; Sonia Heredia ; Lorena Chavez ; Juergen B. Smith ; Paul Dake ; Denise Jaime ; Lucila Ayala ; David Kong ; Gabriela Mora ; Jose Madrid
Gonzales Unified School District, Area 2 | Erin Askew ; Marvelia Valdez ; Joe Sanchez
Gonzales Unified School District, Area 3 | Maria D. Cuevas ; Gerardo Villegas
Gonzales Unified School District, Area 4 | Abraham Flores Avila ; Rubycela Valdez
San Ardo Union Elementary School District | Tiffini Moore ; Nayeli Camacho ; J. Felix Sanchez Jr. ; Kaeda K. Barrios
San Lucas Union Elementary School District (two-year term) | Esmeralda Wittmann ; Nereida Marisol Gonzalez` },
"Napa": { source: "https://www.kqed.org/elections/results/napa", sourceLabel: "KQED election results, Napa County", official: false, more: 0, note: "KQED results page; no county-office or superior court contests listed; no incumbent designations given.", races: `American Canyon City Council | Sindy Biederman ; David Oro ; Robert Cole
Napa City Council, District 1 | Christopher Denatale
Napa City Council, District 3 | Mary Luros ; Jim Hinton
St. Helena Mayor | Bonnie Schoch ; Patrick Kenealy
St. Helena City Council | Daniel Hale ; Joshua Parke ; Scott Diaz
Yountville Mayor | Joe Tagliaboschi ; Marjorie Mohler
Yountville Town Council | Hillery Bolt Trippe ; Robin McKee ; Jill Turner
Napa Valley College, Trustee Area 2 | Jeff Dodd ; Heriverto Ruiz
Napa Valley College, Trustee Area 3 | Emily Pastula ; Elizabeth L Goff ; Karina Servente
Napa Valley College, Trustee Area 4 | William "Kyle" Iverson ; Cindy Johnson
Napa Valley Unified School District, Trustee Area 1 | Robin Jankiewicz ; Matthew McMann
Napa Valley Unified School District, Trustee Area 6 | Elba Gonzalez-Mares ; Tyrone Navarro
Napa Valley Unified School District, Trustee Area 7 | David Hildebrandt ; Jason M. Dooley ; John Houser
Calistoga Joint Unified School District | Laurel Rios ; Irene Pena ; Cecilia Ramirez` },
"Nevada": { source: "https://www.nevadacountyca.gov/4283/November-3-2026-Local-Contests-on-the-Ba", sourceLabel: "Nevada County Elections, November 3 2026 local contests on the ballot", official: true, more: 0, note: "County list dated 8/13/2026. No county supervisor or Nevada City council contests appear on it.", races: `Grass Valley City Council (2 seats) | Scott Beesley (Financial Planner) ; Paul Wright (Special Equipment Operator) ; Bob Branstrom (Retired Research Analyst) ; Edward Peevey (Retired Detention Officer)
Truckee Town Council (3 seats) | Anna Klovstad (Incumbent) ; Jason Toups (Truckee Planning Commissioner) ; David Polivy (Incumbent)
Nevada Joint Union High School District, Trustee Area 1 | Olivia Pritchett (Incumbent) ; Nina Kopp (Operation Manager/Mother)
Nevada Joint Union High School District, Trustee Area 5 | Tim Giroux (Businessman/Father) ; Keith Allen (Information Security Lead)
Grass Valley School District (3 seats) | Gail Begany (Office Manager) ; Heather Leonard (Realtor/Business Owner) ; Tara Marino (Incumbent) ; Mike Dent (Retired Public Administrator) ; Emily Gallup (School-based Therapist)
Tahoe Truckee Unified School District, Trustee Area 1 | Craig Shaffer (Father/Business Owner) ; Patrick Mooney (Incumbent)
Sierra Joint Community College District, Trustee Area 2 | Laura Abbey Brown (Education Foundation Consultant) ; Judy Gilmore (Small Business Owner)
Chicago Park School District, Full Term (2 seats) | Michael Dunham (Incumbent) ; Ashley Neumann (Sales Representative) ; Cynthia McCoy (Incumbent)
Penn Valley Union Elementary School District (3 seats) | Lisa Krason (Educator) ; Sharon Loucks (Incumbent) ; Stacy Luke (Operations Management) ; Jonathan Pitts (Battalion Chief) ; Jennifer Jargick (Mother)
Pleasant Ridge Union School District (3 seats) | Diane Getchell (Retired Public Schoolteacher) ; Skyler Corcoran (Appointed Incumbent) ; Kalea Friant (Mother) ; Jason Erman (Chef) ; Peggy Fava (Incumbent) ; Kelly McKinley (Incumbent)
Higgins Fire Protection District (2 seats) | Bruce Jones (Incumbent) ; Chuck Suszko (Incumbent) ; Doug Hitchcock (Security Officer)
Penn Valley Fire Protection District (2 seats) | Greta Schimmel (Community Volunteer) ; Doug Wittler (Firefighter Association President) ; Bruce Stephenson (Incumbent) ; Forrest Hurd (Appointed Incumbent) ; Rob Tribble (Retired Glass Blower)
Truckee Fire Protection District (3 seats) | Nathan Preston Golden (Principal Strategist) ; Laura Brown (Retired Battalion Chief) ; Michael Witherspoon (Renewable Energy Consultant) ; Roger Rintala (Truckee Community Advocate) ; Joey McThorn (Retired Firefighter Paramedic)
Tahoe Forest Hospital District (3 seats) | Dale Chamblin (Tahoe Forest Hospital District Director) ; Michael McGarry (Incumbent) ; Johanna Koch (Physician) ; Mary Brown (Director, Tahoe Forest Hospital District) ; Margaret "Meg" Rab Urie (Small Business Owner)
Truckee Donner Public Utility District (2 seats) | Christa Finn (Incumbent) ; Chris Hawkins (Mechanical Engineer) ; Tony Laliotis (Incumbent)
Truckee Donner Recreation and Park District (3 seats) | Katie Hawkins (Policy Manager) ; Debbie Collette (Director of Operations) ; Danny Peltz (Retired Business Executive) ; Amanda Conk (Recreation Parks Manager) ; Eric Wicks (Small Business Owner) ; Siobhan Smart (Small Business Owner)
Nevada Irrigation District, Division 1 | Terence K. McAteer (Educator) ; Jesse White (Commercial Pilot)
Nevada Irrigation District, Division 2 | Chris Bierwagen (Incumbent) ; James Smith (Cattle Rancher)` },
"Orange": { office: "https://ocvote.gov", source: "https://ocvote.gov/fileadmin/user_upload/data/candlog/GEN2026/candlog.pdf", more: 95, note: "OC Vote candidate proof list (qualified candidates) printed 8/28/2026 for the Nov 3, 2026 General Election. Contest list: https://ocvote.gov/elections/contests-qualified-for-the-ballot-for-the-2026-general-election. Santa Ana, Orange, Tustin and Westminster city candidates not captured.", races: `Supervisor, 4th District | Connor Traut (Mayor/Business Owner) ; Tim Shaw (Orange County Board of Education Trustee)
Supervisor, 5th District | Katrina Foley (Orange County Supervisor/Businessowner, Incumbent) ; Diane Dixon (California State Assemblywoman)
Mayor, City of Anaheim | Ashleigh Aitken (Mayor of Anaheim, Incumbent) ; Imran Sharief (Doctor/Businessman) ; Alfredo Rodriguez (General Manager)
Anaheim City Council, District 2 | Carlos A. Leon (Anaheim City Councilmember, Incumbent)
Anaheim City Council, District 3 | Natalie Rubalcava (Anaheim City Councilmember, Incumbent) ; Elia Renteria-Garcia (Nonprofit Development Director)
Anaheim City Council, District 6 | Natalie Meeks (Anaheim City Council Member, District 6, Incumbent)
Mayor, City of Irvine | Larry Agran (Mayor of Irvine, Incumbent) ; Maksim V Egorov (Software Engineer/Businessowner)
Irvine City Council, District 1 | Melinda Liu (City of Irvine Councilmember/Attorney, Incumbent) ; Sukhee Kang (Small Businessman/Educator) ; John Park (City of Irvine Commissioner/Businessowner)
Irvine City Council, District 5 | Betty Martinez Franco (Councilmember/Businessowner, Incumbent) ; Anthony Kuo (City of Irvine Commissioner) ; Steven Alves (Small Businessowner/Dad) ; Byron Salvatierra (Cybersecurity Manager/Father) ; Julie Glossbrenner (Housing Specialist)
Irvine City Council, District 6 | Scotty Hong (City of Irvine Sustainability Commissioner) ; Kathleen Treseder (Councilmember, City of Irvine/Educator)
Huntington Beach City Council (4 seats) | Andrew Gruel (Appointed City Councilmember, Incumbent) ; Casey McKeon (Mayor of Huntington Beach/Businessowner, Incumbent) ; Pat Burns (Retired Policeman/Councilmember, Incumbent) ; Amory Hanson (Historic Resources Boardman) ; Taryn Taddeo Palumbo (Nonprofit Executive/Parent) ; Roz Price (Operations Manager/Commissioner) ; Ben Davis (Civil Rights Attorney) ; Erin Spivey (Retired Librarian) ; Brian Burley (Trustee, Huntington Beach City School District) ; Brenda Glim (Business Woman) ; Brian Thienes (Small Business Owner)
Huntington Beach City Attorney | Mike Vigliotta (Huntington Beach City Attorney, Incumbent)
Mayor, City of Garden Grove | Stephanie Klopfenstein (Garden Grove Mayor/Mom, Incumbent) ; Thu-Ha Nguyen (Cancer Scientist/Teacher)
Garden Grove City Council, District 1 | George S Brietigam III (Incumbent) ; William Zylla (Retired Emergency Technician) ; Long Nguyen (Urgent Care Doctor) ; Roger Flanders (Court Investigator)
Garden Grove City Council, District 3 | Cindy Ngoc Tran (Garden Grove Councilwoman/Engineer, Incumbent) ; Amanda Nguyen (Senior Paralegal) ; Thomas Quoc Thai Nguyen (Media Businessman)
Garden Grove City Council, District 4 | Joe DoVinh (Garden Grove Council Member, Incumbent) ; Hieu Nguyen (Social Worker/Businessman) ; Patrick Phat Bui (Businessowner/Nonprofit Chairman) ; Amanda Mohr (Student/Astrophysicist)
Mayor, City of Costa Mesa | Mike Buley (Councilmember/Attorney/Parent) ; Loren Gameros (Instructor/Councilmember)
Costa Mesa City Council, District 3 | Cara Stewart (Businessowner/Startup Adviser) ; Daniel Morgan (Business Owner/Parent)
Costa Mesa City Council, District 4 | Angely Andrade Vallarta (Nonprofit Director) ; Fisher Derderian (Business Owner/Parent)
Costa Mesa City Council, District 5 | Steve Smith (Technology Consultant) ; Kelly Brown (Communications Director/Educator)
Fullerton City Council, District 3 | Shana Charles (City of Fullerton Councilmember/Professor, Incumbent) ; Daniel Kim (Fullerton Commissioner/Businessman)
Fullerton City Council, District 5 | Oscar Valadez (Fullerton Commissioner/Businessowner) ; David Fischbein (Quality Assurance Inspector) ; Jozef Maldonado (Chemist)
Laguna Beach City Council | Alex Rounaghi (Laguna Beach City Councilmember, Incumbent) ; Sue Kempf (Laguna Beach City Councilmember, Incumbent) ; Mark Orgill (City Council Member, Laguna Beach, Incumbent) ; Ashley Cintas (Local Business Owner) ; Laura Parisi (City Treasurer/CPA) ; Nick Aronoff (Small Business Owner) ; Edward Bayuk (Retired Business Entrepreneur) ; Joy Berry (Small Business Owner) ; Karen Martin (Urban Planning Entrepreneur)
Brea City Council | Cecilia Hupp (Councilmember/Business Owner, Incumbent) ; Steven C. Vargas (Councilman/Business Owner, Incumbent) ; Blair Stewart (Retired Firefighter/Councilman, Incumbent) ; Andrew Herrera (Consumer Relations Manager) ; Blake Perez (Public Affairs Manager)
Buena Park City Council, District 2 | Carlos Franco (Buena Park Councilmember/Businessowner, Incumbent) ; Yong "Chuy" Choi (Construction Businessowner)
Buena Park City Council, District 5 | Sharena Walker (Director of Marketing) ; Brandon Schooner (City of Buena Park Commissioner)
Cypress City Council, District 1 | David Burke (Cypress City Councilmember) ; Anne Hertz Mallari (Non-Profit CEO)
Cypress City Council, District 2 | Bonnie Peat (Council Member) ; Helen Le (Community Volunteer)
Cypress City Council, District 5 | Randy Harper (Emergency Manager/Firefighter) ; Rachel Strong Carnahan (Appointed Council Member)
Aliso Viejo City Council, District 2 | Max Duncan (Mayor of The City of Aliso Viejo) ; Steven Von Der Porten (Father/Aerospace Engineer)
North Orange County CCD, Trustee Area 1 | Barbara Dunsheath (Trustee, N. Orange County CCD Area 1, Incumbent) ; Rama R. Maline (State Prosecutor/Professor)
North Orange County CCD, Trustee Area 3 | Larry Andre (Business Owner) ; Chloe Serrano (Education Policy Advisor) ; Paul Gonzales (Staff Specialist/Businessman)
North Orange County CCD, Trustee Area 6 | Paulette Chaffee (Educator/Nonprofit Boardmember) ; Jesus Silva (Teacher/Business Owner) ; Jeffrey P. Brown (NOCCCD Boardmember/Engineer, Incumbent) ; Zonya Townsend (Educator/Parent/Nurse)
Coast CCD, Trustee Area 1 | Joe Kalmick (City of Seal Beach City Councilmember) ; Ashton Kauwe (Office Administrator) ; Austin J. Edsell (Educator/Finance Commissioner)
Coast CCD, Trustee Area 3, Short Term | Kim Carr (Appointed Trustee, Incumbent) ; James Cameron (Businessman/Recording Artist) ; Conrad Mazeika (Nonprofit Executive)
Coast CCD, Trustee Area 5 | Xerxez Megino Calilung (Dentist) ; Elizabeth "Liz" Dorn Parker (Governing Board Member, Area 5, Incumbent)
Rancho Santiago CCD, Trustee Area 2 | John R. Hanna (Governing Board Member, Area 2, Incumbent) ; Steve Rocco
Rancho Santiago CCD, Trustee Area 4 | Beatriz Mendoza (Parent/Businesswoman) ; Daisy Tong (Governing Board Member, Area 4, Incumbent)
South Orange County CCD, Trustee Area 4 | Gila Jones (Board Member, Capistrano USD) ; John Black (Military Officer/Educator) ; Narges Rakin (College Dean/Educator) ; Karima Feldhus (College Administrator/Educator)
Santa Ana USD, Trustee Area 4 | Katelyn Brazer Aceves (Governing Board Member, Incumbent) ; Sylvia Iglesias (Parent/Teacher/Educator)
Santa Ana USD, Trustee Area 5 | Hector Bustos (Governing Board Member, Incumbent) ; Alejandra Rodriguez (Mother)
Irvine USD, Trustee Area 2 | Katie McEwen (Governing Board Member, Incumbent) ; Ron Scolesdang (Businessowner/Youth Coach)
Irvine USD, Trustee Area 4 | Jeff Kim (Governing Board Member, Incumbent) ; Jane Wood (Teacher/Businesswoman)
Garden Grove USD, Trustee Area 2 | Charlene Cuellar (Community Volunteer) ; Lan Quoc Nguyen (Governing Board Member, Area 2, Incumbent)
Garden Grove USD, Trustee Area 4 | Tracy La (Nonprofit Director) ; John Giang Nguyen (Small Businessowner/Parent) ; Quan Vuong (Attorney/Educational Coach)
Capistrano USD, Trustee Area 4 | Melissa Caldwell (Parent/Businesswoman) ; Marco Carralero (Parent/Orange County Businessowner)` },
"Placer": { source: "https://www.placercountyelections.gov/Uploads/documents/11032026/can_watch/can_watch05.pdf", more: 2, note: "This is an early candidate-filing report (July 17, 2026), before the filing period closed. Candidates marked (NQ) had not yet qualified; check the county's final list.", races: `Placer County Board of Education TA 1 | Virginia Sue Debey (NQ) ; Sergey Terebkov (NQ) ; Nora Parella (NQ)
City of Auburn Council | Bridget Powers (NQ) ; Philip Michael Lamoreaux (NQ) ; Kelley Davis (NQ)
Town of Loomis Council | David Ring (NQ) ; Amanda Cortez (NQ) ; Stephanie Youngblood (NQ) ; Randy Green (NQ)
City of Rocklin Council | Walter Moore (NQ)
City of Lincoln Council District 1 | Christine Colvin Treshchuk (NQ) ; Holly Andreatta (NQ)
City of Lincoln Council District 2 | Spencer Short (NQ) ; Benjamin F. Brown (NQ)
City of Roseville Council District 2 | Anne Carpenter (NQ) ; David Nelson (NQ) ; Jason J. Daniel (NQ)
City of Roseville Council District 4 | Sergey Terebkov (NQ)
Los Rios CCD TA 1 | Devon Graves (NQ)
Sierra Joint CCD TA 2 | Laura Abbey Brown (NQ)
Sierra Joint CCD TA 5 | Cari Dawson Bartley
Western Placer USD TA 1 | Ankhesenamun Marioni (NQ)
Western Placer USD TA 2 | Marjorie Proffitt ; Laura Cox (NQ)
Placer Union HSD TA 2 | Carrie Featherston (NQ) ; Kim Barry (NQ)
Placer Union HSD TA 3 | Jessica Spaid (NQ)
Placer Union HSD TA 4 | Emerson Lake (NQ) ; David Lawrenson (NQ)
Roseville JUHSD TA 2 | Pete Constant ; Jeresia Ewell (NQ)
Roseville JUHSD TA 4 | Jeff Roberts
Ackerman Charter District | Michael Belles (NQ)
Auburn USD | Jesse Petrilla (NQ) ; Elizabeth Stefani (NQ) ; Jayson Wedge (NQ)
Dry Creek JESD TA 1 | Ryan Haynes (NQ)
Dry Creek JESD TA 5 | Tracy Balcom (NQ)
Eureka USD | Matthew Dahlstrom (NQ)
Loomis USD TA 4 | Mendi Chadwick (NQ)
Loomis USD TA 5 | Susan D. Wright (NQ)
Roseville City SD TA 2 | Derek Pell (NQ)
Roseville City SD TA 4 | Wendy Biel
Christian Valley Park CSD | Gregory Paul Bala (NQ) ; Diane-Louise Alessi (NQ)
Alta Fire Protection District | John Prentice
Foresthill Fire PD | John Michelini (NQ)
Penryn Fire PD | Danielle Hardesty
South Placer Fire PD 1 | Chris Gibson (NQ)
Tahoe Forest Hospital District | Dale Chamblin (NQ) ; Mary Brown (NQ)
Nevada Irrigation District Div 4 | Earl Stephens (NQ) ; Aaron Campbell (NQ)
Auburn Area Recreation & Park District | Sue Ann Ingle
South Placer MUD Ward 2 | William Dickinson
Foresthill PUD | Dan Andries
Truckee Donner PUD | Tony Laliotis` },
"Plumas": { source: "https://plumassun.org/2026/11/05/plumas-county-election-results/", sourceLabel: "Plumas Sun, Plumas County election results (Nov. 5, 2026)", official: false, more: 0, note: "No contested local races appear to have been on Plumas County's November 3, 2026 ballot. Decision Desk HQ's Plumas results list no county, city, school or district contests, and the Plumas Sun's Nov. 5, 2026 results article covers only state and federal races and propositions. Seats with too few candidates are typically filled by appointment instead.", races: `` },
"Riverside": { office: "https://voteinfo.net", source: "https://voteinfo.net/sites/g/files/aldnop371/files/2026-08/Candidate%20list%2008132026%20English%20web.pdf", more: 40, note: "Registrar of Voters contest/candidate proof list printed 8/13/2026 (preliminary; may not reflect final certification). This county list showed no county office or city contests (cities such as Riverside, Moreno Valley and Corona handle candidate filing through their city clerks), so only school, college and special district contests are listed.", races: `Riverside Community College District, Trustee Area 2 | Virginia Blumenthal (Incumbent)
Riverside Community College District, Trustee Area 4 | Jose J. Alcala (Incumbent)
Riverside Community College District, Trustee Area 5 | Keri A. Then (Board Member, Incumbent)
Mt. San Jacinto Community College District, Trustee Area 3 | Sergei Vinkov (Legal Document Assistant) ; Robert Douglas (Director Board Member) ; Vicki Carpenter (Board Member Trustee, Incumbent)
Mt. San Jacinto Community College District, Trustee Area 4 | Jhalister Corona (Incumbent)
Desert Community College District, Trustee Area 1 | Ruben Perez (College Trustee, Incumbent)
Desert Community College District, Trustee Area 4 | Stone James (Educator/Development Director)
Riverside Unified School District, Trustee Area 1 | Noemi Hernandez Alexander (RUSD Governing Board Member, Incumbent) ; Jinane Annous (Retired Superintendent / Professor) ; Duffy Atkinson (Retired Businessman / Parent)
Corona-Norco Unified School District, Trustee Area 2 | Ramon E. Aguilar (Public School Administrator) ; Christopher Raahauge (Incumbent)
Corona-Norco Unified School District, Trustee Area 4 | Stacy Azevedo Nicola (Incumbent)
Moreno Valley Unified School District, Trustee Area 1 | Sammie A. Luna (School Board Member, Incumbent)
Moreno Valley Unified School District, Trustee Area 3 | Justin Jackson (School Board Member) ; Martha Ruiz (Business Owner) ; Jennifer Grisham (Community Volunteer/Realtor)
Moreno Valley Unified School District, Trustee Area 4 | Ed Robillard (Educator/College Trustee) ; Maria Lozano (Career Development Facilitator) ; Kristina Horta (Special Education Advocate) ; Brandy Clark (President, MVUSD TA4)
Temecula Valley Unified School District, Trustee Area 2 | Emil Roger Barham (Governing Board Member Temecula Valley Unified School District, Trustee Area 2, Incumbent) ; Brian Emmert (Husband / Father / Businessman)
Temecula Valley Unified School District, Trustee Area 3 | Daryl Wayne Drinkwater ; Karen Poznanski (Teacher / Doctoral Candidate) ; Jennifer Lynn Wiersma (Incumbent) ; Ronda Bowen (Mother)
Temecula Valley Unified School District, Trustee Area 4 | David Sola (STEM Education Director) ; Joseph Komrosky (School Board Trustee, Incumbent)
Murrieta Valley Unified School District, Trustee Area 1 | Jeremy Murphy (Father/Teacher/Coach) ; Nick Pardue (Board Trustee) ; Guia M. Blaske (Retired Teacher)
Murrieta Valley Unified School District, Trustee Area 2 | Nancy Young (Incumbent) ; Courtney Thouvenell (Finance Professional)
Jurupa Unified School District, Trustee Area 1 | Pamela Blynn (Appointed Incumbent) ; Turhan Davis (Strategic Consultant)
Jurupa Unified School District, Trustee Area 3 | Francisco A. Cueto (School Board Member, Incumbent) ; Emmanuel L Suarez (Business Owner) ; Lissette Silva
Jurupa Unified School District, Trustee Area 5 | Chris Barajas (Councilmember/Software Engineer) ; Lorena Lopez (Educator/Children's Advocate)
Alvord Unified School District, Trustee Area 4 | Norma O. Berrellez (Incumbent) ; Jamie Walden (Parent)
Hemet Unified School District, Trustee Area 5 | Erin Wolbeck (Parent/Public Servant) ; Kenneth William Prado (Governing Board Trustee, Incumbent)
Hemet Unified School District, Trustee Area 7 | Robert Cardenas (Retired Executive) ; Jeremy Parsons (Incumbent)
Beaumont Unified School District, Trustee Area 2 | Jeff Brown (Technology Manager/Parent, Incumbent) ; Gabriela J. Romero ; Deidre Chatigny (Assistant General Manager)
Beaumont Unified School District, Trustee Area 3 | Sonia Colchado (Parent/Educator) ; Kelsey Lara Wood (Parent)
Beaumont Unified School District, Trustee Area 4 | Melissa Williamson (Incumbent) ; Megan Garcia (Parent/Business Owner)
Coachella Valley Unified School District, Trustee Area 1 | Loretta Perez (Parent) ; Norma Flores Rivera (Parent) ; Valerie Garcia (Incumbent) ; Rafael Medina (Real Estate Agent)
Desert Sands Unified School District, Trustee Area 2 | Gail Troncoso (Retired Teacher/Administrator)
Desert Sands Unified School District, Trustee Area 5 | Michael "Coach" Duran (Incumbent)
Lake Elsinore Unified School District, Trustee Area 3 | Jimmy Flores ; Heidi Dodd (Businesswoman/Board Trustee)
Val Verde Unified School District, Trustee Area 4 | Daniel Aquino (Incumbent) ; Juan G. Lemus
Val Verde Unified School District, Trustee Area 5 | Deanna Avila (Parent / Businesswoman) ; Erika L Zamora (School Board Trustee, Incumbent) ; Teddy Collins (Peer Support Specialist)
Perris Union High School District, Trustee Area 1 | Steve Campos (Governing Board Member, Incumbent) ; Kevin Johansen (Special Education Teacher)
Menifee Union School District, Trustee Area 3 | Dennis Regus (Education Administrator) ; J. Kyle Root (Incumbent)
Desert Health Care District, Zone 1, Short Term | David "Jax" Kelly (Healthcare Nonprofit Executive) ; Ted Stoner ; C.J Tobe (Healthcare Executive)
Desert Health Care District, Zone 2 | Sarah Fry (Nurse / College Educator) ; Reshaé M. Crawford (Nurse Practitioner) ; Marilyn Hannan
Desert Health Care District, Zone 5, Short Term | Anyse Smith (Director, Desert Healthcare District, Incumbent) ; Desiree Wallis (Teacher)
Coachella Valley Water District, Division 1 | Sunshine Herrera (Government Affairs Professional) ; John Aguilar (Incumbent) ; Lewis Da Silva (Accountant)
Coachella Valley Water District, Division 4, Short Term | Alejandro "Alex" Sanchez (Appointed Incumbent) ; Pete Chryss (Indio Commissioner / Entrepeneur)
Eastern Municipal Water District, Division 1 | Phil Paule (Board Member Eastern Municipal Water District, Incumbent) ; James C. Mock Sr. (Retired Construction Manager) ; Virgil Piña
Eastern Municipal Water District, Division 5 | David Slawson (Engineering Business Owner, Incumbent) ; Nathan Urena (City Commissioner)
Western Municipal Water District, Division 2 | Elizabeth Sanchez-Monville (Water Advocate / Businesswoman) ; Michael P. Thornton (Water Resource Engineer) ; Christen Montero (Water Conservation Farmer)
Rancho California Water District | William Plummer (Director, Rancho California Water District, Incumbent) ; Carol Lee Brady (Director, Rancho California Water District, Incumbent) ; J.D. Harkey (Incumbent) ; William Woodrome (Father / Entrepreneur / Volunteer) ; Maryann Edwards (Community Volunteer)
Elsinore Valley Municipal Water District, Division 1 | Darcy Marie Burke (Director Elsinore Valley Municipal Water District, Incumbent) ; Renee Griffiths (Financial Planner / Businesswoman)` },
"Sacramento": { source: "https://elections.saccounty.gov/content/dam/vre/information-election/november-2026/Candidate-Report.pdf", more: 21, races: `Board of Supervisors District 1 | Eric Guerra (Councilmember/Environmental Advisor) ; Flo Cofer (Epidemiologist, Public Health)
Los Rios CCD Trustee Area 1 | Devon Graves
Los Rios CCD Trustee Area 2 | Oranit Limmaneeprasert ; Mark David Gregg ; Paula Marie Villescaz ; Timothy Richard Loree
Los Rios CCD Trustee Area 6 | Deborah Venise Ortiz ; Nazima Prem Creason ; Pearl Savannah Koven
San Joaquin Delta CCD Trustee Area 4 | Charles R. Jennings (Incumbent) ; Tony Shah
Elk Grove USD Trustee Area 2 | Kirk Thomson ; Michael Vargas (Governing Board Member)
Elk Grove USD Trustee Area 4 | Delia Bernadette Baulwin
Elk Grove USD Trustee Area 5 | Varinder Singh ; Rachell Renee Owen-Reinwald
Folsom Cordova USD Trustee Area 1 | Christopher Thomas Fredrich
Folsom Cordova USD Trustee Area 3 | David Edward Reid ; Susan Kay Cunningham
Folsom Cordova USD Trustee Area 5 | Jennifer Aleene Laret
Sacramento City USD Trustee Area 6 | Taylor Kayatta (Attorney/CPA/Parent)
San Juan USD Trustee Area 3 | Morrison Lee Elliott ; Roxanne Alexandria Stellmacher
San Juan USD Trustee Area 6 | Ben Avey (Governing Board Member)
San Juan USD Trustee Area 7 | Manuel I Perez
Natomas USD Trustee Area 4 | Krystal King (Early Learning Provider) ; Jenn Souza (Retired Teacher) ; Leng Siakkhasone Lai
Galt JUHSD Trustee Area 4 | Melissa J. Neuburger (Incumbent)
Arcohe Union SD Board (3 seats) | Bobbie F. Stepps (Local Business Owner) ; Garrett Steven Sparks
Center JUSD Trustee Area 2 | Howard Martin Ballin
Center JUSD Trustee Area 4 | Steven J. Bruno
Galt JUESD Trustee Area 2 | Katherine Harper (Incumbent)
Robla SD Board (3 seats) | Jorge E. Mendoza Gonzalez
SMUD Director Ward 31 | Gregg B. Fishman ; Scott F. Slotterbeck II ; Pamela Stathos
SMUD Director Ward 41 | Rosanna Jane Herber
SMUD Director Ward 61 | David Bradfield Tamayo
SMUD Director Ward 71 | Heidi Katrina Sanborn
Cosumnes CSD Director Division 2 | Peter Spyros Sakaris
Cosumnes CSD Director Division 5 | Angela Maria Spease
Cosumnes CSD Director Division 3 (Short Term) | Reina Lisbet Tarango
Rancho Murieta CSD Director (3 seats) | Tom Shewchuk (Retired Engineer) ; Jeffrey Dennis Berkheimer ; Catherine Marie Silvera
San Juan Water District Director Division 1 | George Charles Machado
San Juan Water District Director Division 3 | Edward J. Costa ; Aaron Wilson Arterberry
San Juan Water District Director Division 5 | Manuel Zamorano
Florin RCD Director (3 seats) | David Paul Lindsay ; Kimberly Anne Martin ; John Moua ; Bret Brautigam Bartholomew
Pacific Fruitridge Fire District Director (3 seats) | Mario A. Trejo
Sacramento Metropolitan Fire District Division 3 | Robert L. Webber (Retired Firefighter)
Wilton Fire Protection District Director (2 seats) | Ron Fiorica (Director) ; Mark Creager (Appointed Director)
American River Flood Control District Trustee Division 3 | Timothy Smith
Citrus Heights Water District Director Division 2 | Raymond Riehle
Citrus Heights Water District Director Division 3 | David C Wheaton (Incumbent)` },
"San Benito": { source: "https://benitolink.com/benitolink-releases-general-election-forum-2026-videos-survey-results/", sourceLabel: "BenitoLink General Election Forum 2026 article", official: false, more: 9, note: "Candidates are those listed in BenitoLink forum coverage (some named only in survey tallies); contest lists may be incomplete. Supervisor district (5, special) taken from Decision Desk HQ San Benito results page, which also shows other contests (Hollister treasurer, Hollister School District TA 5, County Board of Education 4, Cabrillo and Hartnell college boards, San Benito High TA 3, Sunnyslope water, South Monterey County JUHSD) but only with candidate initials, so those were not recorded. County official pages found covered only the June primary and the candidate handbook.", races: `San Benito County Board of Supervisors, District 5 (Special) | Rodney Todd Bianchi ; Ignacio Velazquez ; John Williams
Hollister Mayor | Tim Burns ; Tina Garza ; Scott McPhail
Hollister City Council, District 2 | Frida Benjamin ; Brian Chavez
Hollister City Council, District 3 | William Avera ; Dolores Morales
San Juan Bautista City Council | Elise Brentall ; Leslie Jordan ; Eduardo Guaracha ; Jackie Morris-Lopez
San Benito Health Care District, Zone 2 | Devon Pack ; Nazhat Parveen Sharma
San Benito Health Care District, Zone 4 | Marni Friedman ; Michael McGinnis ; Gregory Swett ; Paul Breen` },
"San Bernardino": { office: "https://elections.sbcounty.gov", source: "https://uploads.rov.sbcounty.gov/ROV/Elections/2026/1103/Report_CandidateList.pdf", more: 80, note: "Registrar of Voters candidate list dated 9/29/2026 for the Nov 3, 2026 General Election. No supervisor or superior court contests appeared in the readable portion. Count of remaining contests is approximate.", races: `County Superintendent of Schools | Alejandro "Alex" Vara (Professor / Principal / Father) ; Cali Binks (District Superintendent / Mother)
County Board of Education, Area B | Rita Fernandez-Loof (Trustee / Engineer / Parent, Incumbent) ; Miki R. Inbody (District Superintendent) ; Kimberly L. Watson (Retired Educator)
San Bernardino City Council, Ward 1 | Ron Alvarado (Government Fraud Investigator) ; Virginia Marquez (Community Services Liaison)
San Bernardino City Council, Ward 2 | Benito Barrios (Small Business Owner) ; Christian Shaughnessy (Housing Specialist)
San Bernardino City Council, Ward 4 | Joe Salas (Teacher) ; Fred Shoret (Council Member / Businessman, Incumbent)
Mayor, City of Fontana | Sal Casillas (Business Owner) ; Lourdes Goni Garcia (Music Director / Businesswoman) ; Jackie Heredia (Community Engagement Coordinator) ; Mylinda Carrillo (Community Outreach Volunteer) ; Nicholas Ortega (Account Representative) ; Jocelyn "Joz" Sida (Nonprofit Chapter Director) ; Acquanetta Warren (Mayor of Fontana, Incumbent)
Fontana City Council, District 1 | Nubia Diaz (Businesswoman / Volunteer Coordinator) ; Phillip Cothran (Fontana Councilmember / Businessman, Incumbent)
Fontana City Council, District 4 | Ben Vasquez (Environmental Advocate) ; John B. Roberts (Fontana City Councilmember, Incumbent) ; Luz Perez (Mom / Business Student)
Fontana City Clerk | Daniel Quiroga (Teacher) ; Joe Alvanez (Father / IT Professional) ; Germaine Key (Fontana City Clerk, Incumbent)
Fontana City Treasurer | Kamal Namou (Deputy Public Defender) ; Joe Armendarez (Businessowner / Financial Officer)
Mayor, City of Rancho Cucamonga | Michael R. Perez (Retired) ; Oliver King (Business Owner / Attorney) ; Marjorie Hamada (Business Owner / Attorney) ; Lynne B. Kennedy (Mayor Pro Tem, Incumbent) ; Jaskirat Sondh (Businessman)
Rancho Cucamonga City Council, District 2 | Connie Velazquez (Commercial Realtor) ; DeJonae Marie Shaw (Licensed Vocational Nurse) ; David Vangorden (Retired Police Officer) ; Kristine Scott (Rancho Cucamonga Councilmember, Incumbent)
Rancho Cucamonga City Council, District 3 | Stacy Henry (School Board President)
Mayor, City of Ontario | Daisy Macias (City of Ontario Councilmember) ; Paul Leon (Mayor / Pastor, Incumbent) ; Nicolo Lalama (University Student) ; Kevin Kizzee (Small Business Owner)
Ontario City Council, District 2 | Stephanie Martinez (Businesswoman) ; Ruben Valencia (Retired Deputy Sheriff)
Ontario City Council, District 3 | Alan Wapner (Councilman / Retired Policeman) ; Larry Trinidad (Registered Nurse) ; Michael Rios (Software Engineer) ; D'Andre Lampkin (Deputy Sheriff / Businessman)
Victorville City Council, District 2 | Rafael Angel Porras (Pastor) ; Corrine Mora (Appointed City of Victorville Councilmember, Incumbent) ; Ken Lutz (Retired Sheriffs Captain)
Victorville City Council, District 4 | Derek Marshall (Small Business Owner) ; Bob Harriman (Victorville Council Member, Incumbent) ; Kassandra Shamsrouf (Auditor)
Hesperia City Council, District 2 | David Bashar Ellis (Small Business Owner) ; Allison Lee (Appointed Council Member, Incumbent) ; Jessica Navarro (Production Executive / Businesswoman)
Hesperia City Council, District 3 | Nando Monarrez (Rancher) ; Jacqueline Maheata "Chaplian" Tahauri (Traffic Control Officer) ; Cameron Gregg (CEO / Business Owner, Incumbent)
Hesperia City Council, District 4 | Leticia "Letty" Cisneros (Real Estate Agent) ; Darrel A. Sauceda Jr (Small Business Owner) ; Erin Baum (Retired City Administrator)
Upland City Council, District 2 | James Breitling (Councilmember, District 2, Incumbent)
Upland City Council, District 3 | Carlos A. Garcia (Incumbent)
Upland City Council, District 4 | Rudy Zuniga (Incumbent)
Chino City Council, District 2 | Jimmy D. Alexandris (Local Business Owner) ; Curtis Burton (Chino City Council Member, Incumbent)
Chino City Council, District 3 | Marc Lucio (Chino City Councilmember, District 3, Incumbent) ; M S Alam (Transportation Project Manager)
Chino Hills City Council, District 1 | Ray Marquez (Incumbent)
Chino Hills City Council, District 2 | Shanita Ayala (Realtor) ; Peter Rogers (Incumbent)
Chino Hills City Council, District 4 | Brian Johsz (City Councilman / Businessman, Incumbent) ; Josue Estrada (Businessman / Father)
Redlands City Council, District 1 | Andrew Hoder (Retired Airline Pilot) ; Doug Gonzales (Small Business Owner) ; Denise Davis (Redlands City Council Member, Incumbent)
Redlands City Council, District 3 | Mario Saucedo (Redlands Council Member, Incumbent)
Redlands City Council, District 5 | Paul Barich (Councilmember / Business Owner, Incumbent)
Mayor, Town of Apple Valley | Robert Andrew Lucero (Artist) ; Scott Nassif (Business Owner / Mayor, Incumbent) ; David Dencker (Construction Safety Coordinator)
Apple Valley Town Council, District 3 | Ted Bohanon (Retired) ; Kari Lynn Leon (Business Owner / Councilwoman, Incumbent)
Apple Valley Town Council, District 4 | Matthew Rutledge (Substitute Teacher) ; Curt Emick (Councilmember / Pharmacist, Incumbent)
Mayor, City of Colton | Frank J. Navarro (Mayor, City of Colton, Incumbent) ; John R. Echevarria (Councilmember / Police Officer)
Mayor, City of Adelanto | Stevevonna Evans (Councilwoman) ; Gabriel Reyes (Mayor / Business Owner, Incumbent) ; Ronald Beard (Customer Service Representative)
Yucaipa City Council, District 1 | Chelsea Brammer Ramirez (Educator / Judicial Commissioner) ; Greg Franklin (Retired Financial Officer)
Victor Valley Community College District, Area 2 | Joseph W. Brady (Incumbent) ; Daniel L. Alcala Sr (Commercial Truck Driver)
Victor Valley Community College District, Area 5 | Stephen Tyrrell (Incumbent) ; Laura K. Dvareckas (Small Business Owner)
Chino Valley Unified School District, Area 3 | Chris Shaw (Father / Construction Manager) ; Frank E. Gerdine (Educator / Coach / Father)
Chino Valley Unified School District, Area 4 | Shaun Smith (Incumbent) ; Meagan Lichthart (Teacher / Mother)
Fontana Unified School District, Area 1 | Mars Serna (Incumbent) ; Jacque Long (Non-Profit Leader / Mother)
Fontana Unified School District, Area 2 | Adam Perez (Incumbent) ; Gloria Gastelum (Nurse / Army Sergeant)
Fontana Unified School District, Area 5 | Mary Sandoval (Incumbent) ; Jonathan Batista (Business Owner / Father) ; Perla Ibarra (Special Needs Caregiver)` },
"San Diego": { office: "https://www.sdvote.com", source: "https://www.sdvote.com/content/dam/rov/en/election/nov-3-2026-gubernatorial-general-election/candidate-list.pdf", more: 60, note: "ROV candidate list dated 8/28/2026 for the Nov 3, 2026 Gubernatorial General Election. Source only partly readable; count of remaining contests is approximate.", races: `Board of Supervisors, District 4 | Monica Montgomery Steppe (San Diego County Supervisor) ; Kristine C. Alessio (Attorney)
Board of Supervisors, District 5 | Kyle Krahel (Small Business Owner) ; Rebecca Jones (San Marcos Mayor/Businesswoman)
Assessor/Recorder/County Clerk | Jordan Z. Marks (Assessor/Recorder/County Clerk)
Treasurer/Tax Collector | Larry Cohen (Appointed Treasurer Tax Collector San Diego County) ; Shirley Nakawatase (Businesswoman/Treasurer/CPA)
San Diego City Council, District 2 | Richard Bailey (San Diego Business Owner) ; Nicole Crosby (Deputy City Attorney)
San Diego City Council, District 4 | Martha Abraham (Neonatal ICU Nurse/Mother) ; Henry Foster III (Councilmember)
San Diego City Council, District 6 | Kent Lee (City Councilmember) ; Mark Powell (Business Owner/Educator)
San Diego City Council, District 8 | Antonio Martinez (Governing Board Member, San Ysidro School District) ; Gerardo Ramirez (Chief of Staff, District 8)
Mayor, City of Chula Vista | John McCann (Mayor, City of Chula Vista) ; Francisco Tamayo (Governing Board Member, Chula Vista Elementary School District)
Chula Vista City Council, District 1 | Carolina Chavez (Councilmember) ; Greg Martinez (CPA/Business Owner)
Chula Vista City Council, District 2 | Angelica S. Martinez (Educator/Parent) ; Jose Preciado (Chula Vista Councilmember/Educator)
Chula Vista City Attorney | Marco Verdugo (Chula Vista City Attorney)
Oceanside City Council, District 1 | Michael Cline (Retired U.S. Army) ; Eric Joyce (Oceanside City Councilmember)
Oceanside City Council, District 2 | Perry Alvarez (Automotive Repair Manager) ; Emily Gonzales (Director/Facilitator/Mother) ; Ricky James (Real Estate Broker) ; Oscarin Ortega (Nonprofit Executive) ; Richard Robinson (Oceanside City Councilmember)
Mayor, City of Escondido | Elias Velazquez (Nonprofit Executive) ; Dane M. White (Mayor, City of Escondido)
Escondido City Council, District 1 | Tanner Horsley (Navy Communications Manager) ; Vanessa Valenzuela (Director of Finance)
Escondido City Council, District 2 | Anthony DiMartino (Government Affairs Director) ; Joe Garcia (Pastor/City Councilmember)
Mayor, City of Carlsbad | Bill Arsenault (Retired Businessman) ; Stephen Banister (Energy Program Supervisor) ; Keith Blackburn (Mayor, City of Carlsbad) ; Eric Nixon (Emergency Medical Technician)
Carlsbad City Council, District 1 | Melanie Burkholder (Council Member/Therapist) ; Nate Larson (Artist/Father)
Mayor, City of El Cajon | Alexander Kraft (Legal Support Assistant) ; Bill Wells (Mayor of El Cajon)
Mayor, City of La Mesa | Laura Lothian (City of La Mesa Councilmember/Businesswoman) ; Patricia Normandy-Dillard (City of La Mesa Councilmember) ; Quinn M. Reese (Regenerative Farmer) ; Jim Stieringer (Retired City of La Mesa Treasurer)
Mayor, City of National City | Ruble Mitchel Beauchamp (Biological Consultant) ; Marcus Bush (Councilmember) ; Jacobb Castrejon (Stem-Enrichment Instructor) ; Jose Rodriguez (Councilmember, City of National City)
Mayor, City of Poway | Jenny Maeda (District 4 Councilmember) ; Dellena Olps ; Steve Vaus (Mayor/Business Owner)
Mayor, City of San Marcos | Sharon Jenkins (Small Business Owner) ; Mike Sannella (San Marcos Deputy Mayor)
Mayor, City of Vista | Joe Green (Small Business Owner) ; Kenneth Zuniga (Businessman/Homelessness Advocate)
Mayor, City of Imperial Beach | Karl Bradley (Retired School Administrator) ; Matthew Leyba-Gonzalez (Councilmember/Union Representative) ; Mitchell "Mitch" McKay (Appointed Mayor)
Mayor, City of Encinitas (Short Term) | Bruce Ehlers (Mayor, City of Encinitas) ; Rimga Viskanta (Trustee, San Dieguito Union High School District)
County Board of Education, District 3 | Cory Brown (Parent/Business Owner) ; Alicia Munoz (Governing Board Member, San Diego County Board of Education)
County Board of Education, District 5 | Bianca Ragonesi-Lasche (Retired Accountant) ; Rick Shea (Governing Board Member, SD County Board of Education)
San Diego Unified School District, District B | Shana Hazan (Board Member, San Diego Unified School District)
San Diego Unified School District, District C | Hayden Gore (Classroom Teacher/Father)
San Diego Community College District, District A | Jonny Brown (Student Advocate/Writer) ; Maria Nieto Senour (Governing Board Member, San Diego Community College District)
San Diego Community College District, District C | Samantha Ely (Appointed Program Manager) ; Craig Milgrim (Governing Board Member, San Diego Community College District)
Southwestern Community College District, Trustee Area 1 | Robert Moreno (Southwestern College Governing Board Member) ; Mary Salas (Retired Mayor Chula Vista)
Southwestern Community College District, Trustee Area 4 | Trevor Andersen (Father/Business Owner) ; Aimee Cuellar-Martinez (Assistant Principal) ; Selena Ellis-Vizcarra (Nonprofit Executive/COO) ; Corina Soto (Incumbent)
Palomar Community College District, Trustee Area 1 | Judy Patacsil (Governing Board Member, Palomar Community College) ; Anthony Wiley (Parent/Retired Engineer) ; Frank Xu (Parent/Non-profit Executive)
Palomar Community College District, Trustee Area 5 | Cory Anderson (Marriage Family Therapist) ; Jennifer Jeffries (Retired College Professor) ; Michelle C. Moore (College Professor)
Grossmont-Cuyamaca Community College District, Trustee Area 5 | Rosangela Cribbs (Homemaker) ; Mary Gwin (Community College Professor)
Carlsbad Unified School District, Trustee Area 1 | Amber Martinez (Real Estate Agent) ; Michele Tsutagawa Ward (Governing Board Member, Carlsbad Unified School District)
Poway Unified School District, Trustee Area B | Brett Davis (Father/Business Owner) ; Kym Sosnowski (Education Advocate/Parent)
Poway Unified School District, Trustee Area C | Jason Bennett (Parent/Business Owner) ; Heather Plotzke (Governing Board Member, Poway Unified School District)
Ramona Unified School District, Trustee Area 1 | Maya Phillips (Incumbent) ; Shelzea Zamora (Parent/Non-Profit Manager)
Oceanside Unified School District, Trustee Area 4 | Raquel Riojas Alvarez (Governing Board Member, Oceanside Unified School District) ; Jason Bethurum (Teacher/Father)
Escondido Union High School District, Trustee Area 5 | Frank Huston (Incumbent) ; Bonnie Wagner (Educator/Project Manager)
Grossmont Union High School District, Trustee Area 5 | Jim Kelly (Governing Board Member, Grossmont Union High School District) ; Pete Mergens (Public School Teacher)` },
"San Francisco": { office: "https://www.sf.gov/november-3-2026-consolidated-general-election", source: "https://www.sf.gov/candidates-november-3-2026-general-election", note: "Department of Elections candidate page. Ballot designations were not shown on the page.", races: `Assessor-Recorder | Joaquin Torres
Public Defender | Manohar Raju
Board of Supervisors, District 2 | Nicholas Berg ; Guy McCoy ; Monthanus Ratanapakdee ; Stephen Sherrill
Board of Supervisors, District 4 | Albert Chow ; Jeremy Julian Greco ; Alan Wong
Board of Supervisors, District 6 | Alex Behrend ; Matt Dorsey
Board of Supervisors, District 8 | Gary McCoy ; Michael T. Nguyen ; Darshini Patel ; Emanuel "Manny" Yekutiel
Board of Supervisors, District 10 | Pearci "PJ" Bastiany III ; Dionjay (DJ) Brookter ; Deandra Bryant ; Theo Ellington ; J.R. Eppler ; Ellsworth "Ell" M. Jennison, Jr. ; Mike Trouble Lin ; Jamo Muhammad ; Jessica Pessecow ; Shawn M. Richard
Board of Education (3 seats) | Autumn Brown Garibay ; Virginia Cheung ; Alida Fisher ; Ryan Hazelton ; Phil Kim ; Laurance Lee ; Reina Tello ; Tim Tung
Community College Board (3 seats) | Elijah Ball ; Rome Moses Jones ; Monroe Lace ; Leah LaCroix ; Jeremy Lee ; Bunny McFadden ; Erwin Tam ; Lisa Wynn
Community College Board, Partial Term | Ruth Ferguson
BART Board, District 8 | Sara Barz` },
"San Joaquin": { source: "https://www.sjgov.org/docs/default-source/registrar-of-voters-documents/elections/gubernatorial-general-election-2026/candidate-services/candidate-roster-(35).pdf", more: 95, races: `Manteca Mayor | Jacob Naven (Small Business Owner) ; Gary Singh (Manteca Businessman/Mayor)
Tracy Mayor | Mateo Bedolla (Teacher/Tracy Councilmember) ; Dan Arriola (Deputy District Attorney) ; Uyiosa Felix Oviawe (Maintenance Director/Contractor)
Lathrop Mayor | Paul Akinjo (City of Lathrop Mayor) ; Minnie "Cotton" Diallo (City of Lathrop Councilwoman)
Stockton City Council District 1 | Tamica Small (Retired Law Enforcement) ; Michele Padilla (Stockton Councilmember/Educator)
Stockton City Council District 3 | Michael Blower (Councilmember/Business Owner) ; Jessica Toccoli (Educator)
Stockton City Council District 5 | Brando Villapudua (City Councilmember) ; Desiree Lynch (Post-Surgery Recovery Nurse)
Escalon City Council | Malinda Walker (Incumbent) ; Jason Perruquet (Parent) ; Jeremy Engle (Incumbent) ; Andrew T. Hagan (Incumbent)
Manteca City Council District 3 | David Breitenbucher (Councilmember/Retired Firefighter) ; Lei Ann Varletta Larson (Homemaker)
Manteca City Council District 4 | Mike Morowit (Manteca Businessman/Councilmember) ; Dani Bettencourt (Businesswoman/Sales Coach) ; Rogger F. Gutierrez (Parent/Management Analyst)
Lodi City Council District 1 | Brandon Sywassink (Farmer/Business Owner) ; Michael Carouba (Business Owner) ; Dawson Hayre (Safety Supervisor)
Lodi City Council District 2 | Lisa Craig-Hensley (Incumbent) ; Jordan Duncan (Father/Law Enforcement)
Lodi City Council District 3 | Deanne Barth (Director of Finance) ; Christopher S. Anderson (Retired Teacher) ; Cameron Bregman (Businessman/Lodi Councilman)
Tracy City Council District 1 | Jass Sangha (Businesswoman/Mother) ; Robin Cole (Project Manager)
Tracy City Council District 3 | Dan Evans (Council Member) ; Ameni Alexander (Nonprofit Organization CFO) ; Ametrius V. Sidney (Public Safety Executive)
Ripon City Council | Michael Restuccia (Incumbent) ; Dean D. Uecker (Incumbent) ; Frank L. Madrigal (Compliance Consultant)
Lathrop City Council | Steve Dresser (Appointed Incumbent) ; Leandro Vicuña (Bank Executive/Father) ; Daniel MacNeilage (Construction Superintendent) ; Shelita Jefferson (Realtor/Mother)
Mountain House City Council | Ronna Green (City of Mountain House Council Member) ; Happy Grewal (Business Owner/Farmer) ; Bernice King Tingle (City of Mountain House Council Member) ; Nader Shareghi (Engineer/Assistant Manager) ; Arjun Juturu (Engineer/Business Owner) ; Suresh Vuyyuru (Parent/Engineer/Farmer)` },
"San Luis Obispo": { office: "https://www.slocounty.ca.gov/departments/clerk-recorder/all-services/elections-and-voting/elections-conducted-by-county-of-san-luis-obispo/november-3%2C-2026%2C-general-election", source: "https://www.slocounty.ca.gov/departments/clerk-recorder/forms-documents/elections-and-voting/current-elections/2026-11-04/unofficial-candidates-list", note: "Certified candidate list printed 8/22/2026. Only school and special district contests appeared on this county list. City contests may be run by the cities.", races: `Cuesta CCD Governing Board, Trustee Area 4 | Antonia Herrera (Retired Manager) ; Peter J. Sysak (Incumbent)
Coast USD Governing Board, Trustee Area 2 | Mark Ober (Parent) ; Susan Dever
Lucia Mar USD Governing Board, Trustee Area 3 | Anna Cordero (Educator/Mother) ; Sarah Moreland (Educator) ; Andrea Naemi-Vergne (Incumbent)
Lucia Mar USD Governing Board, Trustee Area 5 | Colleen Martin (Governing Board Member) ; Melissa Johnson-Barash (Teacher) ; Julie Tizzano (Local Business Owner)
Lucia Mar USD Governing Board, Trustee Area 6 | David Warren (Attorney/Educator) ; Eilene T. Pham (Incumbent)
Lucia Mar USD Governing Board, Trustee Area 7 | Donna Kandel (Retired Teacher) ; Traci Bognuda (Nonprofit Executive Director)
Paso Robles JUSD Governing Board, Trustee Area 1 | Thomas Apkarian (Retired Educator) ; Jim Cogan (Incumbent)
Paso Robles JUSD Governing Board, Trustee Area 2 | Brian Maxted (Business Owner/CEO) ; Randy Kwiatkowski (San Miguel JUSD Governing Board Member, Trustee Area 3)
Paso Robles JUSD Governing Board, Trustee Area 4 | John Rowins (Father) ; Jennifer Hamm (Parent/Compliance Director)
San Luis Coastal USD Governing Board, Trustee Area 1 | Marilyn Rodger (Incumbent) ; Betty Winholtz (Academic Support Tutor)
San Luis Coastal USD Governing Board, Trustee Area 2 | Marisa Gomez (Education Writer/Editor) ; Michael Glavan (Facilities Operations Manager)
Shandon JUSD Governing Board, Trustee Area 2 | Maria Elena Garcia (Pharmacy Technician) ; Meagan Erroa (Preschool Teacher) ; Jennifer Moe (Incumbent) ; Jesse Cuellar
Templeton USD Governing Board | Jennifer Grinager (Incumbent) ; Forrest Pearson (Teacher) ; Janel Armet (Incumbent)
Cayucos Elementary SD Governing Board, Trustee Area 2 | Chris Castillo (Incumbent) ; Justin T. Smith (Cayucos Sanitary District Director TA 2)
California Valley CSD Director | Piper Dale Wilson ; Karina Sanchez ; Stephen D. McVicar ; Tammy Forrest
Cambria CSD Director | Debra Scott (Cambria CSD Director) ; Keith Hinrichsen (Retired Utility Supervisor) ; Michael Wolfe ; Dennis Dudzik (Renewable Energy Consultant)
Ground Squirrel Hollow CSD Director | James Durian (Retired Correctional Deputy) ; Pam Fulmer ; LeAnn Eddy (Program Review Specialist)
Nipomo CSD Director | Ed Eby (Incumbent) ; Tom Glover (Appointed Incumbent) ; Lois Standring (Retired Business Officer) ; D. Russell "Rusty" Hobbs
Oceano CSD Director, Division 3 | Beverly Joyce-Suneson (Incumbent) ; Jonathan Dial (Field Planning Associate)
San Miguel CSD Director | John M. Butler II (Building Designer) ; John R McClure (Automotive Technician) ; Rod Smiley (Incumbent) ; Andrew H. Havard (Public Works Worker) ; Owen Davis (Incumbent)
San Miguel CSD Director (Partial Term) | Raynette Martines (Business Owner) ; Berkley J Baker (Agricultural Industry Sales)
Templeton CSD Director | Eric Mortensen (Incumbent) ; William Nowinski ; Wayne Petersen (Appointed Incumbent)
Cayucos Sanitary District Director, Division 4 | Charles Bergson (Civil Engineer) ; Jim Billings (Mechanical Engineer)` },
"San Mateo": { office: "https://smcacre.gov/elections/november-3-2026-statewide-general-election", source: "https://smcacre.gov/system/files/2026-09/52_candidateroster0903.pdf", more: 18, note: "Roster of Candidates printed 9/3/2026.", races: `Board of Supervisors, District 5 (Short Term) | Mark Nagales (Vice Mayor) ; Juslyn Cabrera Manalo (Daly City Councilmember)
Belmont Mayor | Julia Mates (Mayor of Belmont)
San Bruno Mayor | Rico E. Medina (Mayor, City of San Bruno)
Belmont City Council, District 1 | Gina Latimerlo (Incumbent)
Belmont City Council, District 3 | Sarah K.M. DeLisle (Mother / Business Owner)
Brisbane City Council | Julie Sims (Small Business Owner) ; Charles Spencer (Small Business Owner) ; Madison Davis (Incumbent) ; Chaya-Bella David (Community Volunteer) ; Christopher Hornick (Businessman / Entrepreneur)
Burlingame City Council, District 1 | Andrea Pappajohn (Burlingame Vice Mayor)
Burlingame City Council, District 3 | Jen Faber (Education Foundation Director) ; Howard Wettan (City Commissioner / Attorney)
Burlingame City Council, District 5 | Peter W. Stevenson (Incumbent)
Colma Town Council | Helen Fisicaro (Incumbent) ; Laura M Walsh (Medical Assistant) ; Joanne F. Del Rosario (Incumbent) ; Elisabeth Aurora Jenson (Entrepreneur / Artist)
Daly City City Council | Thomas A. Nuris (Attorney) ; Pamela DiGiovanni (Daly City Councilmember) ; Teresa Proaño (City Councilmember / Businesswoman) ; Tony Bayudan (Chief of Staff) ; Rod Daus-Magbual (Councilman / Professor / Director) ; Asia Su (Small Business Owner) ; Barry Rodriguez
East Palo Alto City Council | Holifa Windom (Businesswoman) ; Gail Wilk Dixon (Legal Investigator) ; Ruben Abrica (Substitute Teacher) ; Sam Jimenez (Plumbing Business Owner) ; Ofelia Bello (Nonprofit Executive Director) ; Deborah Lewis-Virges (Pastor / Community Advocate) ; Michael Mashack (Planning Commissioner)
Foster City City Council, District 1 | Art Kiesel (Mayor) ; Phoebe Shin Venkat (Nonprofit Executive / Councilmember)
Foster City City Council, District 2 | Stacy Jimenez (Councilmember / Attorney)
Half Moon Bay City Council, District 1 | Robert Brownstone (Incumbent) ; David Gorn (Planning Commissioner Chair)
Half Moon Bay City Council, District 4 | Ron Kies (Geologist) ; Debbie Ruddock (Retired Legislative Analyst)
Half Moon Bay City Council, District 5 | Susie Morasci (Paralegal) ; Steven R. Booker (Electrician)
Menlo Park City Council, District 1 | James Rohr ; Wonman Lee (Software Engineer)
Menlo Park City Council, District 2 | Drew Combs (Menlo Park Councilmember) ; Vamsi Velagapudi (Community Volunteer)
Menlo Park City Council, District 4 | Charlotte Reed (Communications Professional / Singer) ; Laura Melahn (Entrepreneur / Nonprofit Director)
Millbrae City Council, District 2 (Full Term) | Sissy Riley (Appointed Incumbent)
Millbrae City Council, District 3 (Short Term) | Juan Gámez (Business Consultant / Parent) ; Ann Schneider (Community Volunteer)
Millbrae City Council, District 4 (Full Term) | Albert Yam (University Data Analyst) ; Bob Nguyen (Small Business Owner)
Pacifica City Council, District 2 | Christine Boles (Architect / Councilmember) ; Dan Urban (Retired Regional Director)
Pacifica City Council, District 3 | Cindy Abbott (Nonprofit Director)
Pacifica City Council, District 5 | Margo Meiman (Retired Teacher) ; Sam Casillas (Climate Resiliency Manager)
Portola Valley Town Council (Vote for 3) | Mary Hufty (Vice Mayor) ; Craig S Taylor (Town Council Member) ; Judith A. Hasko (Town Council Member)
Redwood City City Council, District 2 | Chris Sturken (City Council Member)
Redwood City City Council, District 5 | Kaia Eakin (Incumbent)
Redwood City City Council, District 6 | Diane Howard (City Councilmember / Nurse)
San Bruno City Council, District 1 | Jennifer M. Blanco (Juvenile Justice Commissioner) ; Kingsley Ma (School Board President)
San Bruno City Council, District 4 | Marty P. Medina (Councilmember District 4) ; Auros Harman (Planning Commissioner / Engineer)
San Carlos City Council (Vote for 3) | Pranita Venkatesh (Councilmember / Educator) ; Sara McDowell (City Councilmember / Mother) ; Adam Rak (San Carlos City Councilmember) ; Mark D. Iwanowski (Business Owner / Entrepreneur)
San Mateo City Council, District 1 | Taso Zografos (Business Executive / Engineer) ; Lisa Diaz Nash (San Mateo Councilmember, District 1)
San Mateo City Council, District 3 | Seema Patel (Planning Commissioner) ; Robert G. Newsom Jr. (Councilmember / Businessman / Father)
San Mateo City Council, District 5 | Dave Johnson (Pastor / Coach) ; Dana Yates Sahae (Community Advocate / Parent) ; Adam Loraine (Incumbent)
South San Francisco City Council, District 1 | Aysha Dominguez Pamukcu (Policy Fund Director)
South San Francisco City Council, District 3 | Buenaflor (Flor) Nicolas (Incumbent) ; Sophia Cyris ; Melanie Olson (Associate Planner)
South San Francisco City Council, District 5 | Eddie Flores (South San Francisco Councilmember, District 5)
South San Francisco City Clerk | Rosa Govea Acosta (City Clerk)
South San Francisco City Treasurer | Frank Risso (City Treasurer)
Woodside Town Council, District 2 | Lyle Weaver (Retired Engineer)
Woodside Town Council, District 3 | Daniel Druker (Retired Technology Executive)
County Board of Education, Trustee Area 2 | Beverly Gerard (Incumbent) ; Dana Johnson (Program Director / Commissioner)
San Mateo CCD Governing Board, Trustee Area 2 | Mike Guingona (Incumbent) ; Jason Holt (Software Engineer / Parent)` },
"Santa Barbara": { source: "https://www.noozhawk.com/candidate-lists-set-for-santa-barbara-council-and-races-across-the-county-on-november-ballot/", sourceLabel: "Noozhawk candidate list for the November ballot", official: false, more: 15, note: "Santa Barbara Unified trustee contests come from the Santa Barbara Independent November 2026 results page (independent.com). Spellings differ slightly between the outlets (Independent: Genevieve Taft-Vazquez, Anabelle Lehne, Monte Wilson); Noozhawk spellings are used. School and special district candidate lists (including Montecito) were linked as separate PDFs that could not be read, so most school and special district contests are not included. Contests marked (from county sample ballot) come from official county sample ballots: https://sbcvote.com/SampleballotandpollplaceLookup/ballots/bt000003.pdf", races: `County Supervisor, 5th District | Maribel Aguilera-Hernandez ; Ricardo Valencia
Santa Barbara Mayor | Eric Friedman ; Kristen Sneddon ; Wendy Sims-Moten ; Matt Kilrain
Santa Barbara City Council, District 4 | Devon Wardlow ; Monte Lee Wilson ; Genevieve Taft-Vasquez ; Jason Dominguez
Santa Barbara City Council, District 5 | James G. Zurlinden ; Ian J. Baucke ; Cevin Cathell
Santa Barbara City Council, District 6 | Alexander Stoeber ; Gabe Escobedo ; Anabella Lehne ; Jason Carlton
Santa Maria City Council, District 1 (Short Term) | Ricardo "Richard" Batalla (Incumbent) ; Celest Sienna Mendoza ; Gary Janek Michaels
Santa Maria City Council, District 3 | Gloria Soledad Soto (Incumbent) ; Corby Poulis Sr.
Santa Maria City Council, District 4 | Vincent Martinez ; Tyler Barksdale
Lompoc Mayor | James "Jim" Mosby (Incumbent) ; Jeremy Ball
Lompoc City Council, District 2 | Victor Vega (Incumbent) ; Sharlameigne Segovia
Lompoc City Council, District 3 | Sarah Anne Read ; Nick Gonzales
Goleta City Council, District 1 | Luz Reyes-Martín (Incumbent) ; Rollin Gartzke
Goleta City Council, District 2 | James Kyriaco (Incumbent) ; Phebe Mansur
Carpinteria City Council, District 1 | Monica Solorzano (Incumbent) ; Aja Forner
Carpinteria City Council, District 3 | Julia Mayer (Incumbent)
Carpinteria City Council, District 5 | Alexandra "Xy" VanAntwerp ; Randy Carrasco
Buellton Mayor | David Silva (Incumbent) ; Dave King
Buellton City Council, District 1 | Billy Silvola ; Mark Williams
Buellton City Council, District 4 | Carla Mead (Incumbent)
Guadalupe Mayor | Ariston Julian (Incumbent) ; Christina Hernandez
Guadalupe City Council (2 seats) | Robert Diaz ; Randy Lorne Altergott
Solvang Mayor | David Brown (Incumbent) ; Denise El Amin
Solvang City Council, District 3 | Louise Smith
Solvang City Council, District 4 | Elizabeth Orona (Incumbent)
Santa Barbara Unified School District, Trustee Area 1 | Jacqueline (Inda) Karlsen ; Mark Philibosian
Santa Barbara Unified School District, Trustee Area 4 | Valerie Amparan ; Rose Muñoz ; Kevin Thomas Guay
Montecito Union School District Governing Board Member (Vote for 3) (from county sample ballot) | Anthony C. Hernandez (Incumbent) ; Pierre LaBarge IV (Winery Executive) ; Bradley Vickers (Property Manager) ; Amy Marie Miller (Community Volunteer)
Montecito Fire Protection District Director (Vote for 2) (from county sample ballot) | Jenelle Williams (Public Finance Advisor) ; Jason Copus (Appointed Incumbent) ; Penelope Bianchi (Interior Designer) ; Jeffrey Guy Gittler (Retired Deputy DA) ; Peter R. Taffae (Retired Entrepreneur)
Montecito Sanitary District Director, Short Term (from county sample ballot) | Ellwood "Woody" T. Barrett II (Director, Montecito Sanitary District) ; John E. Murphy (Appointed Director, Montecito Sanitary District)
Montecito Sanitary District Director, Full Term (Vote for 2) (from county sample ballot) | Floyd E. Wicks (Water Resources Consultant) ; Richard "Rock" Rockenbach (Appointed Director, Montecito Sanitary District) ; Chris Francis (Financial Consultant)` },
"Santa Clara": { source: "https://www.kqed.org/elections/results/santaclara", sourceLabel: "KQED election results, Santa Clara County", official: false, more: 29, note: "KQED results page may show only the top few candidates in some contests. Incumbent marks added from Ballotpedia (Municipal elections in Santa Clara County 2026), which also reports that November contests for Assessor, District Attorney, Sheriff, Supervisors D1 and D4, and all Superior Court offices were canceled (decided in June).", races: `San José City Council, District 5 | Peter Ortiz ; Nora Campos
San José City Council, District 7 | Bien Doan ; Van Le
San José City Council, District 9 | Genny Altwer ; Gordon Chester
Santa Clara Mayor | Karen Hardy ; Kathy Watanabe ; David Kertes
Santa Clara City Council, District 2 | Kimberley Williams ; Yvonne Inciarte
Santa Clara City Council, District 3 | Eric Crutchlow ; Kyle Madej
Sunnyvale City Council, District 1 | Linda Sell
Sunnyvale City Council, District 3 | Murali Srinivasan
Sunnyvale City Council, District 5 | Richard Mehlinger
Milpitas Mayor | Carmen Montano ; Hon Lien ; Santosh Sahoo
Milpitas City Council | Bill Chuan ; Garry Barbadillo ; Seema Kanani
Morgan Hill Mayor | Mark Turner ; Deborah M. Africa ; Kristopher L. Clayton
Morgan Hill City Council, District B | Steven Hayes ; Yvonne Martinez Beltran
Morgan Hill City Council, District D | Dolores Alvarado ; Marilyn Librers
Mountain View City Council | IdaRose Sylvester ; Erik Poicon ; Silja Paymer
Palo Alto City Council | Bryna Chang ; Vicki Veenker ; Ed Lauing
Cupertino City Council | John Tang ; J.R. Fruen ; Seema Sharma Lindskog
Gilroy City Council, District 4 | Diana Sanchez Bentz ; Fred Tovar
Gilroy City Council, District 5 | Christina Tovar ; Tom Cline ; Joseph Garcia
Gilroy City Council, District 6 | Rebeca G. Armendáriz ; Elizabeth Bracco ; Brad Starks
Campbell City Council, District 3 | Dan Furtado ; Joseph "Joe" Brenner
Campbell City Council, District 4 | Davis Stuart Fields ; Joseph I. Guardado
Campbell City Council, District 5 | Daraius R. Sorabji
Los Altos City Council, District 2 | Anky van Deursen ; Lynette Lee Eng
Los Altos City Council, District 4 | Larry Lang
Los Altos Hills Town Council | Jim Waschura ; Jasmeen Pombra ; Indu Kadambi
Los Gatos Town Council | Rob Moore ; Jeff Suzuki ; Rob Stump
Saratoga City Council | Ping Li ; Jeri Bromley ; Bill Dalton
Santa Clara County Board of Education, Trustee Area 7 | Raeena S. Lari (Incumbent) ; Karla Dominguez Vega
Foothill-De Anza Community College District, Trustee Area 4 | William "Bill" Wilson ; Liangfang "Liang" Chao
Gavilan Joint Community College District, Trustee Area 3 | Gabriel Gutierrez (Incumbent) ; Shahida S. Merchant
San José-Evergreen Community College District, Trustee Area 2 | Karen Martinez (Incumbent) ; Scott Hung Pham
West Valley-Mission Community College District, Trustee Area 3 | Anne J. Kepner (Incumbent) ; Colin Lee Elliott Glaves
West Valley-Mission Community College District, Trustee Area 7 | Susan Oster Fish (Incumbent) ; Doug Robb
Santa Clara Valley Water District, District 1 | John L. Varela (Incumbent) ; Jimmy Forbis
Santa Clara Valley Water District, District 6 | Phuong Tran Nguyen ; Milan Balinton
Santa Clara Valley Water District, District 7 | Rebecca Eisenberg (Incumbent) ; Pete Dailey
Midpeninsula Regional Open Space District, Ward 1 | Craig Gleason ; Tina Marie To
Cupertino Sanitary District | Patrick Shupui Kwok ; Gilbert Wong ; Taghi Saadati
San José Unified School District, Trustee Area 2 | Jose Magana ; Tomara Hall ; Carson Dance
San José Unified School District, Trustee Area 4 | Mary J. Grunthaner ; Michael Melillo
East Side Union High School District, Trustee Area 1 (Short Term) | Paul Pham ; Mer Curry Nuñez ; Patricia Martínez-Roach
East Side Union High School District, Trustee Area 4 | Lorena Chavez ; Tony Lam ; Mahbub Khan
Palo Alto Unified School District | Linda Henigin ; Avery Wang ; John Craig
Fremont Union High School District, Trustee Area 3 | Jason Lin ; Rosa Kim` },
"Santa Cruz": { office: "https://votescount.santacruzcountyca.gov", source: "https://votescount.santacruzcountyca.gov/Home/Elections/November3,2026CaliforniaGeneralElection/ContactCandidates.aspx", note: "Taken from the county Contact Candidates page for the November 3, 2026 election.", races: `Santa Cruz Mayor | Ryan Coonerty (Educator/Non-Profit Director) ; Ami Chen Mills (Journalist/Lecturer/Consultant)
Capitola City Council (3 seats) | Cami Corvin (Paralegal Business Owner) ; Joe Clarke (Incumbent) ; Tory Del Favero (Human Resources Manager) ; Peter Wilk (Retired Engineering Manager) ; Troy "TJ" Welch Jr (Public Safety Specialist)
Scotts Valley City Council (2 seats) | Michael Zeller (Regional Transportation Director) ; Greg Wimp (Appointed Incumbent) ; Danny Reber (Nonprofit Executive Director)
Watsonville City Council, District 3 | Maria Orozco (Watsonville City Council Member, Incumbent)
Watsonville City Council, District 4 | Kristal Salcido (City Council Member, Incumbent)
Watsonville City Council, District 5 | Casey Clark (Watsonville City Council Member, Incumbent) ; Angel Zuniga (Agricultural Logistics Manager)
Watsonville City Council, District 7 | Ed Acosta (Santa Cruz County Board of Education Trustee) ; Nancy Bilicich (Educator/School Administrator)
Cabrillo CCD Trustee Area 6 | Milissa Ales-Barnicoat (Chief Executive Officer) ; Benjamin Finke (Bus Operator) ; Karen Cogswell (Retired Business Owner)
West Valley-Mission CCD Trustee Area 7 | Susan Oster Fish (Nurse/College Trustee, Incumbent) ; Doug Robb (College Professor/Coach)
Pajaro Valley USD Trustee Area 1 | Andrew Goldenkranz (Retired Schoolteacher/Administrator) ; Robin Sukow (General Contractor/Parent) ; Meilin Obinata (College Admissions Counselor)
Pajaro Valley USD Trustee Area 4 | Eriberto Estrada (College Student) ; Daniel Dodge Jr (Incumbent)
Pajaro Valley USD Trustee Area 5 | Jennifer Schacher (Mom/Business Woman) ; Curt S Wilcox (Entrepreneur/Craftsman) ; Alicia G Jiménez (Retired Education Administrator)
Pajaro Valley USD Trustee Area 7 | Mads Stockwell Realmuto (Parent/Education Advocate) ; Misty Navarro (Emergency Physician/Mother, Incumbent)
San Lorenzo Valley USD Trustee Area 4 | Gail Levine (Incumbent) ; Ashleigh Hopkins (Business Owner/Mother)
Soquel Union Elementary SD Trustee Area 4 | Ariel Gray (Incumbent) ; Andrea Locke (Mother/Contractor/Coach)
Felton Fire Protection District (2 seats) | Norman Crandell (Felton Fire Director, Incumbent) ; James Anderson (Felton Fire Director, Incumbent) ; Craig Winter (Appointed Fire District Director) ; Bill Finlayson (General Contractor)
Scotts Valley Water District (3 seats) | Ruth Stiles (Director, Scotts Valley Water District, Incumbent) ; Brian Youmans (Administrative Professional) ; Brody Knutson (Water Operations Manager) ; Bill Jager (Retired Business Executive)` },
"Shasta": { source: "https://elections.shastacounty.gov/wp-content/uploads/2026/08/1-qualified_candidates-8-7-26.pdf", sourceLabel: "Shasta County Elections, qualified candidate list (Aug 7, 2026) plus sample ballot", official: true, more: 14, note: "Main source is the county list of qualified candidates as of Aug 7, 2026 (before the extended filing deadline), which gives no designations. Designations for Board of Education Area 2, Fall River JUSD and Burney FPD come from the county sample ballot/voter guide (BT-37), which also adds two Fall River candidates filed later. Redding City Council candidates come from the League of Women Voters Redding Area forum listing (official list showed only 3 as of Aug 7). Supervisor District 5 runoff comes from Shasta Scout (Aug 4, 2026). Uncontested seats may have been appointed in lieu of election. Not recorded: Siskiyou CCD Area 1, Columbia ES, Igo-Ono-Platina (2), Pacheco 2-yr, Shasta Union ESD, Cascade ES Areas 1/3/4/5, Enterprise ES Areas 2/3/4, Centerville CSD, Cottonwood FPD, Mayers Memorial Hospital.", races: `Board of Supervisors, District 5 | Chris Kelstrom (Incumbent) ; Mike Gallagher
Shasta County Board of Education, Trustee Area 1 (vote for 2) | Bruce Ross ; Dan Sloan ; Nancy Walker ; Michele Renee Tyson ; Madison Zimmerman ; Dawn M Willoughby
Shasta County Board of Education, Trustee Area 2 (vote for 2) | Shaye Stephens (Public School Advocate) ; Lisa Marie Barry (Public Health/Educator/Administrator) ; Teresa Roberts (Entrepreneur/Homemaker/Incumbent) ; Authur Gorman (Father/Nurse/Trustee)
Redding City Council (vote for 3) | Russ Wenham ; Christina Prosperi ; Jack Munns ; Tenessa Audette ; Elise Ramirez ; Paul Saulsbury ; Mark Mezzano ; Joana Rebollar ; Rebecca Anne Miller
Redding City Clerk | Sharlene Tipton
Anderson City Council (vote for 2) | Lexus L. Alexander ; Stan L Neutze ; Amarjit Singh
Shasta Lake City Council (vote for 2) | Pamelyn Morgan ; Justin Jones ; Dolores Lucero
Shasta-Tehama-Trinity Joint Community College District, Trustee Area B | Peggy Colwell ; John Wildey
Fall River Joint Unified School District (vote for 3) | Michelle Corder (Farmer/Educator) ; Richard Doetch (Parent) ; Jeanne Norris (Incumbent) ; Jennifer Imus (Veterinarian/Business Owner) ; Ignacio "Iggy" Venegas (Cogen Lead Operator)
Gateway Unified School District, Area 2 (vote for 2) | Linda Glass ; Casey Bowden ; Camille King ; Dale R. Wallace
Gateway Unified School District, Area 3 | Lindsi Haynes ; Briana Hutsell
Redding School District (vote for 3) | Bobbie Wion ; Rebecca Haskins ; Michael Odell ; Kelleny Solarte ; Jennifer Heyne ; Sanny Ong
Shasta Union High School District, Trustee Area 2 | Andrea Hoheisel ; Taunya Gren
Shasta Union High School District, Trustee Area 3 | Dave Backues
Shasta Union High School District, Trustee Area 5 | Brian P. Wright ; Lucas Wilson
Anderson Union High School District, Area 1 | Elke Proscher ; Jacquline Gallardo ; Daniel Scoville
Anderson Union High School District, Area 2 | Hellen Meade ; Bridget Soksoda ; Joe Gibson
Anderson Union High School District, Area 4 | George H. Wold, II
Happy Valley Union School District (vote for 3) | Jodi Shearman ; John Hartman ; Steven D. Joseph ; Lee Nichols ; Sarah Prather ; Jessica Dunlap ; Jeffrey Kuwahara ; Timothy Garman ; Rex Mannion ; Justin Martin ; Alice Millner
Bella Vista Elementary School District (vote for 3) | Laurie Stringer ; Paul Goedecke ; Jackalyn Corn ; Lisha E. Stockton
Castle Rock Union Elementary School District (vote for 3) | Allison Davis ; Jennifer Roberts ; Susan A. Jones ; James F. Heilman
Cottonwood Union School District (vote for 3) | Brandt A. Shriner ; Heather Sulzer ; Troy Kamisky
Black Butte Union Elementary School District (vote for 3) | Damian Kozul ; Aimee R. Cantero ; Tara Kozul
Millville Elementary School District (vote for 3) | Beth Watt ; Whitney Hathaway ; Sandra Harpe ; Jillian McCullough ; Jennifer Lamprecht
Millville Elementary School District, 2-year term | Kayti Mann ; Taryn Ham
Pacheco Union School District (vote for 2) | Mary Anders ; William Woodbury ; Sydney Flowers-Grissom ; John Tetens ; Amber Pitner
North Cow Creek School District (vote for 3) | Amanda Wooten ; Tara N. Dietz ; Aaron Grabiel
Cascade Elementary School District, Area 2 | Michael Costa ; Diane Cannan ; Shelby Stutesman
Oak Run Elementary School District (vote for 3) | Candace Maurer ; Shauna Kittrell
Grant Elementary School District (vote for 3) | Michael "Sy" Sybert ; Kathy Reschke-Steiner
Junction Elementary School District (vote for 3) | Clint E. Snyder ; Andrew Wahlund
Burney Fire Protection District (vote for 3) | Michael Goodner (Retired Consulting Forester) ; Pamela Grant (Incumbent) ; Karen Vancleave (Appointed Incumbent) ; Irene May (Incumbent)
Burney Water District (vote for 3) | Britta M. Rogers ; Britta Rodger ; James Hamlin ; Rodney Armstrong
Happy Valley Fire Protection District (vote for 3) | James Fernandez ; Kenneth Carter ; Shannon Prather ; Billy Soksoda
Shasta Community Services District (vote for 3) | David Cross ; Jo Ann Vayo ; Randall W Smith
Shasta Lake Fire Protection District (vote for 3) | Lawrence Allen Russell ; Christy Mattocks ; Rosemary Smith
Shasta Fire Protection District | Wesley Tucker ; Dylan Chalfant
Mountain Gate Community Services District (vote for 2) | David Selby ; Greg Peterson
Millville Fire Protection District (vote for 3) | Steven Goedert ; Patrick Corey
Anderson-Cottonwood Irrigation District, Division 1 | Ronnean Lund
Anderson-Cottonwood Irrigation District, Division 5 | Matthew Arrowsmith` },
"Sierra": { source: "https://tmm-svelte.vercel.app/article/sierra-county-election-results-district-2-supervisor-undecided", sourceLabel: "Mountain Messenger, June primary results (Nov runoff)", official: false, more: 0, note: "Only the Supervisor District 2 runoff identified: the Mountain Messenger reports Davey and Meline advanced from the June 2 primary to November. Sierra County election results page had no November 2026 report yet; Loyalton City Council and Sierra-Plumas JUSD contests not found. Year confirmed: Ballotpedia lists this as the June 2, 2026 primary (https://ballotpedia.org/Michael_Ostrom_(Sierra_County_Board_of_Supervisors_District_2,_California,_candidate_2026)), with the top two advancing to the November 3, 2026 general election.", races: `Board of Supervisors, District 2 | Bryan Davey ; Sonya Meline` },
"Siskiyou": { office: "https://www.siskiyoucounty.gov/node/32998/", source: "https://www.siskiyoucounty.gov/sites/default/files/fileattachments/elections/page/32998/ele_20261103_08122026going_to_ballot.pdf", note: "Contests going to ballot as of 08/12/2026.", races: `County Superintendent of Schools | Allan S Carver (Superintendent of Schools) ; Mark Greenfield (Retired School Administrator)
City of Dorris Council | Abner Weed (Incumbent) ; Duck Donald G Clontz Sr. (Incumbent) ; Eric Ray Stafford (Farmer)
City of Dunsmuir Council | Brian Wilson ; Matthew Bryan (Incumbent) ; Michael W Clarno (Incumbent) ; Alan Clother (Retired Executive) ; Andrew McLane (Software Developer) ; Cami Giacomelli-DeClusin (Administrative Assistant)
City of Etna Council | John Stacher (Incumbent) ; Brandon Fawaz (Incumbent) ; Jason Deppen (Incumbent) ; Mitch Trost (Retired Bus Driver)
City of Montague Council - Full Term | Patrick Vela (Incumbent) ; Gregory E. Johnson (Auto Service Manager) ; Linda Avila (Business Manager)
City of Montague Council - Short Term | John R. McCarthy (Civil Engineer)
City of Mt. Shasta Council | Roslyn McCoy ; Wendy A. Warnick (Business Consultant) ; Vicki Barr (Idaho Licensed Attorney) ; Kenji Guy Dorsey-Imabori (Service Manager/Bartender) ; Tim Stearns (Civil Lawyer)
City of Weed Council | Marie Gates-Green (Business Owner) ; Darrell W. Parham (Business Owner)
City of Yreka Council | Colleen Baker (Member, Yreka City Council) ; Ian Davis (Customer Service Manager) ; Rhetta Hogan (Retired City of Yreka Treasurer) ; Francisco Gomez (Master of Ceremonies) ; Ben Villegas (Small Business Owner) ; Jason Williams (Real Estate Agent)
Siskiyou Joint Community College, Area 3 | Carol L. Cupp (Incumbent) ; Dennis Roberts (Retired College Administrator)
Scott Valley Unified School District, Area 2 | Tiffany Johnson (Certified Public Accountant) ; Anne Hilton (Small Business Owner)` },
"Solano": { source: "https://www.kqed.org/elections/results/solano", sourceLabel: "KQED election results, Solano County", official: false, more: 0, note: "KQED results page may show only the top few candidates in some contests; no incumbent designations given. Official county results page not found in search.", races: `Board of Supervisors, District 4 | Michael "Mike" Silva ; John Carli
Fairfield Mayor | Pam Bertani ; Scott Tonnesen ; Nikila Walker Gibson
Fairfield City Council, District 1 | K Patrice Williams ; Nora Dizon
Fairfield City Council, District 3 | Robert Marin ; Doug Carr ; Susan M Bush
Fairfield City Council, District 5 | Doriss Lopez Panduro ; Lynda Davis Robinson
Vacaville Mayor | Sarah Chapman ; Roy Stockton
Vacaville City Council, District 2 | Tom Chalk ; Greg Ritchie
Vacaville City Council, District 4 | John Vogel ; Davonna Finley
Vacaville City Council, District 6 | Jeanette Wylie ; Kevin Puett
Vallejo City Council, District 2 | Diosdado "J.R." Matulac
Vallejo City Council, District 4 | Brianna Rogers ; Charles Palmares ; Chris Platzer
Vallejo City Council, District 5 | Rebekah Truemper ; Tara Beasley Stansberry ; Tanya Hall
Suisun City Mayor | Alma R. Hernandez ; Amit Pal ; Michael Jefferson
Suisun City City Council | Princess Washington ; Jenalee Dawson ; Katrina Garcia
Benicia City Council | Terry Scott ; Kari Birdseye ; Justin Zollars
Dixon City Council, District 1 | Jim Ernest ; Emily Schroeder
Dixon City Council, District 2 | Christina M. Cerna ; Thom Bogue
Dixon City Clerk | Lupe Ruiz
Rio Vista City Council | Rick Dolk ; Gloria J. Thibeaux ; Robert Butler
Solano County Board of Education, Trustee Area 6 | Kathryn Kedarisetty ; Tamika Hamilton
Solano Community College, Trustee Area 4 | Tony Yang ; Denis Honeychurch
San Joaquin Delta Community College, Trustee Area 4 | Charles R. Jennings ; Tony Shah
Benicia Unified School District, Trustee Area 1 | Barbara Jones ; Dan Smith
Dixon Unified School District, At-Large | Phil Lockwood ; Julian Y. Cuevas ; Michael Monson
River Delta Unified School District, Trustee Area 1 | Daniel Mahoney ; Michael Mimiaga
Vallejo City Unified School District, Trustee Area 1 | Judith Lerner ; Clarence John Martin Jr. ; Reba Jill Brown
Vallejo City Unified School District, Trustee Area 3 | Rizál "Mr. Riz" V. Aliga ; Irene Reynolds` },
"Sonoma": { office: "https://sonomacounty.gov/administrative-support-and-fiscal-services/registrar-of-voters/elections/november-3-2026-general-election", source: "https://sonomacounty.gov/administrative-support-and-fiscal-services/registrar-of-voters/elections/november-3-2026-general-election-candidates-on-the-ballot", note: "Candidates on the ballot page. Some smaller contests may be omitted.", races: `Supervisor, 2nd District | Joanna Paun (Trustee, Petaluma Jt. Union High School District, Area 5) ; Sylvia Lemus (Councilmember/Business Owner)
Supervisor, 4th District | Tom Schwedhelm (Small Business Owner) ; Melanie Bagby (Business Owner)
Sonoma County Board of Education, Trustee Area 2 | Jonathan Lenz (Educator) ; Caitlin Quinn (Nonprofit Union President)
Mayor, City of Petaluma | John Hanania (Small Business Owner) ; Kevin McDonnell (Petaluma City Mayor, Incumbent) ; Shelina Moreda (Businesswoman/Farmer/Athlete)
Mayor, Town of Windsor | Tanya Potter (Councilmember/Police Sergeant, Incumbent) ; Rick Massell (Retired Educator)
Council, City of Cloverdale (up to 3) | Steve Kawa (Small Business Owner) ; Kimberly Kern (Public School Superintendent) ; Will Carter (Cloverdale Business Owner) ; Chris Parker (Retired Police Chief) ; Jenn Neylon (Chief Business Officer) ; Colleen Shields (Massage Therapist/Bookkeeper) ; Kelly Spagnola (Community Volunteer) ; Marjorie A Morgenstern (Incumbent) ; Andrés Marquez (Appointed Incumbent)
City Treasurer, City of Cloverdale | No candidates
Council, City of Healdsburg, District 2 | Alex Wood (Appointed Planning Commissioner) ; Scott Pratt (Commercial Advertising Producer) ; Mathew Lopez (Math Teacher)
Council, City of Healdsburg, District 4 | Chris Herrod (Healdsburg City Councilmember)
Council, City of Petaluma, District 1 | Janice Cader Thompson (Petaluma City Councilmember, Incumbent) ; Alan W. Lapierre (Property Manager) ; Nate Martin (Retail Manager)
Council, City of Petaluma, District 2 | Brent Newell (Environmental Attorney) ; John Shribbs (Incumbent)
Council, City of Petaluma, District 3 | Karen Nau (Incumbent) ; Eric Vazquez (Affordable Housing Advocate)
Council, City of Rohnert Park, District 2 | Paul Carey (Military Operations Instructor) ; Michael DeSimone (Healthcare Director/Realtor) ; Linda (Khoury) Tams (Business Owner/Realtor)
Council, City of Rohnert Park, District 5 | Susan Hollingsworth Adams (Incumbent) ; Arlene G. Linder (Retired Artist) ; Mauricio Barreto (Retired Peace Officer)
Council, City of Santa Rosa, District 2 | Mark Stapp (City Councilmember, Incumbent)
Council, City of Santa Rosa, District 4 | Melanie Jones-Carter (Non-Profit Board Member) ; Terry Sanders (Planning Commissioner/Businessperson)
Council, City of Santa Rosa, District 6 | Jeff Okrepkie (City Councilmember, Incumbent)
Council, City of Sebastopol (up to 3) | Ian Hoff (Engineer/Business Owner) ; James Woodruff (Welder/Fabricator) ; Kyreen Jorgensen (SMART Board Clerk) ; Brandie L. Solovay (Attorney) ; Jill McLewis (Incumbent) ; Sandra Maurer (Incumbent) ; Erin Mitchell (Environmental Planning Student)
Council, City of Sonoma, District 1 | Peggy Hutton (Business Owner) ; Julian Mackie (NonProfit Executive Director) ; Michael L. Menefee (Retired Firefighter Paramedic)
Town Council, Town of Windsor, District 1 | Evan Kubota (Security Executive) ; Gina Fortino Dickson (Attorney/Planning Commissioner)
Town Council, Town of Windsor, District 4 | Meredith Rennie (Certified Public Accountant)
SRJC Governing Board, Trustee Area 5 | Leticia Contreras (Anthropologist/Archaeologist) ; Dorothy Battenfeld (SRJC Trustee/Educator)
SRJC Governing Board, Trustee Area 7 | Kateliyn Rutkowski (Homemaker/Student) ; Michael Valdovinos (Trustee, SRJC Area 7)
Calistoga Joint Unified School District (up to 2) | Irene Pena (School Psychologist) ; Rebecca Sager (Teacher) ; Cecilia Ramirez (Hairdresser/Parent) ; Laurel Rios (Incumbent)
Cotati-Rohnert Park Unified School District, Trustee Area 1 | Angela Marie Scardina (Educator) ; Leff Brown (Incumbent) ; Nathan Toister (Post-Secondary Educator)
Sonoma Valley Unified School District, Trustee Area 1 | Amanda Radzik (Parent/Logistics Manager) ; Susan Joyce McIntosh (Writer)
Windsor Unified School District (up to 3) | Rich Carnation (Incumbent) ; Stephanie Ahmad (Incumbent) ; Patricia "Trish" Donoho (Business Analytics Director) ; Michael Brown (Local Retail Salesperson)
Santa Rosa High School District, Trustee Area 2 | Shaun A. Du Fosee (Appointed Incumbent) ; Teresa A. Medina (Program Coordinator)
Petaluma Joint Union High School District, Trustee Area 3 | Laura Holmes (Parent/HR Consultant) ; John Garcia (Physician/Medical Director)
Petaluma Joint Union High School District, Trustee Area 5 | John La Bare (Operations Manager/Father) ; Sarah Seitchik Sebastian (Non-Profit Director/Realtor)
West Sonoma County Union High School District, Trustee Area 5 | Dani Sheehan-Meyer (Community Volunteer) ; Lewis Buchner (Incumbent)
Harmony Union School District (up to 3) | Jacquelyn Wilson (Appointed Incumbent) ; Michael Podshadley (Small Business Owner) ; Tiffany Danielle Monroe (Parent/Corporate Attorney) ; Jasmin Tokatlian (Parent)
Monte Rio Union School District, Full Term (up to 2) | Mike Wilder (Carnivorous Plant Conjuror) ; Craig Baker (Retired School Superintendent) ; Melissa Frost (Appointed Incumbent)
Twin Hills Union School District (up to 3) | Rebecca Houghton (Incumbent) ; Jeff Harding (Incumbent) ; Anna-Maria Guzman (Retired Educator) ; John Moise (Incumbent)
Two Rock Union School District (up to 3) | Nicolas Noyes (Incumbent) ; Joel Ruiz (School Trustee/Firefighter) ; Laura B. Gutierrez (Mother/Medical Assistant) ; Mauricio Gutierrez (Heavy Equipment Operator) ; John C. Martin (School Board Trustee)
Waugh School District (up to 3) | Christine D. Pieper (Incumbent) ; Dylan Lloyd (Parent/Cloud Architect) ; Denise Bugbee (Incumbent) ; Kevin Gushue (Accountant)
Director, Gold Ridge Fire Protection District (up to 4) | David Warburg (District Director) ; Domenico Carinalli Jr (District Director) ; Steve E Petrucci (District Director) ; Doug Jones (Firefighter) ; Tara Daniels (Firefighter) ; Shannon J Shaffer-Killey (Deputy Fire Marshal) ; Robert Gloeckner (District Director) ; Kathleen Molloy Gilbraith (EMT/Lifeguard/Parent) ; Christina Gibbs (Firefighter/Parent)
Director, Sonoma County Fire District (up to 3) | Steve Klick (District Director) ; Richard H. Alpert (Sculptor/Filmmaker) ; Gary So (District Director) ; Robert M. Briare (District Director)` },
"Stanislaus": { office: "https://www.stanvote.com/scheduled-elections.shtm", source: "https://stanvote.gov/pdf/candidate-list.pdf", note: "No supervisor, county office or judge contests on the list. The PDF text did not clearly label the city for several mayor/council contests; those are marked Unlabeled city.", races: `Ceres - Council Member, District 1 | Gary M. Condit (Sheriff's Office Analyst) ; Dorie Perez (Educator)
Ceres - Council Member, District 2 | Galen Guzman (Family Nurse Practitioner) ; Jorge Guerrero Jr. (Ceres Youth Coach) ; Rosalinda L. Vierra (Councilmember, Incumbent)
Hughson - Mayor | George R. Carr (Incumbent) ; Geoff Powers ; Sam Rush
Hughson - Council Member (Vote for 2) | Julie Ann Strain (Incumbent) ; Brian Evans
Modesto - Council Member, District 2 | Eric E. Alvarez (Modesto City Councilmember, Incumbent) ; Jon Rodriguez (Merchant Mariner) ; Juan Telles (Non-Profit Project Coordinator)
Modesto - Council Member, District 4 | Nick Bavaro (Modesto City Councilmember, Incumbent)
Modesto - Council Member, District 5 | Jeremiah Williams (Councilmember/Businessman, Incumbent) ; Jared Sylvia (Data Scientist)
Unlabeled city - Mayor | Matthew L. Harden (Procurement Manager/Parent) ; Casey Graham (Incumbent)
Unlabeled city - Council Member (Vote for 2) | Brett C. Short (Police Lieutenant) ; Scott Ball (Incumbent) ; Shane Tomlinson (Incumbent)
Unlabeled city - Mayor | Cherilyn Bairos (Incumbent)
Unlabeled city - Council Member (Vote for 2) | Sal Hernandez (Correctional Officer) ; Christopher Chavez (Business Owner) ; Benjamin Amaral (Security Officer) ; Fred Smith (Business Owner) ; Mary Buchanan (Retired Sales Executive) ; Kayleigh Gilbert (Incumbent)
Unlabeled city - Mayor | Gabriela Hernandez (Patterson City Councilmember) ; Michael S. Clauzel (Incumbent)
Unlabeled city - Council Member, District B | Chichi Jack (Stanislaus County Board of Education Board Member) ; Carlos E. Ortega (Software Administrator)
Unlabeled city - Council Member, District D | Carlos Roque (Incumbent)
Unlabeled city - Council Member, District 1 | Nai N. Sosongkham (Non-Profit Program Manager) ; Jeanette Reyes (Community Engagement Coordinator) ; Sherry Fenn (Private Investigator) ; Luis Uribe (Incumbent)
Unlabeled city - Council Member, District 3 | Carissa Commons (Hospice Nurse/Mother) ; Sammi Martinez (Fraud Investigation Technician)
Unlabeled city - Mayor | Kelley M. Coelho (Private Investigator) ; Amy Bublak (Mayor, Incumbent) ; Jim Reape (Family Nurse Practictioner)
Unlabeled city - Council Member, District 1 | Kevin Bixel (Physician Assistant, Incumbent) ; Jeremy Rocha (Business Owner)
Unlabeled city - Council Member, District 3 | Cassandra Abram (Optometrist, Incumbent) ; Ryan Taylor (Business Owner)
Unlabeled city - Council Member (Vote for 2) | Christine R. Harris (Incumbent) ; Jeremy T. Hedden (Retail Merchandiser) ; Todd R. Valdez (Sales Consultant) ; Desiree Turnbough (Accounting Clerk)
Yosemite CCD, Trustee Area 1 | Don Davis (Incumbent) ; William Andrew Dunn (Educational Consultant)
Yosemite CCD, Trustee Area 2 | Debra Hendricks (Retired School Superintendent) ; David Rico (Veteran's Services Aide)
Yosemite CCD, Trustee Area 4 | Jenny Nicolau (Incumbent) ; Ryan Segoviano (Teacher)
Denair USD (Vote for 2) | Gaby Cortes (Mother/Educator) ; Kathi Dunham-Filson (Student Advocate/Educator, Incumbent) ; Mike Baker (Lineman/Cattle Rancher) ; Billy Ray Myers (Incumbent)
Empire USD, Area 4 | Kevin Oliver (Youth Minister) ; Gina R. Smith (Incumbent)
Hart-Ransom Union SD (Vote for 3) | Jeff Wenger (Parent/Farmer) ; Brett Azevedo (Farmer, Incumbent) ; Sandy Riggins (Incumbent) ; Mark Gonzales (Teacher) ; Nefi Lopez (Parent/Realtor/Coach) ; Cindy Marks (Incumbent) ; Debra L. Brady (Retired Pastor) ; Michelle Tomlinson (Community Volunteer) ; Adolfo Lopez (Incumbent) ; Fabiola Q. Garcia (Parent)
Newman-Crows Landing USD, Area 2 | Don Cabral Jr. (Incumbent) ; Hugo Luna (School District Auditor)
Riverbank USD, Area 2 | Katie Wedge (Incumbent) ; Martha E. Gonzalez (Businesswoman/Student Advocate)
Roberts Ferry USD, Short Term | Nic West (Local Business Owner) ; Julia Lynn Ichord (Cattle Rancher, Incumbent)
Salida USD, Area 1 | Amelia B. Henson (Retired Corporate Advertiser) ; John Bartlett (Teacher/Athletic Coach)
Shiloh SD (Vote for 2) | Eric R. Ott (Farmer/Volunteer Firefighter) ; George Avila (Incumbent) ; Becki Scharffer (Retired Executive Assistant)
Stanislaus Union SD, Area 1 | Joel Campos (Parent/Transit Planner) ; John Gunderson (Educator) ; Michael Tognotti (Incumbent)
Sylvan Union SD, Area 3 | Christine Harvey (Teacher/School Trustee, Incumbent) ; Johnathan Stevens (Project Manager)
Turlock USD, Area 4 | Mary Jackson (Incumbent) ; Jayden Betbabanta (Student Government Officer)
Salida Fire Protection District (Vote for 3) | Mark B. Stone (Incumbent) ; Robert J. Boer (Farmer/Volunteer Firefighter) ; Tom Bert (Incumbent) ; Tana Goff (Incumbent)
Modesto Irrigation District, Division 2 | Janice E. Keating (MID Director, Incumbent) ; John Van Oostende (Farmer/Businessman) ; Mike Moradian (Small Business Owner)
Modesto Irrigation District, Division 3 | Dominic Giorgi (Mechanic/Rodeo Cowboy) ; Robert N. Frobose (Farmer/MID Director, Incumbent)
Modesto Irrigation District, Division 4 | Brad Johnson (Technical Support Representative) ; John Boer IV (Farmer/Volunteer Firefighter, Incumbent)
Western Hills Water District (Vote for 3) | Mark Kovich (Incumbent) ; Martin Johnson (Incumbent) ; Theron "Terry" D. Ledford (Community Volunteer) ; Steven Stockmal (Customer Success Manager) ; John P. Grace (Retired Marketing Director)
Del Puerto Health Care District, Zone 1, Short Term | Debbie Antigua (Appointed Incumbent) ; Theron "Terry" D. Ledford (Community Volunteer)
Westside Community Health Care District, Zone 2 | Ed Brooks (Healthcare Business Owner) ; Sandra Walsh-Guajardo (Incumbent)
Westside Community Health Care District, Zone 3, Short Term | Ashley Casteel (Appointed Incumbent) ; Kevin Rapoza (Paramedic)` },
"Sutter": { office: "https://www.sutter.gov/government/county-departments/clerk-recorder/elections", source: "https://www.sutter.gov/home/showpublisheddocument/9811/639215407237283913", note: "Candidate list as of 8/12/2026 5:00 PM. Ballot designations not included in source.", races: `Yuba City Council, District 1 | Dave Shaw (Incumbent)
Yuba City Council, District 2 | Marc J Boomgaarden (Incumbent)
Yuba City Council, District 3 | Mike Pasquale (Incumbent)
City of Live Oak Council | Cruz Ulysses Fuentes Mora ; Ulises B. Teyes ; Jeramy Chapdelanie (Incumbent) ; Noel Grove
Sutter County Board of Education, Trustee Area 3 | Kash Gill (Incumbent)
Sutter County Board of Education, Trustee Area 4 | Kathy Walker
Yolo County Board of Education, Trustee Area 5 | Julian Munoz (Incumbent)
Yuba Community College, Trustee Area 1 | Richard "Ric" Teagarden (Incumbent)
Yuba Community College, Trustee Area 3 | Bill Cornelius (Incumbent)
Yuba City Unified School District, Trustee Area 1 | Manmeet "Munny" Toor ; Londa Lamb (Incumbent)
Yuba City Unified School District, Trustee Area 2 | Thomas Zaragoza ; Kjerstin Ciociola (Incumbent) ; Russ Selken
Yuba City Unified School District, Trustee Area 4 | Sukhraj Gill ; Brian Lowe
Yuba City Unified School District, Trustee Area 5 | Greg Quilty (Incumbent)
Live Oak Unified School District | Clay Goodman (Incumbent) ; Roger Christianson (Incumbent)
Brittan School District | Brandon McReynolds (Incumbent) ; Heather Barnes (Incumbent)
Browns School District | Matthew P. Knieriem (Incumbent) ; Ondrea Gallagher (Incumbent)
East Nicolaus Joint Unified School District | Mikaela Hudson ; Carrie Peterson
Franklin School District | Aaron Murphy (Incumbent)
Marcum Illinois School District | Adam Michel ; Elise Nelson (Incumbent) ; Emily Mintz Daddow (Incumbent)
Meridian School District | Suezana Davis (Incumbent)
Nuestro School District | Emily Morton (Incumbent) ; Bethany Schmidl (Incumbent)
Pleasant Grove Joint Unified School District (2 seats) | No candidates listed
Pleasant Grove Joint Unified School District (short term) | No candidates listed
Sutter Union High School District | Doug Ahlers (Incumbent) ; Lori Franco ; Frank Gibson
Winship-Robbins School District | Patricia N. Van Ruiten (Incumbent) ; Jamellh Mohsen (Incumbent) ; Aida Castillo
Levee District 9 | Michael Morris (Incumbent)
Sutter Community Services District | Allan Brown (Incumbent) ; Joel Farias (Incumbent)` },
"Tehama": { office: "https://www.tehama.gov/?p=944", source: "https://www.tehama.gov/wp-content/uploads/2026/08/8.10.2026-Qualified-List-of-Candidates.pdf", note: "Qualified list dated 8/10/2026 (before extension period closed); may be preliminary. Contests marked (from Corning Observer) come from its Nov. 11, 2026 results article: https://www.appeal-democrat.com/corning_observer/election-results-so-far/article_46ea64fe-ebeb-4b09-9e00-166559d6a487.html", races: `City of Corning Mayor | Jose "Chuy" Valerio (Realtor) ; Robert Snow (Plant Supervisor)
City of Corning City Council | Stefano "Steve" Miraglia ; David L. Demo (Incumbent)
City of Red Bluff City Council | William Ahmad Ellis ; Kris Deiters (City Council Member) ; Marcella White (Elementary School Teacher) ; Cassandre "Cassie" Pope (Appointed Incumbent)
City of Tehama City Council | James W. Bacquet (Incumbent) ; Janine Weston (Appointed Incumbent) ; Robert E Mitchell (Incumbent) ; Lynda Cameron (Appointed Incumbent)
Corning Union High School District Governing Board | Cody Lamb (Incumbent) ; James Erick Lodin (Truck Driver) ; William A. (Tony) Turri (Incumbent) ; Tianna Pitner ; Natalie Hicks (Elementary School Principal)
Corning Union Elementary School District (from Corning Observer) | Rhonda K. Holland ; Helen M. Pitkin ; Lexie Mason Duby
Gerber School District (from Corning Observer) | Jessica Brown ; Lauren Kobata Burnette ; Cara Sisneros` },
"Trinity": { source: "https://trinitycounty.org/DocumentCenter/View/4190/August-17-2026-Certified-List-of-Candidates?bidId=", sourceLabel: "Trinity County Elections, certified list of candidates (Aug. 17, 2026)", official: true, more: 0, note: "The county reports two local contests on the ballot: Mountain Communities Healthcare District and Weaverville Community Services District. Weaverville CSD candidates are not shown because the county document could not be read reliably. Other seats were filled by appointment.", races: `Mountain Communities Healthcare District (3 seats) | Laura Ecklin ; Jennifer Flint ; Dero Forslund ; Marianne Keesee ; Sarah Sheetz ; Chad Smith` },
"Tulare": { source: "https://thesungazette.com/article/news/2026/11/11/third-preliminary-election-results-update/", sourceLabel: "The Sun-Gazette, election results update", official: false, more: 36, note: "Cross-checked with Valley Voice election results (ourvalleyvoice.com, Nov. 4, 2026). Sources list contested races only; hospital, special district and smaller school races were not listed (one local analysis cites 64 contested races countywide). County results page and candidate list were not reachable.", races: `Tulare County Supervisor, District 4 | Ian Bakke ; Eddie Valero
Tulare County Board of Education, District 1 | Juan Arzola ; Sandra R. Burnitzki
Visalia City Council, District 4 | Emmanuel Hernandez Soto ; Nick Kastle
Visalia City Council, District 5 | Esther Perez ; Steven Nelsen ; Jose Sosa Wences ; Justin Stie
Tulare City Council, District 4 | Steve Celentano ; Freddie Gonzalez
Porterville City Council, District 1 | Scott Bowler ; Paul D. Vera
Porterville City Council, District 2 | Taha Saleh ; Greg Meister
Exeter City Council, District C | Frankie Alves ; Brittney Shull
Farmersville City Council, At-large (3 seats) | Tina Hernandez ; Crystal Johnson ; Carrie Elaine Ortiz ; Paul Boyer ; Danny Valdovinos Jr.
Lindsay City Council, At-large (2 seats) | Adrian Solis ; Denyse Rodriguez ; Anita Gustuson ; Stephanie Velasquez
Woodlake City Council, At-large (3 seats) | Frances S. Ortiz ; Josh Diaz ; Florencio Guerra Jr. ; William "Memo" Valero
College of the Sequoias, Area 1 | Robert Aguilar ; Louis Lyons
College of the Sequoias, Area 2 | Kenneth B. Nunes ; C. Kristina Roper
College of the Sequoias, Area 5 | John Lehn ; Susie Nava
Visalia Unified School District, Area 1 | Stacy Boyce ; Walta S. Gamoian
Visalia Unified School District, Area 4 | Todd L. Oto ; Efrain Becerra
Porterville Unified School District, Area 3 | Marina Chavez ; Pete Lara Jr.
Porterville Unified School District, Area 4 | Lillian M. Durbin ; Greg A. Meister
Porterville Unified School District, Area 5 | Felipe A. Martinez ; Jose Tapia
Porterville Unified School District, Area 7 | Jim Carson ; Rudy Ruiz
Cutler-Orosi Unified School District, Area 1 (Short-term) | Margie Salazar ; Karen Gonzalez
Cutler-Orosi Unified School District, Area 2 (2 seats) | Gloria Cachu ; Rebecca Jimenez ; Julio Zapien Sr. ; Javier Quevedo ; Raul Meraz
Cutler-Orosi Unified School District, Area 3 | Sandra Williams ; Ibis Lopez ; Chris Mendonca
Lindsay Unified School District, Area 1 | A. Vahnn Blue ; Brenda Gonzalez-Ceja` },
"Tuolumne": { source: "https://www.uniondemocrat.com/news/article_c32e1d19-8ebf-40d5-a70b-095713b983e1.html", sourceLabel: "The Union Democrat, local races headed to November ballot", official: false, more: 0, note: "Cross-checked with myMotherLode.com election results page. Only contested races on the ballot are listed; the Union Democrat reports Sonora City Council and many school, fire, sanitary and utility district seats were uncontested and filled by appointment in lieu of election. County candidate filing report PDF failed to load.", races: `Tuolumne County Supervisor, District 2 | Ryan Campbell (Incumbent) ; Juli Healy
Yosemite Community College District, Trustee Area 1 | Don Davis (Incumbent) ; William Andrew Dunn
Columbia Elementary School District (3 seats) | Tom Stewart (Incumbent) ; Jeff Wittman (Incumbent) ; Mary Bickley ; Matt Hawkins
Summerville Union High School District (3 seats) | Chantal Fowler (Incumbent) ; Kurt Bayers (Incumbent) ; Randy Richter (Incumbent) ; Casey Kerns
Groveland Community Services District (3 seats) | John Armstrong (Incumbent) ; Robert Swan (Incumbent) ; Robert W. Turney Sr. (Incumbent) ; Bruce M. Thompson ; Donald Felts ; Bruce Dudley ; Steve Perreia
Tuolumne Utilities District, Division 1 | Ron Ringen (Incumbent) ; Tom Crosby` },
"Ventura": { source: "https://www.nbclosangeles.com/elections/ventura-county-2026-november-election-results/3964038/", sourceLabel: "NBC Los Angeles, Ventura County November 2026 results page", official: false, more: 0, note: "Covers city council and mayor contests only; the source lists no county, judicial, school board or special district candidate contests, and no official Ventura County results page could be reached.", races: `Camarillo City Council, District 1 | David Tennessen ; Vishnu Patel
Camarillo City Council, District 2 | Susan Santangelo ; Dan Gober ; Sylvia Garcia
Camarillo City Council, District 5 | David Schlangen ; Martita Martinez-Bravo
Port Hueneme City Council | Laura Hernandez ; Martha McQueen-Legohn ; James Importante ; Steven Gama ; Julio Kollerbohm
Moorpark City Council, District 1 | Renee Delgado ; David Palos
Ojai City Council, District 1 | Jordan Garst ; Leslie Rule
Ojai City Council, District 2 | Rachel Lang ; Larry Steingold
Oxnard City Council, District 1 | Bert Perello ; John Barrick ; Eduardo Huerta
Oxnard City Council, District 2 | Gabriel Teran ; Lizanne Nañez
Oxnard City Council, District 5 | Gabriela Basua ; Noemi Corpuz
Ventura City Council, District 1 | Liz Campos ; Crawford Coates
Ventura City Council, District 4 | Jeannette Sanchez-Palacios ; Scott Shoemake ; Richard Rosin ; Kyle Clark
Ventura City Council, District 5 | Vernon Alstot ; Bill McReynolds
Ventura City Council, District 6 | Karba Eckley ; Noe Vega ; Danny Carrillo ; James Loughrie ; Steven Almcrantz ; Kevin Daly
Santa Paula City Council, District 2 | Jenny Crosswhite ; Jenny Yarbrough
Santa Paula City Council, District 4 | Merisa Garcia ; Nancy Grass ; John Marquez ; Angel Garza
Simi Valley Mayor | Mike Judge ; Kareem Jubran ; Dee Cavanaugh ; Wayne Holland ; Robert Clarizio
Simi Valley City Council, District 1 (Short Term) | Joseph Ayala ; Jill Abele ; Anthony Thompson ; Todd Taylor
Simi Valley City Council, District 2 | Samuel Cohen ; Richard Perini
Simi Valley City Council, District 4 | Natalie Christmann ; D.S. Joshua Gray ; Debra Dickerson ; Scott Juceam
Thousand Oaks City Council, District 1 | Mikey Taylor ; Karen Arreola
Thousand Oaks City Council, District 2 | Kyle Rohrbach ; Gus Gougas
Thousand Oaks City Council, District 3 | David Newman ; Victor Hayek` },
"Yolo": { office: "https://ace.yolocounty.gov/433/Upcoming-Elections", source: "https://ace.yolocounty.gov/391/Candidate-Filings", note: "Compiled from county, municipal, school and special district sub-pages (updated Aug 12, 2026). Only contests on the ballot included.", races: `County Supervisor, District 3 | Dotty Pritchard (County Supervisor's Deputy) ; Mayra Vega (Woodland Councilmember/Businessowner)
Davis City Council, District 1 | Judy Ennis (Commissioner/Nonprofit Director)
Davis City Council, District 4 | Gloria Partida (Councilmember/Business Owner, Incumbent)
West Sacramento City Council, District 3 | Dave Jans (City of West Sacramento Parks Commissioner) ; Preston Jackson (Teacher/Planning Commissioner)
West Sacramento City Council, District 4 | Verna Sulpizio Hull (Mayor Pro Tem, Incumbent) ; Kathy Bailey (Practice Group Director)
Winters City Council, At-Large (up to 3) | Richard Casavecchia (Financial Analyst, Incumbent) ; Carol Scianna (Incumbent) ; Albert Vallecillo (Incumbent) ; Dave Callison (Retired Truck Driver) ; Kelli Villanueva (Business Owner/Parent)
Woodland City Council, District 1 | George Washington (Peer Support Specialist) ; Jesse Ortiz (Retired Educator)
Woodland City Council, District 3 | Tania Garcia-Cadena (Incumbent)
Davis Joint Unified School District, Trustee Area 1 | Colleen Zern (Attorney/Lecturer/Parent) ; Dorte Jensen (Small Business Owner)
Davis Joint Unified School District, Trustee Area 3 | Joe DiNunzio (School Boardmember/Professor, Incumbent) ; Kurt Wendlenner (Parent/Nonprofit Attorney)
Davis Joint Unified School District, Trustee Area 4 | Elizabeth Moon (Parent/School Boardmember, Incumbent) ; Beth Bourne (Mother)
River Delta Unified School District, Trustee Area 5 | Annafiina Swenson (Parent) ; Daniel Merwin (Education Advocate/Parent)
Washington Unified School District, Trustee Area 1 | Virginia Coffey (School Boardmember/Parent, Incumbent) ; Maria Grijalva (Nonprofit Organization Director)
Woodland Joint Unified School District, Trustee Area 7 | Chukwunedum (Chuck) Amajioyi (Small Business Owner) ; Eric Garber (School Principal/Parent)
Knights Landing Community Services District, Short Term | Teresa Guerrero ; Donald Gonzales` },
"Yuba": { office: "https://www.yuba.gov/elections", source: "https://www.yuba.gov/Documents/Departments/Departments%20E%20to%20K/Elections/Upcoming%20Election/Candidate%20Statements/LocalCandidateList.pdf", note: "Candidate filing status report; ballot designations not included. A City of Wheatland Council contest is referenced on the county page but was not in the extracted list.", races: `Marysville Joint Unified School District, Trustee Area 3 | Chong Yang (Incumbent) ; James L Carpenter
Nevada Joint Union High School, Trustee Area 1 | Olivia Pritchett (Incumbent) ; Nina Kopp
Plumas Lake Elementary School District, Full Term (3 seats) | Aaron Cask (Incumbent) ; Michael Williamson ; Veronica Brown (Incumbent) ; Meri Kaftan
Plumas Lake Elementary School District, Short Term | Angela Covil ; Michael J Jones
Wheatland School District, Full Term (3 seats) | Austin Bishop ; Taylor Zapata (Incumbent) ; Lance Christensen ; Joe Waltz
Wheatland School District, Short Term | Kristina Stineman ; Tarryn Capps
Wheatland Union High School District (2 seats) | Kuulei Moreno ; Rich Rivera ; Ryan Belflower (Incumbent)
Dobbins/Oregon House Fire Protection District (2 seats) | Dustin Strain (Incumbent) ; Bart Young (Incumbent) ; Meghan Hill
Smartsville Fire Protection District (2 seats) | John Fuschich (Incumbent) ; Daniel Zuber (Incumbent) ; Vaughn O'Malley
Linda County Water District, Division 1 | Richard Brannan (Incumbent) ; Samuel Fuhrer
Linda County Water District, Division 5 | Gordon Stevens (Incumbent) ; Ransom Shackelford
Olivehurst Public Utility District, District 2 | John Floe (Incumbent) ; Tom McWhorter
Olivehurst Public Utility District, District 3 | Mary Jane Griego (Incumbent) ; John Jones` },
};
