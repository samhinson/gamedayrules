
import json

VERIFIED = "2026-12-23"
NFL_BAG_URL = "https://www.nfl.com/legal/clear-bag-policy"

NS = lambda what: {"status": "not-stated", "note": f"Not stated on the official page we checked. {what}".strip()}
GATE_CHECK = "Check at the gate; policies can vary by event."

def item(status, note):
    return {"status": status, "note": note}

NFL_CLEAR_RULES = [
    'One clear plastic, vinyl or PVC bag no larger than 12" x 6" x 12" (clear backpacks, clear fanny packs and clear cinch bags within those dimensions are OK).',
    'Or one one-gallon clear plastic freezer bag (Ziploc or similar).',
    'Plus one small clutch or wallet no larger than 4.5" x 6.5", with or without a strap.',
    'No backpacks, purses, fanny packs, cinch bags, camera/binocular cases or diaper bags unless they are clear and within the size limit.',
]

venues = []

def nfl(slug, name, teams, city, state, source_url, source_label, *, rules=None, max_dims='12" x 6" x 12" clear bag + 4.5" x 6.5" clutch',
        verdict="clear-bag", label="Clear bag", medical=None, diaper=None, bagcheck="Not stated on the official page we checked.",
        chargers=None, water=None, cameras=None, signs=None, umbrellas=None, cashless=None, cashnote=None,
        mobile=None, mobilenote=None, parking=None, transit=None, notes=None):
    v = {
        "slug": slug, "name": name, "league": "NFL", "teams": teams, "city": city, "state": state,
        "bagPolicy": {
            "verdict": verdict, "label": label, "maxDimensions": max_dims,
            "rules": rules or NFL_CLEAR_RULES,
            "medicalException": medical or "Exceptions are made for medically necessary items after inspection (NFL clear bag policy).",
            "diaperBagException": diaper or "Diaper bags are not allowed unless clear and within the size limit; carry diapers and wipes in an approved clear bag (NFL clear bag policy).",
            "bagCheck": bagcheck,
        },
        "items": {
            "portableChargers": chargers or NS("Assume chargers must fit in your approved bag."),
            "waterBottles": water or NS("Outside drinks are generally prohibited at NFL stadiums."),
            "cameras": cameras or NS("Assume no professional cameras or detachable lenses."),
            "signs": signs or NS("Signs with offensive content are never allowed."),
            "umbrellas": umbrellas or NS(""),
        },
        "cashless": cashless if isinstance(cashless, dict) else {"status": cashless or "not-confirmed", "note": cashnote or "Cashless status not confirmed on the official page we checked. Bring a card or mobile wallet."},
        "mobileTicketing": {"required": mobile, "note": mobilenote or "Most NFL teams use mobile tickets in the team app or Ticketmaster. Load tickets before you arrive."},
        "parking": parking or ["Prepay parking online when available; stadium lots are typically cashless."],
        "transit": transit or ["Check the official stadium site for transit, rideshare and drop-off details."],
        "officialSource": {"url": source_url, "label": source_label},
        "lastVerified": VERIFIED,
    }
    if notes: v["notes"] = notes
    venues.append(v)

CASH = lambda note: {"status": "cashless", "note": note}

# ---------------- NFL ----------------
nfl("state-farm-stadium", "State Farm Stadium", ["Arizona Cardinals"], "Glendale", "AZ",
    "https://www.statefarmstadium.com/clear-bag-policy", "State Farm Stadium Clear Bag Policy",
    diaper="Diapers and wipes must be in a clear bag; diaper bags are prohibited.",
    water=item("restricted", 'One plain bottled water is referenced among allowed beverages; sports drinks and flavored water are not permitted. See the official page.'),
    cameras=item("allowed", "Personal still-photo cameras are welcome."),
    cashless="cashless", cashnote="State Farm Stadium and the Cardinals use a cashless, contactless approach for food, beverage and merchandise.",
    mobile=True, mobilenote="Digital ticketing via the Cardinals; see azcardinals.com/digitaltickets.",
    chargers=item("allowed", "Charging stations / portable charger rentals are located on multiple levels (e.g. Main Level sections 104, 123, 136)."))

