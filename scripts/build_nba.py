
import json

VERIFIED = "2026-12-23"
NS = lambda what="": {"status": "not-stated", "note": ("Not stated on the official page we checked. " + what).strip()}
def item(status, note):
    return {"status": status, "note": note}

venues = []

def nba(slug, name, teams, city, state, source_url, source_label, *, verdict, label, max_dims, rules,
        medical, diaper, bagcheck="Not stated on the official page we checked.",
        chargers=None, water=None, cameras=None, signs=None, umbrellas=None, cashless="not-confirmed", cashnote=None,
        mobile=None, mobilenote=None, parking=None, transit=None, notes=None):
    v = {
        "slug": slug, "name": name, "league": "NBA", "teams": teams, "city": city, "state": state,
        "bagPolicy": {
            "verdict": verdict, "label": label, "maxDimensions": max_dims, "rules": rules,
            "medicalException": medical, "diaperBagException": diaper, "bagCheck": bagcheck,
        },
        "items": {
            "portableChargers": chargers or NS("Assume chargers must fit in your approved bag."),
            "waterBottles": water or NS("Outside drinks are generally not allowed."),
            "cameras": cameras or NS("Assume no professional cameras or detachable lenses."),
            "signs": signs or NS("Signs with offensive content are never allowed."),
            "umbrellas": umbrellas or NS(""),
        },
        "cashless": {"status": cashless, "note": cashnote or "Cashless status not confirmed on the official page we checked. Bring a card or mobile wallet."},
        "mobileTicketing": {"required": mobile, "note": mobilenote or "Most NBA teams use mobile tickets in the team app or Ticketmaster. Load tickets before you arrive."},
        "parking": parking or ["Prepay parking online when available."],
        "transit": transit or ["Check the official arena site for transit, rideshare and drop-off details."],
        "officialSource": {"url": source_url, "label": source_label},
        "lastVerified": VERIFIED,
    }
    if notes: v["notes"] = notes
    venues.append(v)

# ---------------- NBA ----------------
nba("state-farm-arena", "State Farm Arena", ["Atlanta Hawks"], "Atlanta", "GA",
    "https://www.statefarmarena.com/plan-your-visit/bag-policy", "State Farm Arena Bag Policy",
    verdict="size-limited", label="Bags up to 14x14x6", max_dims='14" x 14" x 6"',
    rules=['Single-compartment drawstring bags, purses or fashion backpacks smaller than 14" x 14" x 6" are permitted.',
           'Backpacks and hard-sided bags of any size are prohibited.', 'All bags are subject to screening.',
           'Check your specific event listing, as the bag policy can vary by event.'],
    medical="Medical bags are exempt from the size requirement but subject to search.",
    diaper="Diaper bags accompanying a child are exempt from the size requirement but subject to search.",
    bagcheck="Non-compliant bags can be checked near Gate 2 off Centennial Olympic Park Dr., from two hours before the event until one hour after. Same-day retrieval required.",
    water=item("prohibited", "Reusable water bottles are on the prohibited items list."),
    cameras=item("restricted", "Cameras with interchangeable or detachable lenses prohibited."),
    signs=item("restricted", 'Banners, signs or flags larger than 11" x 17", on poles, or with objectionable content are prohibited.'),
    umbrellas=item("prohibited", "Umbrellas are listed with prohibited optical-illusion items."))

nba("td-garden", "TD Garden", ["Boston Celtics"], "Boston", "MA",
    "https://www.tdgarden.com/plan-your-visit/need-to-know/a-z-guide", "TD Garden A-Z Guide",
    verdict="small-clutch-only", label="Small clutch only", max_dims='6" x 4" x 1.5"',
    rules=['Small bags, clutches, crossbodies and wristlets are permitted.',
           'Bags, including clear bags, should not exceed 6" x 4" x 1.5".',
           'All permitted bags are subject to visual or x-ray screening.'],
    medical="Exceptions for bags needed for medical purposes and breast pump bags, subject to visual search and x-ray.",
    diaper="Exceptions for diaper bags, subject to visual search and x-ray screening.",
    bagcheck="Oversized bags can be stored at the Event Bag Check next to the TD Garden box office on Level 1, east side of North Station.",
    water=item("restricted", "Empty plastic water bottles up to 32 oz permitted for Bruins and Celtics games; glass and metal bottles prohibited."),
    chargers=item("restricted", "Portable chargers permitted if they meet the bag policy. ChargeFUZE rentals available."),
    signs=item("restricted", 'Signs up to 8.5" x 11" that comply with the Code of Conduct.'),
    umbrellas=item("restricted", 'Umbrellas that collapse to 12 inches or less are allowed.'))