nfl("mercedes-benz-stadium", "Mercedes-Benz Stadium", ["Atlanta Falcons"], "Atlanta", "GA",
    "https://www.mercedesbenzstadium.com/visit/a-to-z-guide", "Mercedes-Benz Stadium A-Z Guide",
    diaper="Diaper bags must be clear and comply with the bag-size requirements. Baby items must be carried in an approved clear bag.",
    signs=item("restricted", "Banners, handheld signs and flags may not exceed 3 ft x 5 ft."),
    cashless="cashless", cashnote="Mercedes-Benz Stadium is a cashless venue; cash-to-card kiosks are available.",
    mobile=True, mobilenote="A mobile ticket is required for entry.")

nfl("m-t-bank-stadium", "M&T Bank Stadium", ["Baltimore Ravens"], "Baltimore", "MD",
    "https://www.baltimoreravens.com/game-day/nfl-bag-policy", "Ravens NFL Bag Policy",
    diaper="Put child/diaper necessities into an approved clear bag.",
    signs=item("restricted", "Banners are permitted if not commercial, political or offensive."),
    cashless="cashless", cashnote="M&T Bank Stadium is a cashless venue; reverse ATMs on the lower level, club level and upper level.",
    transit=["MTA Maryland park-and-ride and transit; call 410-539-5000 or visit mta.maryland.gov."])

nfl("highmark-stadium", "Highmark Stadium", ["Buffalo Bills"], "Orchard Park", "NY",
    "https://www.buffalobills.com/stadium/a-z-guide", "Highmark Stadium A-Z Guide",
    diaper="Diaper bags accompanied by a child are approved.",
    cameras=item("restricted", "Still cameras permitted; video cameras and cameras with extended lenses restricted."),
    water=item("prohibited", "Bottles, thermoses and other beverage containers are not permitted."),
    signs=item("restricted", "Banners and signs generally permitted unless stadium management deems otherwise."),
    chargers=item("allowed", "ChargeFUZE portable charger rentals available."),
    cashless="cashless", cashnote="All concession and retail locations accept cashless payment only; two reverse ATMs on site.",
    notes=["New Highmark Stadium opened for the 2026 season."])

nfl("bank-of-america-stadium", "Bank of America Stadium", ["Carolina Panthers"], "Charlotte", "NC",
    "https://www.bankofamericastadium.com/stadium/boastadiumpolicies.html", "Bank of America Stadium Fan Guide",
    rules=[
        'Transparent plastic, vinyl or PVC bag no larger than 12" x 6" x 12", or',
        'A purse, bag or clutch no larger than 4.5" x 6.5".',
        'All non-transparent bags (backpacks, cinch bags, fanny packs, diaper bags, camera/binocular cases) and purses larger than 4.5" x 6.5" are prohibited.',
    ],
    water=item("restricted", "Two sealed, non-flavored 16.9 oz water bottles per person are allowed."),
    cameras=item("restricted", "Compact still cameras and binoculars permitted; video cameras, GoPros, tripods, selfie sticks and detachable lenses prohibited."),
    umbrellas=item("prohibited", "Umbrellas are on the prohibited list."),
    signs=item("restricted", "Banners, signs and flags must be football or event related with no commercial or political messages."),
    chargers=item("allowed", "EZ Charger rental kiosks offer mobile power banks."),
    cashless="cashless", cashnote="Cashless facility; credit, debit, touch-free payment or the Panthers app. Prepaid debit cards accepted.",
    mobile=True, mobilenote="All entry is via mobile tickets in the Panthers app or Ticketmaster.")

nfl("soldier-field", "Soldier Field", ["Chicago Bears"], "Chicago", "IL",
    "https://www.soldierfield.com/plan-your-visit/bag-policy", "Soldier Field Bag Policy",
    signs=item("restricted", "Banners, flags and signs permitted if they don't obstruct others' views."),
    cashless="cashless", cashnote="Soldier Field is a cashless venue.")

nfl("paycor-stadium", "Paycor Stadium", ["Cincinnati Bengals"], "Cincinnati", "OH",
    "https://www.bengals.com/stadium/prohibited-items-bag-policy", "Paycor Stadium Prohibited Items and Bag Policy",
    diaper="Diapers and wipes can be carried in a clear bag; non-clear diaper bags are not permitted.")

nfl("huntington-bank-field", "Huntington Bank Field", ["Cleveland Browns"], "Cleveland", "OH",
    "https://huntingtonbankfield.com/clear-bag-prohibited-items/", "Huntington Bank Field Clear Bag & Prohibited Items",
    diaper="Diaper bags (with an appropriately aged child), nursing bags and medical bags are permitted after inspection at the medical exception entrances (Southwest or Southeast Canada Dry City Club entrance).",
    bagcheck="Umbrellas and strollers may be checked at the Bag Check Tent at the SW corner of the stadium.",
    cameras=item("allowed", "For Browns games, cameras and video cameras are allowed if they don't interfere with others."),
    umbrellas=item("prohibited", "Umbrellas are not permitted (may be checked at the Bag Check Tent)."),
    signs=item("restricted", "Banners and signs permitted at most events."),
    cashless="cashless", cashnote="Fully cashless stadium; cash-to-card machines available.")

nfl("att-stadium", "AT&T Stadium", ["Dallas Cowboys"], "Arlington", "TX",
    "https://www.attstadium.com/stadium-info/bags/", "AT&T Stadium Bag Policy",
    cameras=item("restricted", 'Compact still cameras permitted; lenses longer than 3" prohibited.'),
    cashless="cashless", cashnote="Cashless stadium: all food, beverage, parking and retail transactions.")

nfl("empower-field-at-mile-high", "Empower Field at Mile High", ["Denver Broncos"], "Denver", "CO",
    "https://www.empowerfieldatmilehigh.com/clear-bag-policy-1", "Empower Field Clear Bag Policy",
    rules=[
        'Any bag no larger than 4.5" x 6.5", with or without a strap (includes fanny packs and crossbody bags).',
        'Any clear bag no larger than 12" x 6" x 12" (clear backpack, gallon zip-lock bag, clear carry bag, clear cinch bag).',
        'Additional clothing, jackets, blankets and small collapsible umbrellas may be carried in hand.',
    ],
    diaper="Diapers and wipes may be carried in an approved clear bag; diaper bags are not permitted.",
    cameras=item("allowed", "Hand-held still camera photography welcomed for non-commercial use."),
    signs=item("restricted", "Banners, signs or flags larger than 3 ft x 5 ft, not event related, or obstructing views are not allowed."),
    umbrellas=item("restricted", "Small collapsible umbrellas may be carried in hand."))

nfl("ford-field", "Ford Field", ["Detroit Lions"], "Detroit", "MI",
    "https://www.fordfield.com/plan-your-visit/faqs-guest-help", "Ford Field FAQs & Guest Help",
    rules=NFL_CLEAR_RULES[:1] + [NFL_CLEAR_RULES[1], 'Small clutch bag, camera and binocular cases not exceeding 4.5" x 6.5".', NFL_CLEAR_RULES[3]],
    diaper="Strollers, car seat carriers and diaper bags are not permitted.",
    cameras=item("restricted", 'Cameras with lenses longer than five inches are prohibited.'),
    umbrellas=item("restricted", "Large umbrellas are prohibited."),
    water=item("prohibited", "Food, beverages or liquids (cans, bottles, boxes, flasks) are prohibited."))

nfl("lambeau-field", "Lambeau Field", ["Green Bay Packers"], "Green Bay", "WI",
    "https://www.packers.com/lambeau-field/carry-in-policy", "Lambeau Field Carry-In Policy",
    cameras=item("allowed", "Small cameras, binoculars and cell phones acceptable if carried loosely (no cases)."),
    umbrellas=item("prohibited", "Umbrellas are prohibited."),
    cashless="cashless", cashnote="Cashless payment; gameday parking is cashless.",
    parking=["Gameday parking is cashless; official lots listed around $50 on the A-Z guide."])

nfl("nrg-stadium", "NRG Stadium", ["Houston Texans"], "Houston", "TX",
    "https://www.nrgpark.com/a-z-guide/", "NRG Park A-Z Visitor Guide",
    rules=NFL_CLEAR_RULES,
    diaper="Necessary diaper bags and medical bags are subject to inspection before entry.",
    signs=item("restricted", "Handheld banners/signs generally permitted if event related and in good taste."),
    notes=["Bag policies vary per event; all Texans games and NFL events follow the NFL Clear Bag Policy."])

nfl("lucas-oil-stadium", "Lucas Oil Stadium", ["Indianapolis Colts"], "Indianapolis", "IN",
    "https://www.lucasoilstadium.com/attending-an-event/clear-bag-policy/", "Lucas Oil Stadium Clear Bag Policy",
    diaper="All other bags, including diaper bags, must adhere to the clear bag policy. Diapers can be carried in a clear bag.",
    medical="Medical exceptions are permitted at all gates; bags with medical devices and supplies, including breast pumps, are allowed after inspection.",
    water=item("restricted", "An empty plastic water bottle may be brought in and filled at water stations."),
    signs=item("restricted", "Banners permitted on an event-by-event basis if in good taste."),
    cashless="cashless", cashnote="Completely cashless for all events, including retail, concessions, bars and the Colts Pro Shop.")