nba("barclays-center", "Barclays Center", ["Brooklyn Nets"], "Brooklyn", "NY",
    "https://www.barclayscenter.com/bags-backpacks-large-bags-suit-cases", "Barclays Center Bag Policy",
    verdict="small-bag", label="Small bags up to 10x6x2", max_dims='10" x 6" x 2"',
    rules=['Bags larger than 10" x 6" x 2" are not permitted.', 'All permitted bags are subject to security screening, including X-ray.',
           'Designated No Bag Lanes are available for guests entering without bags.'],
    medical="Exceptions for guests with medical needs.", diaper="Exceptions for guests caring for infants.")

nba("spectrum-center", "Spectrum Center", ["Charlotte Hornets"], "Charlotte", "NC",
    "https://www.spectrumcentercharlotte.com/plan-your-visit/a-z-guide", "Spectrum Center A-Z Guide",
    verdict="small-clutch-only", label="Small clutch only", max_dims='5" x 7" x 1.5"',
    rules=['Only small bags, clutches, crossbody bags and wristlets no more than 5" x 7" x 1.5" are permitted, clear or opaque.',
           'Backpacks, totes, briefcases, camera bags, cinch/drawstring bags and clear bags larger than the limit are prohibited.',
           'Bag requirements may change for a specific event.'],
    medical="Exceptions may be made for bags required for medical or disability-related needs.",
    diaper="Exceptions may be made for diaper bags accompanying an infant or young child.",
    bagcheck="No general bag storage.",
    cashless="cashless", cashnote="Cashless; concession stands, bars and retail accept major credit/debit cards and mobile payments.",
    mobile=True, mobilenote="Most events use mobile tickets via the Hornets + Spectrum Center app or Ticketmaster.",
    parking=["Check the Parking and Traffic Information page or SpotHero for current options."],
    transit=["Next to the Charlotte Transportation Center; accessible by light rail, streetcar and bus (CATS)."])

nba("united-center", "United Center", ["Chicago Bulls"], "Chicago", "IL",
    "https://www.unitedcenter.com/venue/frequently-asked-questions/", "United Center FAQ",
    verdict="small-bag", label="Small bags up to 10x6x2", max_dims='10" x 6" x 2"',
    rules=['Small purse or personal bag up to 10" x 6" x 2".', 'No backpacks or other bags are allowed.'],
    medical='Exceptions for required medical equipment; medical bags over 10" x 6" x 2" must be at least 2/3 filled with medical supplies.',
    diaper="Not stated separately; contact Guest Relations for family needs.",
    bagcheck="Binbox locker rentals near the Uber Zone at Madison St and Wood St; the only approved storage option.",
    cameras=item("restricted", "Sporting events: non-flash still cameras allowed if they don't block views; tripods prohibited."),
    signs=item("restricted", 'Flags, banners and signs up to 8.5" x 11" permitted; none on poles or sticks.'),
    cashless="cashless", cashnote="Fully cashless; Apple Pay, Google Pay, Samsung Pay and credit/debit cards accepted.",
    parking=["Official lots open to the public 2.5 hours before event time."],
    transit=["Multiple CTA bus and 'L' train stops are within walking distance."])

nba("rocket-arena", "Rocket Arena", ["Cleveland Cavaliers"], "Cleveland", "OH",
    "https://www.rocketarena.com/guest-experience/security-policies", "Rocket Arena Security Policies",
    verdict="size-limited", label="Bags up to 14x14x6", max_dims='14" x 14" x 6"',
    rules=['Purses and bags 14" x 14" x 6" or smaller are permitted and must fit under your seat.',
           'Bags larger than 6" x 9" x 1", including diaper and medical bags, must go through the designated X-ray lane.',
           'Backpacks of any size are prohibited.', 'Clear bags are still searched and/or X-rayed.'],
    medical='Medical bags limited to 14" x 14" x 6"; larger than 6" x 9" x 1" must use the X-ray lane.',
    diaper='Diaper bags limited to 14" x 14" x 6"; larger than 6" x 9" x 1" must use the X-ray lane.',
    cameras=item("restricted", "Professional/commercial cameras with interchangeable or detachable lenses prohibited."),
    umbrellas=item("restricted", 'Permitted if closed length does not exceed 16" and it fits under your seat.'),
    signs=item("restricted", "Signs/posters with explicit or derogatory language prohibited."))

nba("american-airlines-center", "American Airlines Center", ["Dallas Mavericks"], "Dallas", "TX",
    "https://www.americanairlinescenter.com/plan-your-visit/arena-faq", "American Airlines Center Arena FAQ",
    verdict="size-limited", label="Purses up to 14x14x6", max_dims='14" x 14" x 6" purse',
    rules=['Wristlet, wallet or clutch 4.5" x 6.5" permitted at all entrances.',
           'Purses no larger than 14" L x 6" W x 14" H allowed at the four main X-ray entrances (North, East, West, South doors).',
           'No backpacks or large totes. Clear bags permitted but not required.',
           'Only a small wristlet, wallet or clutch is permitted at the Chase entrance.'],
    medical="Medical bags permitted, subject to security inspection.",
    diaper='Diaper/baby bags accompanying a small child, under 14" x 6" x 14", permitted at all entrances after inspection.',
    bagcheck="No oversized bag or luggage check.",
    cameras=item("restricted", "Non-professional, non-flash still photography permitted at most events; video cameras, GoPros, selfie sticks prohibited."),
    umbrellas=item("restricted", 'Permitted only if collapsed length does not exceed 12"; pointed tips prohibited.'),
    cashless="cashless", cashnote="Cashless facility; credit/debit cards accepted, reverse ATMs available.",
    mobile=True, mobilenote="All tickets are digital via Ticketmaster or the Dallas Mavs app.",
    parking=["Pre-purchase parking through JustPark; parking is card/debit only."])

nba("ball-arena", "Ball Arena", ["Denver Nuggets"], "Denver", "CO",
    "https://www.ballarena.com/plan-your-visit/bag-policy/", "Ball Arena Bag Policy",
    verdict="small-clutch-only", label="Small clutch only", max_dims='4" x 6" x 1.5"',
    rules=['Bags, including purses, are not allowed.', 'Clutches, wristlets and fanny packs 4" x 6" x 1.5" or smaller are allowed.',
           'Purses and backpacks are prohibited.'],
    medical='Medical bags 14" x 14" x 6" or smaller allowed after x-ray screening at the VIP/ADA Door #1 (Grand or East Atrium).',
    diaper='Diaper bags 14" x 14" x 6" or smaller allowed after x-ray screening at the VIP/ADA Door #1.',
    bagcheck="Binbox lockers near the Infinity Sculpture in the Grand Atrium Plaza; from $15 per bag. No bag check inside the arena.")

nba("little-caesars-arena", "Little Caesars Arena", ["Detroit Pistons"], "Detroit", "MI",
    "https://www.313presents.com/venue/little-caesars-arena/little-caesars-a-z-guide", "Little Caesars Arena A-Z Guide",
    verdict="small-clutch-only", label="Small clutch only", max_dims='4" x 6" x 1.5"',
    rules=['Single compartment bags, wallets, clutches, fanny packs and clear bags smaller than 4" x 6" x 1.5" are permitted.',
           'Bags larger than 4" x 6" x 1.5", including laptop, tablet, camera and binocular bags, are prohibited.'],
    medical='Medical bags required for dietary or medical necessity, smaller than 16" x 16" x 8", are permitted.',
    diaper='Diaper bags and parenting bags smaller than 16" x 16" x 8" are permitted.',
    water=item("restricted", "A single, crushable, empty plastic water bottle 20 oz or less is permitted."),
    cameras=item("restricted", 'Cameras without detachable lenses permitted; professional cameras with detachable lenses larger than 8" prohibited.'),
    signs=item("restricted", 'Banners, signs and flags larger than 11" x 17" or on poles prohibited.'),
    umbrellas=item("restricted", "Umbrellas that do not obstruct views are permitted."),
    cashless="cashless", cashnote="Transactions are cashless; reverse ATM kiosks convert cash to prepaid cards.",
    parking=["Pre-reserve parking at ParkDistrictDetroit.com."])