nfl("everbank-stadium", "EverBank Stadium", ["Jacksonville Jaguars"], "Jacksonville", "FL",
    "https://everbankstadium.com/a-z-guide", "EverBank Stadium A-Z Guide",
    water=item("restricted", "Two 16.9 oz factory-sealed water bottles per ticket allowed for Jaguars games."),
    bagcheck='Dream Finders Fan Lockers available at Gate 1 (small lockers 11" W x 6" H x 15" D).',
    cashless="cashless", cashnote="Cashless venue; ATMs have been removed from the premises.",
    notes=["Outside food is permitted for Jaguars home games if unwrapped and placed in a one-gallon clear plastic bag."])

nfl("arrowhead-stadium", "GEHA Field at Arrowhead Stadium", ["Kansas City Chiefs"], "Kansas City", "MO",
    "https://www.gehafieldatarrowhead.com/plan-your-visit/clear-bag-policy", "Arrowhead Stadium Clear Bag Policy",
    medical="Exceptions for medically necessary items and accessibility needs after security screening.")

nfl("allegiant-stadium", "Allegiant Stadium", ["Las Vegas Raiders"], "Las Vegas", "NV",
    "https://www.allegiantstadium.com/plan-your-visit/a-z-guide", "Allegiant Stadium A-Z Guide",
    rules=[
        'Bags must be clear plastic, vinyl or PVC and must not exceed 12" x 6" x 12".',
        'One-gallon clear plastic freezer bag (Ziploc or similar).',
        'Small clutch bags, purses or wallets, 4.5" x 6.5" x 2" or smaller.',
        'Binoculars allowed; binocular cases are not permitted.',
    ],
    bagcheck="Bag check available: North (Lot B, south of Hacienda Ave), West (5455 Polaris Ave), East (Lot E). $20 per bag, cashless.",
    water=item("restricted", "Empty, soft-sided water bottles are permitted."),
    chargers=item("allowed", "chargeFUZE portable charger rentals via the chargeFUZE app."),
    cashless="cashless", cashnote="Cashless venue; cash not accepted at parking, retail or concessions. Cash-to-card kiosks available.",
    mobile=True, mobilenote="Entry with a valid electronic ticket on a mobile device (or commemorative ticket stock). PDF print-at-home tickets not accepted.",
    transit=["Rideshare, taxi or public transit are the most convenient ways to reach the stadium from Harry Reid International Airport."])

nfl("sofi-stadium", "SoFi Stadium", ["Los Angeles Rams", "Los Angeles Chargers"], "Inglewood", "CA",
    "https://www.sofistadium.com/plan-your-visit/stadium-policies", "SoFi Stadium Stadium Policies",
    diaper="Diaper bags are on the prohibited list; carry baby items in an approved clear bag.",
    water=item("restricted", "One 20 oz factory-sealed plastic water bottle per guest, or one 20 oz empty clear reusable bottle. Hard-sided and collapsible bottles prohibited."),
    cameras=item("restricted", "Still cameras for personal use OK; tripods, monopods and selfie sticks prohibited."),
    signs=item("restricted", "Handheld banners and signs permitted if they don't contain advertising."),
    umbrellas=item("restricted", "Only small, collapsible umbrellas that fit in an approved clear bag."),
    cashless="cashless", cashnote="Cashless facility; all points of sale are credit, debit or gift card only.")

nfl("hard-rock-stadium", "Hard Rock Stadium", ["Miami Dolphins"], "Miami Gardens", "FL",
    "https://www.hardrockstadium.com/stadium-policy/", "Hard Rock Stadium Stadium Policy",
    water=item("restricted", "Factory-sealed plastic bottles of water 20 oz or less permitted; reusable water bottles not permitted."),
    cameras=item("restricted", "Video cameras, monopods, tripods, selfie sticks, audio recorders and professional cameras prohibited."),
    cashless="cashless", cashnote="Cash no longer accepted at parking gates, box office, concessions and retail; ATMs removed.")