nba("chase-center", "Chase Center", ["Golden State Warriors"], "San Francisco", "CA",
    "https://www.chasecenter.com/plan-your-visit/a-to-z-guide/", "Chase Center A to Z Guide",
    verdict="size-limited", label="Bags up to 14x14x6", max_dims='14" x 14" x 6"',
    rules=['Maximum bag size is 14" x 14" x 6", including purses, totes, fanny packs, diaper bags and medical bags.',
           'Bags do not need to be clear.',
           'Backpacks are not permitted, except single-compartment drawstring bags and single-compartment fashion backpack-style purses.',
           'Bags smaller than 10" x 6" x 2" may enter at any entrance; larger bags up to 14" x 14" x 6" must use designated X-ray lanes.'],
    medical='Medical bags allowed within the 14" x 14" x 6" limit.', diaper='Diaper bags allowed within the 14" x 14" x 6" limit.',
    bagcheck="Oversized bags may be checked at the Bike Valet on Terry A Francois Blvd or Chase Center Bag Check ($10 donation).",
    water=item("prohibited", "Outside food or beverage, including bottled and reusable water bottles, not allowed."),
    cameras=item("restricted", 'No interchangeable/detachable lenses, external flash, or lenses over 3"; no tripods or selfie sticks.'),
    signs=item("restricted", 'Signs, flags and banners may not exceed 11" x 17" or be attached to a pole.'),
    umbrellas=item("allowed", "Umbrellas are allowed."),
    chargers=item("allowed", "Charging stations rent portable chargers ($5 per hour)."),
    parking=["Prepay parking; options at chasecenter.com/parking."],
    transit=["BART and Muni serve the area; showing your event ticket lets you ride Muni free on the day of the event. Ferry service for some games."])

nba("toyota-center", "Toyota Center", ["Houston Rockets"], "Houston", "TX",
    "https://www.toyotacenter.com/Bags", "Toyota Center Bag Policy",
    verdict="small-bag", label="Small bags up to 10x6x2", max_dims='10" x 6" x 2"',
    rules=['Bags no larger than 10" x 6" x 2" are permitted.', 'All bags are subject to search.',
           'For Rockets games, bags must enter via designated bag entrances: Jackson Street Entrance, Bell Atrium Entrance, or Skybridge (premium).'],
    medical="Medical bags permitted.", diaper="Diaper bags permitted.",
    bagcheck="Binbox lockers at the Jackson Street Entrance and Skybridge entrance (Level 3, Tundra Garage). No re-entry.",
    cashless="cashless", cashnote="Cashless venue; debit/credit and mobile payments accepted.")

nba("gainbridge-fieldhouse", "Gainbridge Fieldhouse", ["Indiana Pacers"], "Indianapolis", "IN",
    "https://www.gainbridgefieldhouse.com/prohibited-items", "Gainbridge Fieldhouse Prohibited Items",
    verdict="small-bag", label="Small bags up to 6x10x2", max_dims='6" x 10" x 2"',
    rules=['Bags larger than 6" x 10" x 2" are prohibited.', 'Backpacks are prohibited.', 'All bags subject to inspection.'],
    medical="Not stated on the page checked; contact the arena for medical needs.",
    diaper="Not stated on the page checked; contact the arena for diaper bag exceptions.",
    cameras=item("restricted", "Audio/video recorders, professional cameras and tripods prohibited."))

nba("intuit-dome", "Intuit Dome", ["LA Clippers"], "Inglewood", "CA",
    "https://www.intuitdome.com/about/a-z-guide", "Intuit Dome A-Z Guide",
    verdict="small-bag", label="Small bags up to 10x6x2", max_dims='10" x 6" x 2"',
    rules=['Only personal clutches, including clear bags, no larger than 10" x 6" x 2" are permitted.'],
    medical='Exceptions for medical needs up to 14" x 14" x 6", screened by X-ray.',
    diaper='Exceptions for childcare needs up to 14" x 14" x 6", screened by X-ray.',
    water=item("restricted", "Empty reusable water bottles smaller than a quart encouraged for refill stations."),
    cameras=item("restricted", "Professional cameras with interchangeable lenses, GoPros, monopods, tripods and selfie sticks prohibited."),
    umbrellas=item("prohibited", "Umbrellas are listed among prohibited items."),
    cashless="cashless", cashnote="Cashless arena; payment is managed through the Intuit Dome app.",
    mobile=True, mobilenote="Download the LA Clippers + Intuit Dome app, create an account and complete your profile to access tickets.",
    parking=["Parking garages open about 4 hours before events."])

nba("crypto-com-arena", "Crypto.com Arena", ["Los Angeles Lakers"], "Los Angeles", "CA",
    "https://www.cryptoarena.com/general-info-faq", "Crypto.com Arena General Information & FAQ",
    verdict="small-clutch-only", label="Small clutch only", max_dims='5" x 9" x 1"',
    rules=['Bags, backpacks, purses, totes, clear bags, fanny packs and camera bags are not allowed.',
           'Small clutches and wallets smaller than 5" x 9" x 1" are permitted and subject to inspection.'],
    medical='Medical bags smaller than 14" x 14" x 6" must go through X-ray screening.',
    diaper='Parental bags smaller than 14" x 14" x 6" must go through X-ray screening.',
    bagcheck="Binbox lockers adjacent to the Kobe Bryant Entrance next to the LA Kings Monument (Binbox app).",
    water=item("restricted", "Unopened plastic water bottles, one liter or smaller, one per person."),
    cameras=item("restricted", "Non-professional, non-flash still photography permitted at most events; camera bags not allowed."),
    signs=item("restricted", 'Signs no larger than 11" x 17", not on sticks.'),
    transit=["Blocks from the Metro A and E Lines; see the arena's Public Transportation page."],
    parking=["Advance parking available through the arena's events page; a digital parking pass must be presented."])

nba("fedexforum", "FedExForum", ["Memphis Grizzlies"], "Memphis", "TN",
    "https://www.fedexforum.com/news/detail/fedexforum-implements-clear-bag-policy", "FedExForum Clear Bag Policy",
    verdict="clear-bag", label="Clear bag", max_dims='6" x 8" x 2" clear bag',
    rules=['Only clear bags made of plastic, vinyl or PVC no larger than 6" x 8" x 2" are allowed.',
           'Clear bags may not have all-over print or decoration that blocks the view of contents; metal or chain straps prohibited.',
           'Wallets no larger than 5" x 3.5" and one quart-size or smaller clear plastic storage/freezer bag are also allowed.',
           'Clear bags and wallets are screened through X-ray machines.'],
    medical="Exceptions for medically necessary items after inspection.",
    diaper="Not stated separately; contact the arena for diaper bag exceptions.",
    notes=["Clear-bag policy announced by FedExForum; confirm current details on the official site before attending."])

nba("kaseya-center", "Kaseya Center", ["Miami Heat"], "Miami", "FL",
    "https://www.kaseyacenter.com/guest-services/a-z-guide", "Kaseya Center A-Z Guide",
    verdict="small-bag", label="Small bags up to 10x6x2", max_dims='10" x 6" x 2"',
    rules=['Only bags not exceeding 10" x 6" x 2" are permitted.', 'Bags, backpacks, briefcases and duffle bags larger than that are prohibited.',
           'All guests and belongings are subject to screening.'],
    medical="Medical bags are scanned through X-ray machines.", diaper="Infant bags are scanned through X-ray machines.",
    bagcheck="Binbox lockers available for rent. No check-in for prohibited items.",
    cameras=item("restricted", "Professional camera equipment including multiple lenses prohibited."),
    umbrellas=item("restricted", "Umbrellas allowed but must remain closed."),
    cashless="cashless", cashnote="No cash for tickets, parking, merchandise or food & beverage; reverse ATMs on site.")

nba("fiserv-forum", "Fiserv Forum", ["Milwaukee Bucks"], "Milwaukee", "WI",
    "https://www.fiservforum.com/plan-your-visit/a-z-guide", "Fiserv Forum A-Z Guide",
    verdict="size-limited", label="Bags up to 14x14x6", max_dims='14" x 14" x 6" (clear, or non-clear via X-ray)',
    rules=['Bags smaller than 10" x 6" x 2", or clear bags smaller than 14" x 14" x 6", may be screened and enter at any entrance.',
           'Non-clear bags larger than 10" x 6" x 2" but not exceeding 14" x 14" x 6" must be X-ray screened at designated bag screening lanes.',
           'No backpacks, large duffles or luggage.', 'Bag restrictions may vary for specific events.'],
    medical="Bags needed for medical necessity allowed with additional screening.",
    diaper='Diaper bags no larger than 14" x 14" x 6" allowed with additional screening.',
    cameras=item("allowed", "Non-professional cameras allowed unless otherwise specified."),
    signs=item("restricted", 'Banners, flags and signs larger than 11" x 17" not permitted.'),
    cashless="cashless", cashnote="No cash at the box office, concessions or retail; cash can be exchanged for a prepaid card.",
    mobile=True, mobilenote="Use the Bucks app or Ticketmaster app for game tickets.")

nba("target-center", "Target Center", ["Minnesota Timberwolves"], "Minneapolis", "MN",
    "https://www.targetcenter.com/plan-your-visit-1/faqs", "Target Center Arena Policies & FAQ",
    verdict="small-clutch-only", label="Small clutch only", max_dims='5" x 9" clutch',
    rules=['Bags no larger than 5" x 9" are permitted.', 'Small wallets or clutches 5" x 9" or smaller are permitted.'],
    medical="Medical bags permitted, subject to search. Larger bags for portable electric breast pumps permitted if you alert security.",
    diaper="Diaper bags permitted, subject to search upon entry.",
    umbrellas=item("allowed", "Collapsible umbrellas permitted."),
    cashless="cashless", cashnote="All concessions and merchandise stands are cashless.",
    notes=["Strollers are not permitted inside Target Center."])