nfl("us-bank-stadium", "U.S. Bank Stadium", ["Minnesota Vikings"], "Minneapolis", "MN",
    "https://www.usbankstadium.com/plan-your-visit/a-z-guide", "U.S. Bank Stadium A-Z Guide",
    medical="Medical necessity bags allowed on a case-by-case basis.",
    water=item("restricted", "Vikings games: one 32 oz factory-sealed plastic bottle of water per person."),
    cameras=item("allowed", "Still cameras for personal use welcome."),
    signs=item("restricted", 'Handheld banners and signs 18" x 24" or smaller permitted.'),
    cashless="cashless", cashnote="Cash payments are not accepted inside U.S. Bank Stadium.")

nfl("gillette-stadium", "Gillette Stadium", ["New England Patriots"], "Foxborough", "MA",
    "https://www.gillettestadium.com/bag-policy/", "Gillette Stadium Bag Policy",
    rules=[
        'One-gallon clear plastic freezer bag (does not exceed 11" x 11").',
        'Bag that is clear plastic, vinyl or PVC (does not exceed 12" x 12" x 6").',
        'Small wristlet or handheld wallet not to exceed 6.5" x 4.5".',
        'Bags of any other kind are not permitted.',
    ],
    cameras=item("allowed", "Still cameras allowed without a case."),
    signs=item("restricted", "Banners/flags may be prohibited due to size or message content."),
    cashless="cashless", cashnote="Completely cashless stadium; only contactless payment options accepted. No ATMs on site.",
    transit=["See the Gillette Stadium Transportation page for public transportation options."])

nfl("caesars-superdome", "Caesars Superdome", ["New Orleans Saints"], "New Orleans", "LA",
    "https://www.caesarssuperdome.com/plan-your-visit/nfl-bag-and-screening-policies", "Caesars Superdome NFL Bag & Screening Policies",
    rules=[
        'Clear vinyl bag no larger than 12" x 12" x 6", or one gallon-size Ziploc bag.',
        'Small clutch purse no larger than 4.5" x 6.5", with or without a strap.',
        'Any other bag is prohibited. Express lanes at all entrances for guests without bags.',
    ],
    diaper="Diaper bags must comply with the NFL clear bag policy.",
    medical="Exception for medically necessary items after inspection and tagging.",
    cashless="cashless", cashnote="Cashless operation including concessions, merchandise and parking.",
    parking=["Parking garages accept credit and debit cards only."],
    transit=["A public transportation stop is on Poydras Street across from Gate A, ground level."])

nfl("metlife-stadium", "MetLife Stadium", ["New York Giants", "New York Jets"], "East Rutherford", "NJ",
    "https://www.metlifestadium.com/plan-your-visit/clear-bag-policy", "MetLife Stadium Bag Policy",
    rules=[
        'One clear bag 12" x 6" x 12" or smaller per person.',
        'Small non-clear purse/handbag (clutch-type) 4.5" x 6.5" or smaller.',
        'Non-clear bags exceeding 4.5" x 6.5" are not permitted, including purses, camera/binocular cases, backpacks, fanny packs, diaper bags and briefcases.',
    ],
    chargers=item("allowed", "Mobile charging kiosks rent portable chargers."),
    umbrellas=item("prohibited", "Umbrellas are on the prohibited list."),
    cashless="cashless", cashnote="Cash-free venue; cash not accepted at concession stands or retail locations.",
    mobile=True, mobilenote="Tickets to all events are accessible via mobile device only.",
    parking=["Parking fees may be paid via cash, credit card or pre-paid permit."])

nfl("lincoln-financial-field", "Lincoln Financial Field", ["Philadelphia Eagles"], "Philadelphia", "PA",
    "https://www.lincolnfinancialfield.com/a-z-stadium-information/", "Lincoln Financial Field A-Z Stadium Information",
    cameras=item("restricted", "Still cameras permitted if the lens does not exceed the stated limit."),
    signs=item("restricted", "Signs, banners and flags smaller than 18 x 24, event-related and handheld are permitted."),
    cashless="cashless", cashnote="Cashless stadium; cash-to-card machines in the Pepsi lobby, section 105 and other locations.")

nfl("acrisure-stadium", "Acrisure Stadium", ["Pittsburgh Steelers"], "Pittsburgh", "PA",
    "https://acrisurestadium.com/guest-services/clear-bag-policy/", "Acrisure Stadium Clear Bag Policy",
    diaper="Diaper bags containing medically necessary items are permitted after inspection at the gate.",
    water=item("restricted", "Factory-sealed plastic bottles of water or soft drinks 24 oz or less permitted."),
    notes=["Outside food of any kind is allowed if contained in a clear plastic bag."])