nba("smoothie-king-center", "Smoothie King Center", ["New Orleans Pelicans"], "New Orleans", "LA",
    "https://www.smoothiekingcenter.com/plan-your-visit/a-z-guide", "Smoothie King Center A to Z Guide",
    verdict="size-limited", label="Bags up to 14x14x6", max_dims='14" x 14" x 6"',
    rules=['Maximum bag size is 14" W x 14" H x 6" D.', 'Backpacks/knapsacks are prohibited.',
           'Policy may change depending on event; check the specific event page.'],
    medical="Not stated on the page checked; contact the arena for medical needs.",
    diaper="Not stated on the page checked; contact the arena for diaper bag exceptions.",
    signs=item("restricted", "Banners, signs and flags generally allowed if in good taste and not obstructing views."),
    cashless="cashless", cashnote="Cashless operation including concessions, merchandise and parking; cash-to-card at sections 108 and 310.",
    parking=["Seven garages and two surface lots in the Superdome/Smoothie King Center complex."],
    transit=["Rideshare zone on Poydras Street, north of the campus."])

nba("madison-square-garden", "Madison Square Garden", ["New York Knicks"], "New York", "NY",
    "https://www.msg.com/madison-square-garden/faqs", "Madison Square Garden FAQs",
    verdict="size-limited", label="Bags up to 22x14x9", max_dims='22" x 14" x 9"',
    rules=['Bags do not have to be clear, but must fit comfortably under your seat.',
           'Oversized bags larger than 22" x 14" x 9" are prohibited.',
           'All bags, regardless of size, are screened with X-ray technology.'],
    medical="Contact Guest Relations (212-465-6225) for additional needs.",
    diaper="Contact Guest Relations (212-465-6225) for additional needs.",
    bagcheck="No bag or coat check.",
    cameras=item("restricted", "Video cameras, monopods, tripods, selfie sticks, audio recorders and professional cameras with telephoto or zoom lenses prohibited."),
    water=item("prohibited", "Outside food and beverage not permitted; water fountains throughout."),
    chargers=item("allowed", "chargeFUZE portable charger rentals at 9 locations."),
    cashless="cashless", cashnote="Credit/debit cards or mobile payment (Google Pay, Apple Pay); reverse ATMs convert cash.",
    mobile=True, mobilenote="Digital tickets presented on your smartphone (some 'device free' events require printed tickets).",
    parking=["Book nearby parking through SpotHero."])

nba("paycom-center", "Paycom Center", ["Oklahoma City Thunder"], "Oklahoma City", "OK",
    "https://www.paycomcenter.com/guest-services/a-z-guest-guide", "Paycom Center A-Z Guest Guide",
    verdict="small-bag", label="Small bags up to 6x9x2", max_dims='6" x 9" x 2"',
    rules=['Bags smaller than 6" x 9" x 2" are allowed, including clear bags.', 'All items, including autograph items, must be 6" x 9" x 2" or smaller.',
           'All bags are searched upon entry.'],
    medical="Not stated on the page checked; contact the arena for medical needs.",
    diaper="Not stated on the page checked; contact the arena for diaper bag exceptions.",
    cameras=item("restricted", 'Professional/interchangeable lenses or lenses longer than 3", monopods, tripods and flash prohibited.'),
    signs=item("restricted", 'Signs and posters 11" x 17" or smaller; no poles or sticks.'),
    chargers=item("allowed", "chargeFUZE portable phone charger rental kiosks on site."),
    cashless="cashless", cashnote="Cashless venue; cards accepted, reverse ATMs available.")

nba("kia-center", "Kia Center", ["Orlando Magic"], "Orlando", "FL",
    "https://www.kiacenter.com/plan-your-visit/bag-policy/", "Kia Center Bag Policy",
    verdict="small-clutch-only", label="Small clutch only", max_dims='4.5" x 6.5" x 1" clutch',
    rules=['Bags are not permitted at Kia Center events.', 'Guests may bring one small clutch 4.5" x 6.5" x 1" or less.'],
    medical='Medical bags (max 14" x 14" x 6") are exceptions but subject to X-ray at designated entry locations.',
    diaper='Parent bags (max 14" x 14" x 6") are exceptions but subject to X-ray at designated entry locations.',
    cameras=item("restricted", 'Magic games: non-flash still cameras allowed; detachable lenses longer than 3" and tripods prohibited.'),
    mobile=True, mobilenote="Digital tickets on your smartphone are accepted.")

nba("xfinity-mobile-arena", "Xfinity Mobile Arena", ["Philadelphia 76ers"], "Philadelphia", "PA",
    "https://www.xfinitymobilearena.com/plan-your-visit/security-policy", "Xfinity Mobile Arena Security Policy",
    verdict="size-limited", label="Bags up to 14x14x6", max_dims='14" x 14" x 6"',
    rules=['Hand clutches, wristlets and small purses not exceeding 4.5" x 6.5" permitted without X-ray (still inspected).',
           'Bags larger than 4.5" x 6.5" and smaller than 14" x 14" x 6" are X-ray screened at bag entry locations (Broad Street, 11th Street, Premium Entrance) for Sixers and Flyers games.',
           'Backpacks, suitcases and large multi-compartment bags are restricted.'],
    medical='Medical equipment bags smaller than 14" x 14" x 6" permitted after X-ray.',
    diaper='Parental bags smaller than 14" x 14" x 6" permitted after X-ray.',
    bagcheck="Lockers for prohibited bags on the 11th Street side; $5 to $15 by size, credit cards only.",
    water=item("restricted", "Plastic refillable water bottles allowed but must be empty."),
    umbrellas=item("restricted", "Collapsible and folding umbrellas permitted; large golf-type umbrellas prohibited."),
    notes=["Formerly Wells Fargo Center."])

nba("mortgage-matchup-center", "Mortgage Matchup Center", ["Phoenix Suns"], "Phoenix", "AZ",
    "https://mortgagematchupcenter.com/plan-your-visit/policies-and-rules/", "Mortgage Matchup Center Policies and Rules",
    verdict="size-limited", label="Bags up to 14x14x6", max_dims='14" x 14" x 6"',
    rules=['Small clutches and crossbody bags are permitted.',
           'Purses and single-compartment drawstring bags are permitted if they comply with the 14" x 14" x 6" size policy.',
           'Standard backpacks are not permitted.',
           'Guests without bags or with clutches smaller than 4" x 6" can use the Evolv express entry lanes.'],
    medical="Not stated on the page checked; contact the arena for medical needs.",
    diaper='Diaper bags permitted if they comply with the 14" x 14" x 6" size policy.',
    water=item("restricted", "For Suns home games, each guest may bring one sealed plastic water bottle."),
    cameras=item("restricted", "Professional camera equipment not permitted; flash photography and extended recording prohibited at sporting events."),
    signs=item("restricted", "Banners, signs and flags must be flame-retardant and handheld; not displayed during game play."),
    cashless="cashless", cashnote="Fully cashless; reverse ATMs convert cash to prepaid cards.",
    parking=["More than 700 on-site parking spaces; purchase ahead via ParkWhiz."],
    notes=["Formerly Footprint Center."])

nba("moda-center", "Moda Center", ["Portland Trail Blazers"], "Portland", "OR",
    "https://www.rosequarter.com/plan-your-visit/venue-guide", "Rose Quarter Venue Guide (A-Z)",
    verdict="small-bag", label="Small bags up to 10x6x2", max_dims='10" x 6" x 2" (NBA games)',
    rules=['For NBA and WNBA games, bags up to 10" x 6" x 2" are permitted and require secondary screening.',
           'For non-basketball events, bags up to 14" x 14" x 6" are permitted.',
           'Bag policy is subject to change by event.'],
    medical="Contact guest experience for accessibility accommodations.",
    diaper="Not stated separately; contact the arena for diaper bag exceptions.",
    bagcheck="Bag check on the Commons between Dr. Jacks and the Annex Box Office.",
    signs=item("restricted", 'Signs cannot be larger than 11" x 17", blank, or attached to sticks.'),
    umbrellas=item("prohibited", "Umbrellas are on the prohibited list."),
    cashless="cashless", cashnote="Cash-free arenas; reverse ATMs available.",
    mobile=True, mobilenote="Mobile-only tickets via the Trail Blazers/Rose Quarter app. Screenshots will not grant entry.")

nba("golden-1-center", "Golden 1 Center", ["Sacramento Kings"], "Sacramento", "CA",
    "https://www.golden1center.com/faqs/", "Golden 1 Center FAQs",
    verdict="small-bag", label="Small bags up to 8x6x1", max_dims='8" x 6" x 1"',
    rules=['Bags larger than 8" x 6" x 1" are prohibited.', 'Backpacks are prohibited.'],
    medical="Bags accepted as medical bags must be searched and tagged by a security supervisor.",
    diaper="Not stated separately; contact Guest Services for diaper bag exceptions.",
    cameras=item("restricted", "Cameras with detachable lenses and selfie sticks not permitted."),
    signs=item("restricted", 'Signs, flags and banners no larger than 11" x 17" and not on poles.'),
    umbrellas=item("allowed", "Umbrellas permitted for all arena events."),
    cashless="cashless", cashnote="Cashless arena; chip cards, tap-to-pay and mobile/wearable payments accepted.")