nfl("levis-stadium", "Levi's Stadium", ["San Francisco 49ers"], "Santa Clara", "CA",
    "https://www.levisstadium.com/bagpolicy/", "Levi's Stadium Bag Policy",
    diaper="Diaper bags accompanying a child are permitted but subject to search and tagging.",
    water=item("restricted", "Factory-sealed plastic water bottles under 24 oz, or reusable transparent water bottles."),
    cameras=item("restricted", 'Cameras with lenses larger than 3 inches prohibited.'),
    signs=item("prohibited", "For NFL games, signs and banners of any size or type are not permitted."),
    umbrellas=item("restricted", "Umbrellas allowed if they don't obstruct other fans' views."),
    cashless="cashless", cashnote="Cashless venue; reverse ATMs at section C117 and section 130.",
    mobile=True, mobilenote="Mobile ticketing; see 49ers.com/tickets/mobile.",
    notes=["For all events, food may be brought in if placed in clear plastic wrappings or bags that comply with the NFL bag policy."])

nfl("lumen-field", "Lumen Field", ["Seattle Seahawks"], "Seattle", "WA",
    "https://www.lumenfield.com/plan-your-visit-stadium-guide/clear-bag-policy", "Lumen Field Clear Bag Policy",
    rules=NFL_CLEAR_RULES[:1] + ["Clear backpacks within the dimensions and with no more than 2 pockets.", NFL_CLEAR_RULES[1], NFL_CLEAR_RULES[2]],
    diaper="Exceptions for medically necessary items, including diaper bags, after inspection at the designated entrance.",
    cashless="cashless", cashnote="Lumen Field publishes a cashless stadium guide.")

nfl("raymond-james-stadium", "Raymond James Stadium", ["Tampa Bay Buccaneers"], "Tampa", "FL",
    "https://www.raymondjamesstadium.com/az-guide", "Raymond James Stadium A-Z Guide",
    verdict="small-clutch-only", label="No bags (clutch only)", max_dims='4.5" x 6.5" clutch purse',
    rules=[
        'A "No Bag" policy is in effect for all events.',
        'Guests may bring one clutch purse no larger than 4.5" x 6.5".',
        'Return all other bags to your vehicle or use the storage lockers on Tom McEwen Blvd, south of the Suzuki Marine gate.',
    ],
    medical="Contact Guest Services for medical or special needs exceptions.",
    diaper="Contact Guest Services for diaper bag / special needs exceptions.",
    bagcheck="Storage lockers for rent on Tom McEwen Blvd, south of Gate Suzuki Marine.",
    cameras=item("restricted", "Professional cameras, cameras with detachable lenses and attachable phone lenses restricted."),
    signs=item("restricted", 'Only handheld signs 11" x 17" or smaller; no wood or metal; not commercial, political or obscene.'),
    umbrellas=item("prohibited", "Umbrellas are not permitted."),
    cashless="cashless", cashnote="All food and beverage locations are cashless; parking lots use cashless, contactless transactions.",
    notes=["Unlike most NFL stadiums, Raymond James Stadium does not allow clear bags."])

nfl("nissan-stadium", "Nissan Stadium", ["Tennessee Titans"], "Nashville", "TN",
    "https://nissanstadium.com/clear-bag-policy/", "Nissan Stadium Clear Bag Policy",
    diaper="Clear diaper bags only.",
    cameras=item("restricted", "Still cameras permitted; camera cases cannot be larger than 4.5\" x 6.5\"."),
    signs=item("restricted", 'Signs no larger than standard poster board (28" x 22") allowed.'),
    cashless="cashless", cashnote="Credit card and mobile payment only at all vendors, concession stands, bars and parking.",
    notes=["The Titans' new stadium is scheduled to open in 2027; the 2026 season is at Nissan Stadium."])

nfl("northwest-stadium", "Northwest Stadium", ["Washington Commanders"], "Landover", "MD",
    "https://www.northweststadium.com/a-z-guide", "Northwest Stadium A-Z Guide",
    cameras=item("allowed", "Still and digital cameras permitted at sporting events if they don't interfere with others."))

json.dump(venues, open("/workspace/gamedayrules/scripts/_nfl.json", "w"), indent=2, ensure_ascii=False)
print(len(venues))