nba("frost-bank-center", "Frost Bank Center", ["San Antonio Spurs"], "San Antonio", "TX",
    "https://www.frostbankcenter.com/arena/bag-policy", "Frost Bank Center Bag Policy",
    verdict="size-limited", label="Bags up to 12x12x6", max_dims='12" x 12" x 6"',
    rules=['Bags must be 12" x 12" x 6" or smaller, clear or not.',
           'Backpacks, oversized totes or purses, duffel bags, luggage, camera bags, laptop bags and oversized drawstring bags are not permitted.',
           'Magnetometer screening at each entry. Policies may vary by tour.'],
    medical="Medical bags are allowed and will be screened and tagged by security.",
    diaper="Diaper bags are allowed and will be screened and tagged by security.",
    bagcheck="Binbox lockers, $10, outside the Main East Entrance and Michelob Ultra Club Entrance.")

nba("scotiabank-arena", "Scotiabank Arena", ["Toronto Raptors"], "Toronto", "ON",
    "https://www.scotiabankarena.com/know-before-you-go", "Scotiabank Arena Know Before You Go",
    verdict="small-clutch-only", label="Small clutch only", max_dims='6.5" x 4.5" clutch',
    rules=['Only small purses, clutch or fanny pack type bags smaller than 6.5" x 4.5" (16.5 cm x 11.5 cm) are permitted.',
           'Policy subject to change on an event-by-event basis.'],
    medical='Bags required for medical or other reasons may be permitted subject to X-ray inspection (gates 1, 3 and 5).',
    diaper='Bags required for other reasons may be permitted subject to X-ray inspection (gates 1, 3 and 5).',
    bagcheck="Bag check available for $25 in the galleria across from Gate 1.",
    cashless="cashless", cashnote="Fully cash-free venue; debit, credit and contactless payments.",
    mobile=True, mobilenote="All tickets delivered digitally and scanned from mobile devices.")

nba("delta-center", "Delta Center", ["Utah Jazz"], "Salt Lake City", "UT",
    "https://www.deltacenter.com/arena-policies-faq/", "Delta Center Arena Policies & FAQ",
    verdict="small-clutch-only", label="Small clutch only", max_dims='4" x 6" x 2" clutch',
    rules=['Bags, including purses, are not allowed.', 'Clutches no larger than 4" x 6" x 2" are allowed.', 'No camera bags.'],
    medical='Medical bags no larger than 14" x 14" x 6" allowed; X-rayed at Door 5 (main entrance, northeast corner).',
    diaper='Diaper bags no larger than 14" x 14" x 6" allowed; X-rayed at Door 5.',
    cameras=item("restricted", 'Only small cameras up to 3" H x 4" W x 1" D with lenses extending no more than 1".'),
    signs=item("prohibited", "Banners, flags, posters and signs not permitted unless specified by the event."),
    cashless="cashless", cashnote="Cash-free environment for all purchases.",
    mobile=True, mobilenote="Digital tickets via the Delta Center or Utah Jazz apps.",
    parking=["Accessible parking in the Park Place lot northeast of the arena."])

nba("capital-one-arena", "Capital One Arena", ["Washington Wizards"], "Washington", "DC",
    "https://www.capitalonearena.com/arena-policies", "Capital One Arena Policies",
    verdict="small-clutch-only", label="Small clutch only", max_dims='4" x 6" clutch',
    rules=['Strict no bag policy: bags, backpacks and purses are not permitted.',
           'Wallet-size clutches no larger than 4" x 6" are permitted and subject to screening.'],
    medical='Medical bags no larger than 14" x 14" x 6" permitted; use the entrance at 6th and F Street.',
    diaper='Parenting bags no larger than 14" x 14" x 6" permitted; use the entrance at 6th and F Street.',
    bagcheck="No checking or storage of prohibited items.",
    cameras=item("restricted", "Wizards/Capitals games: point-and-shoot and SLR cameras allowed; video cameras, monopods, tripods and selfie sticks not allowed."))

json.dump(venues, open("/workspace/gamedayrules/scripts/_nba.json", "w"), indent=2, ensure_ascii=False)
print(len(venues))
