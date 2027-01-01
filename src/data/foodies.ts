/*
  BEASTY • FOODIES. Glenn, 2026-10-03: "when we create BEASTY • Foodies;
  dedicated to the top 24 reviewers, each foodie will have a list of at least a
  dozen or so top reviews that they have from their Instagram on their page.
  This way users can find restaurants based on what they see from each
  reviewers page … a drop-down list of Restaurant names with video clips of
  that restaurant on their BEASTY page." And the same morning: "if a
  restaurant had five different foodies review it. If someone search that
  restaurant, will they be able to see the five different foodies that
  reviewed that restaurant on a list?"

  Two sources of reviews, joined in foodieIndex.ts:
  1. Every film on a business page made by a creator (`clip.by`): that is a
     review of that business, so it counts without being listed here.
  2. The reels Glenn sent as "Foodie" of places that are not on BEASTY, or a
     second review of one that is: OTHER_REVIEWS below, each a link to the
     post. The facts are the post's own caption (place and city).

  The first 24 FOODIE_PAGES reflect Glenn’s November 6 heavy-hitter requests. Other creators
  have pages on the yellow More foodies sheets, requested 30 October.
  Names are what each account calls itself.
*/

import type { LocalSeed } from './localBrands'

export interface OtherReview {
  /** The creator's Instagram handle, no @. */
  by: string
  place: string
  city?: string
  /** A business on BEASTY, when it is one. */
  brand?: string
  reel: string
  /** A local film. 'creator' plays on Foodies and Watch and links to the original from the business. */
  clip?: boolean | 'creator'
  /** Source attribution when the posting account differs from the reviewer. */
  credit?: string
  /** Featured creators share this credited film without duplicating it in Watch. */
  featuring?: string[]
}

export interface FoodiePage {
  handle: string
  /** Current profile when the stable page key belongs to an earlier handle. */
  instagram?: string
  name: string
  label: string
  /** Curated travel/music creators need not claim food reviewing as a profession. */
  cuisine?: string
  /** An existing page that is this creator's (Grand-O's), instead of a new one. */
  brand?: string
  /** Original profile artwork supplied for this creator. */
  icon?: string
  glow?: true
}

const reel = (code: string) => `https://www.instagram.com/reel/${code}/`
export const reviewPostCode = (href: string) => /\/(?:reel|p)\/([\w-]+)\//.exec(href)?.[1]

// Glenn, November 6: move Ronnie Banks and MsAshleyVee to the front,
// then bring the explicitly tagged heavy hitters toward the first page.
const TOP_FOODIE_PAGES: FoodiePage[] = [
  {
    "handle": "ronniebanks",
    "name": "Ronnie Banks",
    "label": "Ronnie Banks",
    "icon": "foodie-ronniebanks-v103"
  },
  {
    "handle": "msashleyvee",
    "name": "MsAshleyVee",
    "label": "Ashley Vee",
    "icon": "foodie-msashleyvee-v103"
  },
  {
    "handle": "feed_happiness_",
    "name": "@feed_happiness_",
    "label": "feed_happiness_",
    "icon": "foodie-feed-happiness-v103"
  },
  {
    "handle": "ashleyveats",
    "name": "@ashleyveats",
    "label": "ashleyveats",
    "icon": "foodie-ashleyveats-v103"
  },
  {
    "handle": "blurgotti",
    "name": "@blurgotti",
    "label": "blurgotti",
    "icon": "foodie-blurgotti-v103"
  },
  {
    "handle": "sebascastroficial",
    "name": "@sebascastroficial",
    "label": "sebascastroficial",
    "icon": "foodie-sebascastroficial-v103"
  },
  {
    "handle": "festusfeasts",
    "icon": "foodie-festusfeasts-v85",
    "name": "Festus Ezeli",
    "label": "Festus"
  },
  {
    "handle": "thetastebud",
    "name": "@thetastebud",
    "label": "thetastebud",
    "icon": "foodie-thetastebud-v92"
  },
  {
    "handle": "foodandsachi",
    "icon": "foodie-foodandsachi-v85",
    "name": "Sachi",
    "label": "Sachi"
  },
  {
    "handle": "grubwitmike",
    "name": "Grubwitmike",
    "label": "Grubwitmike",
    "icon": "foodie-grubwitmike-v99"
  },
  {
    "handle": "hungry4munchies",
    "name": "@hungry4munchies",
    "label": "hungry4munchies",
    "icon": "influencer-hungry4munchies-v122"
  },
  {
    "handle": "rainaiscrazy",
    "name": "Raina Huang",
    "label": "Raina Huang",
    "instagram": "rainaiscrazy",
    "cuisine": "Food reviewer and competitive eater",
    "icon": "foodie-rainaiscrazy-v160"
  },
  {
    "handle": "eatwithsie",
    "name": "@eatwithsie",
    "label": "eatwithsie",
    "icon": "influencer-eat-with-sie-v122"
  },
  {
    "handle": "bayarea_fooddreamz",
    "name": "@bayarea_fooddreamz",
    "label": "bayarea_fooddreamz",
    "icon": "influencer-bayarea-fooddreamz-v122"
  },
  {
    "handle": "thesnacksensei",
    "name": "The Snack Sensei",
    "label": "Snack Sensei",
    "instagram": "thesnacksensei",
    "icon": "foodie-the-snack-sensei-v142"
  },
  {
    "handle": "aztec.ed",
    "name": "@aztec.ed",
    "label": "aztec.ed",
    "icon": "foodie-aztec-ed-v91",
    "instagram": "aztec.ed"
  },
  {
    "handle": "imadoniseats",
    "icon": "foodie-imadoniseats-v85",
    "name": "@imadoniseats",
    "label": "imadoniseats"
  },
  {
    "handle": "mzz.juxtaposition",
    "name": "@mzz.juxtaposition",
    "label": "mzz.juxtaposition",
    "icon": "foodie-mzz-juxtaposition-v99"
  },
  {
    "handle": "yourglobalfoodiebff",
    "name": "@yourglobalfoodiebff",
    "label": "yourglobalfoodiebff",
    "icon": "foodie-globalbff-v92"
  },
  {
    "handle": "felicitythefoodie",
    "icon": "foodie-felicitythefoodie-v86",
    "name": "@felicitythefoodie",
    "label": "felicitythefoodie"
  },
  {
    "handle": "trinhdoesthings",
    "name": "@trinhdoesthings",
    "label": "trinhdoesthings",
    "icon": "influencer-trinh-does-things-v122"
  },
  {
    "handle": "smackinfood",
    "name": "@smackinfood",
    "label": "smackinfood",
    "icon": "foodie-smackinfood-v97"
  },
  {
    "handle": "drooling.bae",
    "name": "@drooling.bae",
    "label": "drooling.bae",
    "icon": "foodie-drooling-bae-v98"
  },
  {
    "handle": "daeatzwitbri",
    "icon": "foodie-daeatzwitbri-v85",
    "name": "@daeatzwitbri",
    "label": "daeatzwitbri"
  }
]

/** Everyone else remains reachable on the yellow More foodies sheets. */
export const MORE_FOODIE_PAGES: FoodiePage[] = [
  {
    "handle": "bayarea.foodie.adventures",
    "name": "@bayarea.foodie.adventures",
    "label": "bayarea.foodie.adventures",
    "icon": "influencer-bayarea-foodie-adventures-v122"
  },
  {
    "handle": "siliconvalley.foodies",
    "icon": "foodie-siliconvalley-foodies-v93",
    "name": "@siliconvalley.foodies",
    "label": "siliconvalley.foodies"
  },
  {
    "handle": "jacksdiningroom",
    "name": "@jacksdiningroom",
    "label": "jacksdiningroom",
    "icon": "influencer-jacks-dining-room-v122"
  },
  {
    "handle": "andreweatsinsf",
    "name": "@andreweatsinsf",
    "label": "andreweatsinsf",
    "icon": "foodie-andrew-v92"
  },
  {
  "handle": "eatswithkath",
  "name": "@eatswithkath",
  "label": "eatswithkath",
  "icon": "foodie-eatswithkath-v119"
},
  {
    "handle": "cestalmoco",
    "name": "@cestalmoco",
    "label": "cestalmoco",
    "icon": "foodie-cestalmoco-v127"
  },
  {
    "handle": "kangofrealty",
    "name": "Eric Kang",
    "label": "Eric Kang",
    "icon": "influencer-kang-of-realty-v122",
    "brand": "b_foodiekangofrealty",
    "cuisine": "Realtor and food creator"
  },
  {
    "handle": "fedoramaelle",
    "icon": "foodie-fedoramaelle-v86",
    "name": "@fedoramaelle",
    "label": "fedoramaelle"
  },
  {
  "handle": "pastrywithjenn",
  "name": "Jenn Yee",
  "label": "Jenn",
  "icon": "foodie-pastrywithjenn-v119"
},
  {
    "handle": "travelwtiff",
    "name": "@travelwtiff",
    "label": "Tiffany",
    "icon": "foodie-travelwtiff-v86"
  },
  {
    "handle": "_emwong_",
    "name": "Emma Wong-Stephens",
    "label": "Emma",
    "icon": "foodie-emwong-v86"
  },
  {
    "handle": "kimoni.eatss",
    "name": "Kimball & Monica",
    "label": "Kimoni",
    "icon": "foodie-kimoni-eatss-v88"
  },
  {
  "handle": "baygirlseat",
  "instagram": "baygirlseat",
  "name": "Amandy",
  "label": "Amandy",
  "icon": "foodie-baygirlseat-v115"
},
  {
    "handle": "heraldh",
    "instagram": "heraldh",
    "name": "Herald John",
    "label": "Herald",
    "icon": "foodie-heraldh-v92"
  },
  {
    "handle": "foodiswhyimbroke",
    "instagram": "foodiswhyimbroke",
    "name": "Yen Kim Phan",
    "label": "Yen",
    "icon": "foodie-foodiswhyimbroke-v92"
  },
  {
    "handle": "keneats_",
    "instagram": "keneats_",
    "name": "kenya // sf bay area foodie 😋",
    "label": "kenya",
    "icon": "foodie-keneats-v92"
  },
  {
    "handle": "e40",
    "name": "E-40",
    "label": "E-40",
    "brand": "b_e40"
  },
  {
    "handle": "mamamarquez888",
    "instagram": "mamamarquez888",
    "name": "Megan Marquez",
    "label": "Megan",
    "icon": "foodie-mamamarquez-v92"
  },
  {
    "handle": "reelkevo",
    "instagram": "reelkevo",
    "name": "Kevin",
    "label": "Kevin",
    "icon": "foodie-reelkevo-v92"
  },
  {
    "handle": "rollingwithdeneats",
    "instagram": "rollingwithdeneats",
    "name": "Denise",
    "label": "Denise",
    "icon": "foodie-rollingwithdeneats-v103"
  },
  {
    "handle": "agnespittioni",
    "name": "Agnes Pittioni",
    "label": "Agnes",
    "icon": "foodie-agnespittioni-v103",
    "instagram": "agnespittioni"
  },
  {
    "handle": "j00diefoodie",
    "name": "J00die Foodie",
    "label": "J00die Foodie",
    "icon": "foodie-j00diefoodie-v94",
    "instagram": "j00diefoodie"
  },
  {
    "handle": "aliasharrief",
    "name": "@aliasharrief",
    "label": "aliasharrief",
    "icon": "foodie-aliasharrief-v97"
  },
  {
    "handle": "carlosbradley",
    "name": "@carlosbradley",
    "label": "carlosbradley",
    "icon": "foodie-carlosbradley-v97"
  },
  {
    "handle": "jc.eeats",
    "name": "@jc.eeats",
    "label": "jc.eeats",
    "icon": "foodie-jceeats-v130"
  },
  {
    "handle": "monaeatsnearby",
    "name": "@monaeatsnearby",
    "label": "monaeatsnearby",
    "icon": "foodie-monaeatsnearby-v98"
  },
  {
    "handle": "bayareafoodiecrew",
    "name": "@bayareafoodiecrew",
    "label": "bayareafoodiecrew",
    "icon": "foodie-bayareafoodiecrew-v98"
  },
  {
    "handle": "janniners",
    "name": "@janniners",
    "label": "janniners",
    "icon": "foodie-janniners-v98"
  },
  {
    "handle": "alwayshannegry",
    "name": "@alwayshannegry",
    "label": "alwayshannegry",
    "icon": "foodie-alwayshannegry-v100"
  },
  {
    "handle": "rainmoreturely",
    "name": "@rainmoreturely",
    "label": "rainmoreturely",
    "icon": "foodie-rainmoreturely-v100"
  },
  {
    "handle": "_wheresthefoodat",
    "name": "@_wheresthefoodat",
    "label": "_wheresthefoodat",
    "icon": "foodie-wheresthefoodat-v103"
  },
  {
    "handle": "sfbayfood",
    "name": "@sfbayfood",
    "label": "sfbayfood",
    "icon": "foodie-sfbayfood-v103"
  },
  {
    "handle": "zeyno.ern",
    "name": "@zeyno.ern",
    "label": "zeyno.ern",
    "icon": "foodie-zeyno-ern-v107"
  },
  {
    "handle": "booziebrunch",
    "name": "Novi Mitchell",
    "label": "Novi",
    "icon": "influencer-booziebrunch-v122"
  },
  {
    "handle": "thekhaysie",
    "name": "@thekhaysie",
    "label": "thekhaysie",
    "icon": "foodie-thekhaysie-v105"
  },
  {
    "handle": "kelmeleats",
    "name": "Kel & Mel | San Francisco Food, Fun, & Travel",
    "label": "kelmeleats",
    "icon": "foodie-kelmeleats-v107"
  },
  {
    "handle": "courtneylyneaa",
    "name": "Courtney Lynea | Bay Area Influencer",
    "label": "courtneylyneaa",
    "icon": "foodie-courtneylyneaa-v107"
  },
  {
  "handle": "hungere.for.diy",
  "icon": "foodie-hungerefordiy-v112",
  "name": "Hunger E for DIY",
  "label": "Hunger E"
},
  {
    "handle": "justmostie",
    "icon": "foodie-justmostie-v85",
    "name": "Mostie",
    "label": "Mostie"
  },
  {
    "handle": "capturedbysado",
    "icon": "foodie-capturedbysado-v86",
    "name": "capturedbysado",
    "label": "Sado"
  },
  {
    "handle": "allie.eats",
    "icon": "foodie-allie-eats-v86",
    "name": "Allie Tong",
    "label": "Allie Tong"
  },
  {
    "handle": "seekeasyeats",
    "icon": "foodie-whofedandrew-v86",
    "instagram": "whofedandrew",
    "name": "Andrew Greenstein",
    "label": "Andrew"
  },
  {
    "handle": "orangeginger",
    "name": "Liz Maw",
    "label": "Liz Maw",
    "icon": "foodie-orangeginger-v98"
  },
  {
    "handle": "antoinetterzz",
    "name": "antoinetterzz",
    "label": "Antoinette"
  },
  {
    "handle": "bayarea.kulture",
    "instagram": "bayarea.kulture",
    "name": "Bay Area Kulture",
    "label": "Bay Area Kulture",
    "cuisine": "Bay Area food and culture",
    "icon": "foodie-bayarea-kulture-v94",
    "glow": true
  },
  {
    "handle": "chefmelissaking",
    "name": "Melissa King",
    "label": "Melissa King",
    "icon": "foodie-chefmelissaking-v136"
  },
  {
    "handle": "celineeats",
    "instagram": "celineeats",
    "name": "celine",
    "label": "Celine",
    "icon": "foodie-celineeats-v94"
  },
  {
    "handle": "singlecatm0m",
    "name": "Tiffany",
    "label": "Tiffany",
    "icon": "influencer-singlecatm0m-v124"
  },
  {
    "handle": "kimjsseats",
    "name": "Where Jess at",
    "label": "Jess",
    "icon": "influencer-kimjsseats-v123"
  },
  {
    "handle": "oaktowngrubhub",
    "name": "NowThatLooksGooD",
    "label": "Oaktown Grub",
    "icon": "foodie-oaktowngrubhub-v121"
  },
  {
    "handle": "thespoonlist",
    "name": "The Spoon List",
    "label": "Spoon List"
  },
  {
  "handle": "sherryeatworld",
  "name": "Sherry Shi",
  "label": "Sherry Shi",
  "icon": "foodie-sherryeatworld-v115"
},
  {
    "handle": "hungrydanz",
    "name": "Dan",
    "label": "Dan",
    "icon": "foodie-hungrydanz-v98"
  },
  {
    "handle": "iamnikkieg",
    "name": "Nikkie G",
    "label": "Nikkie G",
    "icon": "foodie-iamnikkieg-v111"
  },
  {
    "handle": "janeethefoodie",
    "name": "Jane",
    "label": "Jane",
    "icon": "foodie-janeethefoodie-v130"
  },
  {
    "handle": "peggy_shoo",
    "icon": "foodie-peggy-shoo-v86",
    "name": "peggy xu",
    "label": "Peggy"
  },
  {
    "handle": "zarina.nawabi",
    "name": "@zarina.nawabi",
    "label": "zarina.nawabi"
  },
  {
    "handle": "jbrenes_",
    "name": "@jbrenes_",
    "label": "jbrenes_"
  },
  {
  "handle": "simply_dorothy_",
  "name": "@simply_dorothy_",
  "label": "simply_dorothy_",
  "icon": "foodie-simplydorothy-v115"
},
  {
    "handle": "acoupleofcooks",
    "name": "@acoupleofcooks",
    "label": "acoupleofcooks",
    "icon": "foodie-acoupleofcooks-v98"
  },
  {
    "handle": "jantrinanicole",
    "icon": "foodie-jantrinanicole-v86",
    "name": "@jantrinanicole",
    "label": "jantrinanicole"
  },
  {
    "handle": "chris.corpz",
    "name": "@chris.corpz",
    "label": "chris.corpz"
  },
  {
    "handle": "thealamedapulse",
    "name": "@thealamedapulse",
    "label": "thealamedapulse",
    "icon": "foodie-thealamedapulse-v156"
  },
  {
    "handle": "bayareamunchies510",
    "icon": "foodie-bayareamunchies510-v86",
    "name": "@bayareamunchies510",
    "label": "bayareamunchies510"
  },
  {
    "handle": "victoria.pham17",
    "name": "@victoria.pham17",
    "label": "victoria.pham17",
    "icon": "influencer-victoria-pham17-v123"
  },
  {
    "handle": "foodieberrie",
    "name": "@foodieberrie",
    "label": "foodieberrie",
    "instagram": "foodieberrie",
    "icon": "foodie-foodieberrie-v95"
  },
  {
    "handle": "samserved",
    "name": "@samserved",
    "label": "samserved"
  },
  {
    "handle": "areweeatingyet",
    "name": "@areweeatingyet",
    "label": "areweeatingyet",
    "icon": "foodie-areweeatingyet-v142"
  },
  {
    "handle": "siusvision",
    "name": "@siusvision",
    "label": "siusvision"
  },
  {
    "handle": "arianasade",
    "name": "@arianasade",
    "label": "arianasade"
  },
  {
    "handle": "bayareafoodz",
    "name": "@bayareafoodz",
    "label": "bayareafoodz",
    "icon": "foodie-bayareafoodz-v108"
  },
  {
    "handle": "bestbayareafood",
    "name": "@bestbayareafood",
    "label": "bestbayareafood"
  },
  {
    "handle": "annna_eats",
    "name": "@annna_eats",
    "label": "annna_eats"
  },
  {
    "handle": "ugc.with.frances",
    "name": "@ugc.with.frances",
    "label": "ugc.with.frances"
  },
  {
    "handle": "dariananthony_",
    "name": "@dariananthony_",
    "label": "dariananthony_"
  },
  {
    "handle": "charweeezy",
    "icon": "foodie-charweeezy-v86",
    "name": "@charweeezy",
    "label": "charweeezy"
  },
  {
    "handle": "mukbangyourmama",
    "name": "@mukbangyourmama",
    "label": "mukbangyourmama",
    "icon": "foodie-mukbangyourmama-v88"
  },
  {
    "handle": "wanderingstefany",
    "name": "@wanderingstefany",
    "label": "wanderingstefany"
  },
  {
    "handle": "lifebyvivien",
    "name": "@lifebyvivien",
    "label": "lifebyvivien",
    "icon": "foodie-lifebyvivien-v128"
  },
  {
  "handle": "andre___lucas",
  "name": "@andre___lucas",
  "label": "andre___lucas",
  "icon": "foodie-andrelucas-v119"
},
  {
    "handle": "shrimpfriedroice",
    "name": "@shrimpfriedroice",
    "label": "shrimpfriedroice",
    "icon": "foodie-shrimpfriedroice-v97"
  },
  {
    "handle": "_cynlacson",
    "name": "@_cynlacson",
    "label": "_cynlacson",
    "icon": "influencer-cynlacson-v123"
  },
  {
    "handle": "alexytravels",
    "name": "@alexytravels",
    "label": "alexytravels"
  },
  {
    "handle": "andygravs",
    "name": "@andygravs",
    "label": "andygravs"
  },
  {
    "handle": "livingvivalakillah",
    "name": "@livingvivalakillah",
    "label": "livingvivalakillah",
    "icon": "foodie-livingvivalakillah-v88"
  },
  {
    "handle": "eighty6ix_",
    "icon": "foodie-eighty6ix-v86",
    "name": "@eighty6ix_",
    "label": "eighty6ix_"
  },
  {
    "handle": "mayakay.official",
    "name": "@mayakay.official",
    "label": "mayakay.official"
  },
  {
    "handle": "bayarea.maganda.eats",
    "name": "@bayarea.maganda.eats",
    "label": "bayarea.maganda.eats",
    "icon": "foodie-bayarea-maganda-eats-v136"
  },
  {
    "handle": "forkmeetsfood",
    "name": "@forkmeetsfood",
    "label": "forkmeetsfood"
  },
  {
    "handle": "foodiesnflightss",
    "name": "@foodiesnflightss",
    "label": "foodiesnflightss"
  },
  {
    "handle": "carlaylayyy",
    "name": "Carla Charisse",
    "label": "Carla",
    "instagram": "carlacharisse_",
    "icon": "foodie-carlacharisse-v92"
  },
  {
    "handle": "shua.tangco",
    "name": "@shua.tangco",
    "label": "shua.tangco"
  },
  {
    "handle": "jenny.home.loans",
    "name": "@jenny.home.loans",
    "label": "jenny.home.loans"
  },
  {
    "handle": "wthellydanyelly",
    "icon": "foodie-wthellydanyelly-v85",
    "name": "@wthellydanyelly",
    "label": "wthellydanyelly"
  },
  {
    "handle": "sophiaxbayarea",
    "name": "@sophiaxbayarea",
    "label": "sophiaxbayarea"
  },
  {
    "handle": "sierra.eats.8",
    "name": "@sierra.eats.8",
    "label": "sierra.eats.8"
  },
  {
    "handle": "yo_siiii_foodie",
    "name": "@yo_siiii_foodie",
    "label": "yo_siiii_foodie"
  },
  {
    "handle": "ivkicks",
    "name": "@ivkicks",
    "label": "ivkicks",
    "icon": "foodie-ivkicks-v148"
  },
  {
  "handle": "itsslydiia",
  "name": "@itsslydiia",
  "label": "itsslydiia",
  "icon": "foodie-itsslydiia-v119"
},
  {
  "handle": "startingfiresevrywhere",
  "name": "@startingfiresevrywhere",
  "label": "startingfiresevrywhere",
  "icon": "foodie-startingfiresevrywhere-v114"
},
  {
    "handle": "bylizettexo",
    "name": "@bylizettexo",
    "label": "bylizettexo",
    "icon": "influencer-bylizettexo-v123"
  },
  {
    "handle": "brianthebarber",
    "name": "@brianthebarber",
    "label": "brianthebarber"
  },
  {
    "handle": "ni.ckk_",
    "name": "@ni.ckk_",
    "label": "ni.ckk_"
  },
  {
    "handle": "jamesbaylife",
    "name": "@jamesbaylife",
    "label": "jamesbaylife"
  },
  {
    "handle": "shesvibinhigh",
    "name": "@shesvibinhigh",
    "label": "shesvibinhigh"
  },
  {
    "handle": "dchangshangry",
    "name": "Dan | Your Bay Area Foodie Explorer",
    "label": "Dan",
    "icon": "foodie-dchangshangry-v87"
  },
  {
    "handle": "bayarea.foodie.san",
    "name": "@bayarea.foodie.san",
    "label": "bayarea.foodie.san",
    "instagram": "bayarea.foodie.san",
    "icon": "foodie-bayarea-foodie-san-v152"
  },
  {
    "handle": "truly_athi",
    "name": "@truly_athi",
    "label": "truly_athi"
  },
  {
    "handle": "jetsetjanine",
    "name": "@jetsetjanine",
    "label": "jetsetjanine",
    "instagram": "jetsetjanine",
    "icon": "foodie-jetsetjanine-v161"
  },
  {
    "handle": "kvbitesandgo",
    "name": "@kvbitesandgo",
    "label": "kvbitesandgo"
  },
  {
    "handle": "stunnaman02",
    "name": "@stunnaman02",
    "label": "stunnaman02"
  },
  {
    "handle": "savorwithcoral",
    "name": "@savorwithcoral",
    "label": "savorwithcoral"
  },
  {
    "handle": "firstdibs.bayarea",
    "name": "@firstdibs.bayarea",
    "label": "firstdibs.bayarea",
    "icon": "foodie-firstdibs-bayarea-v148"
  },
  {
    "handle": "margs.out",
    "name": "@margs.out",
    "label": "margs.out"
  },
  {
    "handle": "yogetasworld",
    "name": "@yogetasworld",
    "label": "yogetasworld",
    "icon": "foodie-yogetasworld-v128"
  },
  {
    "handle": "itsmayrazambrano",
    "name": "@itsmayrazambrano",
    "label": "itsmayrazambrano"
  },
  {
    "handle": "your_travel_daddy",
    "name": "@your_travel_daddy",
    "label": "your_travel_daddy"
  },
  {
    "handle": "hella._local.mo",
    "name": "@hella._local.mo",
    "label": "hella._local.mo",
    "icon": "foodie-hella-local-mo-v154"
  },
  {
    "handle": "thesnobbiefoodie",
    "name": "@thesnobbiefoodie",
    "label": "thesnobbiefoodie",
    "icon": "foodie-thesnobbiefoodie-v89"
  },
  {
    "handle": "katfoodsf",
    "name": "@katfoodsf",
    "label": "katfoodsf"
  },
  {
    "handle": "charlikestoeat",
    "name": "@charlikestoeat",
    "label": "charlikestoeat",
    "icon": "influencer-charlikestoeat-v123"
  },
  {
    "handle": "hellahansel",
    "icon": "foodie-hellahansel-v86",
    "name": "@hellahansel",
    "label": "hellahansel"
  },
  {
    "handle": "geraldfermin",
    "name": "@geraldfermin",
    "label": "geraldfermin"
  },
  {
    "handle": "pimchanyum",
    "name": "@pimchanyum",
    "label": "pimchanyum",
    "icon": "foodie-pimchanyum-v128"
  },
  {
    "handle": "bayareawilson",
    "name": "@bayareawilson",
    "label": "bayareawilson"
  },
  {
  "handle": "whatthejessi_",
  "name": "@whatthejessi_",
  "label": "whatthejessi_",
  "icon": "foodie-whatthejessi-v114"
},
  {
    "handle": "foodgiveness",
    "icon": "foodie-foodgiveness-v86",
    "name": "@foodgiveness",
    "label": "foodgiveness"
  },
  {
    "handle": "asideofsweet",
    "name": "@asideofsweet",
    "label": "asideofsweet"
  },
  {
    "handle": "tasha.malan",
    "name": "@tasha.malan",
    "label": "tasha.malan"
  },
  {
    "handle": "camemzmin",
    "name": "@camemzmin",
    "label": "camemzmin"
  },
  {
    "handle": "venturewithkelly",
    "name": "@venturewithkelly",
    "label": "venturewithkelly"
  },
  {
  "handle": "cookwithhenny",
  "name": "@cookwithhenny",
  "label": "cookwithhenny",
  "icon": "foodie-cookwithhenny-v112"
},
  {
    "handle": "_aemeriee.dance",
    "name": "@_aemeriee.dance",
    "label": "_aemeriee.dance",
    "icon": "influencer-aemeriee-dance-v124"
  },
  {
    "handle": "greatonezfoodreview",
    "name": "@greatonezfoodreview",
    "label": "greatonezfoodreview"
  },
  {
    "handle": "mr.smackreviews",
    "name": "@mr.smackreviews",
    "label": "mr.smackreviews"
  },
  {
    "handle": "bp__eats",
    "name": "@bp__eats",
    "label": "bp__eats"
  },
  {
    "handle": "erinlovesfun",
    "name": "@erinlovesfun",
    "label": "erinlovesfun"
  },
  {
    "handle": "lovelivermore",
    "name": "@lovelivermore",
    "label": "lovelivermore"
  },
  {
    "handle": "explorewithtaka",
    "name": "@explorewithtaka",
    "label": "explorewithtaka"
  },
  {
    "handle": "thehautesheet",
    "name": "@thehautesheet",
    "label": "thehautesheet"
  },
  {
    "handle": "humminglion",
    "name": "@humminglion",
    "label": "humminglion"
  },
  {
    "handle": "_whatarethechances_",
    "name": "@_whatarethechances_",
    "label": "_whatarethechances_",
    "icon": "foodie-whatarethechances-v97"
  },
  {
    "handle": "katwalksf",
    "name": "@katwalksf",
    "label": "katwalksf"
  },
  {
    "handle": "yulmoo_l",
    "name": "@yulmoo_l",
    "label": "yulmoo_l"
  },
  {
    "handle": "barstoolsports",
    "name": "@barstoolsports",
    "label": "barstoolsports"
  },
  {
    "handle": "xo.pinsta",
    "name": "@xo.pinsta",
    "label": "xo.pinsta",
    "icon": "foodie-xopinsta-v128"
  },
  {
    "handle": "lovemissfit",
    "name": "@lovemissfit",
    "label": "lovemissfit",
    "icon": "foodie-lovemissfit-v107"
  },
  {
    "handle": "chloe_chomps",
    "name": "@chloe_chomps",
    "label": "chloe_chomps"
  },
  {
    "handle": "realtorandreviewer",
    "name": "@realtorandreviewer",
    "label": "realtorandreviewer"
  },
  {
    "handle": "xoaramarie", "icon": "foodie-xoaramarie-v137",
    "name": "@xoaramarie",
    "label": "xoaramarie"
  },
  {
    "handle": "foodie.dreams",
    "name": "@foodie.dreams",
    "label": "foodie.dreams"
  },
  {
    "handle": "eatswithfoodie",
    "name": "@eatswithfoodie",
    "label": "eatswithfoodie",
    "icon": "foodie-eatswithfoodie-v97"
  },
  {
    "handle": "jensintec",
    "name": "@jensintec",
    "label": "jensintec"
  },
  {
  "handle": "snackateriansf",
  "name": "@snackateriansf",
  "label": "snackateriansf",
  "icon": "foodie-snackateriansf-v119"
},
  {
    "handle": "apoorva_sharma1",
    "name": "@apoorva_sharma1",
    "label": "apoorva_sharma1"
  },
  {
    "handle": "volha_creative",
    "name": "@volha_creative",
    "label": "volha_creative"
  },
  {
  "handle": "boba._.addict",
  "name": "@boba._.addict",
  "label": "boba._.addict",
  "icon": "foodie-bobaaddict-v115"
},
  {
    "handle": "ruthannesturman",
    "name": "@ruthannesturman",
    "label": "ruthannesturman"
  },
  {
    "handle": "larryjunetfm",
    "name": "@larryjunetfm",
    "label": "larryjunetfm"
  },
  {
    "handle": "eileenhuynher",
    "name": "@eileenhuynher",
    "label": "eileenhuynher"
  },
  {
    "handle": "createwithcv",
    "name": "@createwithcv",
    "label": "createwithcv"
  },
  {
    "handle": "aloha_stephanie",
    "name": "@aloha_stephanie",
    "label": "aloha_stephanie",
    "instagram": "aloha_stephanie",
    "icon": "foodie-aloha-stephanie-v151"
  },
  {
    "handle": "zoegabon",
    "name": "@zoegabon",
    "label": "zoegabon",
    "icon": "foodie-zoegabon-v133"
  },
  {
  "handle": "martiwantsmore",
  "name": "@martiwantsmore",
  "label": "martiwantsmore",
  "icon": "foodie-martiwantsmore-v112"
},
  {
    "handle": "byhillaryn",
    "name": "@byhillaryn",
    "label": "byhillaryn"
  },
  {
    "handle": "aly_eats_cali", "icon": "foodie-aly-eats-cali-v137",
    "name": "@aly_eats_cali",
    "label": "aly_eats_cali"
  },
  {
    "handle": "bayarea.foodies",
    "name": "@bayarea.foodies",
    "label": "bayarea.foodies"
  },
  {
    "handle": "moniica.michelle",
    "name": "@moniica.michelle",
    "label": "moniica.michelle"
  },
  {
    "handle": "ryanbyryanchua",
    "name": "@ryanbyryanchua",
    "label": "ryanbyryanchua"
  },
  {
    "handle": "hangrypotato",
    "name": "@hangrypotato",
    "label": "hangrypotato",
    "icon": "foodie-hangrypotato-v89"
  },
  {
    "handle": "melsotel",
    "name": "@melsotel",
    "label": "melsotel",
    "icon": "foodie-melsotel-v133"
  },
  {
    "handle": "sanleandroeats",
    "name": "San Leandro Eats",
    "label": "SL Eats"
  },
  {
    "handle": "broitsva",
    "name": "Va",
    "label": "Va"
  },
  {
    "handle": "fat_ash_foodie",
    "name": "Ash",
    "label": "Ash",
    "icon": "foodie-fatash-v92"
  },
  {
    "handle": "_foodieshots_",
    "name": "Joann Ha",
    "label": "Joann Ha",
    "icon": "foodie-foodieshots-v98"
  },
  {
    "handle": "kitkatvales",
    "name": "@kitkatvales",
    "label": "kitkatvales",
    "icon": "foodie-kitkatvales-v130"
  },
  {
    "handle": "foodwookie",
    "name": "FoodWookie",
    "label": "FoodWookie",
    "icon": "foodie-foodwookie-v99"
  },
  {
    "handle": "sonomacountyliving",
    "name": "@sonomacountyliving",
    "label": "sonomacountyliving"
  },
  {
    "handle": "lovecartier25",
    "name": "@lovecartier25",
    "label": "lovecartier25"
  },
  {
    "handle": "foodelaventures",
    "name": "@foodelaventures",
    "label": "foodelaventures"
  },
  {
    "handle": "foodie_travel_happiness",
    "name": "@foodie_travel_happiness",
    "label": "foodie_travel_happiness",
    "icon": "foodie-foodie-travel-happiness-v98"
  },
  {
    "handle": "peterlyagent",
    "icon": "foodie-peterlyagent-v85",
    "name": "Peter Ly",
    "label": "Peter Ly"
  },
  {
    "handle": "k.smokeskitchen",
    "name": "K. Smokes Kitchen",
    "label": "K. Smokes",
    "icon": "foodie-k-smokeskitchen-v86"
  },
  {
    "handle": "tysf.qods",
    "name": "@tysf.qods",
    "label": "tysf.qods",
    "icon": "foodie-tysf-qods-v86"
  },
  {
    "handle": "ilisaeatssf",
    "name": "@ilisaeatssf",
    "label": "ilisaeatssf",
    "icon": "foodie-ilisaeatssf-v86"
  },
  {
  "handle": "tundemodupee",
  "name": "Tunde Modupe",
  "label": "Tunde",
  "icon": "foodie-tundemodupee-v119"
},
  {
    "handle": "wafflebam",
    "name": "@wafflebam",
    "label": "Wafflebam",
    "icon": "foodie-wafflebam-v86"
  },
  {
    "handle": "goyuliiago",
    "name": "@goyuliiago",
    "label": "goyuliiago",
    "icon": "foodie-goyuliiago-v104"
  },
  {
    "handle": "jamiebeoutside",
    "name": "@jamiebeoutside",
    "label": "Jamie",
    "icon": "foodie-jamiebeoutside-v86"
  },
  {
    "handle": "anjali_wandersoul",
    "name": "@anjali_wandersoul",
    "label": "Anjali",
    "icon": "foodie-anjali-wandersoul-v86",
    "cuisine": "Travel creator"
  },
  {
    "handle": "gabriiellas",
    "name": "@gabriiellas",
    "label": "gabriiellas",
    "icon": "foodie-gabriiellas-v86"
  },
  {
    "handle": "ploinsanfrancisco",
    "name": "P-LO | SF Bay Area Food + Travel",
    "label": "P-LO SF",
    "icon": "foodie-ploinsanfrancisco-v86"
  },
  {
    "handle": "piscesprincesspriya",
    "name": "Priya",
    "label": "Priya",
    "icon": "foodie-piscesprincesspriya-v86"
  },
  {
    "handle": "d_baylock_",
    "name": "DateNight | D",
    "label": "DateNight D",
    "icon": "foodie-d-baylock-v86"
  },
  {
    "handle": "hallojessa",
    "name": "Jessa Dee Carino",
    "label": "Jessa",
    "icon": "foodie-hallojessa-v86"
  },
  {
    "handle": "lagrandedelabanda",
    "name": "Cynthia La Grande Silva",
    "label": "La Grande",
    "icon": "foodie-lagrandedelabanda-v86",
    "cuisine": "Singer, songwriter and food visits"
  },
  {
    "handle": "chaudownfood",
    "name": "Angie",
    "label": "Angie",
    "icon": "foodie-chaudownfood-v104"
  },
  {
    "handle": "phoebe8food",
    "name": "Phoebe",
    "label": "Phoebe",
    "icon": "foodie-phoebe8food-v86"
  },
  {
    "handle": "karaxhuynh",
    "name": "Kara Huynh",
    "label": "Kara",
    "icon": "influencer-karaxhuynh-v123"
  },
  {
    "handle": "wakeyeats",
    "name": "Weiqi",
    "label": "Weiqi",
    "icon": "foodie-wakeyeats-v86"
  },
  {
    "handle": "dodo__eats",
    "name": "Evan",
    "label": "Evan",
    "icon": "foodie-dodo-eats-v86"
  },
  {
    "handle": "maya_munches",
    "name": "Maya Waldman • SF Foodie",
    "label": "Maya",
    "icon": "foodie-maya-munches-v87"
  },
  {
    "handle": "preet.khatrii",
    "name": "Preet",
    "label": "Preet",
    "icon": "foodie-preet-khatrii-v88"
  },
  {
    "handle": "kogumahs",
    "name": "Sinai",
    "label": "Sinai",
    "icon": "foodie-kogumahs-v88"
  },
  {
    "handle": "nurse.danamae",
    "name": "Dana Mae",
    "label": "Dana Mae",
    "icon": "foodie-nurse-danamae-v88"
  },
  {
    "handle": "thehabibizeat",
    "name": "The Habibiz Eat",
    "label": "Habibiz",
    "icon": "foodie-thehabibizeat-v89"
  },
  {
    "handle": "eatwithbooboo",
    "name": "Eat with Booboo",
    "label": "Booboo",
    "icon": "foodie-eatwithbooboo-v89"
  },
  {
    "handle": "bayarea_foodogram",
    "name": "Lavanya & Deepthi",
    "label": "Foodogram",
    "icon": "foodie-bayarea-foodogram-v89"
  },
  {
    "handle": "lub.to.eat",
    "name": "Lub Lub",
    "label": "Lub Lub",
    "icon": "foodie-lub-to-eat-v89"
  },
  {
    "handle": "thismajourney",
    "name": "Denise",
    "label": "Denise",
    "icon": "foodie-thismajourney-v96"
  },
  {
    "handle": "summer.ishungry",
    "name": "Summer",
    "label": "Summer",
    "icon": "foodie-summer-ishungry-v105"
  },
  {
    "handle": "justfeediris",
    "name": "Iris",
    "label": "Iris",
    "icon": "foodie-justfeediris-v89"
  },
  {
    "handle": "hungryhungryheejin",
    "instagram": "hungryhungryheejin",
    "name": "Hee Jin",
    "label": "Hee Jin"
  },
  {
    "handle": "liltiffyvert",
    "instagram": "liltiffyvert",
    "name": "Tiffany Tran",
    "label": "Tiffany",
    "icon": "foodie-liltiffyvert-v90"
  },
  {
    "handle": "jovana.camberos",
    "instagram": "jovana.camberos",
    "name": "@jovana.camberos",
    "label": "Jovana",
    "icon": "foodie-jovana-camberos-v98"
  },
  {
    "handle": "sulli_eats",
    "instagram": "sulli_eats",
    "name": "𑣲𝓢𝓾𝓵𝓵𝓲 𓎩 ꜱꜰ ʙᴀʏ ᴀʀᴇᴀ ꜰᴏᴏᴅɪᴇ/ʜᴏᴍᴇᴄᴏᴏᴋꜱ",
    "label": "𑣲𝓢𝓾𝓵𝓵𝓲",
    "icon": "foodie-sulli-eats-v92"
  },
  {
  "handle": "phamamiii",
  "instagram": "phamamiii",
  "name": "Diane Pham",
  "label": "Diane",
  "icon": "foodie-phamamiii-v119"
},
  {
    "handle": "tastewith.rach",
    "instagram": "tastewith.rach",
    "name": "rachel🍴bay area, ca 🇵🇭",
    "label": "rachel🍴bay",
    "icon": "foodie-tastewith-rach-v103"
  },
  {
    "handle": "sisicooksandeats",
    "instagram": "sisicooksandeats",
    "name": "$i$i 🐐 THE GOAT",
    "label": "$i$i",
    "icon": "foodie-sisicooks-v92"
  },
  {
    "handle": "myrealtoralexbradeis",
    "instagram": "myrealtoralexbradeis",
    "name": "Alex Bradeis",
    "label": "Alex",
    "icon": "foodie-alexbradeis-v92"
  },
  {
    "handle": "rowbot408",
    "instagram": "rowbot408",
    "name": "𝐑 𝐎 𝐖 📻💕🇵🇭",
    "label": "𝐑",
    "cuisine": "Event host and creator"
  },
  {
    "handle": "revrocrichboy",
    "instagram": "revrocrichboy",
    "name": "Ricardo Vicente",
    "label": "Ricardo",
    "icon": "foodie-revrocrichboy-v92",
    "cuisine": "Print shop and creator"
  },
  {
    "handle": "takeoutwithtuck",
    "name": "The Honest Reviewer",
    "label": "Tuck",
    "icon": "influencer-takeout-with-tuck-v122"
  },
  {
    "handle": "kat.dazzzle",
    "name": "Kat",
    "label": "Kat",
    "icon": "foodie-kat-dazzzle-v94",
    "instagram": "kat.dazzzle"
  },
  {
    "handle": "queen.food.e",
    "name": "Queen Food E",
    "label": "Queen Food E",
    "icon": "foodie-queen-food-e-v94",
    "instagram": "queen.food.e"
  },
  {
    "handle": "cindydreamtravel",
    "name": "Cindy",
    "label": "Cindy",
    "icon": "foodie-cindydreamtravel-v94",
    "instagram": "cindydreamtravel"
  },
  {
    "handle": "yummylouey",
    "name": "Yummy Louey",
    "label": "Yummy Louey",
    "icon": "foodie-yummylouey-v94",
    "instagram": "yummylouey"
  },
  {
    "handle": "erica.sorelle",
    "name": "Erica Sorelle",
    "label": "Erica",
    "icon": "foodie-erica-sorelle-v94",
    "instagram": "erica.sorelle"
  },
  {
  "handle": "chelchomps",
  "name": "@chelchomps",
  "label": "chelchomps",
  "icon": "foodie-chelchomps-v114"
},
  {
    "handle": "monicaplatt",
    "name": "@monicaplatt",
    "label": "monicaplatt",
    "icon": "foodie-monicaplatt-v97"
  },
  {
    "handle": "imsarahchaz",
    "name": "@imsarahchaz",
    "label": "imsarahchaz",
    "icon": "foodie-imsarahchaz-v97"
  },
  {
    "handle": "irenedony",
    "name": "@irenedony",
    "label": "irenedony",
    "icon": "foodie-irenedony-v129"
  },
  {
  "handle": "biteswithnatalia",
  "name": "@biteswithnatalia",
  "label": "biteswithnatalia",
  "icon": "foodie-biteswithnatalia-v112"
},
  {
    "handle": "laurenlovessfood",
    "name": "@laurenlovessfood",
    "label": "laurenlovessfood",
    "icon": "foodie-laurenlovessfood-v97"
  },
  {
    "handle": "lisaaaaletseat",
    "name": "@lisaaaaletseat",
    "label": "lisaaaaletseat",
    "icon": "foodie-lisaaaaletseat-v105"
  },
  {
    "handle": "mattiasblanco",
    "name": "@mattiasblanco",
    "label": "mattiasblanco",
    "icon": "foodie-mattiasblanco-v121"
  },
  {
    "handle": "deazylee",
    "name": "@deazylee",
    "label": "deazylee",
    "icon": "foodie-deazylee-v98"
  },
  {
  "handle": "edmunchthefoodie",
  "name": "@edmunchthefoodie",
  "label": "edmunchthefoodie",
  "icon": "foodie-edmunchthefoodie-v112"
},
  {
    "handle": "lynniethefoodie",
    "name": "@lynniethefoodie",
    "label": "lynniethefoodie",
    "icon": "foodie-lynniethefoodie-v98"
  },
  {
  "handle": "kelsy.annn",
  "name": "@kelsy.annn",
  "label": "kelsy.annn",
  "icon": "foodie-kelsyannn-v115"
},
  {
    "handle": "food_adventures21",
    "name": "@food_adventures21",
    "label": "food_adventures21",
    "icon": "foodie-food-adventures21-v107"
  },
  {
    "handle": "taratastessf",
    "name": "@taratastessf",
    "label": "taratastessf",
    "icon": "foodie-taratastessf-v100"
  },
  {
    "handle": "zia_hazrati",
    "name": "@zia_hazrati",
    "label": "zia_hazrati",
    "icon": "foodie-zia-hazrati-v100"
  },
  {
    "handle": "bennyeats.bayarea",
    "name": "@bennyeats.bayarea",
    "label": "bennyeats.bayarea",
    "icon": "influencer-bennyeats-bayarea-v124"
  },
  {
    "handle": "jourdyn.lynn",
    "name": "@jourdyn.lynn",
    "label": "jourdyn.lynn",
    "icon": "foodie-jourdyn-lynn-v101"
  },
  {
    "handle": "bayeatss",
    "name": "Kristine",
    "label": "Kristine",
    "icon": "foodie-bayeatss-v101"
  },
  {
    "handle": "charlize_tse",
    "name": "@charlize_tse",
    "label": "charlize_tse",
    "icon": "foodie-charlize-tse-v104"
  },
  {
    "handle": "eatwith_ange",
    "name": "@eatwith_ange",
    "label": "eatwith_ange",
    "icon": "foodie-eatwith-ange-v103"
  },
  {
    "handle": "habibimocha",
    "name": "@habibimocha",
    "label": "habibimocha",
    "icon": "foodie-habibimocha-v103"
  },
  {
    "handle": "maddyeats.sfbay",
    "name": "@maddyeats.sfbay",
    "label": "maddyeats.sfbay",
    "icon": "foodie-maddyeats-sfbay-v103"
  },
  {
    "handle": "mr.bayareafoodie",
    "name": "@mr.bayareafoodie",
    "label": "mr.bayareafoodie",
    "icon": "foodie-mr-bayareafoodie-v103"
  },
  {
    "handle": "soysupli",
    "name": "@soysupli",
    "label": "soysupli",
    "icon": "foodie-soysupli-v104"
  },
  {
    "handle": "thehungrycurator",
    "name": "@thehungrycurator",
    "label": "thehungrycurator",
    "icon": "foodie-thehungrycurator-v103"
  },
  {
    "handle": "withlovelysss",
    "name": "@withlovelysss",
    "label": "withlovelysss",
    "icon": "foodie-withlovelysss-v103"
  },
  {
  "handle": "oliviiacai",
  "name": "@oliviiacai",
  "label": "oliviiacai",
  "icon": "foodie-oliviiacai-v115"
},
  {
    "handle": "kevinberkeleyfoodreviews",
    "name": "@kevinberkeleyfoodreviews",
    "label": "kevinberkeleyfoodr",
    "icon": "foodie-kevinberkeleyfoodreviews-v105"
  },
  {
    "handle": "martiebautista",
    "name": "Martie Bautista-Johnson",
    "label": "Martie Bautista",
    "icon": "foodie-martiebautista-v105"
  },
  {
    "handle": "badies.af",
    "name": "@badies.af",
    "label": "badies.af",
    "icon": "foodie-badies-af-v106"
  },
  {
    "handle": "sjfoodgram",
    "name": "@sjfoodgram",
    "label": "sjfoodgram",
    "icon": "foodie-sjfoodgram-v131"
  },
  {
    "handle": "tiensmunchies",
    "name": "@tiensmunchies",
    "label": "tiensmunchies",
    "icon": "foodie-tiensmunchies-v106"
  },
  {
    "handle": "alexisbaybe_",
    "name": "@alexisbaybe_",
    "label": "alexisbaybe_",
    "icon": "foodie-alexisbaybe-v106"
  },
  {
    "handle": "dyannaluna",
    "name": "@dyannaluna",
    "label": "dyannaluna",
    "icon": "foodie-dyannaluna-v106"
  },
  {
    "handle": "sapphiesofire",
    "name": "S💎pphire Divine | Whims & Wanderlust 💫✨",
    "label": "sapphiesofire",
    "icon": "foodie-sapphiesofire-v107"
  },
  {
    "handle": "kimmmpossxble",
    "name": "🫧🇹🇭HOLOGRAPHIC SEA SIAN 🇹🇷🫧",
    "label": "kimmmpossxble",
    "icon": "foodie-kimmmpossxble-v107"
  },
  {
    "handle": "staycation.sfbayarea",
    "name": "Jax📍Everything SF | Bay Area  🇵🇭",
    "label": "staycation.sfbayar",
    "icon": "foodie-staycation-sfbayarea-v107"
  },
  {
    "handle": "swooningspoon",
    "name": "Kunal Thadani",
    "label": "swooningspoon",
    "icon": "foodie-swooningspoon-v107"
  },
  {
    "handle": "vvveats",
    "name": "V ◦ sf & nyc ◦ food & lifestyle",
    "label": "vvveats",
    "icon": "foodie-vvveats-v107"
  },
  {
    "handle": "el.kattt",
    "name": "Kat",
    "label": "el.kattt",
    "icon": "foodie-el-kattt-v107"
  },
  {
    "handle": "almightyalondra",
    "name": "@almightyalondra",
    "label": "almightyalondra",
    "icon": "foodie-almightyalondra-v108"
  },
  {
    "handle": "unwntedtv",
    "name": "IZZY",
    "label": "IZZY",
    "icon": "foodie-unwntedtv-v109"
  },
  {
    "handle": "awesomejuliee",
    "name": "@awesomejuliee",
    "label": "awesomejuliee",
    "icon": "foodie-awesomejuliee-v109"
  },
  {
    "handle": "keyanajoooon",
    "name": "@keyanajoooon",
    "label": "keyanajoooon",
    "icon": "foodie-keyanajoooon-v130"
  },
  {
  "handle": "bvddiebri",
  "name": "Bri",
  "label": "Bri",
  "icon": "foodie-bvddiebri-v115"
},
  // Glenn, November 8–9: Jade, Monica, Eleanor and Rose Newbie; Christy Mac Heavy Hitter.
  {
    "handle": "jadedancelrealtor",
    "name": "Jade Dancel",
    "label": "Jade Dancel",
    "icon": "foodie-jadedancelrealtor-v111"
  },
  {
    "handle": "macmadame",
    "name": "Christy Mac",
    "label": "Christy Mac",
    "icon": "foodie-macmadame-v111"
  },
  {
    "handle": "monica.s.daniels",
    "name": "Monica Daniels",
    "label": "Monica Daniels",
    "icon": "foodie-monica-s-daniels-v111"
  },
  {
    "handle": "echen_eats",
    "name": "eleanor",
    "label": "eleanor",
    "icon": "foodie-echen-eats-v111"
  },
  {
    "handle": "rose_buds",
    "name": "Rose Peterson",
    "label": "Rose Peterson",
    "icon": "foodie-rose-buds-v111"
  },
  // Glenn, November 9, 10:55 a.m.: Foodie / Newbie.
  {"handle": "amandabushman", "name": "amanda", "label": "amanda", "icon": "foodie-amandabushman-v111"},
  // Batch 112 — supplied creator profiles; editorial tags stay in research.
{
  "handle": "limitlessfood",
  "name": "Kristina",
  "label": "Kristina",
  "icon": "foodie-limitlessfood-v112"
},
{
  "handle": "bayarealumpia",
  "name": "Jamie",
  "label": "Jamie",
  "icon": "foodie-bayarealumpia-v112"
},
{
  "handle": "yaymeegoround",
  "name": "Jaimee",
  "label": "Jaimee",
  "icon": "foodie-yaymeegoround-v112"
},
{
  "handle": "foodieclubsf",
  "name": "Carol",
  "label": "Carol",
  "icon": "foodie-foodieclubsf-v112"
},
{
  "handle": "nomwithelaine",
  "name": "Elaine",
  "label": "Elaine",
  "icon": "foodie-nomwithelaine-v130"
},
{
  "handle": "chefemaristevens",
  "name": "Emari Stevens",
  "label": "Emari Stevens",
  "icon": "foodie-chefemaristevens-v112",
  "cuisine": "Chef and food creator"
},
{
  "handle": "forkandscore",
  "name": "Fork & Score",
  "label": "Fork & Score",
  "icon": "foodie-forkandscore-v136"
},
{
  "handle": "edeatstheworld",
  "name": "Ed Eats the World",
  "label": "Ed Eats the World",
  "icon": "foodie-edeatstheworld-v112"
},
{
  "handle": "sophie_eats_world",
  "name": "Sophie",
  "label": "Sophie",
  "icon": "foodie-sophieeatsworld-v114"
},
{
  "handle": "eatswithglory",
  "name": "glory",
  "label": "glory",
  "icon": "foodie-eatswithglory-v112"
},
{
  "handle": "lifestylebyangiee",
  "name": "Angelina Chen",
  "label": "Angelina Chen",
  "icon": "foodie-lifestylebyangiee-v112"
},
{
  "handle": "hungryhugh",
  "name": "Hugh Harper",
  "label": "Hugh Harper",
  "icon": "foodie-hungryhugh-v112"
},
{
  "handle": "realphdfoodie",
  "name": "Angela",
  "label": "Angela",
  "icon": "foodie-realphdfoodie-v112"
},
{
  "handle": "eatswithvinni",
  "name": "Vinni",
  "label": "Vinni",
  "icon": "foodie-eatswithvinni-v112"
},
{
  "handle": "baeareafo0die",
  "name": "Bay Area Foodie",
  "label": "Bay Area Foodie",
  "icon": "foodie-baeareafo0die-v112"
},
{
  "handle": "latin_mami_",
  "name": "Nataly Alferez",
  "label": "Nataly Alferez",
  "icon": "foodie-latinmami-v112"
},
  // Batch 114 — creator profiles with supplied portraits.
{
  "handle": "goeatwithangie",
  "name": "Go Eat With Angie",
  "label": "Angie",
  "icon": "foodie-goeatwithangie-v114"
},
{
  "handle": "naeemahtravels",
  "name": "Naeemah Travels",
  "label": "Naeemah",
  "icon": "foodie-naeemahtravels-v114"
},
{
  "handle": "feedchris_",
  "name": "Feed Chris",
  "label": "Feed Chris",
  "icon": "foodie-feedchris-v114"
},
{
  "handle": "k.traaaaan",
  "name": "K. Tran",
  "label": "K. Tran",
  "icon": "foodie-ktraaaaan-v114"
},
{
  "handle": "goutclout",
  "name": "Gout Clout",
  "label": "Gout Clout",
  "icon": "foodie-goutclout-v114"
},
{
  "handle": "bestinthegamme",
  "name": "Best in the Gamme",
  "label": "Best in Game",
  "icon": "foodie-bestinthegamme-v114"
},
{
  "handle": "bonjocbites",
  "name": "Bonjoc Bites",
  "label": "Bonjoc Bites",
  "icon": "foodie-bonjocbites-v114"
},
  // Batch 115 — preserve existing Foodie seats.
{
  "handle": "eatwcass",
  "name": "@eatwcass",
  "label": "eatwcass",
  "icon": "foodie-eatwcass-v115"
},
{
  "handle": "heatherr.eats",
  "name": "@heatherr.eats",
  "label": "heatherr.eats",
  "icon": "foodie-heatherreats-v115"
},
{
  "handle": "janeezhao",
  "name": "@janeezhao",
  "label": "janeezhao",
  "icon": "foodie-janeezhao-v115"
},
{
  "handle": "jeaninthebay",
  "name": "@jeaninthebay",
  "label": "jeaninthebay",
  "icon": "foodie-jeaninthebay-v115"
},
{
  "handle": "jasminibites",
  "name": "@jasminibites",
  "label": "jasminibites",
  "icon": "foodie-jasminibites-v115"
},
{
  "handle": "sfbaydiaries",
  "name": "@sfbaydiaries",
  "label": "sfbaydiaries",
  "icon": "influencer-sfbaydiaries-v125"
},
{
  "handle": "mae.eats.bay",
  "name": "@mae.eats.bay",
  "label": "mae.eats.bay"
},
{
  "handle": "vrutichokshi",
  "name": "@vrutichokshi",
  "label": "vrutichokshi",
  "icon": "foodie-vrutichokshi-v115"
},
{
  "handle": "chubbiebunnies",
  "name": "@chubbiebunnies",
  "label": "chubbiebunnies",
  "icon": "foodie-chubbiebunnies-v115"
},
{
  "handle": "gillynova",
  "name": "@gillynova",
  "label": "gillynova",
  "icon": "foodie-gillynova-v115"
},
{
  "handle": "bayareapineapples",
  "name": "@bayareapineapples",
  "label": "bayareapineapples",
  "icon": "foodie-bayareapineapples-v115"
},
{
  "handle": "aymibabyeats",
  "name": "@aymibabyeats",
  "label": "aymibabyeats",
  "icon": "foodie-aymibabyeats-v115"
},
{
  "handle": "crenshawvisuals",
  "name": "@crenshawvisuals",
  "label": "crenshawvisuals",
  "icon": "foodie-crenshawvisuals-v115"
},
{
  "handle": "cooldad_coolermom",
  "name": "@cooldad_coolermom",
  "label": "cooldad_coolermom",
  "icon": "foodie-cooldadcoolermom-v115"
},
{
  "handle": "nomz_saiyan",
  "name": "@nomz_saiyan",
  "label": "nomz_saiyan",
  "icon": "foodie-nomzsaiyan-v115"
},
{
  "handle": "ugcwith_diana",
  "name": "@ugcwith_diana",
  "label": "ugcwith_diana",
    "icon": "foodie-ugcwithdiana-v128"
},
{
  "handle": "brojackson",
  "name": "@brojackson",
  "label": "brojackson",
  "icon": "foodie-brojackson-v115"
},
  // Batch 116 — Glenn’s November 13 intake.
  {"handle": "meenaaqureshi", "name": "@meenaaqureshi", "label": "meenaaqureshi", "icon": "foodie-meenaaqureshi-v116"},
  {"handle": "masstache_", "name": "@masstache_", "label": "masstache_", "icon": "foodie-masstache-v116"},
  {"handle": "diorabelle", "name": "@diorabelle", "label": "diorabelle", "icon": "foodie-diorabelle-v130"},
  // Batch 119 creator profiles.
  {"handle": "andoperdidatraveling", "name": "@andoperdidatraveling", "label": "andoperdidatravelin", "icon": "foodie-andoperdidatraveling-v119"},
  {"handle": "foodiemompickyfam", "name": "@foodiemompickyfam", "label": "foodiemompickyfam", "icon": "foodie-foodiemompickyfam-v119"},
  {"handle": "bayareajessbling", "name": "@bayareajessbling", "label": "bayareajessbling", "icon": "foodie-bayareajessbling-v119"},
  {
    "handle": "cheycheyfromthebay",
    "name": "@cheycheyfromthebay",
    "label": "cheycheyfromthebay",
    "icon": "influencer-cheycheyfromthebay-v123"
  },
  {"handle": "nomnom_nori", "name": "@nomnom_nori", "label": "nomnom_nori", "icon": "foodie-nomnomnori-v119"},
  {"handle": "thefoodiesergio", "name": "@thefoodiesergio", "label": "thefoodiesergio", "icon": "foodie-thefoodiesergio-v119"},
  {"handle": "munchingwmunches", "name": "@munchingwmunches", "label": "munchingwmunches", "icon": "foodie-munchingwmunches-v119"},
  {"handle": "matt_2o9", "name": "@matt_2o9", "label": "matt_2o9", "icon": "foodie-matt2o9-v119"},
  {"handle": "cinemundollc", "name": "@cinemundollc", "label": "cinemundollc"},
  {"handle": "hididyoueatyet", "name": "@hididyoueatyet", "label": "hididyoueatyet", "icon": "foodie-hididyoueatyet-v119"},
  {"handle": "carynkramerhomes", "name": "@carynkramerhomes", "label": "carynkramerhomes"},
  {"handle": "yetiornot", "name": "@yetiornot", "label": "yetiornot", "icon": "foodie-yetiornot-v119"},
  {"handle": "internationalkee", "name": "@internationalkee", "label": "internationalkee", "icon": "foodie-internationalkee-v119"},
  {"handle": "beaut.eats", "name": "@beaut.eats", "label": "beaut.eats", "icon": "foodie-beauteats-v119"},
  {"handle": "apachegoddess1122", "name": "@apachegoddess1122", "label": "apachegoddess1122", "icon": "foodie-apachegoddess1122-v119"},
  {"handle": "somedinggood", "name": "@somedinggood", "label": "somedinggood", "icon": "foodie-somedinggood-v119"},
  {"handle": "luckybitez_", "name": "@luckybitez_", "label": "luckybitez_", "icon": "foodie-luckybitez-v119"},
  {"handle": "foodiejudy_sf", "name": "@foodiejudy_sf", "label": "foodiejudy_sf", "icon": "foodie-foodiejudysf-v119"},
  {"handle": "curatedby.natalie", "name": "@curatedby.natalie", "label": "curatedby.natalie", "icon": "foodie-curatedbynatalie-v119"},
  {"handle": "girl_being_crazy", "name": "@girl_being_crazy", "label": "girl_being_crazy", "icon": "foodie-girlbeingcrazy-v119"},
  {"handle": "valinthebay_", "name": "@valinthebay_", "label": "valinthebay_", "icon": "foodie-valinthebay-v119"},
  {"handle": "firstdatedude", "name": "@firstdatedude", "label": "firstdatedude", "icon": "foodie-firstdatedude-v119"},
  {"handle": "sydneymlee_", "name": "@sydneymlee_", "label": "sydneymlee_", "icon": "foodie-sydneymlee-v119"},

  {"handle": "girasoljanexis", "name": "Janexis", "label": "Janexis", "icon": "foodie-girasoljanexis-v120"},
  // Batch 121 creators.
  {"handle": "baydish", "name": "Dana", "label": "Baydish", "icon": "foodie-baydish-v121"},
  {"handle": "taylorandtylor", "name": "Taylor and Tylor", "label": "Taylor & Tylor", "icon": "foodie-taylorandtylor-v121"},

  // Batch 123 — new creator pages follow the established overflow order.
  {"handle": "deeeatzfood", "name": "@deeeatzfood", "label": "deeeatzfood", "icon": "influencer-deeeatzfood-v123"},
  {"handle": "circlespoon", "name": "@circlespoon", "label": "circlespoon", "icon": "influencer-circlespoon-v123"},
  {"handle": "natalie.shuu", "name": "@natalie.shuu", "label": "natalie.shuu", "icon": "influencer-natalie-shuu-v123"},
  {"handle": "niafitnesss", "name": "@niafitnesss", "label": "niafitnesss", "icon": "influencer-niafitnesss-v123"},
  {"handle": "andrea.eats.food", "name": "@andrea.eats.food", "label": "andrea.eats.food", "icon": "influencer-andrea-eats-food-v123"},
  {"handle": "curated.by.lucy", "name": "@curated.by.lucy", "label": "curated.by.lucy", "icon": "influencer-curated-by-lucy-v123"},
  {"handle": "janeteats", "name": "@janeteats", "label": "janeteats", "icon": "influencer-janeteats-v123"},
  {"handle": "foodinbob", "name": "@foodinbob", "label": "foodinbob", "icon": "influencer-foodinbob-v123"},
  {"handle": "foodie.envy", "name": "@foodie.envy", "label": "foodie.envy", "icon": "influencer-foodie-envy-v123"},
  {"handle": "milktea_karen", "name": "@milktea_karen", "label": "milktea_karen", "icon": "foodie-milktea-karen-v156"},
  {"handle": "mandy.munchies", "name": "@mandy.munchies", "label": "mandy.munchies", "icon": "influencer-mandy-munchies-v123"},
  {"handle": "anabellesbelly", "name": "@anabellesbelly", "label": "anabellesbelly", "icon": "influencer-anabellesbelly-v123"},
  {"handle": "hannah.tags", "name": "@hannah.tags", "label": "hannah.tags", "icon": "influencer-hannah-tags-v123"},
  {"handle": "eating.the.bay", "name": "@eating.the.bay", "label": "eating.the.bay", "icon": "influencer-eating-the-bay-v123"},
  {"handle": "thefoodiemon", "name": "@thefoodiemon", "label": "thefoodiemon", "icon": "influencer-thefoodiemon-v123"},

  // Batch 125 — Glenn’s November 19 Foodie tags: three Heavy Hitters, then two Newbies.
  {"handle": "bayarea_buzz", "name": "@bayarea_buzz", "label": "bayarea_buzz", "icon": "influencer-bayarea-buzz-v125"},
  {"handle": "willwanderforfood", "name": "@willwanderforfood", "label": "willwanderforfood", "icon": "influencer-willwanderforfood-v125"},
  {"handle": "justjasminesingh", "name": "@justjasminesingh", "label": "justjasminesingh", "icon": "influencer-justjasminesingh-v125"},
  {"handle": "foodie_wit_a_bootie_408", "name": "@foodie_wit_a_bootie_408", "label": "foodie_wit_a_bootie_408", "icon": "influencer-foodie-wit-a-bootie-408-v125"},
  {"handle": "jennixchi", "name": "@jennixchi", "label": "jennixchi", "icon": "influencer-jennixchi-v125"},

  {"handle": "yunamomi.mood", "name": "@yunamomi.mood", "label": "yunamomi.mood", "icon": "influencer-yunamomi-mood-v126"},


  {
    "handle": "thesauceboss_",
    "name": "@thesauceboss_",
    "label": "thesauceboss_",
    "icon": "influencer-the-sauce-boss-v122"
  },
  {"handle": "hangryhenny_", "name": "@hangryhenny_", "label": "hangryhenny_", "icon": "foodie-hangryhenny-v127"},
  {"handle": "ch0ubella", "name": "@ch0ubella", "label": "ch0ubella", "icon": "foodie-ch0ubella-v127"},
  {"handle": "charlie_and_cyn", "name": "@charlie_and_cyn", "label": "charlie_and_cyn", "icon": "foodie-charlieandcyn-v128"},
  {"handle": "wendan.vs.world", "name": "@wendan.vs.world", "label": "wendan.vs.world", "icon": "foodie-wendanvsworld-v128"},
  {"handle": "notahamsterttv", "name": "@notahamsterttv", "label": "notahamsterttv", "icon": "foodie-notahamsterttv-v128"},
  {"handle": "itsjessandsteven", "name": "@itsjessandsteven", "label": "itsjessandsteven", "icon": "foodie-itsjessandsteven-v128"},
  {"handle": "lifeofanks_", "name": "@lifeofanks_", "label": "lifeofanks_", "icon": "foodie-lifeofanks-v128"},
  {"handle": "elixayala", "name": "@elixayala", "label": "elixayala", "icon": "foodie-elixayala-v128"},
  {"handle": "natashabythebay", "name": "@natashabythebay", "label": "natashabythebay", "icon": "foodie-natashabythebay-v128"},
  {"handle": "liveitholistic", "name": "Marc Capistrano", "label": "liveitholistic", "icon": "foodie-liveitholistic-v129"},
  {"handle": "sundropeats", "name": "Sarah · Sundrop Eats", "label": "sundropeats", "icon": "foodie-sundropeats-v129"},
  {"handle": "alexandereatsworld", "name": "Alex Ander", "label": "alexandereatsworld", "icon": "foodie-alexandereatsworld-v130"},
  {"handle": "fashionbyally", "name": "Ally Chen", "label": "fashionbyally", "icon": "foodie-fashionbyally-v130"},
  {"handle": "sfstandard", "name": "The San Francisco Standard", "label": "SF Standard", "icon": "foodie-sfstandard-v130", "cuisine": "Local news and food reporting"},
  {"handle": "lisa_vs_food", "name": "Lisa Ngu-Wins", "label": "lisa_vs_food", "icon": "foodie-lisavsfood-v130"},
  {"handle": "meggyeatz", "name": "Meg", "label": "meggyeatz", "icon": "foodie-meggyeatz-v130"},
  {"handle": "jakinbaycon", "name": "Jakin", "label": "jakinbaycon", "icon": "foodie-jakinbaycon-v130"},
  {"handle": "davefoodeats", "name": "@davefoodeats", "label": "davefoodeats", "icon": "foodie-davefoodeats-v130"},
  { handle: 'dionlimtv', name: 'Dion Lim', label: 'Dion Lim', instagram: 'dionlimtv', icon: 'foodie-dionlimtv-v131', cuisine: 'Local food reporting' },
  // Batch 132.
  {"handle": "hotpa", "name": "@hotpa", "label": "hotpa", "icon": "foodie-hotpa-v132"},
  {"handle": "teawithjxsmine", "name": "@teawithjxsmine", "label": "teawithjxsmine", "icon": "foodie-teawithjxsmine-v132"},
  {"handle": "jaimedfoodie", "name": "@jaimedfoodie", "label": "jaimedfoodie", "icon": "foodie-jaimedfoodie-v132"},
  {"handle": "bayarea.moms", "name": "Bay Area Moms", "label": "Bay Area Moms", "icon": "foodie-bayarea-moms-v132"},
  // Batch 133.
  {"handle": "whatbexsaid", "name": "@whatbexsaid", "label": "whatbexsaid", "icon": "foodie-whatbexsaid-v133"},
  {"handle": "officialdannyali", "name": "@officialdannyali", "label": "officialdannyali", "icon": "foodie-officialdannyali-v133"},
  {"handle": "rsvpwithdanii", "name": "@rsvpwithdanii", "label": "rsvpwithdanii", "icon": "foodie-rsvpwithdanii-v133"},
  {"handle": "liviaxdoll_", "name": "@liviaxdoll_", "label": "liviaxdoll_", "icon": "foodie-liviaxdoll-v134"},
  // Batch 135.
  {"handle": "younggotflavors", "name": "@younggotflavors", "label": "younggotflavors", "icon": "foodie-younggotflavors-v135"},
  {"handle": "taranexploro", "name": "@taranexploro", "label": "taranexploro", "icon": "foodie-taranexploro-v135"},
  // Batch 136.
  {"handle": "mitsblog", "name": "@mitsblog", "label": "mitsblog", "icon": "foodie-mitsblog-v136"},
  {"handle": "chumperjreats", "name": "@chumperjreats", "label": "chumperjreats", "icon": "foodie-chumperjreats-v136"},
  {"handle": "tonycufoodandtravel", "name": "@tonycufoodandtravel", "label": "tonycufoodandtravel", "icon": "foodie-tonycufoodandtravel-v136"},
  {"handle": "eatwithnora", "name": "@eatwithnora", "label": "eatwithnora", "icon": "foodie-eatwithnora-v136"},
  {"handle": "bylauraarante", "name": "@bylauraarante", "label": "bylauraarante", "icon": "foodie-bylauraarante-v136"},
  {"handle": "munchiemood", "name": "@munchiemood", "label": "munchiemood", "icon": "foodie-munchiemood-v136"},
  {"handle": "foodandfunfinds", "name": "@foodandfunfinds", "label": "foodandfunfinds", "icon": "foodie-foodandfunfinds-v136"},
  // Batch 137.
  {"handle": "halalfoodiesbayarea", "name": "@halalfoodiesbayarea", "label": "halalfoodiesbayarea", "icon": "foodie-halalfoodiesbayarea-v137"},
  {"handle": "chopstickfoodies", "name": "@chopstickfoodies", "label": "chopstickfoodies", "icon": "foodie-chopstickfoodies-v137"},
  {"handle": "bayareakebhukkad", "name": "@bayareakebhukkad", "label": "bayareakebhukkad", "icon": "foodie-bayareakebhukkad-v137"},
  {"handle": "hijabifoodieexplores", "name": "@hijabifoodieexplores", "label": "hijabifoodieexplores", "icon": "foodie-hijabifoodieexplores-v137"},
  {"handle": "yagun.eats", "name": "@yagun.eats", "label": "yagun.eats", "icon": "foodie-yagun-eats-v137"},
  {"handle": "munchiesforthegram", "name": "@munchiesforthegram", "label": "munchiesforthegram", "icon": "foodie-munchiesforthegram-v137"},
  {"handle": "laselloutt", "name": "@laselloutt", "label": "laselloutt", "icon": "foodie-laselloutt-v137"},
  {"handle": "soyalelucatero", "name": "@soyalelucatero", "label": "soyalelucatero", "icon": "foodie-soyalelucatero-v137"},
  {"handle": "heyshaynamae", "name": "@heyshaynamae", "label": "heyshaynamae", "icon": "foodie-heyshaynamae-v137"},
  {"handle": "bay_foodies", "name": "@bay_foodies", "label": "bay_foodies", "icon": "foodie-bay-foodies-v137"},
  {"handle": "lindseyvanglv", "name": "@lindseyvanglv", "label": "lindseyvanglv", "icon": "foodie-lindseyvanglv-v140"},
  {"handle": "sushiobsessedjoanne", "name": "@sushiobsessedjoanne", "label": "sushiobsessedjoanne", "icon": "foodie-sushiobsessedjoanne-v137"},
  // Batch 139.
  { handle: 'albitaincalifornia', name: 'Albita in California', label: 'Albita in California', instagram: 'albitaincalifornia', icon: 'foodie-albita-in-california-v139' },
  // Batch 140.
  { handle: 'alyssaybarra', name: 'Alyssa Ybarra', label: 'Alyssa Ybarra', instagram: 'alyssaybarra', icon: 'foodie-alyssa-ybarra-v140' },
  // Batch 141.
  { handle: 'atoz.marketing.us', name: 'A2Z Marketing', label: 'A2Z Marketing', instagram: 'atoz.marketing.us', icon: 'foodie-a2z-marketing-v141' },
  { handle: 'smhitzrhea', name: 'Rhea Hines', label: 'Rhea Hines', instagram: 'smhitzrhea', icon: 'foodie-rhea-hines-v141' },
  { handle: 'nat_yeats', name: 'Natalie · Nat Yeats', label: 'Nat Yeats', instagram: 'nat_yeats', icon: 'foodie-nat-yeats-v141' },
  // Batch 142.
  { handle: 'workingatacafe', name: 'Christine · Working at a Cafe', label: 'Working at a Cafe', instagram: 'workingatacafe', icon: 'foodie-workingatacafe-v142' },
  { handle: 'the.ate8', name: 'Jan · The Ate8', label: 'The Ate8', instagram: 'the.ate8', icon: 'foodie-the-ate8-v142' },
  // Batch 143.
  { handle: 'connieeatscali', name: 'Connie Eats Cali', label: 'Connie Eats Cali', instagram: 'connieeatscali', icon: 'foodie-connie-eats-cali-v143' },
  { handle: 'foodnboba', name: 'Lynne · Food n Boba', label: 'Food n Boba', instagram: 'foodnboba', icon: 'foodie-foodnboba-v143' },
  // Batch 145.
  { handle: 'feel.her.vibe', name: 'Jasmine · Feel Her Vibe', label: 'Feel Her Vibe', instagram: 'feel.her.vibe', icon: 'foodie-feel-her-vibe-v145' },
  // Batch 148.
  {"handle": "ieat.bayarea", "name": "@ieat.bayarea", "label": "ieat.bayarea", "icon": "foodie-ieat-bayarea-v127"},
  {"handle": "0palhaven", "name": "Shayna Davis", "label": "Shayna Davis", "instagram": "0palhaven", "icon": "foodie-0palhaven-v148"},
  {"handle": "__tiiipppseats", "name": "@__tiiipppseats", "label": "__tiiipppseats", "instagram": "__tiiipppseats", "icon": "foodie-tiiipppseats-v148"},
  {"handle": "anaisfelt", "name": "Anaïs Felt McKoy", "label": "Anaïs Felt McKoy", "instagram": "anaisfelt", "icon": "foodie-anaisfelt-v148"},
  {"handle": "aprilhannah", "name": "@aprilhannah", "label": "aprilhannah", "instagram": "aprilhannah", "icon": "foodie-aprilhannah-v148"},
  {"handle": "bayareafeast", "name": "BayAreaFeast | Food is Life", "label": "BayAreaFeast | Food is Life", "instagram": "bayareafeast", "icon": "foodie-bayareafeast-v148"},
  {"handle": "bossybayreina", "name": "ℝ𝕖𝕚𝕟𝕒 𝓛𝓮𝓪𝓷𝓪 👑", "label": "ℝ𝕖𝕚𝕟𝕒 𝓛𝓮𝓪𝓷𝓪 👑", "instagram": "bossybayreina", "icon": "foodie-bossybayreina-v148"},
  {"handle": "californiacalories", "name": "Eric Htoy | Bay Area Foodie", "label": "Eric Htoy | Bay Area Foodie", "instagram": "californiacalories", "icon": "foodie-californiacalories-v148"},
  {"handle": "carmiiina_", "name": "@carmiiina_", "label": "carmiiina_", "instagram": "carmiiina_"},
  {"handle": "dinewithclydeandjy", "name": "@dinewithclydeandjy", "label": "dinewithclydeandjy", "instagram": "dinewithclydeandjy", "icon": "foodie-dinewithclydeandjy-v148"},
  {"handle": "eatwithjohana", "name": "@eatwithjohana", "label": "eatwithjohana", "instagram": "eatwithjohana", "icon": "foodie-eatwithjohana-v148"},
  {"handle": "eatwithmichie", "name": "michelle | BAY AREA FOODIE🥙", "label": "michelle | BAY AREA FOODIE🥙", "instagram": "eatwithmichie", "icon": "foodie-eatwithmichie-v148"},
  {"handle": "gruba_dubdub", "name": "CJ 🇵🇭 Bay Area → The World", "label": "CJ 🇵🇭 Bay Area → The World", "instagram": "gruba_dubdub", "icon": "foodie-gruba-dubdub-v148"},
  {"handle": "heybasha", "name": "Visha", "label": "Visha", "instagram": "heybasha", "icon": "foodie-heybasha-v148"},
  {"handle": "itsjackandannie", "name": "@itsjackandannie", "label": "itsjackandannie", "instagram": "itsjackandannie", "icon": "foodie-itsjackandannie-v148"},
  {"handle": "jaytoodamnsicc", "name": "Javier Acevedo", "label": "Javier Acevedo", "instagram": "jaytoodamnsicc", "icon": "foodie-jaytoodamnsicc-v148"},
  {"handle": "jhawkeats", "name": "Jordan", "label": "Jordan", "instagram": "jhawkeats", "icon": "foodie-jhawkeats-v148"},
  {"handle": "journeywith_amy", "name": "@journeywith_amy", "label": "journeywith_amy", "instagram": "journeywith_amy", "icon": "foodie-journeywith-amy-v148"},
  {"handle": "kam.hayeat", "name": "Kamie | Bay Area Food Bae", "label": "Kamie | Bay Area Food Bae", "instagram": "kam.hayeat", "icon": "foodie-kam-hayeat-v152"},
  {"handle": "ladyg.adventures", "name": "The hungry sassy lady😋", "label": "The hungry sassy lady😋", "instagram": "ladyg.adventures", "icon": "foodie-ladyg-adventures-v148"},
  {"handle": "munchingwkat", "name": "kat \"૮₍ •⤙•˶₊˚ෆ", "label": "kat \"૮₍ •⤙•˶₊˚ෆ", "instagram": "munchingwkat", "icon": "foodie-munchingwkat-v148"},
  {"handle": "nomsbykat", "name": "kat | bay area ꣑ৎ", "label": "kat | bay area ꣑ৎ", "instagram": "nomsbykat", "icon": "foodie-nomsbykat-v148"},
  {"handle": "nomswithkels", "name": "Kelly | Bay Area Eats", "label": "Kelly | Bay Area Eats", "instagram": "nomswithkels", "icon": "foodie-nomswithkels-v148"},
  {"handle": "teachingwithmsyi", "name": "Liz Chung", "label": "Liz Chung", "instagram": "teachingwithmsyi", "icon": "foodie-teachingwithmsyi-v148"},
  {"handle": "thebayarea.lifestyle", "name": "@thebayarea.lifestyle", "label": "thebayarea.lifestyle", "instagram": "thebayarea.lifestyle", "icon": "foodie-thebayarea-lifestyle-v148"},
  {"handle": "theleia_edit", "name": "@theleia_edit", "label": "theleia_edit", "instagram": "theleia_edit", "icon": "foodie-theleia-edit-v148"},
  {"handle": "there.is.will", "name": "Will | Foodie on the Run", "label": "Will | Foodie on the Run", "instagram": "there.is.will", "icon": "foodie-there-is-will-v148"},
  {"handle": "valibabi", "name": "Valerie Rodriguez", "label": "Valerie Rodriguez", "instagram": "valibabi", "icon": "foodie-valibabi-v148"},
  {"handle": "xstina.eats", "name": "@xstina.eats", "label": "xstina.eats", "instagram": "xstina.eats", "icon": "foodie-xstina-eats-v148"},
  // Batch 150.
  {"handle": "butch_wyld_", "name": "Wyldlyf Butch", "label": "Wyldlyf Butch", "instagram": "butch_wyld_", "icon": "foodie-butch-wyld-v150"},
  {"handle": "blacktigereats", "name": "Teason Miao", "label": "Black Tiger Eats", "instagram": "blacktigereats", "icon": "foodie-blacktigereats-v150"},
  {"handle": "traveljeanieous", "name": "Jeanie Fang", "label": "Travel Jeanieous", "instagram": "traveljeanieous", "icon": "foodie-traveljeanieous-v150"},
  {"handle": "irenieeweeniee", "name": "Irene", "label": "Irenieeweeniee", "instagram": "irenieeweeniee", "icon": "foodie-irenieeweeniee-v150"},
  // Batch 151.
  {"handle": "noellexplores", "name": "Noelle Salta", "label": "Noelle Explores", "instagram": "noellexplores", "icon": "foodie-noellexplores-v151"},
  {"handle": "carolsaebee", "name": "Carol Kim", "label": "Carol Kim", "instagram": "carolsaebee", "icon": "foodie-carolsaebee-v151"},
  {"handle": "kimmy.eatz", "name": "Kim", "label": "Kimmy Eatz", "instagram": "kimmy.eatz", "icon": "foodie-kimmy-eatz-v151"},
  {"handle": "shane.shmacks", "name": "Shane", "label": "Shane Shmacks", "instagram": "shane.shmacks", "icon": "foodie-shane-shmacks-v151"},
  {"handle": "vithsensemarketing", "name": "Vith Sense Marketing", "label": "Vith Sense Marketing", "instagram": "vithsensemarketing", "icon": "foodie-vithsensemarketing-v151", "cuisine": "Food films"},
  {"handle": "withcarmina", "name": "Carmina", "label": "With Carmina", "instagram": "withcarmina", "icon": "foodie-withcarmina-v151"},
  {"handle": "bayarea707citytours", "name": "Bay Area 707 City Tours", "label": "Bay Area 707 City Tours", "instagram": "bayarea707citytours", "icon": "foodie-bayarea707citytours-v151", "cuisine": "Bay Area city tours"},
  {"handle": "yay_area_food_reviews", "name": "Yay Area Food Reviews", "label": "Yay Area Food Reviews", "instagram": "yay_area_food_reviews", "icon": "foodie-yay-area-food-reviews-v151"},
  // Batch 152.
  {"handle": "trexeatseverything", "name": "TRex Eats Everything", "label": "TRex Eats Everything", "instagram": "trexeatseverything", "icon": "foodie-trexeatseverything-v152"},
  {"handle": "byjoannelee", "name": "Joanne Lee", "label": "Joanne Lee", "instagram": "byjoannelee", "icon": "foodie-byjoannelee-v152"},
  {"handle": "lizzys.munchies", "name": "Lizzy’s Munchies", "label": "Lizzy’s Munchies", "instagram": "lizzys.munchies", "icon": "foodie-lizzys-munchies-v152"},
  {"handle": "ayetealicious", "name": "Anh & Rene", "label": "Ayetealicious", "instagram": "ayetealicious", "icon": "foodie-ayetealicious-v152"},
  // Batch 153.
  {"handle": "locoeatz", "name": "Loco Eatz", "label": "Loco Eatz", "icon": "foodie-locoeatz-v153", "instagram": "locoeatz"},
  {"handle": "mianguyen.__", "name": "Mia Nguyen", "label": "Mia Nguyen", "icon": "foodie-mianguyen-v153", "instagram": "mianguyen.__"},
  {"handle": "sheluvs2grub", "name": "Alli", "label": "She Luvs 2 Grub", "icon": "foodie-sheluvs2grub-v153", "instagram": "sheluvs2grub"},
  // Batch 154.
  {"handle": "hannahhrreid_", "name": "Hannah Reid", "label": "Hannah Reid", "icon": "foodie-hannahhrreid-v154", "instagram": "hannahhrreid_"},
  {"handle": "megannguye", "name": "Megan Nguyen", "label": "Megan Nguyen", "icon": "foodie-megannguye-v154", "instagram": "megannguye"},
  {"handle": "nikita.grubs", "name": "Nikita Grubs", "label": "Nikita Grubs", "icon": "foodie-nikita-grubs-v154", "instagram": "nikita.grubs"},
  {"handle": "alanisramireza", "name": "Alanis Ramirez", "label": "Alanis Ramirez", "icon": "foodie-alanisramireza-v154", "instagram": "alanisramireza"},
  {"handle": "catfitness3", "name": "Cat Fitness", "label": "Cat Fitness", "icon": "foodie-catfitness3-v154", "instagram": "catfitness3"},
  {"handle": "eatwith_tracy", "name": "Eat With Tracy", "label": "Eat With Tracy", "icon": "foodie-eatwith-tracy-v154", "instagram": "eatwith_tracy"},
  {"handle": "soyagustintorres", "name": "Agustin Torres", "label": "Agustin Torres", "icon": "foodie-soyagustintorres-v154", "instagram": "soyagustintorres"},
  // Batch 156 — Glenn’s Newbie picks.
  {"handle": "katmusicworld", "name": "Kat", "label": "Kat", "instagram": "katmusicworld", "cuisine": "Singer and food creator", "icon": "foodie-katmusicworld-v156"},
  {"handle": "masuda_eats", "name": "Bryan", "label": "Masuda Eats", "instagram": "masuda_eats", "icon": "foodie-masuda-eats-v156"},

  {"handle": "eatwithkings", "name": "Kelli K", "label": "Eat With Kings", "instagram": "eatwithkings", "icon": "foodie-eatwithkings-v156"},

  {"handle": "itsjorfav", "name": "Jor", "label": "Jor", "instagram": "itsjorfav", "icon": "foodie-itsjorfav-v156"},
  {"handle": "djshellheart", "name": "DJ Shellheart", "label": "DJ Shellheart", "instagram": "djshellheart", "icon": "foodie-djshellheart-v156", "cuisine": "DJ and food creator"},
  {"handle": "yuleydasantoss", "name": "Yuleyda Santos", "label": "Yuleyda Santos", "instagram": "yuleydasantoss", "icon": "foodie-yuleydasantoss-v156"},
  {"handle": "karensitarica_", "name": "Karensita", "label": "Karensita", "instagram": "karensitarica_", "icon": "foodie-karensitarica-v156"},
  {"handle": "love_me_some_mimi", "name": "Love Me Some Mimi", "label": "Love Me Some Mimi", "icon": "foodie-love-me-some-mimi-v148"},
  {"handle": "theubebae", "name": "The Ube Bae", "label": "The Ube Bae", "instagram": "theubebae", "icon": "foodie-theubebae-v162", "cuisine": "Dessert creator"},
  {"handle": "whattheconnie", "name": "Connie", "label": "whattheconnie", "instagram": "whattheconnie", "icon": "foodie-whattheconnie-v162"},
  {"handle": "rockotango", "name": "Rocko Pruttha T", "label": "rockotango", "instagram": "rockotango", "icon": "foodie-rockotango-v162"},
  {"handle": "araafterthemove", "name": "Ara", "label": "araafterthemove", "instagram": "araafterthemove", "icon": "foodie-araafterthemove-v162"},
  {"handle": "soomtimes_", "name": "Sooms", "label": "soomtimes_", "instagram": "soomtimes_", "icon": "foodie-soomtimes-v162"},
  {"handle": "littlenursejade", "name": "Jade", "label": "littlenursejade", "instagram": "littlenursejade", "icon": "foodie-littlenursejade-v162"},
  {"handle": "pxyu_sin98", "name": "Phyu Sin (Jas)", "label": "pxyu_sin98", "instagram": "pxyu_sin98", "icon": "foodie-pxyusin98-v163"},
  {"handle": "she_bluitt", "name": "Timarla Johnson", "label": "she_bluitt", "instagram": "she_bluitt", "icon": "foodie-shebluitt-v163"},
  {"handle": "azydesta", "name": "Azy", "label": "azydesta", "instagram": "azydesta", "icon": "foodie-azydesta-v163"},

]

export const FOODIE_PAGES: FoodiePage[] = [...TOP_FOODIE_PAGES, ...MORE_FOODIE_PAGES]

/** Reviews that are not a film on a business page. */
export const OTHER_REVIEWS: OtherReview[] = [
  { by: 'festusfeasts', place: 'Terracotta Warriors', city: 'San Francisco', reel: reel('DduKTl4hokY'), clip: true },
  { by: 'hungere.for.diy', place: 'Cavaña', city: 'San Francisco', reel: reel('DdrCC5YhN2z'), clip: true },
  { by: 'justmostie', place: 'Slice House', reel: reel('Dcw6WX7zN-Q'), clip: true },
  { by: 'capturedbysado', place: 'Pier 39', city: 'San Francisco', reel: reel('DdapLKiATum'), clip: true },
  { by: 'capturedbysado', place: 'A corner slice shop', city: 'Livermore', reel: reel('DdCZTx7Ppei'), clip: true },
  { by: 'seekeasyeats', place: 'Whiz Burger', city: 'San Francisco', reel: reel('DLi7ChcvhbM'), clip: true },
  { by: 'orangeginger', place: 'Champ Onigiri', city: 'San Jose', reel: reel('DRGFltxkklB'), clip: true },
  { by: 'chefmelissaking', place: 'Ruby King', city: 'Oakland', reel: reel('DdFgh8TvwdA'), clip: true },
  { by: 'chefmelissaking', place: 'Lana’s', city: 'Oakland', reel: reel('DdU9R3Myj9x'), clip: true },
  { by: 'celineeats', place: 'Souled Out Pastries at Signal Coffee Roasters', reel: reel('Dc2abz8C7CU'), clip: true },
  { by: 'celineeats', place: 'Froyo Park, Krispy Joe’s and Kingpin Donuts', city: 'East Bay', brand: 'b_krispyjoesoakland', reel: reel('DdXmljSpM-M'), clip: true, credit: 'Review by @celineeats featuring Krispy Joe’s, Froyo Park and Kingpin Donuts.' },
  { by: 'grubwitmike', place: 'Donut Savant', city: 'Oakland', reel: reel('DdIUO2Jxj1s'), clip: true },
  { by: 'singlecatm0m', place: 'El 2 Carnales Taqueria and Pizzeria', city: 'Stockton', reel: reel('DWwiNxYCSiI'), clip: true },
  /* Glenn, 2026-10-12, "Add to BEASTY • AYCE", with @foodieberrie's reel at Hungry Cow: its
     page keeps Grand-O's film, and this one is listed as a review and plays in the feed. */
  { by: 'foodieberrie', place: 'Hungry Cow', city: 'Fremont', brand: 'b_hungrycow', reel: reel('DeUm0sfx2dO'), clip: true },
  /* Glenn, 2026-10-13, "Foodie", with @_cynlacson's second reel (her first is on Niku-Ya's page). */
  { by: '_cynlacson', place: 'Honolulu Sushi Taco at the 626 Night Market', reel: reel('DeW73CTSLlN'), clip: true },
  { by: 'thesauceboss_', place: 'Deli Board', city: 'San Francisco', brand: 'b_deliboard', reel: reel('DdVGXn4NxbO'), clip: true },
  { by: 'hella._local.mo', place: 'The Burger Spot Co.', city: 'Richmond', brand: 'b_theburgerspotco', reel: reel('Ddo0xf9MplM'), clip: true },
  { by: 'thesnobbiefoodie', place: 'Mensho', city: 'Walnut Creek', reel: reel('DY6Qf_qJdQV') },
  { by: 'wthellydanyelly', place: 'Romana Pizzeria', city: 'Danville', brand: 'b_romanapizzeria', reel: reel('Dd4StNkNAA1') },
  { by: 'katfoodsf', place: 'Butter & Crumble', city: 'San Francisco', reel: reel('C1z-YxlvO12') },
  { by: 'charlikestoeat', place: 'Sergeant Ma', city: 'San Francisco', reel: reel('DdIMBHKPfj_') },
  { by: 'imadoniseats', place: 'Capo’s', city: 'San Francisco', reel: reel('Dcg3Bl_B0iX') },
  { by: 'hellahansel', place: 'Roxie Food Center', city: 'San Francisco', reel: reel('DdNCA9Qyb7W') },
  { by: 'felicitythefoodie', place: 'Early to Rise', city: 'San Francisco', reel: reel('DdN7XUmvmzU') },
  { by: 'geraldfermin', place: 'Apple Fritter', city: 'San Mateo', reel: reel('DTJ0lqhEWoy') },
  { by: 'pimchanyum', place: 'Kuro Nami', city: 'San Anselmo', reel: reel('DBwc4CtSw4Q') },
  { by: 'mukbangyourmama', place: 'Clementine', city: 'Yountville', reel: reel('DdUUdRJKpQd') },
  { by: 'bayareawilson', place: 'Florecita Panaderia', city: 'San Francisco', reel: reel('Ddbm9IwBTWj') },
  { by: 'eighty6ix_', place: 'Infin8 Ilocos Empanada', city: 'San Jose', reel: reel('DIktz2AR_0M') },
  { by: 'charweeezy', place: 'Ry’s Poke Shack', city: 'Mountain View', reel: reel('DdphZkJAn6v') },
  { by: 'whatthejessi_', place: 'Aung Myanmar', city: 'Oakland', reel: reel('DdZ_vmtP9SZ') },
  { by: 'areweeatingyet', place: 'Truong Thanh Restaurant', city: 'Milpitas', reel: reel('DBY9wl6PM3f') },
  { by: 'foodgiveness', place: 'Tony’s Cable Car Restaurant', city: 'San Francisco', reel: reel('Dd2mwZRRBhm') },
  { by: 'asideofsweet', place: 'Britex Fabrics', city: 'San Francisco', reel: reel('Dd-TwU4vo9x') },
  /* Sent with "Foodie" on 2026-10-11, after the same creator's Fusion Dumpling film. */
  { by: 'andre___lucas', place: 'Rize Up Bakery', city: 'San Francisco', reel: reel('DeHpXeES1SE') },
  /* Batch 59, Glenn's "Foodie" sends of 19 and 20 October. Tuck's is a second review: Wing Bros' page plays @justmostie's film. */
  { by: 'wthellydanyelly', place: 'Uncle Jay Burger House', city: 'Concord', reel: reel('DerkBxotJGe') },
  { by: 'takeoutwithtuck', place: 'Wing Bros', brand: 'b_wingbros', reel: reel('DYnTayxSVKT'), clip: true },
  { by: 'tasha.malan', place: 'That’s My Jam', city: 'San Francisco', reel: reel('Ddjs4KSRHcV') },
  /* Glenn's "Foodie" sends of 23 and 24 October: neither place is on BEASTY. Yiaya came with "New category BEASTY • FROYO". */
  { by: 'camemzmin', place: 'Yiaya', city: 'Palo Alto', reel: reel('De1EEbdpP63') },
  { by: 'venturewithkelly', place: 'Super Pan', city: 'San Francisco', reel: reel('DeXNrNVs0Oa') },
  /* Glenn, 24 Oct 5:04 am, "Clip this video plz / 2nd video for their page": Spinning Dough's page plays the durian film, so this is a second review. */
  { by: 'cookwithhenny', place: 'Spinning Dough', city: 'Millbrae', brand: 'b_spinningdough', reel: reel('DYGJe5pPj3q'), clip: true },
  /* Batch 65, 24 and 25 October: second and third films for a page (Glenn: "Clip this video plz (3rd) limit 3 per affiliate"), each played under the page's own film. */
  { by: '_aemeriee.dance', place: 'Devil & Angel Desserts', city: 'Concord', brand: 'b_devilandangeldesserts', reel: reel('DN6sK0JElGo'), clip: true },
  { by: 'festusfeasts', place: 'Heads & Tails Barbecue', city: 'Berkeley', brand: 'b_headsandtailsbarbecue', reel: reel('DUBxC2xEnTG'), clip: true },
  { by: 'eatwithsie', place: 'Korean Papi’s Kitchen', city: 'San Francisco', brand: 'b_koreanpapiskitchen', reel: reel('De5RI99T-dW'), clip: true },
  { by: 'festusfeasts', place: 'Korean Papi’s Kitchen', city: 'San Francisco', brand: 'b_koreanpapiskitchen', reel: reel('DR5QMgBkrUT'), clip: true },
  { by: 'venturewithkelly', place: 'Ocean Subs', city: 'San Francisco', brand: 'b_oceansubs', reel: reel('DaEOA0WBDh9'), clip: true },
  { by: 'imadoniseats', place: 'Ocean Subs', city: 'San Francisco', brand: 'b_oceansubs', reel: reel('DBzuzNdSpm0'), clip: true },
  { by: 'greatonezfoodreview', place: 'Dimond Halal Eatery', city: 'Oakland', brand: 'b_dimondhalaleatery', reel: reel('DeckUbYSiRS'), clip: true },
  { by: 'mr.smackreviews', place: 'Dimond Halal Eatery', city: 'Oakland', brand: 'b_dimondhalaleatery', reel: reel('Dd-fvDmNwBY'), clip: true },
  { by: 'booziebrunch', place: 'Crazy Block Cheesecakes', city: 'Oakland', brand: 'b_crazyblockcheesecakes', reel: reel('DYAPtgxosEf'), clip: true },
  { by: 'bp__eats', place: 'Don Julio’s Latin Grill', city: 'Rohnert Park', brand: 'b_donjulioslatingrill', reel: reel('Dd7i6jHzCBv'), clip: true },
  /* Batch 67: Glenn, 25 Oct 12:13 pm, "Clip this video plz (2nd video) / Foodie also". */
  { by: 'erinlovesfun', place: 'Yume Mori', city: 'Berkeley', brand: 'b_yumemori', reel: reel('DVgoxRdgbdp'), clip: true },
  /* Batch 68, 26 October: second and third films for a page. */
  { by: 'westcoastsips707', place: 'West Coast Sips', city: 'Fairfield', brand: 'b_westcoastsips', reel: reel('DaWytebp89X'), clip: true },
  { by: 'eighty6ix_', place: 'Meadowlark Dairy Livermore', city: 'Livermore', brand: 'b_meadowlarkdairylivermore', reel: reel('De8Vue6v7mj'), clip: true },
  { by: 'lovelivermore', place: 'Meadowlark Dairy Livermore', city: 'Livermore', brand: 'b_meadowlarkdairylivermore', reel: reel('DT356WhgcFT'), clip: true },
  { by: 'bayarea.foodie.adventures', place: 'Chubby Cattle BBQ', city: 'Pleasanton', brand: 'b_chubbycattlebbqpleasanton', reel: reel('DesxHR2pcRs'), clip: true },
  { by: 'celineeats', place: 'Bourbon Steak San Francisco', city: 'San Francisco', brand: 'b_bourbonsteaksanfrancisco', reel: reel('De8FsQPCn0O'), clip: true },
  { by: 'explorewithtaka', place: 'Bourbon Steak San Francisco', city: 'San Francisco', brand: 'b_bourbonsteaksanfrancisco', reel: reel('DeaZOeNPwdn'), clip: true },
  { by: 'yourglobalfoodiebff', place: 'Harris’ Restaurant', city: 'San Francisco', brand: 'b_harrisrestaurant', reel: reel('DSYs6AgD3Ks'), clip: true },
  { by: 'thehautesheet', place: 'Blind Butcher', city: 'San Francisco', brand: 'b_blindbutcher', reel: reel('DdXobJ8JpiU'), clip: true },
  { by: 'humminglion', place: 'Meadowlark Dairy', city: 'Pleasanton', brand: 'b_meadowlarkdairy', reel: reel('DO1dIS1gTTz'), clip: true },
  { by: 'siliconvalley.foodies', place: 'Meadowlark Dairy', city: 'Pleasanton', brand: 'b_meadowlarkdairy', reel: reel('DNE34tbROif'), clip: true },
  { by: 'wagyumastersukiyaki', place: 'Wagyu Master', city: 'San Jose', brand: 'b_wagyumastersanjose', reel: reel('DeVbmGxFHUx'), clip: true },
  { by: '_whatarethechances_', place: 'Gold Bean', city: 'Berkeley', brand: 'b_goldbeandurant', reel: reel('Ddk28qRIsGZ'), clip: true },
  { by: 'bestbayareafood', place: 'Legend Hotpot & Grill', city: 'Newark', brand: 'b_legendhotpotgrill', reel: reel('De2J1F7PYQR'), clip: true },
  { by: 'victoria.pham17', place: 'Legend Hotpot & Grill', city: 'Newark', brand: 'b_legendhotpotgrill', reel: reel('DeruAsHMWIZ'), clip: true },
  /* Batch 72, Glenn, 27 Oct 8:41 am: the Gao Viet Kitchen half of @allie.eats's Outer Sunset crawl (with @festusfeasts), its second film. */
  { by: 'allie.eats', place: 'Gao Viet Kitchen', city: 'San Francisco', brand: 'b_gaovietkitchen', reel: reel('DdX5Vztgv0A'), clip: true },
  /* Batch 73, Glenn, 27 Oct 5:55–5:57 pm: "Foodie heavy hitter", "Foodie mediocre", "3rd". */
  { by: 'jacksdiningroom', place: 'Epic Steak', city: 'San Francisco', brand: 'b_epicsteak', reel: reel('Co8T0FtAwBY'), clip: true },
  { by: 'katwalksf', place: 'Epic Steak', city: 'San Francisco', brand: 'b_epicsteak', reel: reel('DHCbSEYSFsN'), clip: true },
  { by: 'charweeezy', place: 'Epic Steak', city: 'San Francisco', brand: 'b_epicsteak', reel: reel('Cf-UwSdgG8o'), clip: true },
  /* Batch 73, Glenn, 27 Oct 6:29–6:31 pm: "Mediocre", "Newbie". */
  { by: 'bayarea.foodie.san', place: 'Garlic High', city: 'Sunnyvale', brand: 'b_garlichighsunnyvale', reel: reel('De-gzy8snrZ'), clip: true },
  { by: 'yulmoo_l', place: 'Garlic High', city: 'Sunnyvale', brand: 'b_garlichighsunnyvale', reel: reel('DcoUarDtU2I'), clip: true },
  /* Batch 73, Glenn, 27 Oct 7:37–7:38 pm: "Medium", "Heavy heavy weight", "Newbie". */
  { by: 'grubwitmike', place: 'Square Pie Guys', city: 'San Francisco', brand: 'b_squarepieguys', reel: reel('CxrN-55P8Nl'), clip: true },
  { by: 'barstoolsports', place: 'Square Pie Guys', city: 'San Francisco', brand: 'b_squarepieguys', reel: reel('DUeW5F6EREw'), clip: true },
  { by: 'takeoutwithtuck', place: 'Square Pie Guys', city: 'San Francisco', brand: 'b_squarepieguys', reel: reel('DT8dMM3Aem3'), clip: true },
  /* Batch 73, Glenn, 27 Oct 8:09–8:10 pm: "Clip this video plz", "2nd", "Heavyweight". */
  { by: 'hungrydanz', place: 'Fresca', city: 'San Francisco', brand: 'b_frescasf', reel: reel('De-iRunR54w'), clip: true },
  { by: 'xo.pinsta', place: 'Fresca', city: 'San Francisco', brand: 'b_frescasf', reel: reel('DecI_svxxwC'), clip: true },
  { by: 'andreweatsinsf', place: 'Fresca', city: 'San Francisco', brand: 'b_frescasf', reel: reel('DeQA76lh1PD'), clip: true },
  /* Batch 73, Glenn, 27 Oct 8:31–8:32 pm: "Newbie", "Medium". */
  { by: 'lovemissfit', place: 'Brunch & Bloom', city: 'Brentwood', brand: 'b_brunchandbloom', reel: reel('De29bZ_OXDu'), clip: true },
  { by: 'jantrinanicole', place: 'Brunch & Bloom', city: 'Brentwood', brand: 'b_brunchandbloom', reel: reel('DbunZC5uSFX'), clip: true },
  /* Batch 73, Glenn, 27 Oct 9:35 pm: "Newbie". */
  { by: 'chloe_chomps', place: 'Early to Rise', city: 'San Francisco', brand: 'b_earlytorisesf', reel: reel('De2rMJPP9IC'), clip: true },
  /* Batch 73, Glenn, 27 Oct 10:31–10:34 pm: "Clip this video plz", "Heavyweight", "Newbie". */
  { by: 'wthellydanyelly', place: 'The Sweet Spot', city: 'Walnut Creek', brand: 'b_thesweetspot', reel: reel('DcT6BBStbAk'), clip: true },
  { by: 'realtorandreviewer', place: 'The Sweet Spot', city: 'Walnut Creek', brand: 'b_thesweetspot', reel: reel('DbldkkFqBA2'), clip: true },
  { by: 'xoaramarie', place: 'The Sweet Spot', city: 'Walnut Creek', brand: 'b_thesweetspot', reel: reel('Dbd5kXthhrw'), clip: true },
  /* Batch 74, Glenn, 28 Oct. Manila Inasal is in Los Angeles and has no BEASTY page: source link only. */
  { by: 'foodie.dreams', place: 'Manila Inasal', city: 'Los Angeles', reel: reel('DfDGnnGPsYp') },
  /* Kajiken, San Mateo. Glenn: "Heavy", then "Foodie". Antoinette's Kajiken-only excerpt is its main film. */
  { by: 'eatswithkath', place: 'Kajiken San Mateo', brand: 'b_kajikensanmateo', reel: reel('DBvMxORRkM7'), clip: true },
  { by: 'eatswithfoodie', place: 'Kajiken San Mateo', brand: 'b_kajikensanmateo', reel: reel('DZHBRMYvzav'), clip: true },
  /* Taste of Shaxian: "Clip this video plz", "2nd", "3rd". @firstdibs.bayarea's "Watch this video clip"
     (resent as "Foodie") is the main film, so it is not duplicated here. */
  { by: 'thesnacksensei', place: 'Taste of Shaxian', brand: 'b_tasteofshaxian', reel: reel('DcXXO44osnK'), clip: true },
  { by: 'jensintec', place: 'Taste of Shaxian', brand: 'b_tasteofshaxian', reel: reel('Dcmwqxlp0WR'), clip: true },
  { by: 'snackateriansf', place: 'Taste of Shaxian', brand: 'b_tasteofshaxian', reel: reel('DbUmGGDyMF3'), clip: true },
  /* Din Ding's own film arrived afterward as "Watch this video clip"; the first reviewer stays below it. */
  { by: 'thesnacksensei', place: 'Din Ding Dumpling House — Fremont', brand: 'b_dindingdumplinghousefremont', reel: reel('DYNeXe3SB9U'), clip: true },
  /* Din Ding in Fremont, "2nd"; original is marked #ad. */
  { by: 'apoorva_sharma1', place: 'Din Ding Dumpling House — Fremont', brand: 'b_dindingdumplinghousefremont', reel: reel('DPM1flUEqkS'), clip: true },

  /* Batch 75 — Glenn’s 28–29 October sends; his reviewer tags are retained here. */
  /* Foodie */
  {"by": "andreweatsinsf", "place": "Origin Lab Coffee & Matcha", "city": "San Francisco", "brand": "b_originlabcoffeematcha", "reel": "https://www.instagram.com/reel/DXsa0XQj9lg/", "clip": true},
  /* Heavyweight */
  {"by": "bayarea_fooddreamz", "place": "Parekoy Lutong Pinoy", "city": "San Leandro", "brand": "b_parekoylutongpinoy", "reel": "https://www.instagram.com/reel/De-Tlz7SnXg/", "clip": true},
  /* Heavyweight / Foodie */
  {"by": "volha_creative", "place": "Yami Bowl Bar & BBQ", "city": "San Jose", "brand": "b_yamibowl", "reel": "https://www.instagram.com/reel/Dd7oiAFo-s-/", "clip": true},
  /* Medium */
  {"by": "yourglobalfoodiebff", "place": "Yami Bowl Bar & BBQ", "city": "San Jose", "brand": "b_yamibowl", "reel": "https://www.instagram.com/reel/Dep7JcOREof/", "clip": true},
  /* Newbie; invited visit */
  {"by": "boba._.addict", "place": "Yami Bowl Bar & BBQ", "city": "San Jose", "brand": "b_yamibowl", "reel": "https://www.instagram.com/reel/DewyciVBPO8/", "clip": true},
  /* Newbie */
  {"by": "wthellydanyelly", "place": "Wikiwiki Hawaiian BBQ", "city": "Berkeley", "brand": "b_wikiwikihawaiianbbq", "reel": "https://www.instagram.com/reel/DcOpenPtXTm/", "clip": true},
  /* Heavyweight */
  {"by": "feed_happiness_", "place": "Wikiwiki Hawaiian BBQ", "city": "Berkeley", "brand": "b_wikiwikihawaiianbbq", "reel": "https://www.instagram.com/reel/DYT0xwFS2RV/", "clip": true},
  /* Ocean oyster bar */
  {"by": "booziebrunch", "place": "Ocean Oyster Bar & Grill — Union City", "city": "Union City", "brand": "b_oceanoysterbarunioncity", "reel": "https://www.instagram.com/reel/DfDb-kFSieE/", "clip": true},
  /* Newbie */
  {"by": "ruthannesturman", "place": "Ocean Oyster Bar & Grill — Redwood City", "city": "Redwood City", "brand": "b_oceanoysterbarredwoodcity", "reel": "https://www.instagram.com/reel/DdaEd-tvxIk/", "clip": true},
  /* Existing 6–22s Lucky-only excerpt */
  {"by": "thetastebud", "place": "Lucky Three Seven", "city": "Oakland", "brand": "b_luckythreeseven", "reel": "https://www.instagram.com/reel/DBw6bNGv2nD/", "clip": true},
  /* Newbie */
  {"by": "mayakay.official", "place": "Lucky Three Seven", "city": "Oakland", "brand": "b_luckythreeseven", "reel": "https://www.instagram.com/reel/DfDGWfQPoFv/", "clip": true},
  /* 3rd / Heavy also; posted by the restaurant */
  {"by": "larryjunetfm", "place": "Lucky Three Seven", "city": "Oakland", "brand": "b_luckythreeseven", "reel": "https://www.instagram.com/reel/DUg0QAHEgY4/", "clip": true, "credit": "Posted by @lucky777oakland; featuring @larryjunetfm and @tommybogo"},
  /* Medium / Foodie */
  {"by": "eileenhuynher", "place": "House of Phin", "city": "Oakland", "brand": "b_houseofphin", "reel": "https://www.instagram.com/reel/DWCrai9EjCQ/", "clip": true},

  /* Batch 76, 29 Oct: new Chubby Watch/Heavy hitter is @trinhdoesthings.
     Its former main stays beside @bayarea.foodie.adventures and the new Newbie. */
  { by: 'createwithcv', place: 'Chubby Cattle BBQ', city: 'Pleasanton', brand: 'b_chubbycattlebbqpleasanton', reel: reel('DevfMX2isDa'), clip: true },
  { by: 'aloha_stephanie', place: 'Chubby Cattle BBQ', city: 'Pleasanton', brand: 'b_chubbycattlebbqpleasanton', reel: reel('DbY-GatSDXj'), clip: true },
  /* Separate Cupertino restaurant, not The Sea. No Cupertino page/add request yet: source only. */
  { by: 'zoegabon', place: 'Alexander’s Steakhouse', city: 'Cupertino', reel: reel('DbjaM1oycXc') },

  /* Hotpot Bay, Glenn 12:25–12:27 pm: Mediocre / Newbie / Heavy Hitter; own Watch is main. */
  { by: 'martiwantsmore', place: 'Hotpot Bay', city: 'San Francisco', brand: 'b_hotpotbay', reel: reel('DdQBcwLT8Iy'), clip: true },
  { by: 'dchangshangry', place: 'Hotpot Bay', city: 'San Francisco', brand: 'b_hotpotbay', reel: reel('DZbrqbWT98E'), clip: true },
  { by: 'foodandsachi', place: 'Hotpot Bay', city: 'San Francisco', brand: 'b_hotpotbay', reel: reel('DXr9m1JEt1A'), clip: true },

  /* Batch 77: Glenn’s tags kept as provenance; they are not public ratings. */
  // Newbie / Foodie
  {"by": "byhillaryn", "place": "Urban Matcha — Castro Valley", "city": "Castro Valley", "brand": "b_urbanmatchacastrovalley", "reel": "https://www.instagram.com/reel/DcUGJ9NPYjO/", "clip": true},
  // Heavy Hitter
  {"by": "eatwithsie", "place": "Urban Matcha — Castro Valley", "city": "Castro Valley", "brand": "b_urbanmatchacastrovalley", "reel": "https://www.instagram.com/reel/DaqhXYDh5xl/", "clip": true},
  // Mediocre
  {"by": "mukbangyourmama", "place": "Urban Matcha — Castro Valley", "city": "Castro Valley", "brand": "b_urbanmatchacastrovalley", "reel": "https://www.instagram.com/reel/DfFqZBQCj1S/", "clip": true},
  // Newbie
  {"by": "aly_eats_cali", "place": "TLeafGreen — San Jose", "city": "San Jose", "brand": "b_tleafgreensanjose", "reel": "https://www.instagram.com/reel/DeahroUhP1L/", "clip": true},
  // Heavy Hitter
  {"by": "feed_happiness_", "place": "TLeafGreen — San Jose", "city": "San Jose", "brand": "b_tleafgreensanjose", "reel": "https://www.instagram.com/reel/De059eHyBFq/", "clip": true},
  // Mediocre
  {"by": "bestbayareafood", "place": "TLeafGreen — San Jose", "city": "San Jose", "brand": "b_tleafgreensanjose", "reel": "https://www.instagram.com/reel/DbekpvnJljy/", "clip": true},
  // Newbie; source only, four-film cap
  {"by": "bayarea_fooddreamz", "place": "House of Prime Rib", "city": "San Francisco", "brand": "b_houseofprimerib", "reel": "https://www.instagram.com/reel/DfGBxqWyt_w/"},
  // Heavy Hitter
  {"by": "jacksdiningroom", "place": "House of Prime Rib", "city": "San Francisco", "brand": "b_houseofprimerib", "reel": "https://www.instagram.com/reel/C3Gtd_CvrpR/", "clip": true},
  // Mediocre; source only, four-film cap
  {"by": "bayarea.foodies", "place": "House of Prime Rib", "city": "San Francisco", "brand": "b_houseofprimerib", "reel": "https://www.instagram.com/reel/CwwEcLKJJ9J/"},
  // Heavy Hitter #2
  {"by": "thesnacksensei", "place": "House of Prime Rib", "city": "San Francisco", "brand": "b_houseofprimerib", "reel": "https://www.instagram.com/reel/DEeM01jxsBT/", "clip": true},
  // Heavy Hitter #3
  {"by": "thesauceboss_", "place": "House of Prime Rib", "city": "San Francisco", "brand": "b_houseofprimerib", "reel": "https://www.instagram.com/reel/Db1zs7kNPv_/", "clip": true},
  // Original main retained
  {"by": "itsslydiia", "place": "Laughing Monk NOPA", "city": "San Francisco", "brand": "b_laughingmonknopa", "reel": "https://www.instagram.com/reel/Defo2sWSjXA/", "clip": true},
  // Newbie; TikTok @bsgmoments repost
  {"by": "thelaughingmonksf", "place": "Laughing Monk NOPA", "city": "San Francisco", "brand": "b_laughingmonknopa", "reel": "https://www.instagram.com/reel/DfFq35OzQqk/", "clip": true, "credit": "Review by @bsgmoments (TikTok); posted by @thelaughingmonksf"},

  /* Batch 79: Glenn 29 Oct evening–30 Oct morning. Original tags retained below. */
  // Mediocre
  {"by": "hungrydanz", "place": "Wasabi Udon & Katsu Bar", "reel": "https://www.instagram.com/reel/DfGVIPXRo28/", "city": "Fairfield", "brand": "b_wasabiudonandkatsubar", "clip": true},
  // Existing film retained unchanged
  {"by": "moniica.michelle", "place": "Pho Hoa", "reel": "https://www.instagram.com/reel/De2Jr6CxEER/", "city": "San Jose", "brand": "b_phohoa", "clip": true},
  // Heavy Hitter; source copy held, chain location unspecified
  {"by": "ryanbyryanchua", "place": "Pho Hoa", "reel": "https://www.instagram.com/reel/DMV3hajhWva/", "brand": "b_phohoa", "credit": "Pho Hoa chain; the original post does not identify a location."},
  // Heavy Hitter
  {"by": "thesnacksensei", "place": "Tapsilog Express", "reel": "https://www.instagram.com/reel/DfGNmCAowHQ/", "city": "San Leandro", "brand": "b_tapsilogexpress", "clip": true},
  // Mediocre
  {"by": "ivkicks", "place": "Tapsilog Express", "reel": "https://www.instagram.com/reel/DVoRfaOjo8q/", "city": "San Leandro", "brand": "b_tapsilogexpress", "clip": true},
  // Heavy Hitter; source copy held
  {"by": "thesnacksensei", "place": "United Mexican Bar & Grill", "reel": "https://www.instagram.com/reel/De-pYUOI2bt/", "city": "Hayward", "brand": "b_unitedmexicanbarandgrill"},
  // Newbie
  {"by": "bayareamunchies510", "place": "Ace King BBQ", "reel": "https://www.instagram.com/reel/Def33KkR7R_/", "city": "Newark", "brand": "b_acekingbbq", "clip": true},
  // Heavy Hitter
  {"by": "bayarea.foodie.adventures", "place": "Ace King BBQ", "reel": "https://www.instagram.com/reel/DV7dhE8CeFT/", "city": "Newark", "brand": "b_acekingbbq", "clip": true},
  // Mediocre
  {"by": "cestalmoco", "place": "Ace King BBQ", "reel": "https://www.instagram.com/reel/DSJIdTWAQnq/", "city": "Newark", "brand": "b_acekingbbq", "clip": true},
  // Mediocre
  {"by": "foodandsachi", "place": "Ramen Shop", "reel": "https://www.instagram.com/reel/DE221k6SUbK/", "city": "Oakland", "brand": "b_ramenshop", "clip": true},
  // Mediocre
  {"by": "bayarea.foodie.adventures", "place": "NōKA Ramen & Bar", "reel": "https://www.instagram.com/reel/DH9_OWiRznc/", "credit": "This source copy has no audio track.", "city": "Oakland", "brand": "b_nokaramen", "clip": true},
  // Newbie
  {"by": "hangrypotato", "place": "NōKA Ramen & Bar", "reel": "https://www.instagram.com/reel/DeNzH3MB3Lu/", "city": "Oakland", "brand": "b_nokaramen", "clip": true},
  // Foodie; source-only request
  {"by": "melsotel", "place": "Macondo Colombian Fusion", "reel": "https://www.instagram.com/reel/Dexe7_gxwLe/", "city": "Alameda"},
  // Batch 80, 30 Oct 8:26 am — Clip this video plz / Heavy Hitter.
  { by: 'feed_happiness_', place: 'San San Tea House', city: 'San Leandro', brand: 'b_sansanteahouse', reel: reel('DfHBbcgSlPy'), clip: true },
  // Batch 80: Heavy Hitter, Newbie, Mediocre respectively; source locations retained.
  {"by": "eatswithkath", "place": "CHICHA San Chen — Berkeley", "city": "Berkeley", "brand": "b_chichasanchenberkeley", "reel": "https://www.instagram.com/reel/DGMZVoJywEB/", "clip": true},
  {"by": "sierra.eats.8", "place": "CHICHA San Chen — Fremont", "city": "Fremont", "brand": "b_chichasanchenberkeley", "reel": "https://www.instagram.com/reel/DeORBvOI6mJ/", "clip": true, "credit": "Filmed at the Fremont location. Archival October 8 promotion: the BOGO offer has ended."},
  {"by": "hungere.for.diy", "place": "CHICHA San Chen — Pleasanton", "city": "Pleasanton", "brand": "b_chichasanchenberkeley", "reel": "https://www.instagram.com/reel/DeCRPNNJrCa/", "clip": true, "credit": "Filmed at the Pleasanton location, 2709 Stoneridge Dr, Suite 102."},

  /* Batch 83, October 30–31: exact Glenn tags are provenance, not ratings. */
  // Foodie
  {"by": "broitsva", "place": "Polynesian Island Luau", "reel": "https://www.instagram.com/reel/DeLKrmkManh/"},
  // Clip
  {"by": "orangeginger", "place": "Saigon Social Cafe", "reel": "https://www.instagram.com/reel/De0Lg8tNNAn/", "city": "San Jose", "brand": "b_saigonsocialcafe", "clip": true},
  // Newbie
  {"by": "fat_ash_foodie", "place": "Saigon Social Cafe", "reel": "https://www.instagram.com/reel/Dd_xBfBBTT2/", "city": "San Jose", "brand": "b_saigonsocialcafe", "clip": true},
  // Newbie
  {"by": "eighty6ix_", "place": "Carabao", "reel": "https://www.instagram.com/reel/Dbjt-T3Prbf/", "city": "Napa", "brand": "b_carabao", "clip": true, "credit": "Filmed by @eighty6ix_ · August 2 collaboration-event review; the event has ended."},
  // Mediocre
  {"by": "eatwithsie", "place": "Carabao", "reel": "https://www.instagram.com/reel/DLVTjIlpLGo/", "city": "Napa", "brand": "b_carabao", "clip": true},
  // Heavy Hitter / Foodie
  {"by": "cestalmoco", "place": "Insomnibar", "reel": "https://www.instagram.com/reel/Dd7H1N0Su7F/", "city": "San Jose", "brand": "b_insomnibar", "clip": true},
  // Newbie / Foodie
  {"by": "_foodieshots_", "place": "Insomnibar", "reel": "https://www.instagram.com/reel/DdzgPZ1y1XV/", "city": "San Jose", "brand": "b_insomnibar", "clip": true},
  // Mediocre / Foodie
  {"by": "kitkatvales", "place": "Insomnibar", "reel": "https://www.instagram.com/reel/Ddp1yP8SqXK/", "city": "San Jose", "brand": "b_insomnibar", "clip": true},
  /* Batch 84, Glenn: Heavy Hitter. Grand-O keeps his existing page. */
  { by: 'thesnacksensei', place: 'Subs Inc.', city: 'San Francisco', brand: 'b_subsinc', reel: reel('DfK5OdlSYrJ'), clip: true },

  /* Batch 85 — original Glenn tags are provenance, not BEASTY ratings. */
  // Glenn: Clip
  {"by": "miks_outdoors", "place": "Bay Area Discovery Museum", "city": "Sausalito", "brand": "b_bayareadiscoverymuseum", "reel": "https://www.instagram.com/reel/DeHetb-KJi-/", "clip": true, "credit": "Filmed by @miks_outdoors · Archival October Goblin Jamboree footage; the event has ended."},
  // Glenn: Clip / Tag Shanna
  {"by": "outdoorideaswithkids", "place": "Peek-a-Boo Factory — Rancho Cordova", "city": "Rancho Cordova", "brand": "b_peekaboofactoryrc", "reel": "https://www.instagram.com/reel/DchaQ5ZPMAz/", "clip": true, "credit": "Filmed by Shanna · @outdoorideaswithkids"},
  // Glenn: Clip
  {"by": "outdoorideaswithkids", "place": "El Dorado Orchards", "city": "Camino", "brand": "b_eldoradoorchards", "reel": "https://www.instagram.com/reel/DevA1QXvtAr/", "clip": true, "credit": "Filmed by @outdoorideaswithkids · Seasonal harvest visit; weather and dates can change."},
  // Glenn: Clip
  {"by": "truly_athi", "place": "Lakewood Park", "city": "Sunnyvale", "brand": "b_lakewoodpark", "reel": "https://www.instagram.com/reel/Dcqu-CkvNfy/", "clip": true},
  // Glenn: Newbie
  {"by": "sonomacountyliving", "place": "Red Eye Barbecue", "city": "Santa Rosa", "brand": "b_redeyebarbecue", "reel": "https://www.instagram.com/reel/DdcJ0ICPTlh/", "clip": true, "credit": "Filmed by @sonomacountyliving · Hosted menu-preview review; food was provided, as the creator discloses."},
  // Glenn: Newbie
  {"by": "lovecartier25", "place": "Jin Pot Shabu House", "city": "San Francisco", "brand": "b_jinpotshabuhouse", "reel": "https://www.instagram.com/reel/DZ73122Jj0Q/", "clip": true, "credit": "Filmed by @lovecartier25 · Hosted visit, disclosed by the creator."},
  // Glenn: Mediocre
  {"by": "hungere.for.diy", "place": "United Dumplings — Oakland", "city": "Oakland", "brand": "b_uniteddumplingsoakland", "reel": "https://www.instagram.com/reel/DfNCcelSeUT/", "clip": true},
  // Glenn: Heavy Hitter
  {"by": "fedoramaelle", "place": "United Dumplings — Oakland", "city": "Oakland", "brand": "b_uniteddumplingsoakland", "reel": "https://www.instagram.com/reel/De3KeuWTmRO/", "clip": true},
  // Glenn: Newbie
  {"by": "foodie_travel_happiness", "place": "The Backyard — Richmond", "city": "Richmond", "brand": "b_therichmondbackyard", "reel": "https://www.instagram.com/reel/DAwd7foumEg/", "clip": true, "credit": "Filmed by @foodie_travel_happiness · Archival 2024 visit; confirm current menu and events."},
  // Glenn: Foodie
  {"by": "peterlyagent", "place": "El Portal Mexican Restaurant", "city": "San Leandro", "brand": "b_elportalsanleandro", "reel": "https://www.instagram.com/reel/Da1oeItBNd3/", "clip": true, "credit": "Filmed by @peterlyagent · Archival oyster review; confirm current specials and prices with the restaurant."},
  // Glenn: Heavy Hitter
  {"by": "foodandsachi", "place": "El Portal Mexican Restaurant", "city": "San Leandro", "brand": "b_elportalsanleandro", "reel": "https://www.instagram.com/reel/DXaKrrREnjH/", "clip": true, "credit": "Filmed by @foodandsachi · Archival April review; menu prices and promotions may have changed."},
  // Glenn: Mediocre
  {"by": "aztec.ed", "place": "El Portal Mexican Restaurant", "city": "San Leandro", "brand": "b_elportalsanleandro", "reel": "https://www.instagram.com/reel/DXDFiGkAbCn/", "clip": true, "credit": "Filmed by @aztec.ed · Archival April review; confirm current specials with the restaurant."},
  // Glenn: Mediocre. Original post verified; local media copy held.
  {"by": "bayarea_fooddreamz", "place": "The Backyard \u2014 Richmond", "city": "Richmond", "brand": "b_therichmondbackyard", "reel": "https://www.instagram.com/reel/CwD8utAosUv/", "credit": "Archival August 17, 2023 visit. Watch the original post on Instagram."},

  /* Batch 86 — Glenn tags retained as provenance. */
  // Glenn: Clip
  {"by": "hungere.for.diy", "place": "Monster Pho", "city": "Oakland", "brand": "b_monsterpho", "reel": "https://www.instagram.com/reel/C7DgtQlL1g1/", "clip": true, "credit": "Filmed by @hungere.for.diy · Filmed at 360 40th St, Oakland."},
  // Glenn: Clip
  {"by": "tundemodupee", "place": "Monster Pho", "city": "Oakland", "brand": "b_monsterpho", "reel": "https://www.instagram.com/reel/Dew5mRjT-NS/", "clip": true, "credit": "Filmed by @tundemodupee · Filmed in Oakland."},
  // Glenn: Clip
  {"by": "edmunchthefoodie", "place": "Monster Pho", "city": "Oakland", "brand": "b_monsterpho", "reel": "https://www.instagram.com/reel/DXQV7WHApNF/", "clip": true, "credit": "Filmed by @edmunchthefoodie · Filmed at 360 40th St, Oakland."},
  // Glenn: Clip
  {"by": "wafflebam", "place": "Wasabi Udon & Katsu Bar", "city": "Fairfield", "brand": "b_wasabiudonandkatsubar", "reel": "https://www.instagram.com/reel/DWcaNmCkgr7/", "clip": true, "credit": "Filmed by @wafflebam · Filmed at Wasabi, 1500 Oliver Rd, Fairfield; this is not Ginza in San Francisco."},
  // Glenn: Clip
  {"by": "wafflebam", "place": "UMe Tea — San Jose", "city": "San Jose", "brand": "b_umeteasanjose", "reel": "https://www.instagram.com/reel/DRn2GMACRVC/", "clip": true, "credit": "Filmed by @wafflebam · UMe chain review; the caption does not identify the filmed store. San Jose locations are listed separately."},
  // Glenn: Heavy Hitter
  {"by": "felicitythefoodie", "place": "Brothers BBQ (Hyungjae)", "city": "San Leandro", "brand": "b_brothersbbqsanleandro", "reel": "https://www.instagram.com/reel/DTUgi24ieMC/", "clip": true, "credit": "Filmed by @felicitythefoodie"},
  // Glenn: Newbie / Foodie
  {"by": "fedoramaelle", "place": "Brothers BBQ (Hyungjae)", "city": "San Leandro", "brand": "b_brothersbbqsanleandro", "reel": "https://www.instagram.com/reel/DS1EFntCSee/", "clip": true, "credit": "Filmed by @fedoramaelle"},
  // Glenn: Clip
  {"by": "wafflebam", "place": "HolyShred — San Francisco", "city": "San Francisco", "brand": "b_holyshredsf", "reel": "https://www.instagram.com/reel/DQMpZKICUrY/", "clip": true, "credit": "Filmed by @wafflebam · Filmed at the San Francisco location. Archival opening BOGO promotion has ended."},
  // Glenn: Heavy Hitter
  {"by": "siliconvalley.foodies", "place": "HolyShred — Palo Alto", "city": "Palo Alto", "brand": "b_holyshredpaloalto", "reel": "https://www.instagram.com/reel/DeQOde-o0oS/", "clip": true, "credit": "Filmed by @siliconvalley.foodies · Filmed at the Palo Alto location."},
  // Glenn: Newbie / Foodie
  {"by": "goyuliiago", "place": "HolyShred — Palo Alto", "city": "Palo Alto", "brand": "b_holyshredpaloalto", "reel": "https://www.instagram.com/reel/DeZ5vR8P1oG/", "clip": true, "credit": "Filmed by @goyuliiago · Filmed at the Palo Alto location. Confirm current hours rather than the older caption schedule."},
  // Glenn: Clip / update Peggy icon
  {"by": "peggy_shoo", "place": "Polly Ann Ice Cream", "city": "San Francisco", "brand": "b_pollyann", "reel": "https://www.instagram.com/reel/Dd4OmIuvKVI/", "clip": true, "credit": "Filmed by @peggy_shoo · Original Noriega location; the page lists locations separately."},
  // Glenn: Clip / Foodie
  {"by": "jamiebeoutside", "place": "Polly Ann Ice Cream", "city": "San Francisco", "brand": "b_pollyann", "reel": "https://www.instagram.com/reel/DeMVsZuOD7E/", "clip": true, "credit": "Filmed by @jamiebeoutside · Filmed at the Noriega location."},
  // Glenn: Heavy Hitter / Foodie
  {"by": "pastrywithjenn", "place": "Polly Ann Ice Cream", "city": "San Francisco", "brand": "b_pollyann", "reel": "https://www.instagram.com/reel/DbWyx0whmoz/", "clip": true, "credit": "Filmed by @pastrywithjenn · Filmed at the 120 Pine St pop-up, not the Noriega shop. Confirm current pop-up dates."},
  // Glenn: Heavy Hitter
  {"by": "travelwtiff", "place": "Simplycake Bakery", "city": "San Mateo", "brand": "b_simplycakebakery", "reel": "https://www.instagram.com/reel/DdzwmdyhLQo/", "clip": true, "credit": "Posted by @travelwtiff · Posted by @travelwtiff; features @d_baylock_ reviewing the charcoal walnut cheese bread."},
  // Glenn: Newbie / Foodie
  {"by": "ploinsanfrancisco", "place": "Simplycake Bakery", "city": "San Mateo", "brand": "b_simplycakebakery", "reel": "https://www.instagram.com/reel/DfGwmkmhPPx/", "clip": true, "credit": "Filmed by @ploinsanfrancisco · Sponsored visit; the creator labels the post #ad."},
  // Glenn: Foodie
  {"by": "piscesprincesspriya", "place": "Simplycake Bakery", "city": "San Mateo", "brand": "b_simplycakebakery", "reel": "https://www.instagram.com/reel/DefEVwFvYql/", "clip": true, "credit": "Filmed by @piscesprincesspriya · This excerpt covers Simplycake; the original also features Molly Tea and Izumi Matcha."},
  // Glenn: Foodie
  {"by": "lagrandedelabanda", "place": "Innena's Kitchen", "city": "Oakland", "brand": "b_innenaskitchen", "reel": "https://www.instagram.com/reel/DfPul8TBIma/", "clip": true, "credit": "Filmed by @lagrandedelabanda · Review by @lagrandedelabanda, reposted by @innenaskitchen."},
  // Glenn: Foodie only; no local clip requested
  {"by": "gabriiellas", "place": "Yogurt Shack", "city": "Lafayette", "reel": "https://www.instagram.com/reel/DecT_ZRPBzz/"},
  // Glenn: Clip / icon; local copy held at four films per page
  {"by": "foodgiveness", "place": "Polly Ann Ice Cream", "city": "San Francisco", "brand": "b_pollyann", "reel": "https://www.instagram.com/reel/DXnM3fcj5vE/", "credit": "Original Noriega shop review. Watch the original post on Instagram."},
  // Glenn: Clip / update icon; local copy held at four films per page
  {"by": "d_baylock_", "place": "Simplycake Bakery", "city": "San Mateo", "brand": "b_simplycakebakery", "reel": "https://www.instagram.com/reel/DcrSbmKyksH/", "credit": "Watch the original review on Instagram."},
  // Glenn: Clip / Foodie / zoom icon; local copy held at four films per page
  {"by": "hallojessa", "place": "Simplycake Bakery", "city": "San Mateo", "brand": "b_simplycakebakery", "reel": "https://www.instagram.com/reel/De5qAHvieL7/", "credit": "Watch the original review on Instagram."},
  // Glenn: Newbie / Foodie
  {"by": "chaudownfood", "place": "Chez Maeju", "city": "Oakland", "brand": "b_chezmaeju", "reel": "https://www.instagram.com/reel/DfGSjNXRKXo/", "clip": true, "credit": "Filmed by @chaudownfood · Hosted collaboration, disclosed by the creator."},
  // Glenn: Heavy Hitter / Foodie
  {"by": "_emwong_", "place": "Chez Maeju", "city": "Oakland", "brand": "b_chezmaeju", "reel": "https://www.instagram.com/reel/De0mq8ap2Fa/", "clip": true, "credit": "Filmed by @_emwong_"},
  // Glenn: Newbie / Foodie
  {"by": "phoebe8food", "place": "Chez Maeju", "city": "Oakland", "brand": "b_chezmaeju", "reel": "https://www.instagram.com/reel/DefrbSLtXxV/", "clip": true, "credit": "Filmed by @phoebe8food · Review prices are archival; confirm current prices with the restaurant."},
  // Glenn: Watch / Newbie / Foodie
  {"by": "wakeyeats", "place": "Chez Maeju", "city": "Oakland", "brand": "b_chezmaeju", "reel": "https://www.instagram.com/reel/Dd_0JF5Nq2B/", "clip": true, "credit": "Filmed by @wakeyeats · Hosted soft-opening visit, disclosed by the creator; confirm current hours."},
  // Glenn: Newbie / Foodie; local copy held at four films
  {"by": "karaxhuynh", "place": "Chez Maeju", "city": "Oakland", "brand": "b_chezmaeju", "reel": "https://www.instagram.com/reel/DeHlBF3B8FI/", "credit": "Watch the original review on Instagram."},
  // Glenn: Newbie / Foodie; local copy held at four films
  {"by": "dodo__eats", "place": "Chez Maeju", "city": "Oakland", "brand": "b_chezmaeju", "reel": "https://www.instagram.com/reel/DeAHK8ogWsD/", "credit": "Hosted visit, disclosed by the creator. Watch the original review on Instagram."},

  /* Batch 87 — Clip / Newbie; Clip / update icon / Foodie. */
  {"by": "maya_munches", "place": "Easy Breezy", "city": "San Francisco", "brand": "b_easybreezy", "reel": "https://www.instagram.com/reel/DXYA3bzjOTc/", "clip": true, "credit": "Filmed by @maya_munches · Filmed at the Sunset shop, 718 Irving Street; confirm current flavors and prices."},
  {"by": "dchangshangry", "place": "Easy Breezy", "city": "Walnut Creek", "brand": "b_easybreezy", "reel": "https://www.instagram.com/reel/DeZeeGbzfoV/", "clip": true, "credit": "Filmed by @dchangshangry · Filmed at the Walnut Creek shop, 1387 N. Main Street; flavors rotate."},

  /* Batch 88 — each original request and its disposition are in docs/BATCH-88.md. */
  // Glenn: Clip / update icon
  {"by": "mukbangyourmama", "place": "Chip Cookies", "city": "Walnut Creek", "brand": "b_chipcookies", "reel": "https://www.instagram.com/reel/DfDEvHYPLyF/", "credit": "Filmed by @mukbangyourmama · Walnut Creek shop, 2335 Oak Grove Road; the original review includes the creator’s mixed impressions.", "clip": true},
  // Glenn: Clip / Newbie
  {"by": "dodo__eats", "place": "Alma Dessert", "city": "Sunnyvale", "brand": "b_almadessert", "reel": "https://www.instagram.com/reel/DfBinzDBcOc/", "credit": "Filmed by @dodo__eats · Hosted visit, disclosed by the creator; filmed at 165 S Murphy Avenue, Suite D. Review prices are archival.", "clip": true},
  // Glenn: Clip / Newbie
  {"by": "dodo__eats", "place": "Pho Ha Noi", "city": "San Jose", "brand": "b_phohanoisanjose", "reel": "https://www.instagram.com/reel/DenwYdOtZ79/", "credit": "Filmed by @dodo__eats · Hosted visit, disclosed by the creator; Vietnam Town, 969 Story Road, Unit 6048. Review prices are archival.", "clip": true},
  // Glenn: Clip / Newbie
  {"by": "wakeyeats", "place": "Soulsip", "city": "San Jose", "brand": "b_soulsip", "reel": "https://www.instagram.com/reel/DeMwwnKNzt2/", "credit": "Filmed by @wakeyeats · Hosted visit, disclosed by the creator, with @dodo__eats; 2002 Alum Rock Avenue. Confirm current hours and flavors.", "clip": true},
  // Glenn: Clip / Newbie / Foodie
  {"by": "preet.khatrii", "place": "Soulsip", "city": "San Jose", "brand": "b_soulsip", "reel": "https://www.instagram.com/reel/DeyQjQ-uMx_/", "credit": "Filmed by @preet.khatrii · Banana pudding matcha and tiramisu cake matcha review at SoulSip, San Jose.", "clip": true},
  // Glenn: Clip / update icon
  {"by": "cestalmoco", "place": "Soulsip", "city": "San Jose", "brand": "b_soulsip", "reel": "https://www.instagram.com/reel/DenfhiyJCt5/", "credit": "Posted by @cestalmoco · this excerpt covers only SoulSip. The full post tours several late-night San Jose stops.", "clip": true},
  // Glenn: Clip / Newbie Newbie / Foodie
  {"by": "kogumahs", "place": "Soulsip", "city": "San Jose", "brand": "b_soulsip", "reel": "https://www.instagram.com/reel/DeZ_DocBSQS/", "credit": "Filmed by @kogumahs · SoulSip matcha review, San Jose; confirm current flavors.", "clip": true},
  // Glenn: Clip / Foodie / Newbie Newbie
  {"by": "livingvivalakillah", "place": "Bibim Grill", "city": "Dublin", "brand": "b_bibimgrill", "reel": "https://www.instagram.com/reel/DfP6YgRN04H/", "credit": "Filmed by @livingvivalakillah · 3742 Fallon Road, Dublin; confirm current choices and final bowl price.", "clip": true},
  // Glenn: Clip / Newbie / Foodie
  {"by": "nurse.danamae", "place": "Soulsip", "city": "San Jose", "brand": "b_soulsip", "reel": "https://www.instagram.com/reel/DeH8zrghsHo/", "credit": "Hosted visit, disclosed by the creator. Watch the original review on Instagram."},
  // Glenn: Clip / update icon
  {"by": "kimoni.eatss", "place": "Soulsip", "city": "San Jose", "brand": "b_soulsip", "reel": "https://www.instagram.com/reel/Dd_-OAaz_-D/", "credit": "The original October 4 promotion has ended. Watch the original review on Instagram."},

  /* Batch 89 — Glenn’s tags and all copy holds are recorded in docs/BATCH-89.md. */
  // Glenn: Clip / Newbie Newbie / Foodie
  {"by": "thehabibizeat", "place": "Bibim Grill", "city": "Dublin", "reel": "https://www.instagram.com/reel/DfNcnsRypa9/", "credit": "Filmed by @thehabibizeat · The menu describes only the two chicken proteins as halal, not every protein.", "brand": "b_bibimgrill", "clip": true},
  // Glenn: Clip / Foodie / Newbie
  {"by": "eatwithbooboo", "place": "Bibim Grill", "city": "Dublin", "reel": "https://www.instagram.com/reel/DfL6t5IgEzR/", "credit": "Filmed by @eatwithbooboo · Invited visit disclosed by the creator. The original mentions a limited promotion; confirm directly.", "brand": "b_bibimgrill", "clip": true},
  // Glenn: Clip / Foodie / Mediocre
  {"by": "bayarea_foodogram", "place": "Bibim Grill", "city": "Dublin", "reel": "https://www.instagram.com/reel/DfLNFVSy7sp/", "credit": "Filmed by @bayarea_foodogram · The original mentions a limited November 5 promotion; confirm directly.", "brand": "b_bibimgrill", "clip": true},
  // Glenn: Clip
  {"by": "mukbangyourmama", "place": "Slice House — Castro Valley", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/DfQBdF-BDY5/", "credit": "Filmed by @mukbangyourmama · Filmed at Castro Valley; this is not the Brentwood listing.", "clip": true},
  // Glenn: Clip / Foodie / Newbie
  {"by": "summer.ishungry", "place": "Binge Coffee House", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DeIym1UyuPJ/", "credit": "Filmed by @summer.ishungry · Seasonal pumpkin special at the 2528A Durant Avenue shop. @bingecoffeehouse is tagged on the original collaborative post; confirm current availability.", "brand": "b_bingecoffeehouse", "clip": true},
  // Glenn: Clip / Foodie / Newbie Newbie
  {"by": "justfeediris", "place": "Binge Coffee House", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DcC8E_pxUwm/", "credit": "Filmed by @justfeediris · Berkeley coffee, matcha and banh mi review.", "brand": "b_bingecoffeehouse", "clip": true},
  // Glenn: Clip / Foodie / Newbie
  {"by": "hangrypotato", "place": "Matzip — Union City", "city": "Union City", "reel": "https://www.instagram.com/reel/DfOSCjHBKPY/", "credit": "Filmed by @hangrypotato · Invited visit disclosed by the creator; confirm current menu prices.", "brand": "b_matzipunioncity", "clip": true},
  // Glenn: Clip / update icon / Mediocre
  {"by": "thesnobbiefoodie", "place": "Bibim Grill", "city": "Dublin", "reel": "https://www.instagram.com/reel/DfGZWFXpfX8/", "credit": "The October promotion in the original has ended. Watch the original review on Instagram.", "brand": "b_bibimgrill"},
  // Glenn: Clip / update icon / Newbie
  {"by": "lub.to.eat", "place": "Bibim Grill", "city": "Dublin", "reel": "https://www.instagram.com/reel/DfDFR78P2Hi/", "credit": "The October promotion in the original has ended. Watch the original review on Instagram.", "brand": "b_bibimgrill"},
  // Glenn: Link only
  {"by": "hungere.for.diy", "place": "Bibim Grill", "city": "Dublin", "reel": "https://www.instagram.com/reel/DfCmQ2EpPsr/", "credit": "Watch the original review on Instagram.", "brand": "b_bibimgrill"},
  // Glenn: Clip / Foodie / Newbie
  {"by": "thismajourney", "place": "Bibim Grill", "city": "Dublin", "reel": "https://www.instagram.com/reel/DfALmKdtaig/", "credit": "Watch the original review on Instagram.", "brand": "b_bibimgrill"},

  /* Batch 90 — late NaYa requests; branch credits retained. */
  // Glenn: Clip / Heavy Hitter / Fasho
  {"by": "hungryhungryheejin", "place": "NaYa Dessert Cafe", "brand": "b_nayadessertcafe", "reel": "https://www.instagram.com/reel/De8TxUbOfCI/", "credit": "Original San Mateo review by @hungryhungryheejin. Watch on Instagram.", "city": "San Mateo"},
  // Glenn: Clip / Foodie / Mediocre
  {"by": "liltiffyvert", "place": "NaYa Dessert Cafe", "brand": "b_nayadessertcafe", "reel": "https://www.instagram.com/reel/DeNPxiISX3z/", "credit": "Filmed by @liltiffyvert · Invited visit disclosed by the creator. Filmed at the Davis branch; the SF menu prices on the listing do not represent Davis prices.", "city": "Davis", "clip": true},
  // Glenn: Clip / Foodie / Newbie
  {"by": "jovana.camberos", "place": "NaYa Dessert Cafe", "brand": "b_nayadessertcafe", "reel": "https://www.instagram.com/reel/DVxPfFGEfNz/", "credit": "Filmed by @jovana.camberos · Filmed at the Geary Boulevard branch in San Francisco, identified by the storefront shown in the video. Confirm current menu and availability.", "city": "San Francisco", "clip": true},

  /* Batch 91 — existing creator pages retain their earlier reviews. */
  // Glenn: Clip / Newbie
  {"by": "justfeediris", "place": "Funky Elephant", "brand": "b_funkyelephant", "reel": "https://www.instagram.com/reel/DfKUkZESzhe/", "credit": "Filmed by @justfeediris · Berkeley branch, identified by the on-screen title and the tagged @funky.elephant account.", "city": "Berkeley", "clip": true},
  // Glenn: Clip / Newbie
  {"by": "justfeediris", "place": "U Dessert Story", "brand": "b_udessertstory", "reel": "https://www.instagram.com/reel/DfNjbJ8NfrY/", "credit": "Filmed by @justfeediris · Berkeley branch, identified by the on-screen title. The listing also represents the San Francisco shop; confirm branch menus and availability.", "city": "Berkeley", "clip": true},
  // Glenn: Clip / Heavy Hitter / Update icon
  {"by": "aztec.ed", "place": "Taqueria El Chacho", "brand": "b_taqueriaelchacho", "reel": "https://www.instagram.com/reel/DfBR9qRMuEF/", "credit": "Filmed by @aztec.ed · Oakland truck at 569 High St. This review advertises a Wednesday $2-taco special; confirm current promotions directly. The promotional price is not the regular menu price.", "city": "Oakland", "clip": true},
  {"by": "carlacharisse_", "place": "Cà Phê Việt", "city": "San Francisco", "brand": "b_capheviet", "reel": "https://www.instagram.com/reel/DfQpxP_OrNs/", "credit": "Original by @carlacharisse_.", "clip": true},
  {"by": "sulli_eats", "place": "Cà Phê Việt", "city": "San Francisco", "brand": "b_capheviet", "reel": "https://www.instagram.com/reel/Dbo-XCziORS/", "credit": "Original by @sulli_eats.", "clip": true},
  {"by": "baygirlseat", "place": "Cà Phê Việt", "city": "San Francisco", "brand": "b_capheviet", "reel": "https://www.instagram.com/p/DbFRtWJFCq4/?img_index=4", "credit": "Original by @baygirlseat. Carousel slide 4, with no audio in the original.", "clip": true},
  {"by": "phamamiii", "place": "Mr. Dewie’s Cashew Creamery", "city": "Albany", "brand": "b_mrdewies", "reel": "https://www.instagram.com/reel/DcKukITsvL8/", "credit": "Original by @phamamiii.", "clip": true},
  {"by": "heraldh", "place": "Mr. Dewie’s Cashew Creamery", "city": "Albany", "brand": "b_mrdewies", "reel": "https://www.instagram.com/reel/DNETLY6zdwr/", "credit": "Original by @heraldh. Filmed at the Walnut Creek scoop shop. Check current flavors with the shop.", "clip": true},
  {"by": "thesnobbiefoodie", "place": "Mr. Dewie’s Cashew Creamery", "city": "Albany", "brand": "b_mrdewies", "reel": "https://www.instagram.com/reel/DJzk1MxxACw/", "credit": "Original by @thesnobbiefoodie. Filmed at the Walnut Creek scoop shop. Check current flavors with the shop.", "clip": true},
  {"by": "tastewith.rach", "place": "Mr. Dewie’s Cashew Creamery", "city": "Albany", "brand": "b_mrdewies", "reel": "https://www.instagram.com/reel/DT88ZKwEhhy/", "credit": "Original by @tastewith.rach."},
  {"by": "thetastebud", "place": "Piglet & Co.", "city": "San Francisco", "brand": "b_pigletandco", "reel": "https://www.instagram.com/reel/DfQyIxvTeZI/", "credit": "Original by @thetastebud.", "clip": true},
  {"by": "foodiswhyimbroke", "place": "Piglet & Co.", "city": "San Francisco", "brand": "b_pigletandco", "reel": "https://www.instagram.com/reel/DHrx8JryfkT/", "credit": "Original by @foodiswhyimbroke.", "clip": true},
  {"by": "fat_ash_foodie", "place": "Tsujita Artisan Noodle · San Jose", "city": "San Jose", "brand": "b_tsujitasanjose", "reel": "https://www.instagram.com/reel/DfQ3_1YpBRz/", "credit": "Original by @fat_ash_foodie.", "clip": true},
  {"by": "kimoni.eatss", "place": "Tsujita Artisan Noodle · San Jose", "city": "San Jose", "brand": "b_tsujitasanjose", "reel": "https://www.instagram.com/reel/DLIjnupS6XR/", "credit": "Original by @kimoni.eatss.", "clip": true},
  {"by": "festusfeasts", "place": "The Lumpia Company", "city": "Oakland", "brand": "b_lumpiacompany", "reel": "https://www.instagram.com/reel/DfGBXamN_aC/", "credit": "Original by @festusfeasts.", "clip": true},
  {"by": "keneats_", "place": "The Lumpia Company", "city": "Oakland", "brand": "b_lumpiacompany", "reel": "https://www.instagram.com/reel/DcuDfqbyThI/", "credit": "Original by @keneats_. Filmed at Oracle Park in San Francisco.", "clip": true},
  {"by": "e40", "place": "The Lumpia Company", "city": "Oakland", "brand": "b_lumpiacompany", "reel": "https://www.instagram.com/reel/CZRo4pQj4qy/", "credit": "Original by @e40.", "clip": true},
  {"by": "mamamarquez888", "place": "The Lumpia Company", "city": "Oakland", "brand": "b_lumpiacompany", "reel": "https://www.instagram.com/reel/DBeJjCNPq0g/", "credit": "Original by @mamamarquez888.", "clip": true},
  {"by": "andreweatsinsf", "place": "The Lumpia Company", "city": "Oakland", "brand": "b_lumpiacompany", "reel": "https://www.instagram.com/reel/C_Bvy9cydR-/", "credit": "Original by @andreweatsinsf. Filmed at Oracle Park in San Francisco."},
  {"by": "sisicooksandeats", "place": "East Bay Buffet", "city": "Dublin", "brand": "b_eastbaybuffet", "reel": "https://www.instagram.com/reel/DfRFIHuSfnA/", "credit": "Original by @sisicooksandeats.", "clip": true},
  {"by": "sisicooksandeats", "place": "Moonlight Café", "city": "Bay Area", "brand": "b_moonlightcafecart", "reel": "https://www.instagram.com/reel/Dea5edeyxnG/", "credit": "Original by @sisicooksandeats.", "clip": true},
  {"by": "yourglobalfoodiebff", "place": "Always Yours Bakery Cafe", "city": "Castro Valley", "brand": "b_alwaysyoursbakerycafe", "reel": "https://www.instagram.com/reel/DLqjuSmy4lo/", "credit": "Original by @yourglobalfoodiebff.", "clip": true},
  {"by": "sisicooksandeats", "place": "Always Yours Bakery Cafe", "city": "Castro Valley", "brand": "b_alwaysyoursbakerycafe", "reel": "https://www.instagram.com/reel/Dd8ANmUyPMd/", "credit": "Original by @sisicooksandeats.", "clip": true},
  {"by": "sisicooksandeats", "place": "North Italia · Walnut Creek", "city": "Walnut Creek", "brand": "b_northitaliawalnutcreek", "reel": "https://www.instagram.com/reel/DdIgGFoSgn7/", "credit": "Original by @sisicooksandeats.", "clip": true},
  {"by": "eatwithsie", "place": "North Italia · Walnut Creek", "city": "Walnut Creek", "brand": "b_northitaliawalnutcreek", "reel": "https://www.instagram.com/reel/DWUb9PzAZ1e/", "credit": "Original by @eatwithsie. The creator disclosed a partnership or invitation.", "clip": true},
  {"by": "fedoramaelle", "place": "North Italia · Walnut Creek", "city": "Walnut Creek", "brand": "b_northitaliawalnutcreek", "reel": "https://www.instagram.com/reel/DWMxzGTEnrn/", "credit": "Original by @fedoramaelle.", "clip": true},
  {"by": "mukbangyourmama", "place": "North Italia · Walnut Creek", "city": "Walnut Creek", "brand": "b_northitaliawalnutcreek", "reel": "https://www.instagram.com/reel/DWURO76BlTw/", "credit": "Original by @mukbangyourmama.", "clip": true},
  {"by": "andreweatsinsf", "place": "North Italia · Walnut Creek", "city": "Walnut Creek", "brand": "b_northitaliawalnutcreek", "reel": "https://www.instagram.com/reel/DWXI_sAEmYS/", "credit": "Original by @andreweatsinsf. The creator disclosed a partnership or invitation."},
  {"by": "reelkevo", "place": "Donut Farm · Berkeley", "city": "Berkeley", "brand": "b_donutfarm", "reel": "https://www.instagram.com/reel/DaZB5L1Sytt/", "credit": "Original by @reelkevo.", "clip": true},
  {"by": "heraldh", "place": "Donut Farm · Berkeley", "city": "Berkeley", "brand": "b_donutfarm", "reel": "https://www.instagram.com/reel/DaTQnC-qJEA/", "credit": "Original by @heraldh.", "clip": true},
  {"by": "myrealtoralexbradeis", "place": "Donut Farm · Berkeley", "city": "Berkeley", "brand": "b_donutfarm", "reel": "https://www.instagram.com/reel/DVDBfJXjoVU/", "credit": "Original by @myrealtoralexbradeis.", "clip": true},
  {"by": "rollingwithdeneats", "place": "Bober Tea & Mochi Dough", "city": "Martinez", "brand": "b_bobertea", "reel": "https://www.instagram.com/reel/C8LtnOPN4Bq/", "credit": "Original by @rollingwithdeneats. The creator disclosed a partnership or invitation.", "clip": true},
  {"by": "rollingwithdeneats", "place": "Bober Tea & Mochi Dough", "city": "Martinez", "brand": "b_bobertea", "reel": "https://www.instagram.com/reel/C57QFmHLTtE/", "credit": "Original by @rollingwithdeneats.", "clip": true},
  {"by": "felicitythefoodie", "place": "Macs by Icky", "city": "Union City", "brand": "b_macsbyicky", "reel": "https://www.instagram.com/reel/C2tu5NTLqDa/", "credit": "Original by @felicitythefoodie.", "clip": true},
  {"by": "rowbot408", "place": "Top of the Hill Festival", "city": "Daly City", "reel": "https://www.instagram.com/reel/Desrzn9s1VC/", "credit": "Original by @rowbot408.", "clip": true},
  {"by": "revrocrichboy", "place": "POD DTG", "city": "Pinole", "brand": "b_poddtg", "reel": "https://www.instagram.com/reel/DdpL1X7yKrr/", "credit": "Original by @revrocrichboy.", "clip": true},
  {"by": "revrocrichboy", "place": "POD DTG", "city": "Pinole", "brand": "b_poddtg", "reel": "https://www.instagram.com/reel/DXSgcMpEsU0/", "credit": "Original by @revrocrichboy.", "clip": true},
  {"by": "revrocrichboy", "place": "POD DTG", "city": "Pinole", "brand": "b_poddtg", "reel": "https://www.instagram.com/reel/DUpKLiyEcEY/", "credit": "Original by @revrocrichboy.", "clip": true},
  {"by": "revrocrichboy", "place": "POD DTG", "city": "Pinole", "brand": "b_poddtg", "reel": "https://www.instagram.com/reel/DDfKABWyHij/", "credit": "Original by @revrocrichboy.", "clip": true},
  {"by": "andreweatsinsf", "place": "Gao Viet Kitchen", "city": "San Francisco", "brand": "b_gaovietkitchen", "reel": "https://www.instagram.com/reel/C0zzpVTSTx3/", "credit": "Original by @andreweatsinsf. Filmed at the San Francisco Sunset location.", "clip": true},
  {"by": "grubwitmike", "place": "Gao Viet Kitchen", "city": "San Francisco", "brand": "b_gaovietkitchen", "reel": "https://www.instagram.com/reel/CsOubherntT/", "credit": "Original by @grubwitmike. Filmed at the San Francisco Sunset location.", "clip": true},

  // Batch 93: four reviews of Wooga in Cupertino.
  {"by": "mukbangyourmama", "place": "Wooga Korean BBQ", "city": "Cupertino", "brand": "b_woogakoreanbbq", "reel": "https://www.instagram.com/reel/DfSoOhmBrml/", "credit": "Filmed by @mukbangyourmama at Wooga Korean BBQ in Cupertino.", "clip": true},
  {"by": "hungrydanz", "place": "Wooga Korean BBQ", "city": "Cupertino", "brand": "b_woogakoreanbbq", "reel": "https://www.instagram.com/reel/C9eFnN0xsUE/", "credit": "Filmed by @hungrydanz at Wooga Korean BBQ in Cupertino.", "clip": true},
  {"by": "charlikestoeat", "place": "Wooga Korean BBQ", "city": "Cupertino", "brand": "b_woogakoreanbbq", "reel": "https://www.instagram.com/reel/DAPRm7FyDNW/", "credit": "Filmed by @charlikestoeat at Wooga Korean BBQ in Cupertino.", "clip": true},
  {"by": "siliconvalley.foodies", "place": "Wooga Korean BBQ", "city": "Cupertino", "brand": "b_woogakoreanbbq", "reel": "https://www.instagram.com/reel/C-EVou-PSMY/", "credit": "Filmed by @siliconvalley.foodies at Wooga Korean BBQ in Cupertino.", "clip": true},

  // Batch 94: Pinole, San Francisco and Oakland reviews.
  {"by": "kat.dazzzle", "place": "Sweet Pipers", "city": "Pinole", "brand": "b_sweetpipers", "reel": "https://www.instagram.com/reel/DfTfpVfgT8A/", "credit": "Filmed by @kat.dazzzle at Sweet Pipers in Pinole.", "clip": true},
  {"by": "celineeats", "place": "Dolores Deluxe", "city": "San Francisco", "brand": "b_doloresdeluxe", "reel": "https://www.instagram.com/reel/DfTbab1iKXB/", "credit": "Filmed by @celineeats. The Bon Voyage sandwich was a limited special.", "clip": true},
  {"by": "grubwitmike", "place": "Brasa Bros", "city": "San Francisco", "brand": "b_brasabros", "reel": "https://www.instagram.com/reel/DNWwiHiRGof/", "credit": "Filmed by @grubwitmike at Brasa Bros. Paid promotion disclosed by the creator.", "clip": true},
  {"by": "thesnacksensei", "place": "Brasa Bros", "city": "San Francisco", "brand": "b_brasabros", "reel": "https://www.instagram.com/reel/DM_pOd2vqSh/", "credit": "Filmed by @thesnacksensei at Brasa Bros. Archival August 2025 opening review.", "clip": "creator"},
  {"by": "startingfiresevrywhere", "place": "Brasa Bros", "city": "San Francisco", "brand": "b_brasabros", "reel": "https://www.instagram.com/reel/De5AERCRDzW/", "credit": "Filmed by @startingfiresevrywhere at Brasa Bros.", "clip": true},
  {"by": "queen.food.e", "place": "Brasa Bros", "city": "San Francisco", "brand": "b_brasabros", "reel": "https://www.instagram.com/reel/DdJzWT-vPYh/", "credit": "Filmed by @queen.food.e at Brasa Bros.", "clip": true},
  {"by": "cindydreamtravel", "place": "Brasa Bros", "city": "San Francisco", "brand": "b_brasabros", "reel": "https://www.instagram.com/reel/Dcgpc6tgSRY/", "credit": "Filmed by @cindydreamtravel at Brasa Bros.", "clip": "creator"},
  {"by": "yummylouey", "place": "Kung Fu Mala", "city": "Oakland", "brand": "b_kungfumala", "reel": "https://www.instagram.com/reel/DYptgDShjz-/", "credit": "Filmed by @yummylouey at Kung Fu Mala in Oakland.", "clip": true},
  {"by": "agnespittioni", "place": "Kung Fu Mala", "city": "Oakland", "brand": "b_kungfumala", "reel": "https://www.instagram.com/reel/DNRiXHzytGH/", "credit": "Filmed by @agnespittioni at Kung Fu Mala in Oakland.", "clip": true},
  {"by": "j00diefoodie", "place": "Kung Fu Mala", "city": "Oakland", "brand": "b_kungfumala", "reel": "https://www.instagram.com/reel/DLQNvevPcKj/", "credit": "Filmed by @j00diefoodie at Kung Fu Mala in Oakland.", "clip": true},
  {"by": "erica.sorelle", "place": "Nawah Market & Deli", "city": "Oakland", "brand": "b_nawahmarket", "reel": "https://www.instagram.com/reel/DfTXXJzM3pw/", "credit": "Filmed by @erica.sorelle at Nawah Market & Deli in Oakland.", "clip": true},
  // Batch 95: the follow-up that arrived during the Batch 94 deploy.
  { by: 'foodieberrie', place: 'Uncle Cha Fusion Cafe', city: 'Milpitas', brand: 'b_unclechafusioncafe', reel: reel('DfThLPzx4Yd'), credit: 'Filmed by @foodieberrie at Uncle Cha Fusion Cafe in Milpitas.', clip: true },
  // Batch 96: keep Bibim Grill's four inline films and publish this excerpt on Denise's page and Watch.
  { by: 'thismajourney', place: 'Bibim Grill', city: 'Dublin', brand: 'b_bibimgrill', reel: reel('DfTJrTyNHVN'), credit: 'Filmed by @thismajourney at Bibim Grill in Dublin. The original mentions a limited soft-opening promotion; confirm any offers with the restaurant.', clip: 'creator' },
  // Batch 97.
  {"by": "aliasharrief", "place": "Fikscue Craft Barbecue", "city": "Alameda", "brand": "b_fikscuealameda", "reel": "https://www.instagram.com/reel/De72TEoP0t9/", "credit": "Filmed by @aliasharrief at Fikscue Craft Barbecue in Alameda.", "clip": true},
  {"by": "smackinfood", "place": "Lemon Crab", "city": "Hayward", "brand": "b_lemoncrabhayward", "reel": "https://www.instagram.com/reel/DfVKoBVp_H-/", "credit": "Filmed by @smackinfood at Lemon Crab in Hayward.", "clip": true},
  {"by": "bayareamunchies510", "place": "Lemon Crab", "city": "Richmond", "brand": "b_lemoncrabrichmond", "reel": "https://www.instagram.com/reel/DeiXImexmzZ/", "credit": "Filmed by @bayareamunchies510 at Lemon Crab in Richmond.", "clip": true},
  {"by": "chelchomps", "place": "Lemon Crab", "city": "Hayward", "brand": "b_lemoncrabhayward", "reel": "https://www.instagram.com/reel/DcHnHrNvdLB/", "credit": "Filmed by @chelchomps at Lemon Crab in Hayward.", "clip": true},
  {"by": "grubwitmike", "place": "Lemon Crab", "city": "Hayward", "brand": "b_lemoncrabhayward", "reel": "https://www.instagram.com/reel/DUCUNAgkbY8/", "credit": "Filmed by @grubwitmike at Lemon Crab in Hayward.", "clip": true},
  {"by": "livingvivalakillah", "place": "Legend Hotpot & Grill", "city": "Newark", "brand": "b_legendhotpotgrill", "reel": "https://www.instagram.com/reel/DfVMPhPS2dJ/", "credit": "Filmed by @livingvivalakillah at Legend Hotpot & Grill in Newark.", "clip": true},
  {"by": "thesnacksensei", "place": "Smack Burgers", "city": "San Leandro", "brand": "b_smackburgerssanleandro", "reel": "https://www.instagram.com/reel/DVO690gkkQg/", "credit": "Archival breakfast review by Grand-O. Check current availability.", "clip": true},
  {"by": "livingvivalakillah", "place": "Smack Burgers", "city": "San Leandro", "brand": "b_smackburgerssanleandro", "reel": "https://www.instagram.com/reel/DfFtZeYpCkT/", "credit": "Filmed by @livingvivalakillah at Smack Burgers in San Leandro.", "clip": true},
  {"by": "melsotel", "place": "Smack Burgers", "city": "San Leandro", "brand": "b_smackburgerssanleandro", "reel": "https://www.instagram.com/reel/DTytdIxAT8y/", "credit": "Filmed by @melsotel at Smack Burgers in San Leandro.", "clip": "creator"},
  {"by": "bayarea_fooddreamz", "place": "Smack Burgers", "city": "San Leandro", "brand": "b_smackburgerssanleandro", "reel": "https://www.instagram.com/reel/DL3NyWBhSXc/", "credit": "Filmed by @bayarea_fooddreamz at Smack Burgers in San Leandro.", "clip": true},
  {"by": "shrimpfriedroice", "place": "Smack Burgers", "city": "San Leandro", "brand": "b_smackburgerssanleandro", "reel": "https://www.instagram.com/reel/Db-tFWOAWJB/", "credit": "Filmed by @shrimpfriedroice at Smack Burgers in San Leandro.", "clip": "creator"},
  {"by": "monicaplatt", "place": "Smack Burgers", "city": "San Leandro", "brand": "b_smackburgerssanleandro", "reel": "https://www.instagram.com/reel/DZETMc1IaVt/", "credit": "Filmed by @monicaplatt at Smack Burgers in San Leandro.", "clip": "creator"},
  {"by": "carlosbradley", "place": "Smack Burgers", "city": "San Leandro", "brand": "b_smackburgerssanleandro", "reel": "https://www.instagram.com/reel/DXfGeg9gW1a/", "credit": "Filmed by @carlosbradley at Smack Burgers in San Leandro.", "clip": "creator"},
  {"by": "sfchronicle_food", "place": "Smack Burgers", "city": "San Leandro", "brand": "b_smackburgerssanleandro", "reel": "https://www.instagram.com/reel/DVRcl0KiRZs/", "credit": "Breakfast burrito coverage by Cesar Hernandez for @sfchronicle_food. Check current breakfast availability.", "clip": true},
  {"by": "imsarahchaz", "place": "Q Specialty Coffee — Howard Street", "city": "San Francisco", "brand": "b_qspecialtycoffeesanfrancisco", "reel": "https://www.instagram.com/reel/DfTn17sJdkM/", "credit": "Filmed by @imsarahchaz at 405 Howard St. Hosted soft-opening visit, disclosed by the creator.", "clip": true},
  {"by": "thesnobbiefoodie", "place": "Arirang Tofu & BBQ", "city": "Pleasanton", "brand": "b_arirangtofubbq", "reel": "https://www.instagram.com/reel/Dc_i4jqplwb/", "credit": "Filmed by @thesnobbiefoodie at Arirang Tofu & BBQ in Pleasanton.", "clip": "creator"},
  {"by": "irenedony", "place": "Arirang Tofu & BBQ", "city": "Pleasanton", "brand": "b_arirangtofubbq", "reel": "https://www.instagram.com/reel/DctQVBpNLZ-/", "credit": "Filmed by @irenedony at Arirang Tofu & BBQ in Pleasanton.", "clip": "creator"},
  {"by": "_whatarethechances_", "place": "Arirang Tofu & BBQ", "city": "Pleasanton", "brand": "b_arirangtofubbq", "reel": "https://www.instagram.com/reel/DciD-vdIUAW/", "credit": "Filmed by @_whatarethechances_ at Arirang Tofu & BBQ in Pleasanton.", "clip": true},
  {"by": "biteswithnatalia", "place": "Arirang Tofu & BBQ", "city": "Pleasanton", "brand": "b_arirangtofubbq", "reel": "https://www.instagram.com/reel/DcMKdy2s6KW/", "credit": "Filmed by @biteswithnatalia at Arirang Tofu & BBQ in Pleasanton.", "clip": "creator"},
  {"by": "hungere.for.diy", "place": "Arirang Tofu & BBQ", "city": "Pleasanton", "brand": "b_arirangtofubbq", "reel": "https://www.instagram.com/reel/DcLxPQlB7I2/", "credit": "Filmed by @hungere.for.diy at Arirang Tofu & BBQ in Pleasanton.", "clip": true},
  {"by": "eatswithfoodie", "place": "Arirang Tofu & BBQ", "city": "Pleasanton", "brand": "b_arirangtofubbq", "reel": "https://www.instagram.com/reel/DcJ2__kyfw6/", "credit": "Filmed by @eatswithfoodie at Arirang Tofu & BBQ in Pleasanton.", "clip": true},
  {"by": "wafflebam", "place": "Arirang Tofu & BBQ", "city": "Pleasanton", "brand": "b_arirangtofubbq", "reel": "https://www.instagram.com/reel/Db14djWAUlp/", "credit": "Filmed by @wafflebam at Arirang Tofu & BBQ in Pleasanton.", "clip": "creator"},
  {"by": "laurenlovessfood", "place": "Arirang Tofu & BBQ", "city": "Pleasanton", "brand": "b_arirangtofubbq", "reel": "https://www.instagram.com/reel/DfSjsEXvqPs/", "credit": "Filmed by @laurenlovessfood at Arirang Tofu & BBQ in Pleasanton.", "clip": true},
  {"by": "phodailysj", "place": "Pho Daily", "city": "San Jose", "brand": "b_phodaily", "reel": "https://www.instagram.com/reel/DfVbROChLBB/", "credit": "Filmed by @aztec.ed and posted by @phodailysj.", "clip": true},
  {"by": "lisaaaaletseat", "place": "Chez Maeju", "city": "Oakland", "brand": "b_chezmaeju", "reel": "https://www.instagram.com/reel/DfRHf08tRQA/", "credit": "Filmed by @lisaaaaletseat at Chez Maeju in Oakland.", "clip": "creator"},
  {"by": "lisaaaaletseat", "place": "Q Specialty Coffee — Howard Street", "city": "San Francisco", "brand": "b_qspecialtycoffeesanfrancisco", "reel": "https://www.instagram.com/reel/DfS3yDvyZ5g/", "credit": "Filmed by @lisaaaaletseat at 405 Howard St during the November 2026 soft opening.", "clip": true},
  {"by": "lisaaaaletseat", "place": "Broderick Roadhouse", "city": "Walnut Creek", "brand": "b_broderickwalnutcreek", "reel": "https://www.instagram.com/reel/DfBBrlzPCB_/", "credit": "Filmed by @lisaaaaletseat at Broderick Roadhouse in Walnut Creek.", "clip": true},
  {"by": "mattiasblanco", "place": "Dolores Deluxe", "city": "San Francisco", "brand": "b_doloresdeluxe", "reel": "https://www.instagram.com/reel/DfVeLs0Bst2/", "credit": "Filmed by @mattiasblanco. The featured sandwich was a special. See the shop’s current menu.", "clip": true},
  {"by": "sfstandard", "place": "Dolores Deluxe", "city": "San Francisco", "brand": "b_doloresdeluxe", "reel": "https://www.instagram.com/reel/DPtgAR7D9YZ/", "credit": "The San Francisco Standard’s 2025 profile of Dolores Deluxe and founder Ramzi Budayr, posted by @sfstandard.", "clip": true},
  // Batch 98. Glenn’s ratings and icon requests are recorded in the batch roster.
  {"by": "hungrydanz", "place": "U Dessert Story", "city": "San Francisco", "brand": "b_udessertstory", "reel": "https://www.instagram.com/reel/DfVmG5ixQCf/", "clip": true, "credit": "Filmed by @hungrydanz at U Dessert Story in San Francisco."},
  {"by": "maya_munches", "place": "Easy Breezy", "city": "San Francisco", "brand": "b_easybreezy", "reel": "https://www.instagram.com/reel/DfVqeDTsnUX/", "clip": true, "credit": "Filmed by @maya_munches. Easy Breezy is the final stop in the original multi-stop review. Excerpt from the end, as requested by Glenn."},
  {"by": "carlosbradley", "place": "Q-Pot Korean BBQ & Hot Pot", "city": "San Jose", "brand": "b_qpotsanjose", "reel": "https://www.instagram.com/reel/DfSs3-RyNHj/", "clip": true, "credit": "Filmed by @carlosbradley at Q-Pot Korean BBQ & Hot Pot in San Jose. Prices in the original review may be dated. See Q-Pot’s current menu."},
  {"by": "deazylee", "place": "Q-Pot Korean BBQ & Hot Pot", "city": "San Jose", "brand": "b_qpotsanjose", "reel": "https://www.instagram.com/reel/DesXChGvkWe/", "clip": true, "credit": "Filmed by @deazylee at Q-Pot Korean BBQ & Hot Pot in San Jose. Prices in the original review may be dated. See Q-Pot’s current menu."},
  {"by": "jc.eeats", "place": "Q-Pot Korean BBQ & Hot Pot", "city": "San Jose", "brand": "b_qpotsanjose", "reel": "https://www.instagram.com/reel/DeAGmDROIVb/", "clip": true, "credit": "Filmed by @jc.eeats at Q-Pot Korean BBQ & Hot Pot in San Jose. Prices in the original review may be dated. See Q-Pot’s current menu."},
  {"by": "edmunchthefoodie", "place": "Q-Pot Korean BBQ & Hot Pot", "city": "San Jose", "brand": "b_qpotsanjose", "reel": "https://www.instagram.com/reel/Dd-RwgACGoE/", "clip": "creator", "credit": "Filmed by @edmunchthefoodie at Q-Pot Korean BBQ & Hot Pot in San Jose. Prices in the original review may be dated. See Q-Pot’s current menu."},
  {"by": "orangeginger", "place": "Q-Pot Korean BBQ & Hot Pot", "city": "San Jose", "brand": "b_qpotsanjose", "reel": "https://www.instagram.com/reel/Dctq7K_t7yi/", "clip": "creator", "credit": "Filmed by @orangeginger at Q-Pot Korean BBQ & Hot Pot in San Jose. Prices in the original review may be dated. See Q-Pot’s current menu."},
  {"by": "hungrydanz", "place": "Mile Limit", "city": "Berkeley", "brand": "b_milelimitberkeley", "reel": "https://www.instagram.com/p/DfFp0KcAv0E/", "clip": true, "credit": "Review by @hungrydanz, posted by @milelimit. Glenn identified Dan as the reviewer."},
  {"by": "jovana.camberos", "place": "Mumu Hot Pot", "city": "Bay Area", "brand": "b_mumuhotpotsunnyvale", "reel": "https://www.instagram.com/reel/DfWFWKHtAcu/", "clip": true, "credit": "Filmed by @jovana.camberos. The original names several Mumu Hot Pot locations; this opens BEASTY’s Sunnyvale listing."},
  {"by": "kimoni.eatss", "place": "Pizzeria Cardamomo", "city": "Redwood City", "brand": "b_pizzeriacardamomo", "reel": "https://www.instagram.com/reel/DfSyBodSf-v/", "clip": true, "credit": "Filmed by @kimoni.eatss at Pizzeria Cardamomo in Redwood City."},
  {"by": "foodwookie", "place": "Pizzeria Cardamomo", "city": "Redwood City", "brand": "b_pizzeriacardamomo", "reel": "https://www.instagram.com/reel/DfEMN85RiCx/", "clip": true, "credit": "Filmed by @foodwookie at Pizzeria Cardamomo in Redwood City."},
  {"by": "drooling.bae", "place": "Pizzeria Cardamomo", "city": "Redwood City", "brand": "b_pizzeriacardamomo", "reel": "https://www.instagram.com/reel/De3NCDFORm5/", "clip": true, "credit": "Filmed by @drooling.bae at Pizzeria Cardamomo in Redwood City."},
  {"by": "monaeatsnearby", "place": "Pizzeria Cardamomo", "city": "Redwood City", "brand": "b_pizzeriacardamomo", "reel": "https://www.instagram.com/reel/Desx4zGycIU/", "clip": "creator", "credit": "Filmed by @monaeatsnearby at Pizzeria Cardamomo in Redwood City."},
  {"by": "lynniethefoodie", "place": "Pizzeria Cardamomo", "city": "Redwood City", "brand": "b_pizzeriacardamomo", "reel": "https://www.instagram.com/reel/Dc7CF8iy_0a/", "clip": "creator", "credit": "Filmed by @lynniethefoodie at Pizzeria Cardamomo in Redwood City."},
  {"by": "karaxhuynh", "place": "Sushi Umami", "city": "Milpitas", "brand": "b_sushiumamimilpitas", "reel": "https://www.instagram.com/reel/DfWEtUwBFk0/", "clip": true, "credit": "Filmed by @karaxhuynh at Sushi Umami in Milpitas. Posted by @karaxhuynh."},
  {"by": "_foodieshots_", "place": "Sushi Umami", "city": "Milpitas", "brand": "b_sushiumamimilpitas", "reel": "https://www.instagram.com/reel/DbwtXO6xrAq/", "clip": true, "credit": "Filmed by @_foodieshots_ at Sushi Umami in Milpitas."},
  {"by": "bayareafoodiecrew", "place": "Sushi Umami", "city": "Milpitas", "brand": "b_sushiumamimilpitas", "reel": "https://www.instagram.com/reel/DaofEQWyxUI/", "clip": true, "credit": "Filmed by @bayareafoodiecrew at Sushi Umami in Milpitas."},
  {"by": "janniners", "place": "Sushi Umami", "city": "Milpitas", "brand": "b_sushiumamimilpitas", "reel": "https://www.instagram.com/reel/DZ6UsplR1V6/", "clip": true, "credit": "Filmed by @janniners at Sushi Umami in Milpitas."},
  {"by": "kelsy.annn", "place": "Ushiya Grill", "city": "Milpitas", "brand": "b_ushiyagrill", "reel": "https://www.instagram.com/reel/DfV75JatiuT/", "clip": true, "credit": "Filmed by @kelsy.annn at Ushiya Grill in Milpitas. Confirm current AYCE courses and prices with the restaurant."},
  {"by": "food_adventures21", "place": "Ushiya Grill", "city": "Milpitas", "brand": "b_ushiyagrill", "reel": "https://www.instagram.com/reel/DeeqpsRJiTH/", "clip": true, "credit": "Filmed by @food_adventures21 at Ushiya Grill in Milpitas. Confirm current AYCE courses and prices with the restaurant."},
  {"by": "foodie_travel_happiness", "place": "Ushiya Grill", "city": "Milpitas", "brand": "b_ushiyagrill", "reel": "https://www.instagram.com/reel/Dclhds1O7CC/", "clip": true, "credit": "Filmed by @foodie_travel_happiness at Ushiya Grill in Milpitas. Confirm current AYCE courses and prices with the restaurant."},
  {"by": "_foodieshots_", "place": "Ushiya Grill", "city": "Milpitas", "brand": "b_ushiyagrill", "reel": "https://www.instagram.com/reel/DcRZaziR2SP/", "clip": true, "credit": "Filmed by @_foodieshots_ at Ushiya Grill in Milpitas. Confirm current AYCE courses and prices with the restaurant."},
  {"by": "dodo__eats", "place": "Ushiya Grill", "city": "Milpitas", "brand": "b_ushiyagrill", "reel": "https://www.instagram.com/reel/DcPvluTNCFx/", "clip": "creator", "credit": "Filmed by @dodo__eats at Ushiya Grill in Milpitas. Confirm current AYCE courses and prices with the restaurant."},
  // Batch 99.
  {"by": "queen.food.e", "place": "The Hangout", "city": "Walnut Creek", "brand": "b_thehangoutbreakfast", "reel": "https://www.instagram.com/reel/Dc3-EnZh8Gm/", "clip": true, "credit": "Filmed by @queen.food.e at The Hangout in Walnut Creek."},
  {"by": "queen.food.e", "place": "Sugar Plum Coffee Shop", "city": "Concord", "brand": "b_sugarplumcoffeeshop", "reel": "https://www.instagram.com/reel/DcTuRDNMJ78/", "clip": true, "credit": "Filmed by @queen.food.e at Sugar Plum Coffee Shop in Concord."},
  {"by": "queen.food.e", "place": "CaliKid Burgers ’n Shakes", "city": "Pleasant Hill", "brand": "b_calikidburgerspleasanthill", "reel": "https://www.instagram.com/reel/DbB3rily7fZ/", "clip": true, "credit": "Filmed by @queen.food.e at CaliKid Burgers ’n Shakes in Pleasant Hill."},
  {"by": "queen.food.e", "place": "Bay Area Crumbs", "city": "Pittsburg", "brand": "b_bayareacrumbs", "reel": "https://www.instagram.com/reel/DaRK8hTPUld/", "clip": true, "credit": "Filmed by @queen.food.e at Bay Area Crumbs in Pittsburg."},
  {"by": "mzz.juxtaposition", "place": "Dolores Deluxe", "city": "San Francisco", "brand": "b_doloresdeluxe", "reel": "https://www.instagram.com/reel/DfWyuCSt2bS/", "clip": true, "credit": "Filmed by @mzz.juxtaposition at Dolores Deluxe in San Francisco."},
  {"by": "mzz.juxtaposition", "place": "Russ Fam Kitchen", "city": "Daly City", "brand": "b_russfamkitchen", "reel": "https://www.instagram.com/reel/DfTAGm3vA1q/", "clip": true, "credit": "Ilocos empanada review by @mzz.juxtaposition at Russ Fam Kitchen."},
  // Batch 100.
  {"by": "_foodieshots_", "place": "V Pho", "city": "Campbell", "brand": "b_vpho", "reel": "https://www.instagram.com/reel/DfSmtNEhdNn/", "clip": true, "credit": "Filmed by @_foodieshots_ at V Pho in Campbell."},
  {"by": "_foodieshots_", "place": "Master Oh", "city": "Santa Clara", "brand": "b_masteroh", "reel": "https://www.instagram.com/reel/De-CdUISqLp/", "clip": true, "credit": "Filmed by @_foodieshots_ at Master Oh in Santa Clara."},
  {"by": "_foodieshots_", "place": "Chahalo Berkeley", "city": "Berkeley", "brand": "b_chahaloberkeley", "reel": "https://www.instagram.com/reel/Dexq2IcxgNp/", "clip": true, "credit": "Filmed by @_foodieshots_ at Chahalo Berkeley in Berkeley."},
  {"by": "_foodieshots_", "place": "Pho Ha Noi", "city": "San Jose", "brand": "b_phohanoisanjose", "reel": "https://www.instagram.com/reel/DekOiRNPKMs/", "clip": true, "credit": "Filmed by @_foodieshots_ at Pho Ha Noi in San Jose. Check current prices and promotions directly."},
  {"by": "thesnacksensei", "place": "Maillards", "city": "San Francisco", "brand": "b_maillards", "reel": "https://www.instagram.com/reel/DfYlac-IYZU/", "clip": true, "credit": "Filmed by @thesnacksensei at Maillards in San Francisco."},
  {"by": "taratastessf", "place": "Maillards", "city": "San Francisco", "brand": "b_maillards", "reel": "https://www.instagram.com/reel/DXr08B8iUub/", "clip": true, "credit": "Filmed by @taratastessf at Maillards in San Francisco."},
  {"by": "alwayshannegry", "place": "Maillards", "city": "San Francisco", "brand": "b_maillards", "reel": "https://www.instagram.com/reel/DXgUEmJiHp1/", "clip": true, "credit": "Filmed by @alwayshannegry at Maillards in San Francisco."},
  {"by": "grubwitmike", "place": "Maillards", "city": "San Francisco", "brand": "b_maillards", "reel": "https://www.instagram.com/reel/DUmV_9IDzJb/", "clip": true, "credit": "Filmed by @grubwitmike at Maillards in San Francisco."},
  {"by": "rainmoreturely", "place": "Little Sheep", "city": "Newark", "brand": "b_littlesheepnewark", "reel": "https://www.instagram.com/reel/DeYS4LtPOgA/", "clip": true, "credit": "Filmed by @rainmoreturely at Little Sheep in Newark."},
  {"by": "rainmoreturely", "place": "Champ Onigiri", "city": "San Jose", "brand": "b_champonigiri", "reel": "https://www.instagram.com/reel/DUxLrT1D7_-/", "clip": true, "credit": "Filmed by @rainmoreturely at Champ Onigiri in San Jose. Sponsored visit disclosed by the creator."},
  {"by": "zia_hazrati", "place": "Halal Street Hot Pot", "city": "Newark", "brand": "b_halalstreetnewark", "reel": "https://www.instagram.com/reel/DfYOfuHgu_4/", "clip": true, "credit": "Filmed by @zia_hazrati at Halal Street Hot Pot in Newark. Check current prices and promotions directly."},
  {"by": "bennyeats.bayarea", "place": "Little Sheep", "city": "Newark", "brand": "b_littlesheepnewark", "reel": "https://www.instagram.com/reel/Dc2NSyjOQlH/", "clip": true, "credit": "Filmed by @bennyeats.bayarea at Little Sheep in Newark. Check current prices and promotions directly."},
  {"by": "eatwithbooboo", "place": "Hungry Cow", "city": "Fremont", "brand": "b_hungrycow", "reel": "https://www.instagram.com/reel/DfY4w-IA5ej/", "clip": true, "credit": "Filmed by @eatwithbooboo at Hungry Cow in Fremont."},
  // Batch 101.
  {"by": "justmostie", "place": "JK Cafe & Boba Donuts", "city": "Pittsburg", "brand": "b_jkcafebobadonuts", "reel": "https://www.instagram.com/reel/DfYchDyTPNV/", "clip": true, "credit": "Filmed by @justmostie at JK Cafe & Boba Donuts in Pittsburg."},
  {"by": "bayarea_fooddreamz", "place": "Innena’s Kitchen", "city": "Oakland", "brand": "b_innenaskitchen", "reel": "https://www.instagram.com/reel/DfYKf3FBJyO/", "clip": true, "credit": "Filmed by @bayarea_fooddreamz at Innena’s Kitchen in Oakland."},
  {"by": "bayareamunchies510", "place": "Innena’s Kitchen", "city": "Oakland", "brand": "b_innenaskitchen", "reel": "https://www.instagram.com/reel/DenQqB6vpKk/", "clip": true, "credit": "Filmed by @bayareamunchies510 at Innena’s Kitchen in Oakland."},
  {"by": "jourdyn.lynn", "place": "World Wrapps", "city": "Corte Madera", "brand": "b_worldwrappscortemadera", "reel": "https://www.instagram.com/reel/DfXjdE4tu24/", "clip": true, "credit": "Filmed by @jourdyn.lynn at World Wrapps in Corte Madera."},
  {"by": "bayeatss", "place": "World Wrapps", "city": "Bay Area", "brand": "b_worldwrappscortemadera", "reel": "https://www.instagram.com/reel/DfVnXm7vXlq/", "clip": true, "credit": "World Wrapps rice-paper wrap review by @bayeatss. The caption does not identify the branch."},
  // Batches 103–104. Additional films beyond four remain on the creator and Watch.
  {"by": "withlovelysss", "place": "Aburaya", "city": "Oakland", "brand": "b_aburayaoakland", "reel": "https://www.instagram.com/reel/DfaSfDzNzqq/", "clip": true, "credit": "Filmed by @withlovelysss at Aburaya in Oakland."},
  {"by": "thesnacksensei", "place": "Crabby Crabby Newark", "city": "Newark", "brand": "b_crabbycrabbynewark", "reel": "https://www.instagram.com/reel/Dfaqmzevn3f/", "clip": true, "credit": "Filmed by @thesnacksensei at Crabby Crabby Newark in Newark."},
  {"by": "sebascastroficial", "place": "Crabby Crabby Newark", "city": "Newark", "brand": "b_crabbycrabbynewark", "reel": "https://www.instagram.com/reel/Deuaz1UokI_/", "clip": true, "credit": "Filmed by @sebascastroficial at Crabby Crabby Newark in Newark."},
  {"by": "mr.bayareafoodie", "place": "Via Mia Pizza", "city": "Morgan Hill", "brand": "b_viamiapizza", "reel": "https://www.instagram.com/reel/DVagsFijsYT/", "clip": true, "credit": "Filmed by @mr.bayareafoodie at Via Mia Pizza in Morgan Hill."},
  {"by": "rollingwithdeneats", "place": "Via Mia Pizza", "city": "Morgan Hill", "brand": "b_viamiapizza", "reel": "https://www.instagram.com/reel/DU4aKCVCdHZ/", "clip": true, "credit": "Filmed by @rollingwithdeneats at Via Mia Pizza in Morgan Hill."},
  {"by": "grubwitmike", "place": "Cajun Crack N", "city": "Concord", "brand": "b_cajuncrackn", "reel": "https://www.instagram.com/reel/Dbegh6YvISu/", "clip": true, "credit": "Filmed by @grubwitmike at Cajun Crack N in Concord."},
  {"by": "blurgotti", "place": "Cajun Crack N", "city": "Concord", "brand": "b_cajuncrackn", "reel": "https://www.instagram.com/reel/DYSjeZFvJq5/", "clip": "creator", "credit": "Filmed by @blurgotti at Cajun Crack N in Concord."},
  {"by": "eatwithsie", "place": "Cajun Crack N", "city": "Concord", "brand": "b_cajuncrackn", "reel": "https://www.instagram.com/reel/DbrAChCBmlg/", "clip": "creator", "credit": "Filmed by @eatwithsie at Cajun Crack N in Concord."},
  {"by": "jantrinanicole", "place": "Cajun Crack N", "city": "Concord", "brand": "b_cajuncrackn", "reel": "https://www.instagram.com/reel/Da6Go3-yTOF/", "clip": "creator", "credit": "Filmed by @jantrinanicole at Cajun Crack N in Concord."},
  {"by": "ronniebanks", "place": "Cajun Crack N", "city": "Concord", "brand": "b_cajuncrackn", "reel": "https://www.instagram.com/reel/DZdf8vkS4mu/", "clip": true, "credit": "Filmed by @ronniebanks at Cajun Crack N in Concord."},
  {"by": "zeyno.ern", "place": "Cajun Crack N", "city": "Concord", "brand": "b_cajuncrackn", "reel": "https://www.instagram.com/reel/DXXRD0CP_Ve/", "clip": "creator", "credit": "Filmed by @zeyno.ern at Cajun Crack N in Concord."},
  {"by": "habibimocha", "place": "Cajun Crack N", "city": "Concord", "brand": "b_cajuncrackn", "reel": "https://www.instagram.com/reel/DVwi4SVEp4f/", "clip": "creator", "credit": "Filmed by @habibimocha at Cajun Crack N in Concord."},
  {"by": "thesnacksensei", "place": "Cajun Crack N", "city": "Concord", "brand": "b_cajuncrackn", "reel": "https://www.instagram.com/reel/DRnnwfkksWa/", "clip": true, "credit": "Filmed by @thesnacksensei at Cajun Crack N in Concord."},
  {"by": "mr.gaoviet", "place": "Gao Viet Kitchen", "city": "San Francisco", "brand": "b_gaovietkitchen", "reel": "https://www.instagram.com/reel/DQKo2NEEipZ/", "clip": "creator", "credit": "Posted by @mr.gaoviet at Gao Viet Kitchen, featuring @msashleyvee and @nikkysnoww. The posting account retains the source credit.", "featuring": ["msashleyvee"]},
  {"by": "mr.gaoviet", "place": "Gao Viet Kitchen", "city": "San Francisco", "brand": "b_gaovietkitchen", "reel": "https://www.instagram.com/reel/DPrJc_ukbxS/", "clip": "creator", "credit": "Posted by @mr.gaoviet at Gao Viet Kitchen, featuring @msashleyvee and @nikkysnoww. The posting account retains the source credit.", "featuring": ["msashleyvee"]},
  {"by": "ashleyveats", "place": "Serious Dumpling", "city": "San Jose", "brand": "b_seriousdumpling", "reel": "https://www.instagram.com/reel/DP6uV55D13g/", "clip": true, "credit": "Filmed by @ashleyveats at Serious Dumpling in San Jose."},
  {"by": "sfbayfood", "place": "Serious Dumpling", "city": "San Jose", "brand": "b_seriousdumpling", "reel": "https://www.instagram.com/reel/DegSz5xCDIV/", "clip": true, "credit": "Filmed by @sfbayfood at Serious Dumpling in San Jose."},
  {"by": "foodandsachi", "place": "Serious Dumpling", "city": "San Jose", "brand": "b_seriousdumpling", "reel": "https://www.instagram.com/reel/DeaVCJ8PUYz/", "clip": true, "credit": "Filmed by @foodandsachi at Serious Dumpling in San Jose."},
  {"by": "orangeginger", "place": "Serious Dumpling", "city": "San Jose", "brand": "b_seriousdumpling", "reel": "https://www.instagram.com/reel/Ddu0yvsNAIJ/", "clip": "creator", "credit": "Filmed by @orangeginger at Serious Dumpling in San Jose."},
  {"by": "feed_happiness_", "place": "Serious Dumpling", "city": "San Jose", "brand": "b_seriousdumpling", "reel": "https://www.instagram.com/reel/DcQLXq-y-RN/", "clip": true, "credit": "Filmed by @feed_happiness_ at Serious Dumpling in San Jose."},
  {"by": "ashleyveats", "place": "Serious Dumpling", "city": "San Jose", "brand": "b_seriousdumpling", "reel": "https://www.instagram.com/reel/DKue7toxsdq/", "clip": "creator", "credit": "Filmed by @ashleyveats at Serious Dumpling in San Jose."},
  {"by": "ashleyveats", "place": "ABSteak San Francisco", "city": "San Francisco", "brand": "b_absteaksanfrancisco", "reel": "https://www.instagram.com/reel/DLqiBYFyNcL/", "clip": true, "credit": "Filmed by @ashleyveats at ABSteak San Francisco in San Francisco."},
  {"by": "andreweatsinsf", "place": "ABSteak San Francisco", "city": "San Francisco", "brand": "b_absteaksanfrancisco", "reel": "https://www.instagram.com/reel/DR0-AbnEYhd/", "clip": true, "credit": "Filmed by @andreweatsinsf at ABSteak San Francisco in San Francisco."},
  {"by": "yourglobalfoodiebff", "place": "ABSteak San Francisco", "city": "San Francisco", "brand": "b_absteaksanfrancisco", "reel": "https://www.instagram.com/reel/DRLb_CLjzyb/", "clip": true, "credit": "Filmed by @yourglobalfoodiebff at ABSteak San Francisco in San Francisco."},
  {"by": "andreweatsinsf", "place": "ABSteak San Francisco", "city": "San Francisco", "brand": "b_absteaksanfrancisco", "reel": "https://www.instagram.com/reel/DA9Z8xhKLKG/", "clip": true, "credit": "Filmed by @andreweatsinsf at ABSteak San Francisco in San Francisco."},
  {"by": "agnespittioni", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DLqUKTvhWwF/", "clip": true, "credit": "Filmed by @agnespittioni at Flats Burgers in San Francisco."},
  {"by": "yourglobalfoodiebff", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DIuj2KzObRo/", "clip": true, "credit": "Filmed by @yourglobalfoodiebff at Flats Burgers in San Francisco."},
  {"by": "taratastessf", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DH1YmF7yVXY/", "clip": "creator", "credit": "Filmed by @taratastessf at Flats Burgers in San Francisco."},
  {"by": "charlikestoeat", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DHpZ4bvOQeV/", "clip": "creator", "credit": "Filmed by @charlikestoeat at Flats Burgers in San Francisco."},
  {"by": "imadoniseats", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DHOr11dyPWA/", "clip": true, "credit": "Filmed by @imadoniseats at Flats Burgers in San Francisco."},
  {"by": "tastewith.rach", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DGj9Mc1x7Wl/", "clip": "creator", "credit": "Filmed by @tastewith.rach at Flats Burgers in San Francisco."},
  {"by": "celineeats", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DGcAU9aPXVR/", "clip": "creator", "credit": "Filmed by @celineeats at Flats Burgers in San Francisco."},
  {"by": "thehungrycurator", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DGOz7fvSViA/", "clip": "creator", "credit": "Filmed by @thehungrycurator at Flats Burgers in San Francisco."},
  {"by": "eatwith_ange", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DGBpC1JyYmG/", "clip": "creator", "credit": "Filmed by @eatwith_ange at Flats Burgers in San Francisco."},
  {"by": "_wheresthefoodat", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DEQ-sOwveS2/", "clip": true, "credit": "Filmed by @_wheresthefoodat at Flats Burgers in San Francisco."},
  {"by": "_whatarethechances_", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DD7UYOvPjfL/", "clip": "creator", "credit": "Filmed by @_whatarethechances_ at Flats Burgers in San Francisco."},
  {"by": "maddyeats.sfbay", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DfTf65DB3E-/", "clip": "creator", "credit": "Filmed by @maddyeats.sfbay at Flats Burgers in San Francisco."},
  {"by": "orangeginger", "place": "Wooga Korean BBQ", "city": "Cupertino", "brand": "b_woogakoreanbbq", "reel": "https://www.instagram.com/reel/DfajuVqPPwz/", "clip": "creator", "credit": "Filmed by @orangeginger at Wooga Korean BBQ in Cupertino."},
  {"by": "goyuliiago", "place": "Oink & Oscar", "city": "San Francisco", "brand": "b_oinkoscar", "reel": "https://www.instagram.com/reel/Dc4s0cuQVen/", "clip": true, "credit": "Filmed by @goyuliiago at Oink & Oscar in San Francisco."},
  {"by": "soysupli", "place": "Oink & Oscar", "city": "San Francisco", "brand": "b_oinkoscar", "reel": "https://www.instagram.com/reel/DdCQPY-siua/", "clip": true, "credit": "Filmed by @soysupli at Oink & Oscar in San Francisco."},
  {"by": "charlize_tse", "place": "Kan Kiin", "city": "Daly City", "brand": "b_kankiin", "reel": "https://www.instagram.com/reel/Dfar3N3vTHy/", "clip": true, "credit": "Filmed by @charlize_tse; posted by @kan_kiin as a restaurant collaboration."},
  {"by": "chaudownfood", "place": "Kan Kiin", "city": "Daly City", "brand": "b_kankiin", "reel": "https://www.instagram.com/reel/DfBMdwmJuwa/", "clip": true, "credit": "Filmed by @chaudownfood at Kan Kiin in Daly City."},
  {"by": "phoebe8food", "place": "Kan Kiin", "city": "Daly City", "brand": "b_kankiin", "reel": "https://www.instagram.com/reel/DeNoQSSNzu8/", "clip": true, "credit": "Filmed by @phoebe8food at Kan Kiin in Daly City."},
  {"by": "festusfeasts", "place": "Sweet Maple", "city": "Bay Area", "brand": "b_sweetmaplesanfrancisco", "reel": "https://www.instagram.com/reel/DO18vuKEpwq/", "clip": true, "credit": "Sweet Maple review by @festusfeasts with Monique Billings. The caption does not identify the branch; linked to the chain’s San Francisco page."},
  {"by": "thesnobbiefoodie", "place": "Sweet Maple", "city": "Walnut Creek", "brand": "b_sweetmaplewalnutcreek", "reel": "https://www.instagram.com/reel/DHjDsXfpm3C/", "clip": true, "credit": "Filmed by @thesnobbiefoodie at Sweet Maple in Walnut Creek."},

  // Batch 105.
  {"by": "summer.ishungry", "place": "Paku", "city": "San Francisco", "brand": "b_pakusf", "reel": "https://www.instagram.com/reel/DfWHrVUSpFn/", "clip": true, "credit": "Posted by @summer.ishungry at Paku, San Francisco."},
  {"by": "oliviiacai", "place": "Nono’s Doughnuts & Cafe", "city": "Berkeley", "brand": "b_nonosdoughnutsberkeley", "reel": "https://www.instagram.com/reel/DfThSHUtrVK/", "clip": true, "credit": "Posted by @oliviiacai at Nono’s Doughnuts & Cafe, Berkeley."},
  {"by": "kevinberkeleyfoodreviews", "place": "Nono’s Doughnuts & Cafe", "city": "Berkeley", "brand": "b_nonosdoughnutsberkeley", "reel": "https://www.instagram.com/reel/DfN0cv3hA1C/", "clip": true, "credit": "Posted by @kevinberkeleyfoodreviews at Nono’s Doughnuts & Cafe, Berkeley."},
  {"by": "thekhaysie", "place": "Nono’s Doughnuts & Cafe", "city": "Berkeley", "brand": "b_nonosdoughnutsberkeley", "reel": "https://www.instagram.com/reel/Dfadd8FP4oT/", "clip": true, "credit": "Posted by @thekhaysie at Nono’s Doughnuts & Cafe, Berkeley."},
  {"by": "booziebrunch", "place": "Lucuma Kitchen & Bar", "city": "Oakland", "brand": "b_lucumakitchenoakland", "reel": "https://www.instagram.com/reel/DfAkb2XvzKn/", "clip": true, "credit": "Posted by @booziebrunch at Lucuma Kitchen & Bar, Oakland."},
  {"by": "rollingwithdeneats", "place": "MT Music BBQ & Bar", "city": "Richmond", "brand": "b_mtmusicrichmond", "reel": "https://www.instagram.com/reel/Dfdai5EPSq4/", "clip": true, "credit": "Posted by @rollingwithdeneats at MT Music BBQ & Bar, Richmond."},
  {"by": "habibimocha", "place": "MT Music BBQ & Bar", "city": "Richmond", "brand": "b_mtmusicrichmond", "reel": "https://www.instagram.com/reel/DfaOWE2OSUf/", "clip": true, "credit": "Posted by @habibimocha at MT Music BBQ & Bar, Richmond."},
  {"by": "thekhaysie", "place": "MT Music BBQ & Bar", "city": "Richmond", "brand": "b_mtmusicrichmond", "reel": "https://www.instagram.com/reel/DfQjK8pCKBQ/", "clip": true, "credit": "Posted by @thekhaysie at MT Music BBQ & Bar, Richmond."},
  {"by": "wthellydanyelly", "place": "MT Music BBQ & Bar", "city": "Richmond", "brand": "b_mtmusicrichmond", "reel": "https://www.instagram.com/reel/DecEKVBt1Kg/", "clip": true, "credit": "Posted by @wthellydanyelly at MT Music BBQ & Bar, Richmond."},
  {"by": "lisaaaaletseat", "place": "NōKA Ramen & Bar", "city": "Oakland", "brand": "b_nokaramen", "reel": "https://www.instagram.com/reel/Dfcqyhzxh_9/", "clip": true, "credit": "Filmed by @lisaaaaletseat at NōKA Ramen & Bar in Oakland."},

  {"by": "martiebautista", "place": "Ace King BBQ", "city": "Newark", "brand": "b_acekingbbq", "reel": "https://www.instagram.com/reel/DfYiyfCxYxs/", "clip": "creator", "credit": "Filmed by @martiebautista at Ace King BBQ in Newark. Plays on the creator page and Watch; the business retains its four existing films."},
  // Batch 106.
  {"by": "eatwithbooboo", "place": "Plaza Cafe", "city": "Pleasant Hill", "brand": "b_plazacafepleasanthill", "reel": "https://www.instagram.com/reel/Dfd9SqQA7Ew/", "clip": true, "credit": "Filmed by @eatwithbooboo at Plaza Cafe, Pleasant Hill. Additional films play on Foodies and Watch when the four-film business limit is reached."},
  {"by": "victoria.pham17", "place": "Hansang Tofu", "city": "Milpitas", "brand": "b_hansangtofumilpitas", "reel": "https://www.instagram.com/reel/DfQeYDFsj3C/", "clip": true, "credit": "Filmed by @victoria.pham17 at Hansang Tofu, Milpitas. Additional films play on Foodies and Watch when the four-film business limit is reached."},
  {"by": "hallojessa", "place": "Hansang Tofu", "city": "Milpitas", "brand": "b_hansangtofumilpitas", "reel": "https://www.instagram.com/reel/Dfd2oEICJjj/", "clip": true, "credit": "Filmed by @hallojessa at Hansang Tofu, Milpitas. Additional films play on Foodies and Watch when the four-film business limit is reached."},
  {"by": "eatswithfoodie", "place": "Hansang Tofu", "city": "Milpitas", "brand": "b_hansangtofumilpitas", "reel": "https://www.instagram.com/reel/DfFGNKqMsKM/", "clip": true, "credit": "Filmed by @eatswithfoodie at Hansang Tofu, Milpitas. Additional films play on Foodies and Watch when the four-film business limit is reached."},
  {"by": "badies.af", "place": "Hansang Tofu", "city": "Milpitas", "brand": "b_hansangtofumilpitas", "reel": "https://www.instagram.com/reel/DdjXNbjpXSI/", "clip": "creator", "credit": "Filmed by @badies.af at Hansang Tofu, Milpitas. Additional films play on Foodies and Watch when the four-film business limit is reached."},
  {"by": "drooling.bae", "place": "Hansang Tofu", "city": "Milpitas", "brand": "b_hansangtofumilpitas", "reel": "https://www.instagram.com/reel/DdIG4FdOr4J/", "clip": "creator", "credit": "Filmed by @drooling.bae at Hansang Tofu, Milpitas. Additional films play on Foodies and Watch when the four-film business limit is reached."},
  {"by": "sjfoodgram", "place": "Hansang Tofu", "city": "Milpitas", "brand": "b_hansangtofumilpitas", "reel": "https://www.instagram.com/reel/DbW5HvnpD40/", "clip": "creator", "credit": "Filmed by @sjfoodgram at Hansang Tofu, Milpitas. Additional films play on Foodies and Watch when the four-film business limit is reached."},
  {"by": "tiensmunchies", "place": "Hansang Tofu", "city": "Milpitas", "brand": "b_hansangtofumilpitas", "reel": "https://www.instagram.com/reel/DbTwCR9ytgb/", "clip": "creator", "credit": "Filmed by @tiensmunchies at Hansang Tofu, Milpitas. Additional films play on Foodies and Watch when the four-film business limit is reached."},
  {"by": "alexisbaybe_", "place": "Waterfall Cevicheria", "city": "San Francisco", "brand": "b_waterfallcevicheriasf", "reel": "https://www.instagram.com/reel/DcrPe2GPTLD/", "clip": true, "credit": "Filmed by @alexisbaybe_ at Waterfall Cevicheria, San Francisco. Additional films play on Foodies and Watch when the four-film business limit is reached."},
  {"by": "bayarea_fooddreamz", "place": "Waterfall Cevicheria", "city": "San Francisco", "brand": "b_waterfallcevicheriasf", "reel": "https://www.instagram.com/reel/DWAFpcvknyy/", "clip": true, "credit": "Filmed by @bayarea_fooddreamz at Waterfall Cevicheria, San Francisco. Additional films play on Foodies and Watch when the four-film business limit is reached."},
  {"by": "dyannaluna", "place": "Waterfall Cevicheria", "city": "San Francisco", "brand": "b_waterfallcevicheriasf", "reel": "https://www.instagram.com/reel/DR4wxEhkVYG/", "clip": true, "credit": "Filmed by @dyannaluna at Waterfall Cevicheria, San Francisco. Additional films play on Foodies and Watch when the four-film business limit is reached."},

  // Batch 107.
  {"by": "wthellydanyelly", "place": "Siam Orchid Traditional Thai Massage", "city": "Walnut Creek", "brand": "b_siamorchidwalnutcreek", "reel": "https://www.instagram.com/reel/DfcwBigtSfW/", "clip": true, "credit": "Filmed by @wthellydanyelly at Siam Orchid Traditional Thai Massage."},
  {"by": "foodieberrie", "place": "Siam Orchid Traditional Thai Massage", "city": "Walnut Creek", "brand": "b_siamorchidwalnutcreek", "reel": "https://www.instagram.com/reel/DfQfEJJRGfP/", "clip": true, "credit": "Filmed by @foodieberrie at Siam Orchid Traditional Thai Massage."},
  {"by": "sapphiesofire", "place": "Siam Orchid Traditional Thai Massage", "city": "Walnut Creek", "brand": "b_siamorchidwalnutcreek", "reel": "https://www.instagram.com/reel/De5QhWbv8_J/", "clip": true, "credit": "Filmed by @sapphiesofire at Siam Orchid Traditional Thai Massage."},
  {"by": "kelmeleats", "place": "Siam Orchid Traditional Thai Massage", "city": "San Francisco", "brand": "b_siamorchidsfpolk", "reel": "https://www.instagram.com/reel/DfTK4BCRRxJ/", "clip": true, "credit": "Filmed by @kelmeleats at Siam Orchid Traditional Thai Massage. The caption identifies San Francisco, without specifying Polk or Taylor."},
  {"by": "sapphiesofire", "place": "Broderick Roadhouse", "city": "Walnut Creek", "brand": "b_broderickwalnutcreek", "reel": "https://www.instagram.com/reel/DfM8lGkhq-7/", "clip": true, "credit": "Filmed by @sapphiesofire at Broderick Roadhouse."},
  {"by": "grubwitmike", "place": "The Meat Wagon", "city": "Bay Area", "brand": "b_themeatwagon", "reel": "https://www.instagram.com/reel/Dec90xTRGYi/", "clip": true, "credit": "Filmed by @grubwitmike at The Meat Wagon."},
  {"by": "kimmmpossxble", "place": "Creole Caviar", "city": "Oakland truck stop", "brand": "b_creolecaviar", "reel": "https://www.instagram.com/reel/DeAt3ADpMbA/", "clip": true, "credit": "Filmed by @kimmmpossxble at Creole Caviar. The caption identifies an Oakland truck stop; check the operator’s current schedule."},
  {"by": "courtneylyneaa", "place": "The Hangout", "city": "Walnut Creek", "brand": "b_thehangoutbreakfast", "reel": "https://www.instagram.com/reel/DfcqwQROrup/", "clip": true, "credit": "Filmed by @courtneylyneaa at The Hangout."},
  {"by": "staycation.sfbayarea", "place": "The Hangout", "city": "Walnut Creek / Pleasant Hill", "brand": "b_thehangoutbreakfast", "reel": "https://www.instagram.com/reel/DXSlC_YEk-5/", "clip": true, "credit": "Filmed by @staycation.sfbayarea at The Hangout. The caption mentions both Hangout branches; filming location is not specified. Linked to the chain’s Walnut Creek page."},
  {"by": "swooningspoon", "place": "The Hangout", "city": "Walnut Creek", "brand": "b_thehangoutbreakfast", "reel": "https://www.instagram.com/reel/DNR8AT0RYCp/", "clip": "creator", "credit": "Filmed by @swooningspoon at The Hangout."},
  {"by": "dchangshangry", "place": "The Hangout", "city": "Walnut Creek / Pleasant Hill", "brand": "b_thehangoutbreakfast", "reel": "https://www.instagram.com/reel/DMuMbrJu5zl/", "clip": "creator", "credit": "Filmed by @dchangshangry at The Hangout. The caption mentions both Hangout branches; filming location is not specified. Linked to the chain’s Walnut Creek page."},
  {"by": "food_adventures21", "place": "The Hangout", "city": "Pleasant Hill", "brand": "b_thehangoutpleasanthill", "reel": "https://www.instagram.com/reel/DblXox7pT_f/", "clip": true, "credit": "Filmed by @food_adventures21 at The Hangout."},
  {"by": "bayarea_fooddreamz", "place": "The Hangout", "city": "Pleasant Hill", "brand": "b_thehangoutpleasanthill", "reel": "https://www.instagram.com/reel/DOwnJO3Ep39/", "clip": true, "credit": "Filmed by @bayarea_fooddreamz at The Hangout."},
  {"by": "hungere.for.diy", "place": "Wooga Korean BBQ", "city": "Cupertino", "brand": "b_woogakoreanbbq", "reel": "https://www.instagram.com/reel/DffBOm6psGI/", "clip": "creator", "credit": "Filmed by @hungere.for.diy at Wooga Korean BBQ."},
  {"by": "thesnobbiefoodie", "place": "Wooga Korean BBQ", "city": "Cupertino", "brand": "b_woogakoreanbbq", "reel": "https://www.instagram.com/reel/DfDkZhMJksf/", "clip": "creator", "credit": "Filmed by @thesnobbiefoodie at Wooga Korean BBQ."},
  {"by": "hangrypotato", "place": "Wooga Korean BBQ", "city": "Cupertino", "brand": "b_woogakoreanbbq", "reel": "https://www.instagram.com/reel/De-yovMgl_v/", "clip": "creator", "credit": "Filmed by @hangrypotato at Wooga Korean BBQ."},
  {"by": "baygirlseat", "place": "Q-Pot Korean BBQ & Hot Pot", "city": "San Jose", "brand": "b_qpotsanjose", "reel": "https://www.instagram.com/reel/DbrvXU2oqKZ/", "clip": "creator", "credit": "Filmed by @baygirlseat at Q-Pot Korean BBQ & Hot Pot."},
  {"by": "foodieberrie", "place": "Q-Pot Korean BBQ & Hot Pot", "city": "San Jose", "brand": "b_qpotsanjose", "reel": "https://www.instagram.com/reel/Danp0G2xKH-/", "clip": "creator", "credit": "Filmed by @foodieberrie at Q-Pot Korean BBQ & Hot Pot."},
  {"by": "zeyno.ern", "place": "Q-Pot Korean BBQ & Hot Pot", "city": "San Jose", "brand": "b_qpotsanjose", "reel": "https://www.instagram.com/reel/DZVqd_3yNyq/", "clip": "creator", "credit": "Filmed by @zeyno.ern at Q-Pot Korean BBQ & Hot Pot. Its caption says KPot, but the opening storefront sign clearly identifies Q-Pot."},
  {"by": "vvveats", "place": "Q-Pot Korean BBQ & Hot Pot", "city": "San Jose", "brand": "b_qpotsanjose", "reel": "https://www.instagram.com/reel/DYqeGaKuUwY/", "clip": "creator", "credit": "Filmed by @vvveats at Q-Pot Korean BBQ & Hot Pot."},
  {"by": "_whatarethechances_", "place": "Q-Pot Korean BBQ & Hot Pot", "city": "San Jose", "brand": "b_qpotsanjose", "reel": "https://www.instagram.com/reel/DcK_1GvIcxg/", "clip": "creator", "credit": "Filmed by @_whatarethechances_ at Q-Pot Korean BBQ & Hot Pot."},
  {"by": "cestalmoco", "place": "Korean BBQ", "city": "Bay Area", "reel": "https://www.instagram.com/reel/DYDXEWPyOxY/", "clip": true, "credit": "Filmed by @cestalmoco at Korean BBQ. The caption does not identify the restaurant, so no business-page association is invented."},
  {"by": "lifebyvivien", "place": "Little Sheep", "city": "Newark", "brand": "b_littlesheepnewark", "reel": "https://www.instagram.com/reel/De-CONYSkUA/", "clip": true, "credit": "Filmed by @lifebyvivien at Little Sheep."},

  // Glenn, Nov 8: Foodie / Newbie; four business films retained, additional review on creator and Watch.
  {"by": "el.kattt", "place": "Brunch & Bloom", "city": "Brentwood", "brand": "b_brunchandbloom", "reel": "https://www.instagram.com/reel/Da2-j8eqwor/", "clip": "creator", "credit": "Filmed by @el.kattt at Brunch & Bloom, Brentwood."},
  // Batch 108 — Glenn, November 8 afternoon. Repost accounts retain their posting credit.
  {"by": "almightyalondra", "place": "Scoop N Chill", "city": "Berkeley", "brand": "b_scoopnchill", "reel": "https://www.instagram.com/reel/DfakL3GvOwL/", "clip": true, "credit": "Review by @almightyalondra at Scoop N Chill, Berkeley. Posted by @scoopnchillberkeley."},
  {"by": "lovemissfit", "place": "Scoop N Chill", "city": "Berkeley", "brand": "b_scoopnchill", "reel": "https://www.instagram.com/reel/DdLPY1UOL7T/", "clip": true, "credit": "Review by @lovemissfit at Scoop N Chill, Berkeley."},
  {"by": "bayareafoodz", "place": "Scoop N Chill", "city": "Berkeley", "brand": "b_scoopnchill", "reel": "https://www.instagram.com/reel/DcM5vOUM5Uo/", "clip": true, "credit": "Review by @bayareafoodz at Scoop N Chill, Berkeley. Posted by @scoopnchillberkeley."},

  {"by": "sisicooksandeats", "place": "Scoop N Chill", "city": "Berkeley", "brand": "b_scoopnchill", "reel": "https://www.instagram.com/reel/DbKVDKcyf-l/", "clip": "creator", "credit": "Review by @sisicooksandeats at Scoop N Chill, Berkeley."},
  // Batch 109 — Glenn tags: IZZY Newbie; awesomejuliee Mediocre; keyanajoooon Heavy Hitter.
  {"by": "thesnacksensei", "place": "The Baked Bear", "city": "San Francisco", "brand": "b_thebakedbear", "reel": "https://www.instagram.com/reel/DJapgu5pCj9/", "clip": true, "credit": "Review by @thesnacksensei at The Baked Bear, Chase Center, 680 Terry A Francois Blvd, San Francisco. This is another branch of the Columbus Avenue business shown here."},
  {"by": "unwntedtv", "place": "The Baked Bear", "city": "San Francisco", "brand": "b_thebakedbear", "reel": "https://www.instagram.com/reel/DT_rN8lk6XZ/", "clip": true, "credit": "Review by @unwntedtv at The Baked Bear in San Francisco. The caption does not identify a branch."},
  {"by": "festusfeasts", "place": "Arsicault Bakery", "city": "San Francisco", "brand": "b_arsicaultbakery", "reel": "https://www.instagram.com/reel/DQnL-OOEp7Y/", "clip": true, "credit": "Review by @festusfeasts at Arsicault Bakery, Mission Bay. This is another branch of the Civic Center business shown here."},
  {"by": "awesomejuliee", "place": "Arsicault Bakery", "city": "San Francisco", "brand": "b_arsicaultbakery", "reel": "https://www.instagram.com/reel/DV_hublk6ZA/", "clip": true, "credit": "Review by @awesomejuliee of Arsicault Bakery in San Francisco; branch unspecified in the caption."},
  {"by": "keyanajoooon", "place": "Arsicault Bakery", "city": "San Francisco", "brand": "b_arsicaultbakery", "reel": "https://www.instagram.com/reel/DTOxk2aj3HE/", "clip": true, "credit": "Review by @keyanajoooon of Arsicault Bakery in San Francisco; branch unspecified in the caption."},
  {"by": "charlikestoeat", "place": "Arsicault Bakery", "city": "San Francisco", "brand": "b_arsicaultbakery", "reel": "https://www.instagram.com/reel/DTJ7UZ4Fz_4/", "clip": "creator", "credit": "@charlikestoeat discusses Arsicault croissants while dining at Atelier Crenn. The footage is not filmed at Arsicault, and no Michelin status is claimed for the bakery."},
  {"by": "eatswithkath", "place": "Arsicault Bakery", "city": "San Francisco", "brand": "b_arsicaultbakery", "reel": "https://www.instagram.com/reel/DRi4rO9EXOT/", "clip": "creator", "credit": "Review by @eatswithkath of Arsicault Bakery, Mission Bay. This is another branch of the Civic Center business shown here."},
  {"by": "charlikestoeat", "place": "Arsicault Bakery", "city": "San Francisco", "brand": "b_arsicaultbakery", "reel": "https://www.instagram.com/reel/DN9ZjY0AWdD/", "clip": "creator", "credit": "Cookie comparison by @charlikestoeat featuring Arsicault, b.patisserie and Spruce. The excerpt focuses on Arsicault; the complete original compares all three. No branch is specified."},

  // Batch 110 — Glenn, November 8, 5:13 p.m.: Foodie / Newbie; creator discloses a gifted collaboration.
  {"by": "bvddiebri", "place": "Simplycake Bakery", "city": "San Mateo", "brand": "b_simplycakebakery", "reel": "https://www.instagram.com/reel/Dffgm_FBlGk/", "clip": "creator", "credit": "Simplycake Bakery review by @bvddiebri in San Mateo. Gifted collaboration, as disclosed by the creator."},

  // Batch 111 — Tuck Heavy Hitter; Nikkie Mediocre. Tags are provenance, not public ratings.
  {"by": "jadedancelrealtor", "place": "One House Bakery", "city": "Benicia", "brand": "b_onehousebakery", "reel": "https://www.instagram.com/reel/De-1MuLPAkj/", "clip": true, "credit": "Review by @jadedancelrealtor at One House Bakery, Benicia."},
  {"by": "_whatarethechances_", "place": "Ace King BBQ", "city": "Newark", "brand": "b_acekingbbq", "reel": "https://www.instagram.com/reel/DfgdxkVoRv1/", "clip": "creator", "credit": "Review by @_whatarethechances_ at Ace King BBQ, 6062 Mowry Ave, Newark."},
  {"by": "booziebrunch", "place": "Fowl + Fare", "city": "Alameda", "brand": "b_fowlfare", "reel": "https://www.instagram.com/reel/DSS1u6GEky-/", "clip": true, "credit": "Review by @booziebrunch at Fowl + Fare, Alameda."},
  {"by": "macmadame", "place": "Fowl + Fare", "city": "Alameda", "brand": "b_fowlfare", "reel": "https://www.instagram.com/reel/DM_J2O1BnWX/", "clip": true, "credit": "Review by @macmadame at Fowl + Fare, 2534 Santa Clara Ave, Alameda."},
  {"by": "takeoutwithtuck", "place": "Fowl + Fare", "city": "Alameda", "brand": "b_fowlfare", "reel": "https://www.instagram.com/reel/DMEaPGGvGip/", "clip": true, "credit": "Review by @takeoutwithtuck at Fowl + Fare, Alameda."},
  {"by": "festusfeasts", "place": "Almond and Oak", "city": "Oakland", "brand": "b_almondandoak", "reel": "https://www.instagram.com/reel/DIxvek5x_6v/", "clip": true, "credit": "Lunch review by @festusfeasts at Almond and Oak, Oakland. The creator’s own award is not a BEASTY rating."},
  {"by": "monica.s.daniels", "place": "Penelope’s Coffee & Tea", "city": "Berkeley", "brand": "b_penelopescoffeeberkeley", "reel": "https://www.instagram.com/reel/Dffu4OFBNQT/", "clip": true, "credit": "Review by @monica.s.daniels. The film clearly shows Penelope’s signage; its caption identifies Berkeley."},
  {"by": "dchangshangry", "place": "Penelope’s Coffee & Tea", "city": "Berkeley", "brand": "b_penelopescoffeeberkeley", "reel": "https://www.instagram.com/reel/Ddx0eL-zdif/", "clip": true, "credit": "Review by @dchangshangry at Penelope’s Coffee & Tea, downtown Berkeley."},
  {"by": "echen_eats", "place": "Penelope’s Coffee & Tea", "city": "Berkeley", "brand": "b_penelopescoffeeberkeley", "reel": "https://www.instagram.com/reel/DdfWyljp_mr/", "clip": true, "credit": "Review by @echen_eats at Penelope’s Coffee & Tea, Berkeley. Hosted visit / invitation disclosed by the creator; filmed with help from @heykaytea."},
  {"by": "iamnikkieg", "place": "Penelope’s Coffee & Tea", "city": "Berkeley", "brand": "b_penelopescoffeeberkeley", "reel": "https://www.instagram.com/reel/Db14_F6PJZP/", "clip": true, "credit": "Review by @iamnikkieg at Penelope’s Coffee & Tea, 2255 Shattuck Ave, Berkeley."},
  {"by": "rose_buds", "place": "Penelope’s Coffee & Tea", "city": "Berkeley", "brand": "b_penelopescoffeeberkeley", "reel": "https://www.instagram.com/reel/DaW7vLHJbnZ/", "clip": "creator", "credit": "Review by @rose_buds at Penelope’s Coffee & Tea, Berkeley."},
  {"by": "dchangshangry", "place": "Chronic Tacos", "city": "Danville", "brand": "b_chronictacosdanville", "reel": "https://www.instagram.com/reel/DfgvwLyzAx_/", "clip": true, "credit": "Review by @dchangshangry at Chronic Tacos, Danville. The dated Taco Tuesday promotion is not presented as a current offer."},

  // Batch 111, late-morning continuation.
  {"by": "yourglobalfoodiebff", "place": "Bibim Grill", "city": "Dublin", "brand": "b_bibimgrill", "reel": "https://www.instagram.com/reel/DfWBEPoRC4F/", "clip": "creator", "credit": "Review by @yourglobalfoodiebff at Bibim Grill, 3742 Fallon Rd, Dublin. A creator review requested as Watch; it is not an owner film."},
  {"by": "amandabushman", "place": "Meadowlark Dairy", "city": "Pleasanton", "brand": "b_meadowlarkdairy", "reel": "https://www.instagram.com/reel/Dc1INSaMC1m/", "clip": true, "credit": "Review by @amandabushman at Meadowlark Dairy. The footage names Meadowlark Dairy and shows its Railroad Avenue storefront in Pleasanton."},

  // Batch 112 — branch-specific reviews, recipes, and explicit other-branch credits.
  {"by": "grubwitmike", "place": "Surf-and-turf recipe — New England Lobster ingredients", "city": "Burlingame", "brand": "b_newenglandlobster", "reel": "https://www.instagram.com/reel/DKVo8ELToeo/", "clip": true, "credit": "Home recipe by @grubwitmike using New England Lobster claw meat and rib-eye from The Butcher Shop by Niku. Home-cooked surf-and-turf sandwich, not a restaurant menu dish."},
  {"by": "justmostie", "place": "Brunch & Bloom", "city": "Brentwood", "brand": "b_brunchandbloom", "reel": "https://www.instagram.com/reel/Dfi9V_OTZH4/", "clip": "creator", "credit": "Review by @justmostie at Brunch & Bloom, Brentwood."},
  {"by": "hungere.for.diy", "place": "Ones Cafe & Bakery", "city": "Alameda", "brand": "b_onescafealameda", "reel": "https://www.instagram.com/reel/DbBFjWzhpja/", "clip": true, "credit": "Review / coverage by @hungere.for.diy. Visit to ones cafe alameda."},
  {"by": "cookwithhenny", "place": "Ones Cafe & Bakery", "city": "Alameda", "brand": "b_onescafealameda", "reel": "https://www.instagram.com/reel/DbHPuqiPoIm/", "clip": true, "credit": "Review / coverage by @cookwithhenny. Alameda visit, as identified in the caption opening and the submitted branch clarification. The caption footer instead names Castro Valley. Hosted visit disclosed by the creator."},
  {"by": "grubwitmike", "place": "Ones Cafe & Bakery", "city": "Castro Valley", "brand": "b_onescafebakery", "reel": "https://www.instagram.com/reel/DN6yMSWgU_G/", "clip": true, "credit": "Review / coverage by @grubwitmike. Castro Valley visit at 3483 Castro Valley Blvd; kept separate from the new Alameda location."},
  {"by": "bayarea.foodie.adventures", "place": "Ones Cafe & Bakery", "city": "Alameda", "brand": "b_onescafealameda", "reel": "https://www.instagram.com/reel/DdnQiFSp-IL/", "clip": true, "credit": "Review / coverage by @bayarea.foodie.adventures. Alameda visit. The dated buy-five-get-one promotion is not a current offer."},
  {"by": "thealamedapulse", "place": "Ones Cafe & Bakery", "city": "Alameda", "brand": "b_onescafealameda", "reel": "https://www.instagram.com/reel/DaMR1f3Jya4/", "clip": true, "credit": "Review / coverage by @thealamedapulse. Community coverage of the Alameda opening, posted June 30, 2026. Archival opening announcement, not an upcoming event."},
  {"by": "limitlessfood", "place": "Stan’s Donut Shop", "city": "Santa Clara", "brand": "b_stansdonutshop", "reel": "https://www.instagram.com/reel/DdF3CFGu9Jd/", "clip": true, "credit": "Review / coverage by @limitlessfood. Visit to stans donut shop."},
  {"by": "bayarealumpia", "place": "Stan’s Donut Shop", "city": "Santa Clara", "brand": "b_stansdonutshop", "reel": "https://www.instagram.com/reel/DbpUy5Ct2Vi/", "clip": true, "credit": "Review / coverage by @bayarealumpia. The film shows Stan’s Donut Shop signage in Santa Clara."},
  {"by": "eighty6ix_", "place": "Stan’s Donut Shop", "city": "Santa Clara", "brand": "b_stansdonutshop", "reel": "https://www.instagram.com/reel/DZNtHMKP_4H/", "clip": true, "credit": "Review / coverage by @eighty6ix_. Stan’s Donut Shop visit in National Donut Day coverage from June 5, 2026. Other chains’ dated offers are not current Stan’s offers."},
  {"by": "iamnikkieg", "place": "Fork It Pasta To Go", "city": "San Mateo", "brand": "b_forkitpasta", "reel": "https://www.instagram.com/reel/DfjGqJwPDnm/", "clip": true, "credit": "Review / coverage by @iamnikkieg. Visit to fork it pasta."},
  {"by": "yaymeegoround", "place": "Fork It Pasta To Go", "city": "San Mateo", "brand": "b_forkitpasta", "reel": "https://www.instagram.com/reel/DffPiq8BxHu/", "clip": true, "credit": "Review / coverage by @yaymeegoround. Visit to fork it pasta."},
  {"by": "foodieclubsf", "place": "Fork It Pasta To Go", "city": "San Mateo", "brand": "b_forkitpasta", "reel": "https://www.instagram.com/reel/DfiJQkAPslq/", "clip": true, "credit": "Review / coverage by @foodieclubsf. Visit to fork it pasta."},
  {"by": "nomwithelaine", "place": "Fork It Pasta To Go", "city": "San Mateo", "brand": "b_forkitpasta", "reel": "https://www.instagram.com/reel/DfiJkqxPVKz/", "clip": "creator", "credit": "Review / coverage by @nomwithelaine. Visit to fork it pasta."},
  {"by": "chefemaristevens", "place": "Crab-roll recipe — New England Lobster ingredients", "city": "Burlingame", "brand": "b_newenglandlobster", "reel": "https://www.instagram.com/reel/Da28nlxRG0M/", "clip": "creator", "credit": "Review / coverage by @chefemaristevens. Home recipe for a hot-honey butter crab roll using New England Lobster seafood. This is supplier context, not a restaurant menu dish or on-site visit."},
  {"by": "forkandscore", "place": "New England Lobster Market & Eatery", "city": "Burlingame", "brand": "b_newenglandlobster", "reel": "https://www.instagram.com/reel/DTqL0Cljd4F/", "clip": true, "credit": "Review / coverage by @forkandscore. Visit to new england lobster."},
  {"by": "hungere.for.diy", "place": "New England Lobster Market & Eatery", "city": "Burlingame", "brand": "b_newenglandlobster", "reel": "https://www.instagram.com/reel/DQ-CZNRERx0/", "clip": true, "credit": "Review by @hungere.for.diy at New England Lobster in Burlingame. The creator thanks the business for the meal."},
  {"by": "edeatstheworld", "place": "New England Lobster Market & Eatery", "city": "Burlingame", "brand": "b_newenglandlobster", "reel": "https://www.instagram.com/reel/DPt4qsJDz6o/", "clip": "creator", "credit": "Review / coverage by @edeatstheworld. Visit to new england lobster."},
  {"by": "sophie_eats_world", "place": "New England Lobster Market & Eatery", "city": "Burlingame", "brand": "b_newenglandlobster", "reel": "https://www.instagram.com/reel/DL5aeKuPXb7/", "clip": "creator", "credit": "Review / coverage by @sophie_eats_world. Visit to new england lobster."},
  {"by": "biteswithnatalia", "place": "East Bay Buffet", "city": "Dublin", "brand": "b_eastbaybuffet", "reel": "https://www.instagram.com/reel/DfiPeP7P_el/", "clip": true, "credit": "Review / coverage by @biteswithnatalia. Visit to east bay buffet."},
  {"by": "phoebe8food", "place": "Popbar", "city": "Berkeley", "brand": "b_popbarberkeley", "reel": "https://www.instagram.com/reel/DeFXxJmyKon/", "clip": true, "credit": "Review / coverage by @phoebe8food. Visit to popbar berkeley."},
  {"by": "eatswithglory", "place": "Popbar", "city": "Berkeley", "brand": "b_popbarberkeley", "reel": "https://www.instagram.com/reel/DbUINJ3ooPA/", "clip": true, "credit": "Review / coverage by @eatswithglory. Visit to popbar berkeley."},
  {"by": "lifestylebyangiee", "place": "Popbar", "city": "Berkeley", "brand": "b_popbarberkeley", "reel": "https://www.instagram.com/reel/DcUjFT1vSqU/", "clip": true, "credit": "Review / coverage by @lifestylebyangiee. Berkeley visit. The dated back-to-school Snackpass promotion is not presented as current."},
  {"by": "hungryhugh", "place": "Popbar — Anaheim Packing District", "city": "Anaheim", "brand": "b_popbarberkeley", "reel": "https://www.instagram.com/reel/CDfTEtRJTjy/", "clip": "creator", "credit": "Review / coverage by @hungryhugh. Popbar at Anaheim Packing District, posted August 5, 2020. Archival footage of another branch, not the Berkeley shop."},
  {"by": "realphdfoodie", "place": "Hinata Sushi Kitchen", "city": "Hayward", "brand": "b_hinatasushikitchen", "reel": "https://www.instagram.com/reel/DKLSD9myqri/", "clip": true, "credit": "Review / coverage by @realphdfoodie. Hayward visit posted May 27, 2025. The price quoted in the film is historical, not a current restaurant price."},
  {"by": "agnespittioni", "place": "Hinata Sushi Kitchen", "city": "Hayward", "brand": "b_hinatasushikitchen", "reel": "https://www.instagram.com/reel/DdfCvmqyCdn/", "clip": true, "credit": "Review / coverage by @agnespittioni. Visit to hinata sushi kitchen."},
  {"by": "eatswithvinni", "place": "Hinata Sushi Kitchen", "city": "Hayward", "brand": "b_hinatasushikitchen", "reel": "https://www.instagram.com/reel/DfitSXWIGrD/", "clip": true, "credit": "Review / coverage by @eatswithvinni. Visit to hinata sushi kitchen."},
  {"by": "yourglobalfoodiebff", "place": "Mikiya Wagyu Shabu House", "city": "San Mateo", "brand": "b_mikiyasanmateo", "reel": "https://www.instagram.com/reel/DNwcoap5Mye/", "clip": true, "credit": "Review by @yourglobalfoodiebff at Mikiya, 68 Hillsdale Shopping Center, San Mateo."},
  {"by": "baeareafo0die", "place": "Mikiya Wagyu Shabu House", "city": "Santa Clara", "brand": "b_mikiyasantaclara", "reel": "https://www.instagram.com/reel/DYM4sl1ROTc/", "clip": true, "credit": "Review / coverage by @baeareafo0die. Santa Clara visit; invitation disclosed by the creator. Dated tier promotions are not current prices."},
  {"by": "chaudownfood", "place": "Mikiya Wagyu Shabu House", "city": "Santa Clara", "brand": "b_mikiyasantaclara", "reel": "https://www.instagram.com/reel/DcnJ8qsxdkC/", "clip": true, "credit": "Review / coverage by @chaudownfood. Mikiya chain review; invited visit disclosed. Its caption lists several locations without identifying the filming branch; linked to Santa Clara without claiming it was filmed there."},
  {"by": "martiwantsmore", "place": "Mikiya Wagyu Shabu House", "city": "San Mateo", "brand": "b_mikiyasanmateo", "reel": "https://www.instagram.com/reel/DfixQS5TNfP/", "clip": true, "credit": "Review / coverage by @martiwantsmore. Mikiya San Mateo visit at 68 Hillsdale Shopping Center."},
  {"by": "latin_mami_", "place": "Mikiya — Cerritos", "city": "Cerritos", "brand": "b_mikiyasantaclara", "reel": "https://www.instagram.com/reel/DfbKexVuC5q/", "clip": "creator", "credit": "Review / coverage by @latin_mami_. Mikiya Cerritos visit. Linked as another-branch chain coverage, not footage of Santa Clara."},
  {"by": "edmunchthefoodie", "place": "Mikiya Wagyu Shabu House", "city": "Santa Clara", "brand": "b_mikiyasantaclara", "reel": "https://www.instagram.com/reel/DbmbVZLiDpM/", "clip": true, "credit": "Review / coverage by @edmunchthefoodie. Mikiya Bay Area review. The caption lists both Santa Clara and San Mateo without identifying the filming branch."},
  {"by": "carlaylayyy", "place": "My O My", "city": "Berkeley", "brand": "b_myomyberkeley", "reel": "https://www.instagram.com/reel/DfkLe46OqJe/", "clip": true, "credit": "Review / coverage by @carlacharisse_. My O My, Berkeley. Posted by @carlacharisse_; credited to Carla’s existing @carlaylayyy page."},
  {"by": "habibimocha", "place": "My O My", "city": "Berkeley", "brand": "b_myomyberkeley", "reel": "https://www.instagram.com/reel/DecrNOsS2fO/", "clip": true, "credit": "Review / coverage by @habibimocha. My O My, Berkeley. The bring-your-own-bag promotion is dated and not a current menu promise."},
  // Batch112 late pre-release share, November10 08:40 Pacific.
  {"by": "_whatarethechances_", "place": "Fork It Pasta To Go", "city": "San Mateo", "brand": "b_forkitpasta", "reel": "https://www.instagram.com/reel/DfjON_XozUT/", "clip": "creator", "credit": "Review by @_whatarethechances_ at Fork It Pasta To Go, San Mateo. The November 11, 2026 grand-opening announcement is dated, not an ongoing offer."},

  // Batch 113 — fresh reviews; existing creator pages and prior inline films retained.
  {"by": "bayareamunchies510", "place": "Deli Board", "city": "San Francisco", "brand": "b_deliboard", "reel": "https://www.instagram.com/reel/Dfi6sPbRZHy/", "clip": true, "credit": "Review by @bayareamunchies510 at Deli Board, 1058 Folsom Street, San Francisco."},
  {"by": "iamnikkieg", "place": "Flats Burgers", "city": "San Francisco", "brand": "b_flatsburgers", "reel": "https://www.instagram.com/reel/DflV2movJep/", "clip": "creator", "credit": "Review by @iamnikkieg at Flats Burgers, 4753 Mission Street, San Francisco."},
  // Batch 114 — creator reviews; creator links preserve the four-film business limit.
  {"by": "startingfiresevrywhere", "place": "HELLA GOOD BURGER", "city": "San Jose", "brand": "b_hellagoodburger", "reel": "https://www.instagram.com/reel/De0D6ipBS2B/", "clip": true, "credit": "Review by @startingfiresevrywhere at HELLA GOOD BURGER, San Jose."},
  {"by": "feedchris_", "place": "Sugar Plum Coffee Shop", "city": "Concord", "brand": "b_sugarplumcoffeeshop", "reel": "https://www.instagram.com/reel/DfkZJihzU0s/", "clip": true, "credit": "Review by @feedchris_ at Sugar Plum Coffee Shop, Concord."},
  {"by": "d_baylock_", "place": "Matzip — Union City", "city": "Union City", "brand": "b_matzipunioncity", "reel": "https://www.instagram.com/reel/DflcQpdNWWP/", "clip": true, "credit": "Review by @d_baylock_ at Matzip — Union City, Union City."},
  {"by": "chelchomps", "place": "Matzip — Union City", "city": "Union City", "brand": "b_matzipunioncity", "reel": "https://www.instagram.com/reel/DX4wZNpvg9x/", "clip": true, "credit": "Review by @chelchomps at Matzip — Union City, Union City."},
  {"by": "travelwtiff", "place": "Matzip — Union City", "city": "Union City", "brand": "b_matzipunioncity", "reel": "https://www.instagram.com/reel/DQ9zYNzAWgL/", "clip": true, "credit": "Review by @travelwtiff at Matzip — Union City, Union City."},
  {"by": "whatthejessi_", "place": "Matzip — Union City", "city": "Union City", "brand": "b_matzipunioncity", "reel": "https://www.instagram.com/reel/DcfGVgOJukE/", "clip": "creator", "credit": "Review by @whatthejessi_ at Matzip — Union City, Union City."},
  {"by": "sophie_eats_world", "place": "Matzip — Union City", "city": "Union City", "brand": "b_matzipunioncity", "reel": "https://www.instagram.com/reel/DZiDB5pykQr/", "clip": "creator", "credit": "Review by @sophie_eats_world at Matzip — Union City, Union City."},
  {"by": "goeatwithangie", "place": "Bibim Grill", "city": "Dublin", "brand": "b_bibimgrill", "reel": "https://www.instagram.com/reel/DflcorXhzRc/", "clip": "creator", "credit": "Review by @goeatwithangie at Bibim Grill, 3742 Fallon Road, Dublin."},
  {"by": "k.traaaaan", "place": "Gregory’s Gourmet Desserts — Oakland", "city": "Oakland", "brand": "b_gregorysgourmetdesserts", "reel": "https://www.instagram.com/reel/DeAEO9kviha/", "clip": true, "credit": "Review by @k.traaaaan at Gregory’s Gourmet Desserts — Oakland, Oakland."},
  {"by": "bestinthegamme", "place": "Gregory’s Gourmet Desserts — San Ramon", "city": "San Ramon", "brand": "b_gregorysgourmetdessertssanramon", "reel": "https://www.instagram.com/reel/Dc6aSHzv4a-/", "clip": true, "credit": "Review by @bestinthegamme. Filmed at the San Ramon shop; the original also lists the Oakland location."},
  {"by": "naeemahtravels", "place": "Gregory’s Gourmet Desserts — Oakland", "city": "Oakland", "brand": "b_gregorysgourmetdesserts", "reel": "https://www.instagram.com/reel/DcCkNkkoRgj/", "clip": true, "credit": "Review by @naeemahtravels at Gregory’s Gourmet Desserts — Oakland, Oakland."},
  {"by": "goutclout", "place": "Gregory’s Gourmet Desserts — San Ramon", "city": "San Ramon", "brand": "b_gregorysgourmetdessertssanramon", "reel": "https://www.instagram.com/reel/DbHGlTZygC-/", "clip": true, "credit": "Review by @goutclout at Gregory’s Gourmet Desserts — San Ramon, San Ramon."},
  {"by": "bonjocbites", "place": "The Sandwich Monkey", "city": "Foster City", "brand": "b_sandwichmonkey", "reel": "https://www.instagram.com/reel/Dd5UQRdqQ4x/", "clip": true, "credit": "Review by @bonjocbites at The Sandwich Monkey, Foster City."},
  // Batch 115 — verified locations and original credits.
  {"by": "eatwcass", "place": "Butter & Crumble", "city": "San Francisco", "brand": "b_butterandcrumble", "reel": "https://www.instagram.com/reel/Dfiuysdx9_t/", "credit": "Review by @eatwcass at Butter & Crumble, San Francisco.", "clip": true},
  {"by": "festusfeasts", "place": "Butter & Crumble", "city": "San Francisco", "brand": "b_butterandcrumble", "reel": "https://www.instagram.com/reel/DdPEF9wCQzw/", "credit": "Review by @festusfeasts at Butter & Crumble, San Francisco.", "clip": true},
  {"by": "ilisaeatssf", "place": "Butter & Crumble", "city": "San Francisco", "brand": "b_butterandcrumble", "reel": "https://www.instagram.com/reel/DfNcVPxSWvW/", "credit": "Review by @ilisaeatssf at Butter & Crumble, San Francisco.", "clip": true},
  {"by": "sherryeatworld", "place": "Butter & Crumble", "city": "San Francisco", "brand": "b_butterandcrumble", "reel": "https://www.instagram.com/reel/DGRMgtxTwOu/", "credit": "Review by @sherryeatworld at Butter & Crumble, San Francisco.", "clip": true},
  {"by": "tundemodupee", "place": "Butter & Crumble", "city": "San Francisco", "brand": "b_butterandcrumble", "reel": "https://www.instagram.com/reel/DR-f_sWk2xr/", "credit": "Review by @tundemodupee at Butter & Crumble, San Francisco.", "clip": "creator"},
  {"by": "heatherr.eats", "place": "Butter & Crumble", "city": "San Francisco", "brand": "b_butterandcrumble", "reel": "https://www.instagram.com/reel/DG9CZZxAQcE/", "credit": "Review by @heatherr.eats at Butter & Crumble, San Francisco.", "clip": "creator"},
  {"by": "janeezhao", "place": "Butter & Crumble", "city": "San Francisco", "brand": "b_butterandcrumble", "reel": "https://www.instagram.com/reel/Deff-jlPRFz/", "credit": "Review by @janeezhao at Butter & Crumble, San Francisco.", "clip": "creator"},
  {"by": "bvddiebri", "place": "Um.Ma", "city": "San Francisco", "brand": "b_ummasf", "reel": "https://www.instagram.com/reel/DflX5p9RBFH/", "credit": "Review by @bvddiebri at Um.Ma, San Francisco.", "clip": true},
  {"by": "jeaninthebay", "place": "Um.Ma", "city": "San Francisco", "brand": "b_ummasf", "reel": "https://www.instagram.com/reel/DflGEj6OXnl/", "credit": "Review by @jeaninthebay at Um.Ma, San Francisco.", "clip": true},
  {"by": "jasminibites", "place": "Um.Ma", "city": "San Francisco", "brand": "b_ummasf", "reel": "https://www.instagram.com/reel/DegCdkKCPSm/", "credit": "Review by @jasminibites at Um.Ma, San Francisco.", "clip": true},
  {"by": "sfbaydiaries", "place": "Um.Ma", "city": "San Francisco", "brand": "b_ummasf", "reel": "https://www.instagram.com/reel/Dd1MuraSlGp/", "credit": "Review by @sfbaydiaries at Um.Ma, San Francisco.", "clip": true},
  {"by": "mae.eats.bay", "place": "Um.Ma", "city": "San Francisco", "brand": "b_ummasf", "reel": "https://www.instagram.com/reel/DdfClsShLy4/", "credit": "Original restaurant skit by @mae.eats.bay, filmed at Um.Ma in San Francisco.", "clip": "creator"},
  {"by": "simply_dorothy_", "place": "Um.Ma", "city": "San Francisco", "brand": "b_ummasf", "reel": "https://www.instagram.com/reel/Dc2wl4tNfOX/", "credit": "Review by @simply_dorothy_ at Um.Ma, San Francisco.", "clip": "creator"},
  {"by": "boba._.addict", "place": "Wooga Korean BBQ", "city": "Cupertino", "brand": "b_woogakoreanbbq", "reel": "https://www.instagram.com/reel/Dfn1kQZhPaP/", "credit": "Review by @boba._.addict at Wooga Korean BBQ, Cupertino.", "clip": "creator"},
  {"by": "biteswithnatalia", "place": "Bonbon Matcha Cupertino", "city": "Cupertino", "brand": "b_bonbonmatchacupertino", "reel": "https://www.instagram.com/reel/DcISNRzMYBf/", "credit": "Review by @biteswithnatalia at Bonbon Matcha Cupertino, Cupertino.", "clip": true},
  {"by": "baygirlseat", "place": "Bonbon Matcha Cupertino", "city": "Cupertino", "brand": "b_bonbonmatchacupertino", "reel": "https://www.instagram.com/reel/DcAs4jkonVO/", "credit": "Review by @baygirlseat at Bonbon Matcha Cupertino, Cupertino.", "clip": true},
  {"by": "vrutichokshi", "place": "Bonbon Matcha Cupertino", "city": "Cupertino", "brand": "b_bonbonmatchacupertino", "reel": "https://www.instagram.com/reel/DbjE75GBFXr/", "credit": "Review by @vrutichokshi at Bonbon Matcha Cupertino, Cupertino.", "clip": true},
  {"by": "kimoni.eatss", "place": "Bonbon Matcha Cupertino", "city": "Cupertino", "brand": "b_bonbonmatchacupertino", "reel": "https://www.instagram.com/reel/DZbKwczzVYd/", "credit": "Review by @kimoni.eatss at Bonbon Matcha Cupertino, Cupertino.", "clip": true},
  {"by": "chubbiebunnies", "place": "Bonbon Matcha Palo Alto", "city": "Palo Alto", "brand": "b_bonbonmatchapaloalto", "reel": "https://www.instagram.com/reel/DfQTr6DSVQs/", "credit": "Review by @chubbiebunnies at Bonbon Matcha Palo Alto, Palo Alto.", "clip": true},
  {"by": "hungere.for.diy", "place": "Salt & Straw Bishop Ranch", "city": "San Ramon", "brand": "b_saltandstrawbishopranch", "reel": "https://www.instagram.com/reel/DfhmshpJdsL/", "credit": "Review by @hungere.for.diy at Bishop Ranch in San Ramon. The featured November flavor is seasonal.", "clip": true},
  {"by": "kevinberkeleyfoodreviews", "place": "Nono’s Doughnuts & Cafe", "city": "Berkeley", "brand": "b_nonosdoughnutsberkeley", "reel": "https://www.instagram.com/reel/Dfn9Qw3B8iB/", "credit": "Review by @kevinberkeleyfoodreviews at Nono’s Doughnuts & Cafe, Berkeley.", "clip": true},
  {"by": "gillynova", "place": "Beep’s Burgers", "city": "San Francisco", "brand": "b_beepsburgers", "reel": "https://www.instagram.com/reel/DbMg9PCO3dt/", "credit": "Review by @gillynova at Beep’s Burgers, San Francisco.", "clip": true},
  {"by": "grubwitmike", "place": "Beep’s Burgers", "city": "San Francisco", "brand": "b_beepsburgers", "reel": "https://www.instagram.com/reel/Dfn3nf-RKnc/", "credit": "Review by @grubwitmike at Beep’s Burgers, San Francisco.", "clip": true},
  {"by": "bayareapineapples", "place": "Beep’s Burgers", "city": "San Francisco", "brand": "b_beepsburgers", "reel": "https://www.instagram.com/reel/Cs16qMPvcyU/", "credit": "Review by @bayareapineapples at Beep’s Burgers, San Francisco.", "clip": true},
  {"by": "aymibabyeats", "place": "Frymazing", "city": "Fairfield", "brand": "b_frymazing", "reel": "https://www.instagram.com/reel/Dfp0agGhT6V/", "credit": "Review by @aymibabyeats at Frymazing, Fairfield.", "clip": true},
  {"by": "carlaylayyy", "place": "Frymazing", "city": "Fairfield", "brand": "b_frymazing", "reel": "https://www.instagram.com/reel/DeiHhp3uzRo/", "credit": "Filmed by @carlaylayyy; posted by @carlacharisse_. The previous Frymazing feature is now in Foodie reviews.", "clip": true},
  {"by": "feedchris_", "place": "Frymazing", "city": "Fairfield", "brand": "b_frymazing", "reel": "https://www.instagram.com/reel/DdwajnIT-VI/", "credit": "Review by @feedchris_ at Frymazing, Fairfield.", "clip": true},
  {"by": "withlovelysss", "place": "Frymazing", "city": "Fairfield", "brand": "b_frymazing", "reel": "https://www.instagram.com/reel/Db4OcTLviSg/", "credit": "Review by @withlovelysss at Frymazing, Fairfield.", "clip": "creator"},
  {"by": "cooldad_coolermom", "place": "Frymazing", "city": "Fairfield", "brand": "b_frymazing", "reel": "https://www.instagram.com/reel/DbeQxR0ydN1/", "credit": "Review by @cooldad_coolermom at Frymazing, Fairfield.", "clip": "creator"},
  {"by": "nomz_saiyan", "place": "Frymazing", "city": "Fairfield", "brand": "b_frymazing", "reel": "https://www.instagram.com/reel/DbMoEvkPAX3/", "credit": "Sponsored Frymazing review by @nomz_saiyan, disclosed as an ad on the original post.", "clip": "creator"},
  {"by": "tastewith.rach", "place": "Wrap & Slurp Co.", "city": "Fairfield", "brand": "b_wrapnslurp", "reel": "https://www.instagram.com/reel/Da_C3sQqfFO/", "credit": "Original video by @tastewith.rach, shared with collaborators including @ieatnorcal. It features Wrap & Slurp inside Frymazing."},
  {"by": "kelsy.annn", "place": "STK Steakhouse San Francisco", "city": "San Francisco", "brand": "b_stksteakhousesf", "reel": "https://www.instagram.com/reel/Dfp65W-hS5-/", "credit": "Review by @kelsy.annn at STK Steakhouse San Francisco, San Francisco.", "clip": true},
  {"by": "ugcwith_diana", "place": "Bella Trattoria", "city": "San Francisco", "brand": "b_bellatrattoria", "reel": "https://www.instagram.com/reel/Dfls5FwTf0k/", "credit": "Review by @ugcwith_diana at Bella Trattoria, San Francisco.", "clip": true},
  {"by": "goyuliiago", "place": "Bella Trattoria", "city": "San Francisco", "brand": "b_bellatrattoria", "reel": "https://www.instagram.com/reel/DfVcTVTynVo/", "credit": "Review by @goyuliiago at Bella Trattoria, San Francisco.", "clip": true},
  {"by": "justmostie", "place": "Ben’s Burger Bay Point", "city": "Bay Point", "brand": "b_bensburgerbaypoint", "reel": "https://www.instagram.com/reel/DQ8FBpvCes-/", "credit": "Review by @justmostie at Ben’s Burger Bay Point, Bay Point.", "clip": true},
  {"by": "brojackson", "place": "Ben’s Burger Bay Point", "city": "Bay Point", "brand": "b_bensburgerbaypoint", "reel": "https://www.instagram.com/reel/DV4GoFkDSkB/", "credit": "Review by @brojackson at Ben’s Burger Bay Point, Bay Point.", "clip": true},
  {"by": "aymibabyeats", "place": "M Dumpling", "city": "San Ramon", "brand": "b_mdumpling", "reel": "https://www.instagram.com/reel/DfTyuampYIe/", "credit": "Review by @aymibabyeats at M Dumpling, San Ramon.", "clip": true},
  {"by": "hungrydanz", "place": "Mikiya Wagyu Shabu House", "city": "San Mateo", "brand": "b_mikiyasanmateo", "reel": "https://www.instagram.com/reel/DfqPKmOxBZy/", "credit": "Review by @hungrydanz at Mikiya San Mateo, with narration credited to ElevenLabs in the original.", "clip": true},
  {"by": "sherryeatworld", "place": "Palette Tea House", "city": "San Francisco", "brand": "b_paletteteahouse", "reel": "https://www.instagram.com/reel/C0x_cWireRk/", "credit": "Review by @sherryeatworld at Palette Tea House, San Francisco.", "clip": true},
  {"by": "aymibabyeats", "place": "North Beach Pizza", "city": "Berkeley", "brand": "b_northbeachpizzaberkeley", "reel": "https://www.instagram.com/reel/DfPDJmEJoBX/", "credit": "Review by @aymibabyeats at North Beach Pizza, Berkeley.", "clip": true},
  // Batch 116 — Glenn’s November 13 intake.
  {"by": "thismajourney", "place": "Shish Grill", "city": "San Ramon", "brand": "b_theshishgrill", "reel": "https://www.instagram.com/reel/Dfp44knygRv/", "clip": true, "credit": "Review by @thismajourney at Shish Grill, San Ramon."},
  {"by": "wthellydanyelly", "place": "Shish Grill", "city": "San Ramon", "brand": "b_theshishgrill", "reel": "https://www.instagram.com/reel/DenRkIkN8Ns/", "clip": true, "credit": "Review by @wthellydanyelly at Shish Grill, San Ramon."},
  {"by": "heraldh", "place": "Shish Grill", "city": "San Ramon", "brand": "b_theshishgrill", "reel": "https://www.instagram.com/reel/DeMsQHmqyrc/", "clip": true, "credit": "Review by @heraldh at Shish Grill, San Ramon."},
  {"by": "meenaaqureshi", "place": "Shish Grill", "city": "San Ramon", "brand": "b_theshishgrill", "reel": "https://www.instagram.com/reel/DeAC3wYq2Fp/", "clip": true, "credit": "Review by @meenaaqureshi at Shish Grill, San Ramon."},
  {"by": "masstache_", "place": "June’s Pizza", "city": "Oakland", "brand": "b_junespizza", "reel": "https://www.instagram.com/reel/DfSzszSyG_4/", "clip": true, "credit": "Review by @masstache_ at June’s Pizza, Oakland."},
  {"by": "dariananthony_", "place": "Ox & Tiger", "city": "San Francisco", "brand": "b_oxandtiger", "reel": "https://www.instagram.com/reel/Dfqa6Q6BLJL/", "clip": true, "credit": "Review by @dariananthony_ at Ox & Tiger, San Francisco. The “Family Meal” menu shown was seasonal."},
  {"by": "imadoniseats", "place": "Ox & Tiger", "city": "San Francisco", "brand": "b_oxandtiger", "reel": "https://www.instagram.com/reel/DXNwbJGDewl/", "clip": true, "credit": "Review by @imadoniseats at Ox & Tiger, San Francisco."},
  {"by": "bennyeats.bayarea", "place": "Bun Appétit Donuts", "city": "Fremont", "brand": "b_bunappetitdonuts", "reel": "https://www.instagram.com/reel/Dfpv2bEBM3y/", "clip": true, "credit": "Review by @bennyeats.bayarea at Bun Appétit Donuts, Fremont."},
  {"by": "diorabelle", "place": "Bun Appétit Donuts", "city": "Fremont", "brand": "b_bunappetitdonuts", "reel": "https://www.instagram.com/reel/De9mwbPT5us/", "clip": true, "credit": "Review by @diorabelle at Bun Appétit Donuts, Fremont. Featured flavors are seasonal."},
  // Batch 119 reviews, including films available on the creator page and Watch.
  {"by": "bayarea_fooddreamz", "place": "Crabby Crabby Newark", "reel": "https://www.instagram.com/reel/DftFcjahjEZ/", "brand": "b_crabbycrabbynewark", "credit": "Review by @bayarea_fooddreamz at Crabby Crabby Newark, Newark.", "clip": true, "city": "Newark"},
  {"by": "andoperdidatraveling", "place": "Dough Bottega", "reel": "https://www.instagram.com/reel/DSbWNVIDp29/", "brand": "b_doughbottega", "credit": "Review by @andoperdidatraveling at Dough Bottega, Vallejo.", "clip": true, "city": "Vallejo"},
  {"by": "foodiemompickyfam", "place": "Dough Bottega", "reel": "https://www.instagram.com/reel/DOoIy6CiTBG/", "brand": "b_doughbottega", "credit": "Review by @foodiemompickyfam at Dough Bottega, Vallejo.", "clip": true, "city": "Vallejo"},
  {"by": "bestinthegamme", "place": "Cereal Bar", "reel": "https://www.instagram.com/reel/Ddxh6UmvbHV/", "brand": "b_cerealbarsanrafael", "credit": "Review by @bestinthegamme at Cereal Bar, San Rafael.", "clip": true, "city": "San Rafael"},
  {"by": "bayareajessbling", "place": "La Taqueria", "reel": "https://www.instagram.com/reel/Ddg8VnQJhrI/", "brand": "b_lataqueriasf", "credit": "Review by @bayareajessbling at La Taqueria, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "festusfeasts", "place": "La Taqueria", "reel": "https://www.instagram.com/reel/DLB396oOniD/", "brand": "b_lataqueriasf", "credit": "Review by @festusfeasts at La Taqueria, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "grubwitmike", "place": "La Taqueria", "reel": "https://www.instagram.com/reel/DBSQ1XEyS56/", "brand": "b_lataqueriasf", "credit": "Review by @grubwitmike at La Taqueria, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "eatswithkath", "place": "La Taqueria", "reel": "https://www.instagram.com/reel/DAphOOjRL_3/", "brand": "b_lataqueriasf", "credit": "Review by @eatswithkath at La Taqueria, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "cheycheyfromthebay", "place": "La Taqueria", "reel": "https://www.instagram.com/reel/C17W4xgrKrS/", "brand": "b_lataqueriasf", "credit": "Review by @cheycheyfromthebay at La Taqueria, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "hungry4munchies", "place": "La Taqueria", "reel": "https://www.instagram.com/reel/DNPGM6Ivssb/", "brand": "b_lataqueriasf", "credit": "Review by @hungry4munchies at La Taqueria, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "snackateriansf", "place": "La Taqueria", "reel": "https://www.instagram.com/reel/CoFbH5dDcJR/", "brand": "b_lataqueriasf", "credit": "Review by @snackateriansf at La Taqueria, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "foodgiveness", "place": "La Taqueria", "reel": "https://www.instagram.com/reel/DW9x1DBkot7/", "brand": "b_lataqueriasf", "credit": "Review by @foodgiveness at La Taqueria, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "nomnom_nori", "place": "La Taqueria", "reel": "https://www.instagram.com/reel/DPAY-3kD1Sj/", "brand": "b_lataqueriasf", "credit": "Review by @nomnom_nori at La Taqueria, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "thefoodiesergio", "place": "La Taqueria", "reel": "https://www.instagram.com/reel/DUjY5EHkpKw/", "brand": "b_lataqueriasf", "credit": "Review by @thefoodiesergio at La Taqueria, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "charlikestoeat", "place": "La Taqueria", "reel": "https://www.instagram.com/reel/DLG-uTcO-nZ/", "brand": "b_lataqueriasf", "credit": "Review by @charlikestoeat at La Taqueria, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "munchingwmunches", "place": "Latte Syndrome", "reel": "https://www.instagram.com/reel/DfaWa1oimCO/", "brand": "b_lattesyndrome", "credit": "Review by @munchingwmunches at Latte Syndrome, Oakland.", "clip": true, "city": "Oakland"},
  {"by": "tundemodupee", "place": "Latte Syndrome", "reel": "https://www.instagram.com/reel/DfQPpzpSxya/", "brand": "b_lattesyndrome", "credit": "Review by @tundemodupee at Latte Syndrome, Oakland.", "clip": true, "city": "Oakland"},
  {"by": "eatswithglory", "place": "Latte Syndrome", "reel": "https://www.instagram.com/reel/DeSOVYDPWup/", "brand": "b_lattesyndrome", "credit": "Review by @eatswithglory at Latte Syndrome, Oakland.", "clip": "creator", "city": "Oakland"},
  {"by": "phamamiii", "place": "Latte Syndrome", "reel": "https://www.instagram.com/reel/DeQpaMGMsyx/", "brand": "b_lattesyndrome", "credit": "Review by @phamamiii at Latte Syndrome, Oakland.", "clip": true, "city": "Oakland"},
  {"by": "thesnacksensei", "place": "Inda + Mely", "reel": "https://www.instagram.com/reel/DfvBbm5z_Ia/", "brand": "b_indaandmely", "credit": "Review by @thesnacksensei at Inda + Mely, San Bruno.", "clip": true, "city": "San Bruno"},
  {"by": "matt_2o9", "place": "Inda + Mely", "reel": "https://www.instagram.com/reel/DYDtODXgVsl/", "brand": "b_indaandmely", "credit": "Review by @matt_2o9 at Inda + Mely, San Bruno.", "clip": true, "city": "San Bruno"},
  {"by": "grubwitmike", "place": "Krispy Joe’s Coffee House", "reel": "https://www.instagram.com/reel/DfvmlgfR8oG/", "brand": "b_krispyjoesoakland", "credit": "Review by @grubwitmike at Krispy Joe’s Coffee House, Oakland.", "clip": true, "city": "Oakland"},
  {"by": "mukbangyourmama", "place": "Krispy Joe’s Coffee House", "reel": "https://www.instagram.com/reel/DdZdCxjT6Nz/", "brand": "b_krispyjoesoakland", "credit": "Review by @mukbangyourmama at Krispy Joe’s Coffee House, Oakland.", "clip": true, "city": "Oakland"},
  {"by": "cinemundollc", "place": "Popoca", "reel": "https://www.instagram.com/reel/DPFhDWgDwAo/", "brand": "b_popocaoakland", "credit": "Filmed and posted by @cinemundollc for Salvi Food Tour at Popoca.", "clip": true, "city": "Oakland"},
  {"by": "hididyoueatyet", "place": "Popoca", "reel": "https://www.instagram.com/reel/DBCBsowS4SH/", "brand": "b_popocaoakland", "credit": "Review by @hididyoueatyet at Popoca, Oakland.", "clip": true, "city": "Oakland"},
  {"by": "snackateriansf", "place": "Popoca", "reel": "https://www.instagram.com/reel/C4qnJRlvHRU/", "brand": "b_popocaoakland", "credit": "Filmed by @snackateriansf. Posted by @visitoakland for Oakland Restaurant Week 2024.", "clip": true, "city": "Oakland"},
  {"by": "carynkramerhomes", "place": "Lovely's Burgers", "reel": "https://www.instagram.com/reel/Dft0hkfCIAL/", "brand": "b_lovelysburgersoakland", "credit": "Review by @carynkramerhomes at Lovely's Burgers, Oakland.", "clip": true, "city": "Oakland"},
  {"by": "yetiornot", "place": "El Mono", "reel": "https://www.instagram.com/reel/DfvDr-2T4Uo/", "brand": "b_elmonoberkeley", "credit": "Review by @yetiornot at El Mono, Berkeley.", "clip": true, "city": "Berkeley"},
  {"by": "internationalkee", "place": "Garden Creamery", "reel": "https://www.instagram.com/reel/DfLXK8GP2jF/", "brand": "b_gardencreamery", "credit": "Review by @internationalkee at Garden Creamery, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "hungere.for.diy", "place": "Garden Creamery", "reel": "https://www.instagram.com/reel/DWB2bXLFJsg/", "brand": "b_gardencreamery", "credit": "Review by @hungere.for.diy at Garden Creamery, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "imadoniseats", "place": "Garden Creamery", "reel": "https://www.instagram.com/reel/CzaFXLNRfcA/", "brand": "b_gardencreamery", "credit": "Review by @imadoniseats at Garden Creamery, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "pastrywithjenn", "place": "Garden Creamery", "reel": "https://www.instagram.com/reel/C3cB1lguRJY/", "brand": "b_gardencreamery", "credit": "Review by @pastrywithjenn at Garden Creamery, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "beaut.eats", "place": "Garden Creamery", "reel": "https://www.instagram.com/reel/C5L8JKrRyEi/", "brand": "b_gardencreamery", "credit": "Review by @beaut.eats at Garden Creamery, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "aliasharrief", "place": "My O My Berkeley", "reel": "https://www.instagram.com/reel/DfveyMhvgj5/", "brand": "b_myomyberkeley", "credit": "Review by @aliasharrief at My O My Berkeley, Berkeley.", "clip": true, "city": "Berkeley"},
  {"by": "internationalkee", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/Dfv8_iktUhb/", "brand": "b_dumplinghousesf", "credit": "Review by @internationalkee at Dumpling House, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "apachegoddess1122", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/DQ47uHxkuwf/", "brand": "b_dumplinghousesf", "credit": "Review by @apachegoddess1122 at Dumpling House, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "thesnacksensei", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/DKxaUoVSlRo/", "brand": "b_dumplinghousesf", "credit": "Review by @thesnacksensei at Dumpling House, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "thesauceboss_", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/DQ7asl1EgjR/", "brand": "b_dumplinghousesf", "credit": "Review by @thesauceboss_ at Dumpling House, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "somedinggood", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/DfBP_W1pxZL/", "brand": "b_dumplinghousesf", "credit": "Review by @somedinggood at Dumpling House, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "phoebe8food", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/DdhVJARSWb2/", "brand": "b_dumplinghousesf", "credit": "Review by @phoebe8food at Dumpling House, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "luckybitez_", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/DdKDX7fRA8z/", "brand": "b_dumplinghousesf", "credit": "Review by @luckybitez_ at Dumpling House, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "baeareafo0die", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/DaVgEH3xQ2G/", "brand": "b_dumplinghousesf", "credit": "Review by @baeareafo0die at Dumpling House, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "foodgiveness", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/DZBj92lphmU/", "brand": "b_dumplinghousesf", "credit": "Review by @foodgiveness at Dumpling House, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "itsslydiia", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/DX7HKHnScZz/", "brand": "b_dumplinghousesf", "credit": "Review by @itsslydiia at Dumpling House, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "andre___lucas", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/DSWDJPfgVlg/", "brand": "b_dumplinghousesf", "credit": "Review by @andre___lucas at Dumpling House, San Francisco.", "clip": true, "city": "San Francisco"},
  {"by": "realtorandreviewer", "place": "Dumpling House", "reel": "https://www.instagram.com/reel/DSVo5Cskk3J/", "brand": "b_dumplinghousesf", "credit": "Review by @realtorandreviewer at Dumpling House, San Francisco.", "clip": "creator", "city": "San Francisco"},
  {"by": "_whatarethechances_", "place": "Thai Table", "reel": "https://www.instagram.com/reel/DJiexR5RHAJ/", "brand": "b_thaitableberkeley", "credit": "Review by @_whatarethechances_ at Thai Table, Berkeley.", "clip": true, "city": "Berkeley"},
  {"by": "foodiejudy_sf", "place": "Thai Table", "reel": "https://www.instagram.com/reel/DMb9jmdRty7/", "brand": "b_thaitableberkeley", "credit": "Review by @foodiejudy_sf at Thai Table, Berkeley.", "clip": "creator", "city": "Berkeley"},
  {"by": "thaitableberkeley", "place": "Thai Table", "reel": "https://www.instagram.com/reel/DeCeAp6iLkh/", "brand": "b_thaitableberkeley", "credit": "Posted by @thaitableberkeley.", "clip": true, "city": "Berkeley"},
  {"by": "jetsetjanine", "place": "Thai Table", "reel": "https://www.instagram.com/reel/Ddtw8_oCRBH/", "brand": "b_thaitableberkeley", "credit": "Review by @jetsetjanine at Thai Table, Berkeley.", "clip": true, "city": "Berkeley"},
  {"by": "mayakay.official", "place": "Thai Table", "reel": "https://www.instagram.com/reel/DY2kDouAQIW/", "brand": "b_thaitableberkeley", "credit": "Review by @mayakay.official at Thai Table, Berkeley.", "clip": true, "city": "Berkeley"},
  {"by": "curatedby.natalie", "place": "Urban Matcha — Castro Valley", "reel": "https://www.instagram.com/reel/DdnE_C-ByVu/", "brand": "b_urbanmatchacastrovalley", "credit": "Review by @curatedby.natalie at Urban Matcha — Castro Valley, Castro Valley.", "clip": "creator", "city": "Castro Valley"},
  {"by": "girl_being_crazy", "place": "Urban Matcha — Castro Valley", "reel": "https://www.instagram.com/reel/Dce7WAGO1iG/", "brand": "b_urbanmatchacastrovalley", "credit": "Review by @girl_being_crazy at Urban Matcha — Castro Valley, Castro Valley.", "clip": "creator", "city": "Castro Valley"},
  {"by": "celineeats", "place": "Valley Goat", "reel": "https://www.instagram.com/reel/DfqfFHGJp9d/", "brand": "b_valleygoat", "credit": "Review by @celineeats at Valley Goat, Sunnyvale.", "clip": true, "city": "Sunnyvale"},
  {"by": "naeemahtravels", "place": "Valley Goat", "reel": "https://www.instagram.com/reel/DeU5oazSgdR/", "brand": "b_valleygoat", "credit": "Review by @naeemahtravels at Valley Goat, Sunnyvale.", "clip": "creator", "city": "Sunnyvale"},
  {"by": "valinthebay_", "place": "Valley Goat", "reel": "https://www.instagram.com/reel/DeC817Xy2qR/", "brand": "b_valleygoat", "credit": "Review by @valinthebay_ at Valley Goat, Sunnyvale.", "clip": true, "city": "Sunnyvale"},
  {"by": "firstdatedude", "place": "Valley Goat", "reel": "https://www.instagram.com/reel/Dc1XlX5IJUU/", "brand": "b_valleygoat", "credit": "Review by @firstdatedude at Valley Goat, Sunnyvale.", "clip": true, "city": "Sunnyvale"},
  {"by": "sydneymlee_", "place": "Valley Goat", "reel": "https://www.instagram.com/reel/DcuM4YhhZqe/", "brand": "b_valleygoat", "credit": "Review by @sydneymlee_ at Valley Goat, Sunnyvale.", "clip": true, "city": "Sunnyvale"},

  {"by": "girasoljanexis", "place": "Petaluma Pie Company", "city": "Petaluma", "brand": "b_petalumapiecompany", "reel": "https://www.instagram.com/reel/DbTtoXbTuBL/", "clip": true, "credit": "Review by @girasoljanexis at Petaluma Pie Company."},
  // Batch 121 location-specific, credited reviews.
  {"by": "carlaylayyy", "place": "Rise Woodfire Pizza & Rotisserie", "city": "San Mateo", "brand": "b_risewoodfiresanmateo", "reel": "https://www.instagram.com/reel/DfxX9Dhue66/", "credit": "Carla Charisse’s Rise & Shine weekend brunch review in San Mateo. Posted by @carlacharisse_.", "clip": true},
  {"by": "thesnacksensei", "place": "Scolari’s Good Eats", "city": "Alameda", "brand": "b_scolarisgoodeats", "reel": "https://www.instagram.com/reel/DQhqCY3EoVs/", "credit": "Review by @thesnacksensei at Scolari’s Good Eats, Alameda.", "clip": true},
  {"by": "baydish", "place": "Scolari’s Good Eats", "city": "Alameda", "brand": "b_scolarisgoodeats", "reel": "https://www.instagram.com/reel/DfxlkoKhAs1/", "credit": "Review by @baydish at Scolari’s Good Eats, Alameda.", "clip": "creator"},
  {"by": "celineeats", "place": "Scolari’s Good Eats", "city": "Alameda", "brand": "b_scolarisgoodeats", "reel": "https://www.instagram.com/reel/DMdUo7ypjWO/", "credit": "Review by @celineeats at Scolari’s Good Eats, Alameda.", "clip": true},
  {"by": "bayarea_fooddreamz", "place": "Scolari’s Good Eats", "city": "Alameda", "brand": "b_scolarisgoodeats", "reel": "https://www.instagram.com/reel/DPmr41vgRAJ/", "credit": "Review by @bayarea_fooddreamz at Scolari’s Good Eats, Alameda.", "clip": true},
  {"by": "mattiasblanco", "place": "Scolari’s Good Eats", "city": "Alameda", "brand": "b_scolarisgoodeats", "reel": "https://www.instagram.com/reel/DPXBJ_GgVpg/", "credit": "Review by @mattiasblanco at Scolari’s Good Eats, Alameda.", "clip": "creator"},
  {"by": "grubwitmike", "place": "Scolari’s Good Eats", "city": "Alameda", "brand": "b_scolarisgoodeats", "reel": "https://www.instagram.com/reel/DWFh4s0D-nP/", "credit": "Review by @grubwitmike at Scolari’s Good Eats, Alameda.", "clip": "creator"},
  {"by": "e40", "place": "Scolari’s Good Eats", "city": "Alameda", "brand": "b_scolarisgoodeats", "reel": "https://www.instagram.com/p/BmGstDEhnvX/", "credit": "Food Network’s Diners, Drive-Ins and Dives footage with Guy Fieri and E-40. Posted by @e40.", "clip": true},
  {"by": "celineeats", "place": "Marley G’s Pizzeria", "city": "Alameda", "brand": "b_marleygspizzeria", "reel": "https://www.instagram.com/reel/DOKBVVxEtPP/", "credit": "Review by @celineeats at Marley G’s Pizzeria, Alameda.", "clip": true},
  {"by": "oaktowngrubhub", "place": "Marley G’s Pizzeria", "city": "Alameda", "brand": "b_marleygspizzeria", "reel": "https://www.instagram.com/reel/DbtyrqZhCTQ/", "credit": "Review by @oaktowngrubhub at Marley G’s Pizzeria, Alameda.", "clip": true},
  {"by": "cheycheyfromthebay", "place": "Marley G’s Pizzeria — Almanac", "city": "Alameda", "brand": "b_marleygspizzeriaalmanac", "reel": "https://www.instagram.com/reel/DXNqLPBCV__/", "credit": "Review by @cheycheyfromthebay at the Marley G’s pizza window inside Almanac Adventureland.", "clip": true},
  {"by": "taylorandtylor", "place": "Marley G’s Pizzeria", "city": "Alameda", "brand": "b_marleygspizzeria", "reel": "https://www.instagram.com/reel/DSY4p6PkR3f/", "credit": "Review by @taylorandtylor at Marley G’s Pizzeria, Alameda.", "clip": true},

  // Batch 122 — Four Chairs, Popoca and The Junction, Santa Rosa.
  {"by": "bayarea.foodie.adventures", "place": "Four Chairs", "city": "San Francisco", "brand": "b_fourchairs", "reel": "https://www.instagram.com/reel/C2RBdWMrJCL/", "credit": "Review by @bayarea.foodie.adventures at Four Chairs, San Francisco.", "clip": true},
  {"by": "kangofrealty", "place": "The Junction — Santa Rosa", "city": "Santa Rosa", "brand": "b_thejunctionsantarosa", "reel": "https://www.instagram.com/reel/DY2myk-Ps5W/", "credit": "Review by @kangofrealty at The Junction — Santa Rosa.", "clip": true},
  {"by": "kangofrealty", "place": "Popoca", "city": "Oakland", "brand": "b_popocaoakland", "reel": "https://www.instagram.com/reel/Dfno6o9hL32/", "credit": "Review by @kangofrealty at Popoca, Oakland.", "clip": true},

  // Batch 123 — all new excerpts and original account credits.
  {"by": "jarsemeryville", "place": "JARS by Fabio Viviani — Emeryville", "city": "Emeryville", "brand": "b_jarsemeryville", "reel": "https://www.instagram.com/reel/DZa0dhoyaaN/", "credit": "Published by @jarsemeryville as an introduction to the Emeryville shop.", "clip": true},
  {"by": "karaxhuynh", "place": "Eat More Pho", "city": "Sunnyvale", "brand": "b_eatmorepho", "reel": "https://www.instagram.com/reel/Df09mpuBpxS/", "credit": "Review by @karaxhuynh at Eat More Pho, Sunnyvale. Instagram collaboration with @eatmorepho_sunnyvale.", "clip": true},
  {"by": "grubwitmike", "place": "Lemon Crab — Richmond", "city": "Richmond", "brand": "b_lemoncrabrichmond", "reel": "https://www.instagram.com/reel/Df0vZw5xkMs/", "credit": "Review by @grubwitmike at Lemon Crab — Richmond.", "clip": true},
  {"by": "gregorysgourmetdesserts", "place": "Gregory’s Gourmet Desserts", "city": "Oakland and San Ramon", "brand": "b_gregorysgourmetdesserts", "reel": "https://www.instagram.com/reel/Df0hhgTH1my/", "credit": "Published by @gregorysgourmetdesserts. The caption lists Oakland and San Ramon; the reel does not identify one branch.", "clip": true},
  {"by": "deeeatzfood", "place": "Khao Tiew", "city": "San Francisco", "brand": "b_khaotiewsf", "reel": "https://www.instagram.com/reel/Dfxe2IFhWYf/", "credit": "Review by @deeeatzfood at Khao Tiew, San Francisco.", "clip": true},
  {"by": "phoebe8food", "place": "Khao Tiew", "city": "San Francisco", "brand": "b_khaotiewsf", "reel": "https://www.instagram.com/reel/DXhf5tdjRIr/", "credit": "Review by @phoebe8food at Khao Tiew, San Francisco. Instagram collaboration with @khaotiew_sf.", "clip": "creator"},
  {"by": "allie.eats", "place": "Khao Tiew", "city": "San Francisco", "brand": "b_khaotiewsf", "reel": "https://www.instagram.com/reel/DVIIU-gAFis/", "credit": "Review by @allie.eats at Khao Tiew, San Francisco.", "clip": "creator"},
  {"by": "circlespoon", "place": "Khao Tiew", "city": "San Francisco", "brand": "b_khaotiewsf", "reel": "https://www.instagram.com/reel/DPXLDFRATgn/", "credit": "Review by @circlespoon at Khao Tiew, San Francisco.", "clip": true},
  {"by": "natalie.shuu", "place": "Khao Tiew", "city": "San Francisco", "brand": "b_khaotiewsf", "reel": "https://www.instagram.com/reel/DTzTLeiimyR/", "credit": "Review by @natalie.shuu at Khao Tiew, San Francisco.", "clip": "creator"},
  {"by": "charlikestoeat", "place": "Khao Tiew", "city": "San Francisco", "brand": "b_khaotiewsf", "reel": "https://www.instagram.com/reel/DPP9VfRiWC7/", "credit": "Review by @charlikestoeat at Khao Tiew, San Francisco.", "clip": "creator"},
  {"by": "niafitnesss", "place": "Khao Tiew", "city": "San Francisco", "brand": "b_khaotiewsf", "reel": "https://www.instagram.com/reel/DcFeZIkplbK/", "credit": "Review by @niafitnesss at Khao Tiew, San Francisco.", "clip": "creator"},
  {"by": "thefoodiemon", "place": "Khao Tiew", "city": "San Francisco", "brand": "b_khaotiewsf", "reel": "https://www.instagram.com/reel/DblUtpRuwaN/", "credit": "Review by @thefoodiemon at Khao Tiew, San Francisco. Instagram collaboration with @top_sf_restaurants.", "clip": true},
  {"by": "andrea.eats.food", "place": "Khao Tiew", "city": "San Francisco", "brand": "b_khaotiewsf", "reel": "https://www.instagram.com/reel/DVElJ6skmta/", "credit": "Review by @andrea.eats.food at Khao Tiew, San Francisco.", "clip": "creator"},
  {"by": "taratastessf", "place": "Khao Tiew", "city": "San Francisco", "brand": "b_khaotiewsf", "reel": "https://www.instagram.com/reel/DSnUQLxifU0/", "credit": "Review by @taratastessf at Khao Tiew, San Francisco.", "clip": true},
  {"by": "circlespoon", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/DW7_BhTPlW7/", "credit": "Review by @circlespoon at INTL Kitchen, Milpitas. Instagram collaboration with @intl_kitchen. Shows an earlier promotion. Check the shop for today’s offers.", "clip": "creator"},
  {"by": "chelchomps", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/DYKuxqUtWUo/", "credit": "Review by @chelchomps at INTL Kitchen, Milpitas. Instagram collaboration with @intl_kitchen. Shows an earlier promotion. Check the shop for today’s offers.", "clip": "creator"},
  {"by": "aymibabyeats", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/DfqL-eUhZ8x/", "credit": "Review by @aymibabyeats at INTL Kitchen, Milpitas. Instagram collaboration with @bayareafeast.", "clip": true},
  {"by": "bylizettexo", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/DfhvTCzhrC_/", "credit": "Review by @bylizettexo at INTL Kitchen, Milpitas. Instagram collaboration with @intl_kitchen. Shows an earlier promotion. Check the shop for today’s offers.", "clip": "creator"},
  {"by": "kitkatvales", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/De24UBSsr13/", "credit": "Review by @kitkatvales at INTL Kitchen, Milpitas. Instagram collaboration with @bayarea.kulture.", "clip": true},
  {"by": "_whatarethechances_", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/DevntxAI3es/", "credit": "Review by @_whatarethechances_ at INTL Kitchen, Milpitas. Instagram collaboration with @thebayarea.lifestyle. Shows an earlier promotion. Check the shop for today’s offers.", "clip": "creator"},
  {"by": "biteswithnatalia", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/Deu_hduBzCl/", "credit": "Review by @biteswithnatalia at INTL Kitchen, Milpitas. Instagram collaboration with @thebayarea.lifestyle.", "clip": "creator"},
  {"by": "dchangshangry", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/Deit2BnT_xd/", "credit": "Review by @dchangshangry at INTL Kitchen, Milpitas. Instagram collaboration with @bayareafeast. Shows an earlier promotion. Check the shop for today’s offers.", "clip": "creator"},
  {"by": "curated.by.lucy", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/DdzTk3TzSmz/", "credit": "Review by @curated.by.lucy at INTL Kitchen, Milpitas. Instagram collaboration with @intl_kitchen. Shows an earlier promotion. Check the shop for today’s offers.", "clip": true},
  {"by": "janeteats", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/DdwmFK9MQLy/", "credit": "Review by @janeteats at INTL Kitchen, Milpitas. Instagram collaboration with @intl_kitchen. Shows an earlier promotion. Check the shop for today’s offers.", "clip": "creator"},
  {"by": "foodinbob", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/DdLBa_yoZgI/", "credit": "Review by @foodinbob at INTL Kitchen, Milpitas. Instagram collaboration with @bayareafeast. Shows an earlier promotion. Check the shop for today’s offers.", "clip": "creator"},
  {"by": "foodie.envy", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/Dc2aoTxSk6s/", "credit": "Review by @foodie.envy at INTL Kitchen, Milpitas. Instagram collaboration with @intl_kitchen. Shows an earlier promotion. Check the shop for today’s offers.", "clip": "creator"},
  {"by": "hallojessa", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/DcxSfk7CfpU/", "credit": "Review by @hallojessa at INTL Kitchen, Milpitas. Instagram collaboration with @intl_kitchen. Shows an earlier promotion. Check the shop for today’s offers.", "clip": "creator"},
  {"by": "milktea_karen", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/Dct1hNBS01P/", "credit": "Review by @milktea_karen at INTL Kitchen, Milpitas. Instagram collaboration with @intl_kitchen.", "clip": "creator"},
  {"by": "victoria.pham17", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/DctmfcLCti0/", "credit": "Review by @victoria.pham17 at INTL Kitchen, Milpitas. Instagram collaboration with @intl_kitchen.", "clip": true},
  {"by": "kimjsseats", "place": "INTL Kitchen", "city": "Milpitas", "brand": "b_intlkitchen", "reel": "https://www.instagram.com/reel/DcjY_yhvNhy/", "credit": "Review by @kimjsseats at INTL Kitchen, Milpitas. Instagram collaboration with @intl_kitchen. Shows an earlier promotion. Check the shop for today’s offers.", "clip": "creator"},
  {"by": "victoria.pham17", "place": "Little Sheep", "city": "Newark", "brand": "b_littlesheepnewark", "reel": "https://www.instagram.com/reel/DfYXhfoMsoi/", "credit": "Review by @victoria.pham17 at Little Sheep, Newark. Instagram collaboration with @littlesheep_official.", "clip": "creator"},
  {"by": "mandy.munchies", "place": "Sushi Umami", "city": "Milpitas", "brand": "b_sushiumamimilpitas", "reel": "https://www.instagram.com/reel/Dfz3MejvQCH/", "credit": "Review by @mandy.munchies at Sushi Umami, Milpitas. Instagram collaboration with @sushiumamimilpitas.", "clip": "creator"},
  {"by": "anabellesbelly", "place": "Sushi Umami", "city": "Milpitas", "brand": "b_sushiumamimilpitas", "reel": "https://www.instagram.com/reel/DcRg0IZBqQg/", "credit": "Review by @anabellesbelly at Sushi Umami, Milpitas. Instagram collaboration with @bayareafeast.", "clip": "creator"},
  {"by": "wakeyeats", "place": "Sushi Umami", "city": "Milpitas", "brand": "b_sushiumamimilpitas", "reel": "https://www.instagram.com/reel/Db6yQrpNL8w/", "credit": "Review by @wakeyeats at Sushi Umami, Milpitas. Instagram collaboration with @sushiumamimilpitas.", "clip": "creator"},
  {"by": "hannah.tags", "place": "Sushi Umami", "city": "Milpitas", "brand": "b_sushiumamimilpitas", "reel": "https://www.instagram.com/reel/DZtW-hyx0Cc/", "credit": "Review by @hannah.tags at Sushi Umami, Milpitas. Instagram collaboration with @bayareafeast.", "clip": "creator"},
  {"by": "eating.the.bay", "place": "Sushi Umami", "city": "Milpitas", "brand": "b_sushiumamimilpitas", "reel": "https://www.instagram.com/reel/DXdbP2UArUQ/", "credit": "Review by @eating.the.bay at Sushi Umami, Milpitas. Instagram collaboration with @sushiumamimilpitas.", "clip": "creator"},
  {"by": "felicitythefoodie", "place": "OH CRAB!", "city": "Oakland", "brand": "b_ohcraboakland", "reel": "https://www.instagram.com/reel/Df1a428MW2s/", "credit": "Review by @felicitythefoodie at OH CRAB!, Oakland. Instagram collaboration with @ohcrab_seafoodboil.", "clip": true},

  // Batch 124 — House of Nanking films and Glenn’s November 17–18 creator clips.
  {"by": "kqedfood", "place": "House of Nanking", "city": "San Francisco", "brand": "b_houseofnankingsf", "reel": "https://www.instagram.com/reel/DQZ7kAJjEDA/", "credit": "Published by @kqedfood (KQED’s Check, Please! Bay Area) with Kathy Fang at House of Nanking, San Francisco.", "clip": true},
  {"by": "festusfeasts", "place": "House of Nanking", "city": "San Francisco", "brand": "b_houseofnankingsf", "reel": "https://www.instagram.com/reel/Df1OUXegnq8/", "credit": "Review by @festusfeasts at House of Nanking, San Francisco.", "clip": true},
  {"by": "festusfeasts", "place": "House of Nanking", "city": "San Francisco", "brand": "b_houseofnankingsf", "reel": "https://www.instagram.com/reel/DVTyayoFEpy/", "credit": "Review by @festusfeasts with @sherryeatworld and Kathy Fang at House of Nanking, San Francisco.", "clip": true, "featuring": ["sherryeatworld"]},
  {"by": "hellahansel", "place": "House of Nanking", "city": "San Francisco", "brand": "b_houseofnankingsf", "reel": "https://www.instagram.com/reel/DSgqCtlARFr/", "credit": "Review by @hellahansel at House of Nanking, San Francisco.", "clip": true},
  {"by": "booziebrunch", "place": "Z & Y Restaurant", "city": "San Francisco", "reel": "https://www.instagram.com/reel/Df3Jf9qosVs/", "credit": "Review by @booziebrunch at Z & Y Restaurant (@zandyrestaurant), San Francisco. Crab dishes are seasonal.", "clip": true},
  {"by": "singlecatm0m", "place": "Mikiya Wagyu Shabu House", "city": "Santa Clara", "brand": "b_mikiyasantaclara", "reel": "https://www.instagram.com/reel/Df5Jx-3JZlo/", "credit": "Review by @singlecatm0m at Mikiya Wagyu Shabu House, Santa Clara. The original post also announces a membership giveaway by @mikiya.official.", "clip": "creator"},
  {"by": "_aemeriee.dance", "place": "Mrs. Ramen", "city": "Concord", "brand": "b_mrsramen", "reel": "https://www.instagram.com/reel/DboLDLIMvja/", "credit": "Review by @_aemeriee.dance at Mrs. Ramen, Concord.", "clip": true},
  {"by": "bennyeats.bayarea", "place": "Funky Elephant", "city": "Berkeley", "brand": "b_funkyelephant", "reel": "https://www.instagram.com/reel/Df5_igDJnyL/", "credit": "Review by @bennyeats.bayarea at Funky Elephant, Berkeley.", "clip": true},
  // Batch 125 — Glenn’s November 19 clips: The Cats, Vicinity, Fikscue, Thai Table and Minnie Bell’s.
  {"by": "mr.bayareafoodie", "place": "The Cats", "city": "Los Gatos", "brand": "b_thecats", "reel": "https://www.instagram.com/reel/Df6ajpzOsZx/", "credit": "Review by @mr.bayareafoodie at The Cats, Los Gatos.", "clip": true},
  {"by": "chelchomps", "place": "The Cats", "city": "Los Gatos", "brand": "b_thecats", "reel": "https://www.instagram.com/reel/Dd7lLtcSNGB/", "credit": "Review by @chelchomps at The Cats, Los Gatos. Instagram collaboration with @thecatslosgatos.", "clip": true},
  {"by": "foodie_wit_a_bootie_408", "place": "The Cats", "city": "Los Gatos", "brand": "b_thecats", "reel": "https://www.instagram.com/reel/De6xiqgBIh2/", "credit": "Review by @foodie_wit_a_bootie_408 at The Cats, Los Gatos.", "clip": true},
  {"by": "jennixchi", "place": "The Cats", "city": "Los Gatos", "brand": "b_thecats", "reel": "https://www.instagram.com/reel/DZkpO72gT7c/", "credit": "Review by @jennixchi at The Cats, Los Gatos.", "clip": true},
  {"by": "bayarea_buzz", "place": "The Cats", "city": "Los Gatos", "brand": "b_thecats", "reel": "https://www.instagram.com/reel/C1Yoc-SLpAL/", "credit": "Review by @bayarea_buzz at a @mestizopaella pop-up at The Cats, Los Gatos.", "clip": "creator"},
  {"by": "willwanderforfood", "place": "Vicinity at Tasting House", "city": "Los Gatos", "reel": "https://www.instagram.com/reel/DZZt4XMON95/", "credit": "Review by @willwanderforfood at Vicinity, the tasting menu inside Tasting House, Los Gatos.", "clip": true},
  {"by": "orangeginger", "place": "Fikscue Craft Barbecue", "city": "Alameda", "brand": "b_fikscuealameda", "reel": "https://www.instagram.com/reel/Df8MTdZNl96/", "credit": "Review by @orangeginger at Fikscue Craft Barbecue, Alameda.", "clip": true},
  {"by": "sfbaydiaries", "place": "Fikscue Craft Barbecue", "city": "Alameda", "brand": "b_fikscuealameda", "reel": "https://www.instagram.com/reel/DavbcdNpszy/", "credit": "Review by @sfbaydiaries at Fikscue Craft Barbecue, Alameda.", "clip": true},
  {"by": "justjasminesingh", "place": "Fikscue Craft Barbecue", "city": "Alameda", "brand": "b_fikscuealameda", "reel": "https://www.instagram.com/reel/DYvVFpxP_YQ/", "credit": "Review by @justjasminesingh at Fikscue Craft Barbecue, Alameda.", "clip": true},
  {"by": "thaitableberkeley", "place": "Thai Table", "city": "Berkeley", "brand": "b_thaitableberkeley", "reel": "https://www.instagram.com/reel/Dew2j0Xi4_H/", "credit": "Posted by @thaitableberkeley.", "clip": "creator"},
  {"by": "booziebrunch", "place": "Minnie Bell’s Soul Movement", "city": "San Francisco", "brand": "b_minniebellssf", "reel": "https://www.instagram.com/reel/Df5kWtZP3rn/", "credit": "Review by @booziebrunch at Minnie Bell’s Soul Movement, San Francisco.", "clip": true},
  {"by": "snackateriansf", "place": "Minnie Bell’s Soul Movement", "city": "San Francisco", "brand": "b_minniebellssf", "reel": "https://www.instagram.com/reel/DCDaOJtvMyx/", "credit": "Review by @snackateriansf at Minnie Bell’s Soul Movement, San Francisco.", "clip": true},
  {"by": "festusfeasts", "place": "Minnie Bell’s Soul Movement", "city": "San Francisco", "brand": "b_minniebellssf", "reel": "https://www.instagram.com/reel/DbZKVpSgc6c/", "credit": "Review by @festusfeasts with @nikkiblades at Minnie Bell’s Soul Movement, San Francisco.", "clip": true},
  {"by": "sfbaydiaries", "place": "Minnie Bell’s Soul Movement", "city": "San Francisco", "brand": "b_minniebellssf", "reel": "https://www.instagram.com/reel/DHB_5Z_h7h6/", "credit": "Review by @sfbaydiaries at Minnie Bell’s Soul Movement, San Francisco. Prices shown are from March 2025.", "clip": true},
  {"by": "thesnacksensei", "place": "Minnie Bell’s Soul Movement", "city": "Emeryville", "brand": "b_minniebellssf", "reel": "https://www.instagram.com/reel/CwmJD7xIoOC/", "credit": "Review by @thesnacksensei at Minnie Bell’s earlier Emeryville location, August 2023.", "clip": "creator"},
  {"by": "bestinthegamme", "place": "Minnie Bell’s Soul Movement", "city": "San Francisco", "brand": "b_minniebellssf", "reel": "https://www.instagram.com/reel/DeLGoVRvsFQ/", "credit": "Review by @bestinthegamme at Minnie Bell’s Soul Movement, San Francisco.", "clip": "creator"},
  {"by": "naeemahtravels", "place": "Minnie Bell’s Soul Movement", "city": "San Francisco", "brand": "b_minniebellssf", "reel": "https://www.instagram.com/reel/DWKeR_XEgTX/", "credit": "Review by @naeemahtravels at Minnie Bell’s Soul Movement, San Francisco.", "clip": "creator"},
  {"by": "hungryhungryheejin", "place": "Minnie Bell’s Soul Movement", "city": "San Francisco", "brand": "b_minniebellssf", "reel": "https://www.instagram.com/reel/DJdSNeGxD7E/", "credit": "Review by @hungryhungryheejin at Minnie Bell’s Soul Movement, San Francisco.", "clip": "creator"},

  // Batch 126 — Glenn’s November 20 Tada Ramen & Yakitori intake.
  {"by": "hangrypotato", "place": "Tada Ramen & Yakitori", "city": "Oakland", "brand": "b_tadaramen", "reel": "https://www.instagram.com/reel/Df6A1uvBPUs/", "credit": "Review by @hangrypotato at Tada Ramen & Yakitori, Oakland.", "clip": true},
  {"by": "bayarea.foodie.adventures", "place": "Tada Ramen & Yakitori", "city": "Oakland", "brand": "b_tadaramen", "reel": "https://www.instagram.com/reel/DHKVpHTPMMR/", "credit": "Review by @bayarea.foodie.adventures at Tada Ramen & Yakitori, Oakland.", "clip": true},
  {"by": "foodandsachi", "place": "Tada Ramen & Yakitori", "city": "Oakland", "brand": "b_tadaramen", "reel": "https://www.instagram.com/reel/DVUhZSYksN1/", "credit": "Review by @foodandsachi at Tada Ramen & Yakitori, Oakland.", "clip": true},
  {"by": "yunamomi.mood", "place": "Tada Ramen & Yakitori", "city": "Oakland", "brand": "b_tadaramen", "reel": "https://www.instagram.com/reel/DfqVk-6xyBo/", "credit": "Review by @yunamomi.mood at Tada Ramen & Yakitori, Oakland.", "clip": true},
  {"by": "bayarea_foodogram", "place": "Tada Ramen & Yakitori", "city": "Oakland", "brand": "b_tadaramen", "reel": "https://www.instagram.com/reel/De0SazxourG/", "credit": "Review by @bayarea_foodogram at Tada Ramen & Yakitori, Oakland. Specials shown in the original post are subject to change.", "clip": "creator"},

  // Batch 127 — November 20–22. Original posting handles are preserved.
  {"by": "eatswithglory", "place": "Nono’s Doughnuts & Cafe", "city": "Berkeley", "brand": "b_nonosdoughnutsberkeley", "reel": "https://www.instagram.com/reel/Df-mCgNvvlZ/", "credit": "Review by @eatswithglory at Nono’s Doughnuts & Cafe, Berkeley.", "clip": "creator"},
  {"by": "vrutichokshi", "place": "Hed Verythai — Downtown", "city": "San Francisco", "brand": "b_hedverythaidowntown", "reel": "https://www.instagram.com/reel/Da6x2hXhrfX/", "credit": "Review by @vrutichokshi at Hed Verythai — Downtown, San Francisco.", "clip": true},
  {"by": "pimchanyum", "place": "Hed Verythai — Japantown", "city": "San Francisco", "brand": "b_hedverythaijapantown", "reel": "https://www.instagram.com/reel/Df8XkucPCem/", "credit": "Review by @pimchanyum at Hed Verythai — Japantown, San Francisco.", "clip": true},
  {"by": "hangryhenny_", "place": "Hed Verythai — Japantown", "city": "San Francisco", "brand": "b_hedverythaijapantown", "reel": "https://www.instagram.com/reel/Df5VRgWhlWm/", "credit": "Review by @hangryhenny_ at Hed Verythai in Japantown, San Francisco. The creator disclosed an invitation.", "clip": true},
  {"by": "ch0ubella", "place": "Hed Verythai — Japantown", "city": "San Francisco", "brand": "b_hedverythaijapantown", "reel": "https://www.instagram.com/reel/Df0-LuGROQk/", "credit": "Review by @ch0ubella at Hed Verythai — Japantown, San Francisco.", "clip": true},
  {"by": "staycation.sfbayarea", "place": "Hed Verythai — Japantown", "city": "San Francisco", "brand": "b_hedverythaijapantown", "reel": "https://www.instagram.com/reel/Df0GTr-ymbQ/", "credit": "Opening coverage by @staycation.sfbayarea at Hed Verythai’s Japantown location.", "clip": true},
  {"by": "foodieberrie", "place": "Hoagie's World of Hoagies", "city": "Berkeley", "brand": "b_worldofhoagies", "reel": "https://www.instagram.com/reel/Df8LzcUv5lt/", "credit": "Review by @foodieberrie at Hoagie's World of Hoagies, Berkeley.", "clip": true},
  {"by": "cheycheyfromthebay", "place": "R&G Lounge", "city": "San Francisco", "brand": "b_rglounge", "reel": "https://www.instagram.com/reel/Df_d6vLJIpa/", "credit": "Review by @cheycheyfromthebay at the original San Francisco R&G Lounge. The post also discusses the Las Vegas expansion.", "clip": true},
  {"by": "hungere.for.diy", "place": "Nono’s Doughnuts & Cafe", "city": "Berkeley", "brand": "b_nonosdoughnutsberkeley", "reel": "https://www.instagram.com/reel/DgAfle6pzXW/", "credit": "Review by @hungere.for.diy at Nono’s Doughnuts & Cafe, Berkeley.", "clip": "creator"},
  {"by": "ieat.bayarea", "place": "El Portal Mexican Restaurant", "city": "San Leandro", "brand": "b_elportalsanleandro", "reel": "https://www.instagram.com/reel/Df-7hjpP69s/", "credit": "Review by @ieat.bayarea at El Portal Mexican Restaurant, San Leandro. Specials and prices shown are from the original post.", "clip": "creator"},
  {"by": "ivkicks", "place": "Katsu Burger", "city": "Santa Clara", "brand": "b_katsuburgersantaclara", "reel": "https://www.instagram.com/reel/DgAs7dMvqXF/", "credit": "Review by @ivkicks at Katsu Burger, Santa Clara.", "clip": true},
  {"by": "eatwithsie", "place": "Yonsei Handrolls — Oakland", "city": "Oakland", "brand": "b_yonseihandrollsoakland", "reel": "https://www.instagram.com/reel/DgBf8Hkp0BO/", "credit": "Review by @eatwithsie at Yonsei Handrolls — Oakland, Oakland.", "clip": true},
  {"by": "cestalmoco", "place": "Wooga Korean BBQ", "city": "Cupertino", "brand": "b_woogakoreanbbq", "reel": "https://www.instagram.com/reel/DgBQHFdTG9z/", "credit": "Review by @cestalmoco at Wooga Korean BBQ, Cupertino.", "clip": "creator"},
  {"by": "the.artofchiro", "place": "Ube Bae", "city": "Bay Area", "brand": "b_ubebae", "reel": "https://www.instagram.com/reel/Df5YFp5Broh/", "credit": "Posted by @the.artofchiro featuring @theubebae cookies.", "clip": true},
  {"by": "thesnacksensei", "place": "Yemen Cafe & Restaurant", "city": "Richmond", "brand": "b_yemencaferichmond", "reel": "https://www.instagram.com/reel/DXc-UjVDU-5/", "credit": "Review by @thesnacksensei at Yemen Cafe & Restaurant, Richmond.", "clip": true},
  {"by": "bayarea_fooddreamz", "place": "Yemen Cafe & Restaurant", "city": "Richmond", "brand": "b_yemencaferichmond", "reel": "https://www.instagram.com/reel/DcRx7K6yVyd/", "credit": "Review by @bayarea_fooddreamz at Yemen Cafe & Restaurant, Richmond.", "clip": true},
  {"by": "grubwitmike", "place": "Yemen Cafe & Restaurant", "city": "Richmond", "brand": "b_yemencaferichmond", "reel": "https://www.instagram.com/reel/DaHBSSDRpMl/", "credit": "Review by @grubwitmike at Yemen Cafe & Restaurant, Richmond.", "clip": true},
  {"by": "hungere.for.diy", "place": "Ruay Mitr Chicken & Rice", "city": "San Francisco", "brand": "b_ruaymitr", "reel": "https://www.instagram.com/reel/DgDJhfIJstS/", "credit": "Review by @hungere.for.diy at Ruay Mitr Chicken & Rice, San Francisco.", "clip": true},

  // Batch 128 — November 22–23.
  {"by": "thesnacksensei", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/DW7i150CL8L/", "credit": "Review by @thesnacksensei at Nan Hot Pot, San Francisco.", "clip": true},
  {"by": "xo.pinsta", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/DeiJPySNkVT/", "credit": "Review by @xo.pinsta at Nan Hot Pot, San Francisco.", "clip": true},
  {"by": "charlie_and_cyn", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/DecWOWbu_tR/", "credit": "Review by @charlie_and_cyn at Nan Hot Pot, San Francisco. The creator disclosed that the visit was hosted.", "clip": true},
  {"by": "lifebyvivien", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/DeXg998yUeB/", "credit": "Review by @lifebyvivien at Nan Hot Pot, San Francisco.", "clip": "creator", "featuring": ["xo.pinsta"]},
  {"by": "grubwitmike", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/Dd5DeuePwep/", "credit": "Review by @grubwitmike at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "lub.to.eat", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/DdvKY8YsGHt/", "credit": "Review by @lub.to.eat at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "ugcwith_diana", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/Ddig0PwTzfx/", "credit": "Review by @ugcwith_diana at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "wendan.vs.world", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/DdNHQd4P1Rc/", "credit": "Posted by @wendan.vs.world with @nanhotpotsf at Nan Hot Pot, San Francisco.", "clip": true},
  {"by": "notahamsterttv", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/Dc33CZEM40-/", "credit": "Review by @notahamsterttv at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "goyuliiago", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/Dc1v9M9yEG3/", "credit": "Review by @goyuliiago at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "thesnobbiefoodie", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/DcujQ51J8Jd/", "credit": "Review by @thesnobbiefoodie at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "pimchanyum", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/DcADnlnT_6c/", "credit": "Review by @pimchanyum at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "foodandsachi", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/Db_iehbSiSK/", "credit": "Review by @foodandsachi at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "yogetasworld", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/Db7YUOaOYIM/", "credit": "Review by @yogetasworld at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "itsjessandsteven", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/DbzQO0kBOWm/", "credit": "Review by @itsjessandsteven at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "phoebe8food", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/Dbd6n6-tjCw/", "credit": "Review by @phoebe8food at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "sfbayfood", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/DbZ722MCOcQ/", "credit": "Review by @sfbayfood at Nan Hot Pot, San Francisco.", "clip": "creator"},
  {"by": "drooling.bae", "place": "Pineapple Thai", "city": "Cupertino", "brand": "b_pineapplethaicupertino", "reel": "https://www.instagram.com/reel/DgEhsAXhzHQ/", "credit": "Review by @drooling.bae at Pineapple Thai, Cupertino.", "clip": true},
  {"by": "_whatarethechances_", "place": "Pineapple Thai", "city": "Cupertino", "brand": "b_pineapplethaicupertino", "reel": "https://www.instagram.com/reel/DcNcCrsoU2a/", "credit": "Review by @_whatarethechances_ at Pineapple Thai, Cupertino.", "clip": true},
  {"by": "foodandsachi", "place": "Pineapple Thai", "city": "Cupertino", "brand": "b_pineapplethaicupertino", "reel": "https://www.instagram.com/reel/DVcN-GAEsxY/", "credit": "Review by @foodandsachi at Pineapple Thai, Cupertino.", "clip": true},
  {"by": "lifeofanks_", "place": "Pineapple Thai", "city": "Cupertino", "brand": "b_pineapplethaicupertino", "reel": "https://www.instagram.com/reel/DVWXRMqj454/", "credit": "Review by @lifeofanks_ at Pineapple Thai, Cupertino.", "clip": "creator"},
  {"by": "elixayala", "place": "Pineapple Thai", "city": "Cupertino", "brand": "b_pineapplethaicupertino", "reel": "https://www.instagram.com/reel/DUV82tjieWQ/", "credit": "Review by @elixayala at Pineapple Thai, Cupertino.", "clip": "creator"},
  {"by": "_foodieshots_", "place": "Dope Pho", "city": "Fremont", "brand": "b_dopepho", "reel": "https://www.instagram.com/reel/DgEopeUxxBj/", "credit": "Review by @_foodieshots_ at Dope Pho, Fremont.", "clip": true},
  {"by": "foodie.envy", "place": "Dope Pho", "city": "Fremont", "brand": "b_dopepho", "reel": "https://www.instagram.com/reel/Defe-7oPcoH/", "credit": "Review by @foodie.envy at Dope Pho, Fremont.", "clip": true},
  {"by": "natashabythebay", "place": "Penelope’s Coffee and Tea", "city": "Daly City", "brand": "b_penelopescoffeedalycity", "reel": "https://www.instagram.com/reel/Df09NylOD-R/", "credit": "Review by @natashabythebay at Penelope’s Coffee and Tea, Daly City.", "clip": true},

  // Batch 129 — November 23.
  {"by": "eatwithsie", "place": "Chiquo & Eva’s", "city": "Fairfield", "brand": "b_chiquoandeva", "reel": "https://www.instagram.com/reel/DgGgpXSsjYG/", "credit": "Weekend Wagyu plate pickup in Fairfield, posted by @eatwithsie. Contact @chiquoevasteaks for the pickup details.", "clip": true},
  {"by": "liveitholistic", "place": "Carabao", "city": "Napa", "brand": "b_carabao", "reel": "https://www.instagram.com/reel/DgF-Od9hwv8/", "credit": "Filmed by @liveitholistic at Carabao in Napa.", "clip": true},
  {"by": "mayakay.official", "place": "Larb Thai Food & Tapas", "city": "El Cerrito", "brand": "b_larbthaitapas", "reel": "https://www.instagram.com/reel/DgGU3kTSWxH/", "credit": "Filmed by @mayakay.official at Larb Thai Food & Tapas in El Cerrito.", "clip": true},
  {"by": "irenedony", "place": "Garlic High — Sunnyvale", "city": "Sunnyvale", "brand": "b_garlichighsunnyvale", "reel": "https://www.instagram.com/reel/DgFwR0GtSb9/", "credit": "Filmed by @irenedony at Garlic High in Sunnyvale.", "clip": true},
  {"by": "sundropeats", "place": "Nan Hot Pot", "city": "San Francisco", "brand": "b_nanhotpotsf", "reel": "https://www.instagram.com/reel/DgGQJNiSCv-/", "credit": "Filmed by @sundropeats at Nan Hot Pot in San Francisco.", "clip": "creator"},

  // Batch 130 — November 24.
  {"by": "mukbangyourmama", "place": "Z & Y Restaurant", "city": "San Francisco", "brand": "b_zandyrestaurant", "reel": "https://www.instagram.com/reel/DgGGPXKia9R/", "credit": "Review by @mukbangyourmama at Z & Y Restaurant, San Francisco.", "clip": true},
  {"by": "hungere.for.diy", "place": "Cajun Crack’n — Milpitas", "city": "Milpitas", "brand": "b_cajuncracknmilpitas", "reel": "https://www.instagram.com/reel/DgFvcAHJ3fh/", "credit": "Review by @hungere.for.diy at Cajun Crack’n — Milpitas, Milpitas.", "clip": true},
  {"by": "sherryeatworld", "place": "Niku Steakhouse", "city": "San Francisco", "brand": "b_nikusteakhousesf", "reel": "https://www.instagram.com/reel/C39WCbYr1iq/", "credit": "Review by @sherryeatworld at Niku Steakhouse, San Francisco.", "clip": true},
  {"by": "heatherr.eats", "place": "Niku Steakhouse", "city": "San Francisco", "brand": "b_nikusteakhousesf", "reel": "https://www.instagram.com/reel/DTwNFbPjIWW/", "credit": "Review by @heatherr.eats at Niku Steakhouse, San Francisco. The creator disclosed an invitation.", "clip": true},
  {"by": "thetastebud", "place": "Niku Steakhouse", "city": "San Francisco", "brand": "b_nikusteakhousesf", "reel": "https://www.instagram.com/reel/C36VQ19v7dH/", "credit": "Review by @thetastebud at Niku Steakhouse, San Francisco.", "clip": true},
  {"by": "thefoodiemon", "place": "Niku Steakhouse", "city": "San Francisco", "brand": "b_nikusteakhousesf", "reel": "https://www.instagram.com/reel/C5XXBVxLVxy/", "credit": "Review by @thefoodiemon at Niku Steakhouse, San Francisco.", "clip": "creator"},
  {"by": "alexandereatsworld", "place": "Niku Steakhouse", "city": "San Francisco", "brand": "b_nikusteakhousesf", "reel": "https://www.instagram.com/reel/DbBXlcZxQAX/", "credit": "Review by @alexandereatsworld at Niku Steakhouse, San Francisco.", "clip": "creator"},
  {"by": "fashionbyally", "place": "Niku Steakhouse", "city": "San Francisco", "brand": "b_nikusteakhousesf", "reel": "https://www.instagram.com/reel/C2-V2VKx2q_/", "credit": "Review by @fashionbyally at Niku Steakhouse, San Francisco.", "clip": "creator"},
  {"by": "festusfeasts", "place": "ACRE Kitchen & Bar", "city": "Oakland", "brand": "b_acrekitchenandbar", "reel": "https://www.instagram.com/reel/DgGyGTxAG9r/", "credit": "Review by @festusfeasts at ACRE Kitchen & Bar, Oakland. Featuring Kristi Yamaguchi.", "clip": true},
  {"by": "nomwithelaine", "place": "North Beach Pizza — San Mateo", "city": "San Mateo", "brand": "b_northbeachpizzasanmateo", "reel": "https://www.instagram.com/reel/DgGXobbStSE/", "credit": "Review by @nomwithelaine at North Beach Pizza — San Mateo, San Mateo.", "clip": true},
  {"by": "hallojessa", "place": "Nono’s Doughnuts & Cafe", "city": "Berkeley", "brand": "b_nonosdoughnutsberkeley", "reel": "https://www.instagram.com/reel/DgGJnNAPoMp/", "credit": "Review by @hallojessa at Nono’s Doughnuts & Cafe, Berkeley.", "clip": "creator"},
  {"by": "janeethefoodie", "place": "Yoeechee", "city": "San Francisco", "brand": "b_yoeecheesf", "reel": "https://www.instagram.com/reel/DZDJ1lrqtyH/", "credit": "Review by @janeethefoodie at Yoeechee, San Francisco.", "clip": true},
  {"by": "jc.eeats", "place": "Yoeechee", "city": "San Francisco", "brand": "b_yoeecheesf", "reel": "https://www.instagram.com/reel/DajYmG5pvtc/", "credit": "Review by @jc.eeats at Yoeechee, San Francisco.", "clip": true},
  {"by": "sfstandard", "place": "Yoeechee", "city": "San Francisco", "brand": "b_yoeecheesf", "reel": "https://www.instagram.com/reel/Deh29ngOqVX/", "credit": "Reported by @astridkane for @sfstandard. Edited by @danielleojedaa.", "clip": true},
  {"by": "lisa_vs_food", "place": "Yoeechee", "city": "San Francisco", "brand": "b_yoeecheesf", "reel": "https://www.instagram.com/reel/DecT11siMY1/", "credit": "Review by @lisa_vs_food at Yoeechee, San Francisco.", "clip": true},
  {"by": "itsjessandsteven", "place": "Yoeechee", "city": "San Francisco", "brand": "b_yoeecheesf", "reel": "https://www.instagram.com/reel/DeFNLL8hnYO/", "credit": "Review by @itsjessandsteven at Yoeechee, San Francisco.", "clip": "creator"},
  {"by": "kitkatvales", "place": "Yoeechee", "city": "San Francisco", "brand": "b_yoeecheesf", "reel": "https://www.instagram.com/reel/DeAwBjePvam/", "credit": "Review by @kitkatvales at Yoeechee, San Francisco.", "clip": "creator"},
  {"by": "meggyeatz", "place": "Pho Kim Long", "city": "San Jose", "brand": "b_phokimlongsanjose", "reel": "https://www.instagram.com/reel/DdhaB-NyTHY/", "credit": "Review by @meggyeatz at Pho Kim Long, San Jose.", "clip": true},
  {"by": "foodie.envy", "place": "Pho Kim Long", "city": "San Jose", "brand": "b_phokimlongsanjose", "reel": "https://www.instagram.com/reel/DdZyeLDylN-/", "credit": "Review by @foodie.envy at Pho Kim Long, San Jose.", "clip": true},
  {"by": "jakinbaycon", "place": "Pho Kim Long", "city": "San Jose", "brand": "b_phokimlongsanjose", "reel": "https://www.instagram.com/reel/Da9pD6CISTg/", "credit": "Review by @jakinbaycon at Pho Kim Long, San Jose. The post is tagged as a collaboration.", "clip": true},
  {"by": "eatswithfoodie", "place": "Pho Kim Long", "city": "San Jose", "brand": "b_phokimlongsanjose", "reel": "https://www.instagram.com/reel/DaVT5XkOIA0/", "credit": "Review by @eatswithfoodie at Pho Kim Long, San Jose.", "clip": true},
  {"by": "davefoodeats", "place": "Pho Kim Long", "city": "San Jose", "brand": "b_phokimlongsanjose", "reel": "https://www.instagram.com/reel/DaMC7Wbv6DH/", "credit": "Review by @davefoodeats at Pho Kim Long, San Jose.", "clip": "creator"},
  {"by": "foodandsachi", "place": "Hed Verythai — Japantown", "city": "San Francisco", "brand": "b_hedverythaijapantown", "reel": "https://www.instagram.com/reel/Df-dzmIviBU/", "credit": "Review by @foodandsachi at Hed Verythai — Japantown, San Francisco.", "clip": "creator"},
  {"by": "keneats_", "place": "Slice House by Tony Gemignani — Brentwood", "city": "Brentwood", "brand": "b_slicehousebrentwood", "reel": "https://www.instagram.com/reel/Df3EXquB54U/", "credit": "Review by @keneats_ at Slice House by Tony Gemignani — Brentwood, Brentwood. The creator disclosed an invitation.", "clip": true},
  {"by": "keyanajoooon", "place": "Niku Steakhouse", "city": "San Francisco", "brand": "b_nikusteakhousesf", "reel": "https://www.instagram.com/reel/DbHZ8Japk5S/", "credit": "Review by @keyanajoooon at Niku Steakhouse, San Francisco.", "clip": "creator"},
  {"by": "grubwitmike", "place": "Bun Appétit Donuts", "city": "Fremont", "brand": "b_bunappetitdonuts", "reel": "https://www.instagram.com/reel/DgGskKmR9DV/", "credit": "Review by @grubwitmike at Bun Appétit Donuts, Fremont.", "clip": true},

  // Batch 131 — November 26.
  {"by": "sjfoodgram", "place": "Yami Bowl Bar & BBQ", "city": "San Jose", "brand": "b_yamibowl", "reel": "https://www.instagram.com/reel/DgJd7GRsMWE/", "credit": "Review by @sjfoodgram at Yami Bowl Bar & BBQ, San Jose.", "clip": "creator"},
  {"by": "bayareamunchies510", "place": "Crumble & Whisk", "city": "Oakland", "brand": "b_crumbleandwhisk", "reel": "https://www.instagram.com/reel/DgJiBYWRYW3/", "credit": "Review by @bayareamunchies510 at Crumble & Whisk, Oakland.", "clip": true},
  {"by": "_whatarethechances_", "place": "Crumble & Whisk", "city": "Oakland", "brand": "b_crumbleandwhisk", "reel": "https://www.instagram.com/reel/DJA_W4XxYUN/", "credit": "Review by @_whatarethechances_ at Crumble & Whisk, Oakland.", "clip": true},
  {"by": "tundemodupee", "place": "Crumble & Whisk", "city": "Oakland", "brand": "b_crumbleandwhisk", "reel": "https://www.instagram.com/reel/DIe6aaZThz-/", "credit": "Review by @tundemodupee at Crumble & Whisk, Oakland.", "clip": true},
  {"by": "dionlimtv", "place": "Bula Pies Fiji", "city": "Vallejo", "brand": "b_bulapies", "reel": "https://www.instagram.com/reel/DgMPzRLNAv7/", "credit": "Reported by @dionlimtv at Bula Pies Fiji in Vallejo.", "clip": true},
  {"by": "hangrypotato", "place": "Favorite Indian Restaurant", "city": "Hayward", "brand": "b_favoriteindianrestaurant", "reel": "https://www.instagram.com/reel/DgL3oUwyrHA/", "credit": "Review by @hangrypotato at Favorite Indian Restaurant, Hayward. The creator thanked the restaurant for hosting.", "clip": true},
  {"by": "foodieberrie", "place": "Little Plearn Thai Kitchen", "city": "Berkeley", "brand": "b_littleplearnthaikitchen", "reel": "https://www.instagram.com/reel/DgL2Z3yy2F5/", "credit": "Review by @foodieberrie at Little Plearn Thai Kitchen, Berkeley.", "clip": true},
  {"by": "dchangshangry", "place": "Fork It Pasta To Go", "city": "San Mateo", "brand": "b_forkitpasta", "reel": "https://www.instagram.com/reel/DgMcgwtTVtA/", "credit": "Review by @dchangshangry at Fork It Pasta To Go, San Mateo.", "clip": "creator"},
  // Batch 132 — November 28.
  {"by": "thesnacksensei", "place": "Café Carrusel", "city": "Santa Rosa", "brand": "b_cafecarrusel", "reel": "https://www.instagram.com/reel/DgQfKcDzFPJ/", "credit": "Review by @thesnacksensei at Café Carrusel, Santa Rosa.", "clip": true},
  {"by": "yulmoo_l", "place": "V Pho", "city": "Campbell", "brand": "b_vpho", "reel": "https://www.instagram.com/reel/DgRJonaBi2I/", "credit": "Review by @yulmoo_l at V Pho, Campbell.", "clip": true},
  {"by": "victoria.pham17", "place": "V Pho", "city": "Campbell", "brand": "b_vpho", "reel": "https://www.instagram.com/reel/DexvVIIs713/", "credit": "Review by @victoria.pham17 at V Pho, Campbell.", "clip": true},
  {"by": "bayarea_buzz", "place": "V Pho", "city": "Campbell", "brand": "b_vpho", "reel": "https://www.instagram.com/reel/Dea6wAeoppL/", "credit": "Review by @bayarea_buzz at V Pho, Campbell.", "clip": true},
  {"by": "teawithjxsmine", "place": "V Pho", "city": "Campbell", "brand": "b_vpho", "reel": "https://www.instagram.com/reel/DbuL3NwuDsn/", "credit": "Review by @teawithjxsmine at V Pho, Campbell. The creator thanked @vpho_restaurant for the invitation.", "clip": "creator"},
  {"by": "jaimedfoodie", "place": "V Pho", "city": "Campbell", "brand": "b_vpho", "reel": "https://www.instagram.com/reel/DZlf3twvf44/", "credit": "Review by @jaimedfoodie at V Pho, Campbell.", "clip": "creator"},
  {"by": "bayarea.moms", "place": "iniBurger", "city": "Bay Area", "reel": "https://www.instagram.com/reel/DgRTFWfNdB1/", "credit": "Reviewed by @bayarea.moms at iniBurger in the Bay Area.", "clip": "creator"},
  {"by": "hotpa", "place": "Slice of Homage Pizza", "city": "Sunnyvale", "brand": "b_sohpizza", "reel": "https://www.instagram.com/reel/Df2tBqVT9xL/", "credit": "Review by @hotpa at Slice of Homage Pizza, Sunnyvale.", "clip": true},
  // Batch 133 — November 29.
  {"by": "whofedandrew", "place": "Ocean Subs", "city": "San Francisco", "brand": "b_oceansubs", "reel": "https://www.instagram.com/reel/DgTbbK9yqxI/", "credit": "Review by @whofedandrew at Ocean Subs, San Francisco.", "clip": true},
  {"by": "nomwithelaine", "place": "Hard Knox Cafe", "city": "San Francisco", "brand": "b_hardknoxcafe", "reel": "https://www.instagram.com/reel/De-De9cSraw/", "credit": "Review by @nomwithelaine at Hard Knox Cafe, San Francisco.", "clip": true},
  {"by": "martiebautista", "place": "Hard Knox Cafe", "city": "San Francisco", "brand": "b_hardknoxcafe", "reel": "https://www.instagram.com/reel/Dfx5SMMtDSa/", "credit": "Review by @martiebautista at Hard Knox Cafe on Clement Street.", "clip": true},
  {"by": "melsotel", "place": "Winky Dinky Dogs", "city": "Oakland", "brand": "b_winkydinkydogs", "reel": "https://www.instagram.com/reel/DVaZaxwgqRr/", "credit": "Review by @melsotel, shared by @thewinkydinkydogs in Oakland.", "clip": true},
  {"by": "sfbayfood", "place": "Surisan", "city": "San Francisco", "brand": "b_surisan", "reel": "https://www.instagram.com/reel/DgE41bYCG0H/", "credit": "Review by @sfbayfood at Surisan, San Francisco.", "clip": true},
  {"by": "irenedony", "place": "Surisan", "city": "San Francisco", "brand": "b_surisan", "reel": "https://www.instagram.com/reel/DeZZmQ4NIsq/", "credit": "Review by @irenedony at Surisan, San Francisco.", "clip": true},
  {"by": "bayarea.foodie.adventures", "place": "Surisan", "city": "San Francisco", "brand": "b_surisan", "reel": "https://www.instagram.com/reel/Dd-YIgTJzf1/", "credit": "Review by @bayarea.foodie.adventures at Surisan, San Francisco.", "clip": true},
  {"by": "zoegabon", "place": "Surisan", "city": "San Francisco", "brand": "b_surisan", "reel": "https://www.instagram.com/reel/DdYBnRRvZjt/", "credit": "Review by @zoegabon at Surisan, San Francisco.", "clip": "creator"},
  {"by": "eatwith_ange", "place": "Surisan", "city": "San Francisco", "brand": "b_surisan", "reel": "https://www.instagram.com/reel/DbL6d2oyBRs/", "credit": "Review by @eatwith_ange at Surisan, San Francisco.", "clip": "creator"},
  {"by": "food_adventures21", "place": "Surisan", "city": "San Francisco", "brand": "b_surisan", "reel": "https://www.instagram.com/reel/DbEF74Ipsz5/", "credit": "Review by @food_adventures21 at Surisan, San Francisco.", "clip": "creator"},
  {"by": "whatbexsaid", "place": "Surisan", "city": "San Francisco", "brand": "b_surisan", "reel": "https://www.instagram.com/reel/DaoHgGByf86/", "credit": "Review by @whatbexsaid at Surisan, San Francisco.", "clip": "creator"},
  {"by": "officialdannyali", "place": "Surisan", "city": "San Francisco", "brand": "b_surisan", "reel": "https://www.instagram.com/reel/DaVm_FSPUFy/", "credit": "Review by @officialdannyali at Surisan, San Francisco. Surisan hosted the visit.", "clip": "creator"},
  {"by": "agnespittioni", "place": "Surisan", "city": "San Francisco", "brand": "b_surisan", "reel": "https://www.instagram.com/reel/DaPCqK_Mp5o/", "credit": "Review by @agnespittioni at Surisan, San Francisco.", "clip": "creator"},
  {"by": "rsvpwithdanii", "place": "Surisan", "city": "San Francisco", "brand": "b_surisan", "reel": "https://www.instagram.com/reel/DaNpc1sRw8W/", "credit": "Review by @rsvpwithdanii at Surisan, San Francisco.", "clip": "creator"},
  {"by": "takeoutwithtuck", "place": "Winky Dinky Dogs", "city": "Oakland", "brand": "b_winkydinkydogs", "reel": "https://www.instagram.com/reel/DL8Qv3ySodm/", "credit": "Review by @takeoutwithtuck at Winky Dinky Dogs, Oakland.", "clip": true},
  {"by": "mayorbarbaralee", "place": "Winky Dinky Dogs at the Oakland Black-Eyed Pea Festival", "city": "Oakland", "brand": "b_winkydinkydogs", "reel": "https://www.instagram.com/p/Ddb3bNaBR-O/", "credit": "Posted by @mayorbarbaralee at the Oakland Black-Eyed Pea Festival on Telegraph Avenue.", "clip": true},
  // Batch 134.
  {"by": "thesnacksensei", "place": "United Mexican Bar & Grill", "city": "Hayward", "brand": "b_unitedmexicanbarandgrill", "reel": "https://www.instagram.com/reel/DgVqLtFTZgS/", "credit": "Review by @thesnacksensei at United Mexican Bar & Grill in Hayward.", "clip": true},
  {"by": "sierra.eats.8", "place": "Nono’s Doughnuts & Cafe", "city": "Berkeley", "brand": "b_nonosdoughnutsberkeley", "reel": "https://www.instagram.com/reel/DgVw_SAylX3/", "credit": "Review by @sierra.eats.8 at Nono’s Doughnuts & Cafe in Berkeley.", "clip": true},
  {"by": "baeareafo0die", "place": "Spinning Dough", "city": "Millbrae", "brand": "b_spinningdough", "reel": "https://www.instagram.com/reel/DgXuexKRjAQ/", "credit": "Posted by @baeareafo0die at Spinning Dough in Millbrae. The creator wrote the lyrics and credits Joanna as the singer.", "clip": true},
  {"by": "liviaxdoll_", "place": "MT Music BBQ & Bar", "city": "Richmond", "brand": "b_mtmusicrichmond", "reel": "https://www.instagram.com/reel/DfiIrdPPwLz/", "credit": "Reviewed by @liviaxdoll_ in collaboration with @mtmusicrestaurant."},
  // Batch 135.
  {"by": "liveitholistic", "place": "Lucky Three Seven", "city": "Oakland", "brand": "b_luckythreeseven", "reel": "https://www.instagram.com/reel/DgX6Z8VBSuB/", "credit": "Review by @liveitholistic at Lucky Three Seven, Oakland.", "clip": true},
  {"by": "heraldh", "place": "Wagyu Factory", "city": "Oakland", "brand": "b_wagyufactoryoakland", "reel": "https://www.instagram.com/reel/DgazpBqS5Df/", "credit": "Review by @heraldh at Wagyu Factory, Oakland. Check the restaurant for current prices and offerings.", "clip": true},
  {"by": "yummylouey", "place": "Mumu Hot Pot — Pleasanton", "city": "Pleasanton", "brand": "b_mumuhotpotpleasanton", "reel": "https://www.instagram.com/reel/DgayiTaBsQ6/", "credit": "Review by @yummylouey at Mumu Hot Pot — Pleasanton, Pleasanton.", "clip": true},
  {"by": "yourglobalfoodiebff", "place": "Thanh Long", "city": "San Francisco", "brand": "b_thanhlong", "reel": "https://www.instagram.com/reel/C7AUP7FyQiR/", "credit": "Review by @yourglobalfoodiebff at Thanh Long, San Francisco.", "clip": true},
  {"by": "taranexploro", "place": "Thanh Long", "city": "San Francisco", "brand": "b_thanhlong", "reel": "https://www.instagram.com/reel/Df59fX4sNb5/", "credit": "Review by @taranexploro at Thanh Long, San Francisco.", "clip": true},
  {"by": "thesauceboss_", "place": "Thanh Long", "city": "San Francisco", "brand": "b_thanhlong", "reel": "https://www.instagram.com/reel/Dgbbo2vSkHf/", "credit": "Review by @thesauceboss_ at Thanh Long, San Francisco.", "clip": true},
  {"by": "thesnacksensei", "place": "Thanh Long", "city": "San Francisco", "brand": "b_thanhlong", "reel": "https://www.instagram.com/reel/DUpP5XuEVev/", "credit": "Review by @thesnacksensei at Thanh Long, San Francisco.", "clip": true},
  {"by": "snackateriansf", "place": "Thanh Long", "city": "San Francisco", "brand": "b_thanhlong", "reel": "https://www.instagram.com/reel/DN1FQ8CwsXF/", "credit": "Review by @snackateriansf at Thanh Long, San Francisco.", "clip": true},
  {"by": "daeatzwitbri", "place": "Thanh Long", "city": "San Francisco", "brand": "b_thanhlong", "reel": "https://www.instagram.com/reel/CvXdB43t3H_/", "credit": "Review by @daeatzwitbri at Thanh Long, San Francisco.", "clip": true},
  {"by": "mama_sheedz", "place": "Thanh Long", "city": "San Francisco", "brand": "b_thanhlong", "reel": "https://www.instagram.com/reel/DSEaHOAkScz/", "credit": "Review by @mama_sheedz at Thanh Long, San Francisco.", "clip": true},
  {"by": "bayarea_fooddreamz", "place": "Thanh Long", "city": "San Francisco", "brand": "b_thanhlong", "reel": "https://www.instagram.com/reel/DBhdqiYN0TF/", "credit": "Review by @bayarea_fooddreamz at Thanh Long, San Francisco.", "clip": true},
  {"by": "younggotflavors", "place": "Thanh Long", "city": "San Francisco", "brand": "b_thanhlong", "reel": "https://www.instagram.com/reel/DQuH3TfDpTJ/", "credit": "Review by @younggotflavors at Thanh Long, San Francisco.", "clip": true},
  // Batch 136.
  {"by": "sierra.eats.8", "place": "Hoagie’s World of Hoagies", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DgbPiXSIYT8/", "credit": "Review by @sierra.eats.8 at Hoagie’s World of Hoagies, Berkeley.", "clip": true, "brand": "b_worldofhoagies"},
  {"by": "mitsblog", "place": "Must Be Thai & Bar", "city": "San Jose", "reel": "https://www.instagram.com/reel/DgY5yZqPYcj/", "credit": "Review by @mitsblog at Must Be Thai & Bar, San Jose.", "clip": true, "brand": "b_mustbethaisanpedro"},
  {"by": "_foodieshots_", "place": "Must Be Thai & Bar", "city": "San Jose", "reel": "https://www.instagram.com/reel/DgJuW50xu1M/", "credit": "Review by @_foodieshots_ at Must Be Thai & Bar, San Jose.", "clip": true, "brand": "b_mustbethaisanpedro"},
  {"by": "martiwantsmore", "place": "Must Be Thai & Bar", "city": "San Jose", "reel": "https://www.instagram.com/reel/DgJWPDCztP6/", "credit": "Review by @martiwantsmore at Must Be Thai & Bar, San Jose.", "clip": true, "brand": "b_mustbethaisanpedro"},
  {"by": "_whatarethechances_", "place": "Must Be Thai & Bar", "city": "San Jose", "reel": "https://www.instagram.com/reel/Df8v5YtoPus/", "credit": "Review by @_whatarethechances_ at Must Be Thai & Bar, San Jose. See the restaurant’s site for current brunch hours.", "clip": true, "brand": "b_mustbethaisanpedro"},
  {"by": "alexandereatsworld", "place": "Hook Fish Co. — Outer Sunset", "city": "San Francisco", "reel": "https://www.instagram.com/reel/DgbVePQRTGe/", "credit": "Review by @alexandereatsworld at Hook Fish Co. — Outer Sunset, San Francisco.", "clip": true, "brand": "b_hookfishcooutersunset"},
  {"by": "eileenhuynher", "place": "Hook Fish Co. — Outer Sunset", "city": "San Francisco", "reel": "https://www.instagram.com/reel/DUUYgi1jdlM/", "credit": "Review by @eileenhuynher at Hook Fish Co. — Outer Sunset, San Francisco.", "clip": true, "brand": "b_hookfishcooutersunset"},
  {"by": "foodgiveness", "place": "Hook Fish Co. — Outer Sunset", "city": "San Francisco", "reel": "https://www.instagram.com/reel/DYTSsUPTtgu/", "credit": "Review by @foodgiveness at Hook Fish Co. — Outer Sunset, San Francisco.", "clip": true, "brand": "b_hookfishcooutersunset"},
  {"by": "thesnacksensei", "place": "Hook Fish Co. — Outer Sunset", "city": "San Francisco", "reel": "https://www.instagram.com/reel/DdAHHtkSlvO/", "credit": "Review by @thesnacksensei at Hook Fish Co. — Outer Sunset, San Francisco.", "clip": true, "brand": "b_hookfishcooutersunset"},
  {"by": "forkandscore", "place": "Hook Fish Co. — Outer Sunset", "city": "San Francisco", "reel": "https://www.instagram.com/reel/DQEoAVljYde/", "credit": "Review by @forkandscore at Hook Fish Co. — Outer Sunset, San Francisco.", "clip": true, "brand": "b_hookfishcooutersunset"},
  {"by": "chefmelissaking", "place": "Hook Fish Co. — Outer Sunset", "city": "San Francisco", "reel": "https://www.instagram.com/reel/DHn_nXcxEL2/", "credit": "Review by @chefmelissaking at Hook Fish Co. — Outer Sunset, San Francisco.", "clip": true, "brand": "b_hookfishcooutersunset"},
  {"by": "chumperjreats", "place": "Hook Fish Co. — Outer Sunset", "city": "San Francisco", "reel": "https://www.instagram.com/reel/Cn7a4SgDwEp/", "credit": "Review by @chumperjreats at Hook Fish Co. — Outer Sunset, San Francisco.", "clip": true, "brand": "b_hookfishcooutersunset"},
  {"by": "tonycufoodandtravel", "place": "Hook Fish Co. — Outer Sunset", "city": "San Francisco", "reel": "https://www.instagram.com/reel/C9z4V95J1xk/", "credit": "Review by @tonycufoodandtravel at Hook Fish Co. — Outer Sunset, San Francisco.", "clip": true, "brand": "b_hookfishcooutersunset"},
  {"by": "d_baylock_", "place": "The Station Smashburgers", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DgbQNFVxe8O/", "credit": "Review by @d_baylock_ at The Station Smashburgers, Berkeley.", "clip": true, "brand": "b_thestationberkeley"},
  {"by": "valinthebay_", "place": "The Station Smashburgers", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DWh37PziWke/", "credit": "Review by @valinthebay_ at The Station Smashburgers, Berkeley. The creator disclosed a gifted visit.", "clip": true, "brand": "b_thestationberkeley"},
  {"by": "eatwithnora", "place": "The Station Smashburgers", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DZY4C8DCJ2G/", "credit": "Review by @eatwithnora at The Station Smashburgers, Berkeley.", "clip": true, "brand": "b_thestationberkeley"},
  {"by": "aztec.ed", "place": "Southside Station", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DYckknfuUU2/", "credit": "Review by @aztec.ed at Southside Station, Berkeley.", "clip": "creator"},
  {"by": "bylauraarante", "place": "Little Lucca", "city": "South San Francisco", "reel": "https://www.instagram.com/reel/DgaqiNPyE_d/", "credit": "Review by @bylauraarante at Little Lucca, South San Francisco.", "clip": true, "brand": "b_littleluccasouthsf"},
  {"by": "festusfeasts", "place": "Little Lucca — Burlingame", "city": "Burlingame", "reel": "https://www.instagram.com/reel/Df8RZmhN160/", "credit": "Review by @festusfeasts at Little Lucca — Burlingame, Burlingame.", "clip": true, "brand": "b_littleluccaburlingame"},
  {"by": "munchiemood", "place": "Little Lucca", "city": "Bay Area", "reel": "https://www.instagram.com/reel/DYN8vujM3bN/", "credit": "Review by @munchiemood. The picnic is filmed near the Golden Gate Bridge.", "clip": "creator"},
  {"by": "foodgiveness", "place": "Little Lucca", "city": "South San Francisco", "reel": "https://www.instagram.com/reel/DYDtmsoJwaD/", "credit": "Review by @foodgiveness at Little Lucca, South San Francisco.", "clip": true, "brand": "b_littleluccasouthsf"},
  {"by": "bayarea.maganda.eats", "place": "Little Lucca", "city": "South San Francisco", "reel": "https://www.instagram.com/reel/DV4nH7LD9wL/", "credit": "Review by @bayarea.maganda.eats at Little Lucca in South San Francisco.", "clip": true, "brand": "b_littleluccasouthsf"},
  {"by": "hungry4munchies", "place": "Little Lucca", "city": "South San Francisco", "reel": "https://www.instagram.com/reel/DNOxNvYSmAf/", "credit": "Review by @hungry4munchies at Little Lucca in South San Francisco.", "clip": true, "brand": "b_littleluccasouthsf"},
  {"by": "foodandfunfinds", "place": "Little Lucca", "city": "South San Francisco", "reel": "https://www.instagram.com/reel/DOjbNEzAU-B/", "credit": "Review by @foodandfunfinds at Little Lucca in South San Francisco.", "clip": true, "brand": "b_littleluccasouthsf"},
  {"by": "hotpa", "place": "Lulu’s Little Kitchen", "city": "Albany", "reel": "https://www.instagram.com/reel/DgawCdfTfaX/", "credit": "Review by @hotpa at Lulu’s Little Kitchen in Albany.", "clip": true, "brand": "b_luluslittlekitchenalbany"},
  // Batch 137.
  {"by": "adamjthelawyer", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/DTQ4zKOEi_m/", "credit": "Review by @adamjthelawyer at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "taranexploro", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/DQ-qBYvkflD/", "credit": "Review by @taranexploro at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "halalfoodiesbayarea", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/DU7C4YjiX_L/", "credit": "Review by @halalfoodiesbayarea at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "girl_being_crazy", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/DTWureWDucM/", "credit": "Review by @girl_being_crazy at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "chopstickfoodies", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/DedrzuzBvIZ/", "credit": "Review by @chopstickfoodies at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "aly_eats_cali", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/Df8V0OwBEkY/", "credit": "Review by @aly_eats_cali at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "bayareakebhukkad", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/DBFgBHRv_O8/", "credit": "Review by @bayareakebhukkad at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "hijabifoodieexplores", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/DELNHFjyQv9/", "credit": "Review by @hijabifoodieexplores at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "annna_eats", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/DfTgzH2xQ5u/", "credit": "Review by @annna_eats at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "yagun.eats", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/DeXte7chwCf/", "credit": "Review by @yagun.eats at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "manakishoven", "place": "Manakish Oven & Grill", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/Dfn8EmzEqsf/", "credit": "Posted by @manakishoven. Archived Thanksgiving 2026 feature.", "clip": true, "brand": "b_manakishoven"},
  {"by": "charweeezy", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/DAW9nXlSRRB/", "credit": "Review by @charweeezy at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "thesnacksensei", "place": "Manakish Oven & Grill", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/CxuRlN2LBHB/", "credit": "Review by @thesnacksensei at Manakish Oven & Grill, Walnut Creek.", "clip": true, "brand": "b_manakishoven"},
  {"by": "charweeezy", "place": "Manakish Oven & Grill", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/C-_YaskStOA/", "credit": "Review by @charweeezy at Manakish Oven & Grill, Walnut Creek.", "clip": true, "brand": "b_manakishoven"},
  {"by": "thesnobbiefoodie", "place": "Manakish Oven & Grill", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DePIx-ZJU5R/", "credit": "Review by @thesnobbiefoodie at Manakish Oven & Grill, Walnut Creek.", "clip": true, "brand": "b_manakishoven"},
  {"by": "teawithjxsmine", "place": "Manakish Oven & Grill — San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/DUUMLusAWnk/", "credit": "Review by @teawithjxsmine at Manakish Oven & Grill — San Jose, San Jose.", "clip": true, "brand": "b_manakishovensanjose"},
  {"by": "munchiesforthegram", "place": "Manakish Oven & Grill", "city": "", "reel": "https://www.instagram.com/reel/DdMe0qpJK-J/", "credit": "Review by @munchiesforthegram at Manakish Oven & Grill.", "clip": true},
  {"by": "festusfeasts", "place": "Deli Board", "city": "San Francisco", "reel": "https://www.instagram.com/reel/DgdtkJHC1WE/", "credit": "Review by @festusfeasts at Deli Board, San Francisco.", "clip": true, "brand": "b_deliboard"},
  {"by": "thesnacksensei", "place": "La Parrilla Loca", "city": "Oakland", "reel": "https://www.instagram.com/reel/DgeByc2IJ6P/", "credit": "Review by @thesnacksensei at La Parrilla Loca, Oakland.", "clip": true, "brand": "b_laparrillalocaoakland"},
  {"by": "snackateriansf", "place": "La Parrilla Loca", "city": "Oakland", "reel": "https://www.instagram.com/reel/CtmmTCHu9f4/", "credit": "Review by @snackateriansf at La Parrilla Loca, Oakland.", "clip": true, "brand": "b_laparrillalocaoakland"},
  {"by": "laselloutt", "place": "La Parrilla Loca", "city": "Oakland", "reel": "https://www.instagram.com/reel/DeVUr7DoG2I/", "credit": "Review by @laselloutt at La Parrilla Loca, Oakland.", "clip": true, "brand": "b_laparrillalocaoakland"},
  {"by": "yetiornot", "place": "La Parrilla Loca", "city": "Oakland", "reel": "https://www.instagram.com/reel/Dd04zz0MzSB/", "credit": "Review by @yetiornot at La Parrilla Loca, Oakland.", "clip": true, "brand": "b_laparrillalocaoakland"},
  {"by": "soyalelucatero", "place": "La Parrilla Loca", "city": "Oakland", "reel": "https://www.instagram.com/reel/DMtxVP4prPy/", "credit": "Review by @soyalelucatero at La Parrilla Loca, Oakland.", "clip": true, "brand": "b_laparrillalocaoakland"},
  {"by": "takeoutwithtuck", "place": "Chef Green", "city": "Oakland", "reel": "https://www.instagram.com/reel/Df0a5dYhHm4/", "credit": "Bay Area fried-fish roundup by @takeoutwithtuck, including @chefgreen510.", "clip": true, "brand": "b_chefgreen510"},
  {"by": "ilisaeatssf", "place": "Jin Pot Shabu House", "city": "San Francisco", "reel": "https://www.instagram.com/reel/Dgd0-Q6h-U9/", "credit": "Review by @ilisaeatssf at Jin Pot Shabu House, San Francisco.", "clip": true, "brand": "b_jinpotshabuhouse"},
  {"by": "lovemissfit", "place": "TeaZenTea — Brentwood", "city": "Brentwood", "reel": "https://www.instagram.com/reel/DgeXOmMuD_K/", "credit": "Review by @lovemissfit at TeaZenTea — Brentwood, Brentwood.", "clip": true, "brand": "b_teazenteabrentwood"},
  {"by": "bayarea.maganda.eats", "place": "TeaZenTea — Brentwood", "city": "Brentwood", "reel": "https://www.instagram.com/reel/DgDZtjCPYv0/", "credit": "Review by @bayarea.maganda.eats at TeaZenTea — Brentwood, Brentwood.", "clip": true, "brand": "b_teazenteabrentwood"},
  {"by": "heyshaynamae", "place": "Gusto Mio Focacceria", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DgbkDfEpfJR/", "credit": "Posted by @heyshaynamae with @arixochoa at Gusto Mio Focacceria, Walnut Creek.", "clip": true, "brand": "b_gustomiofocacceria"},
  {"by": "thismajourney", "place": "Gusto Mio Focacceria", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DgLGw-ANDgc/", "credit": "Review by @thismajourney at Gusto Mio Focacceria, Walnut Creek.", "clip": true, "brand": "b_gustomiofocacceria"},
  {"by": "xoaramarie", "place": "Gusto Mio Focacceria", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DgEIN3HhHjc/", "credit": "Review by @xoaramarie at Gusto Mio Focacceria, Walnut Creek.", "clip": true, "brand": "b_gustomiofocacceria"},
  {"by": "sierra.eats.8", "place": "Gusto Mio Focacceria", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DbJ8AUroQPk/", "credit": "Review by @sierra.eats.8 at Gusto Mio Focacceria, Walnut Creek.", "clip": true, "brand": "b_gustomiofocacceria"},
  {"by": "bay_foodies", "place": "Gusto Mio Focacceria", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DYDGX4iBIeG/", "credit": "Review by @bay_foodies at Gusto Mio Focacceria, Walnut Creek.", "clip": true, "brand": "b_gustomiofocacceria"},
  {"by": "dchangshangry", "place": "Gusto Mio Focacceria", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DXG-1K6ExKX/", "credit": "Review by @dchangshangry at Gusto Mio Focacceria, Walnut Creek.", "clip": true, "brand": "b_gustomiofocacceria"},
  {"by": "foodandsachi", "place": "Gusto Mio Focacceria", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DWuDekYjxhV/", "credit": "Review by @foodandsachi at Gusto Mio Focacceria, Walnut Creek.", "clip": true, "brand": "b_gustomiofocacceria"},
  {"by": "lindseyvanglv", "place": "Gusto Mio Focacceria", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DWX6xcEDXsT/", "credit": "Review by @lindseyvanglv at Gusto Mio Focacceria, Walnut Creek.", "clip": true, "brand": "b_gustomiofocacceria"},
  {"by": "baygirlseat", "place": "Gusto Mio Focacceria", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DVhthLxiFiC/", "credit": "Review by @baygirlseat at Gusto Mio Focacceria, Walnut Creek.", "clip": true, "brand": "b_gustomiofocacceria"},
  {"by": "sushiobsessedjoanne", "place": "Gusto Mio Focacceria", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DU4bzJvDHy4/", "credit": "Review by @sushiobsessedjoanne at Gusto Mio Focacceria, Walnut Creek.", "clip": true, "brand": "b_gustomiofocacceria"},
  {"by": "realtorandreviewer", "place": "American Canyon Meet Me in the Street", "city": "American Canyon", "reel": "https://www.instagram.com/reel/DalYRcCPm70/", "credit": "Event roundup by @realtorandreviewer, including Sushi Obsession.", "clip": true, "brand": "b_sushiobsession"},
  {"by": "justmostie", "place": "Antioch Wine Festival", "city": "Antioch", "reel": "https://www.instagram.com/reel/DYDv5a2TIuZ/", "credit": "Archived Antioch Wine Festival preview by @justmostie featuring Sushi Obsession.", "clip": true, "brand": "b_sushiobsession"},
  {"by": "irenedony", "place": "Legend Hotpot & Grill", "city": "Newark", "reel": "https://www.instagram.com/reel/DgXrfSWNkLW/", "credit": "Review by @irenedony at Legend Hotpot & Grill, Newark.", "clip": true, "brand": "b_legendhotpotgrill"},
  {"by": "kimoni.eatss", "place": "ToBang Korean BBQ", "city": "Santa Clara", "reel": "https://www.instagram.com/reel/DgWIGAFhj_g/", "credit": "Review by @kimoni.eatss at ToBang Korean BBQ, Santa Clara.", "clip": true, "brand": "b_tobangkoreanbbq"},
  {"by": "hungere.for.diy", "place": "Wagyu Factory — Oakland", "city": "Oakland", "reel": "https://www.instagram.com/reel/Dgffd30Jqez/", "credit": "Review by @hungere.for.diy at Wagyu Factory — Oakland, Oakland.", "clip": true, "brand": "b_wagyufactoryoakland"},
  // Batch 139.
  { by: 'albitaincalifornia', place: 'Devil & Angel Desserts', city: 'Concord', brand: 'b_devilandangeldesserts', reel: reel('DggQnbgBgio'), credit: 'Review by @albitaincalifornia at the Concord shop at The Veranda.', clip: true },
  { by: 'cheycheyfromthebay', place: 'EPIC Steak', city: 'San Francisco', brand: 'b_epicsteak', reel: reel('Dgf2FUWpmcb'), credit: 'Review by @cheycheyfromthebay of the UPSIDE Chicken sandwich at EPIC Steak’s happy hour.', clip: true },
  // Batch 140.
  { by: 'oliviiacai', place: 'Cinnaholic Berkeley', city: 'Berkeley', brand: 'b_cinnaholicberkeley', reel: reel('DggZcslxgwh'), credit: 'Review by @oliviiacai at Cinnaholic Berkeley.', clip: true },
  { by: 'lindseyvanglv', place: 'Ace King BBQ', city: 'Newark', brand: 'b_acekingbbq', reel: reel('DYukFlxNPKO'), credit: 'Review by @lindseyvanglv at Ace King BBQ in Newark.', clip: true },
  { by: 'lindseyvanglv', place: 'Wagyu Grill', city: 'Milpitas', brand: 'b_wagyugrillmilpitas', reel: reel('DW0G05sjd8J'), credit: 'Review by @lindseyvanglv at Wagyu Grill in Milpitas.', clip: true },
  { by: 'lindseyvanglv', place: 'Nobibi — Hayward', city: 'Hayward', brand: 'b_nobibihayward', reel: reel('DQvMeG3EYcN'), credit: 'Review by @lindseyvanglv at Nobibi in Hayward.', clip: true },
  { by: 'lindseyvanglv', place: 'Dope Pho', city: 'Fremont', brand: 'b_dopepho', reel: reel('DOHnDi0krmI'), credit: 'Review by @lindseyvanglv at Dope Pho in Fremont.', clip: true },
  { by: 'alyssaybarra', place: 'Insomnibar', city: 'San Jose', brand: 'b_insomnibar', reel: reel('Dgbn4o1RDq7'), credit: 'Review by @alyssaybarra at Insomnibar in San Jose.', clip: true },
  // Batch 141.
  { by: 'atoz.marketing.us', place: 'Rice Junky — Bay Area locations', brand: 'b_ricejunkyfremont', reel: reel('Db1AZP0gvrY'), credit: 'Posted by @atoz.marketing.us. A guide to Rice Junky’s locations with footage from Santa Clara.', clip: true },
  { by: 'smhitzrhea', place: 'Rice Junky Katsu — San Jose', city: 'San Jose', brand: 'b_ricejunkykatsusanjose', reel: reel('DaUPXzoT5d0'), credit: 'Review by @smhitzrhea at Rice Junky Katsu in San Jose.', clip: true },
  { by: 'foodieberrie', place: 'Rice Junky Katsu — San Jose', city: 'San Jose', brand: 'b_ricejunkykatsusanjose', reel: reel('DaUEJVUxtyW'), credit: 'Review by @foodieberrie at Rice Junky Katsu in San Jose.', clip: true },
  { by: 'nat_yeats', place: 'Rice Junky Katsu — San Jose', city: 'San Jose', brand: 'b_ricejunkykatsusanjose', reel: reel('DaTbTE1Sgul'), credit: 'Review by @nat_yeats at Rice Junky Katsu in San Jose.', clip: true },
  { by: 'girl_being_crazy', place: 'Rice Junky Katsu — San Jose', city: 'San Jose', brand: 'b_ricejunkykatsusanjose', reel: reel('DZbY9wRu25R'), credit: 'Review by @girl_being_crazy at Rice Junky Katsu in San Jose.', clip: true },
  { by: 'davefoodeats', place: 'Rice Junky Katsu — San Jose', city: 'San Jose', brand: 'b_ricejunkykatsusanjose', reel: reel('DZaXx73RkkB'), credit: 'Archived promotion by @davefoodeats at Rice Junky Katsu in San Jose. Check the restaurant for current offers.', clip: true },
  { by: 'foodandsachi', place: 'Rice Junky Katsu — San Jose', city: 'San Jose', brand: 'b_ricejunkykatsusanjose', reel: reel('DZaVPD6vElr'), credit: 'Review by @foodandsachi at Rice Junky Katsu in San Jose. The cocktail offer in the original post ended June 30.', clip: true },
  { by: 'yagun.eats', place: 'Rice Junky Katsu — San Jose', city: 'San Jose', brand: 'b_ricejunkykatsusanjose', reel: reel('DYc53yphH07'), credit: 'Review by @yagun.eats at Rice Junky Katsu in San Jose.', clip: true },
  { by: 'xo.pinsta', place: 'Rice Junky Katsu — San Jose', city: 'San Jose', brand: 'b_ricejunkykatsusanjose', reel: reel('DYU3VQuojxw'), credit: 'Review by @xo.pinsta at Rice Junky Katsu in San Jose. The dessert offer in the original post ended May 31.', clip: true },
  // Batch 142.
  { by: 'aly_eats_cali', place: 'Matcha Mori', city: 'Mountain View', brand: 'b_matchamorimountainview', reel: reel('DgZDXMyhZqi'), credit: 'Review by @aly_eats_cali at Matcha Mori in Mountain View.', clip: true },
  { by: 'munchingwmunches', place: 'Matcha Mori', city: 'Mountain View', brand: 'b_matchamorimountainview', reel: reel('Dfz-oRCCc91'), credit: 'Review by @munchingwmunches at Matcha Mori in Mountain View.', clip: true },
  { by: 'mandy.munchies', place: 'Matcha Mori', city: 'Mountain View', brand: 'b_matchamorimountainview', reel: reel('Df_BOigPnJ6'), credit: 'Review by @mandy.munchies at Matcha Mori in Mountain View.', clip: true },
  { by: 'kimoni.eatss', place: 'Matcha Mori', city: 'Mountain View', brand: 'b_matchamorimountainview', reel: reel('Df8UsLDtdjM'), credit: 'Review by @kimoni.eatss at Matcha Mori in Mountain View.', clip: true },
  { by: 'workingatacafe', place: 'Matcha Mori', city: 'Mountain View', brand: 'b_matchamorimountainview', reel: reel('DgV7EXdhpph'), credit: 'Review by @workingatacafe at Matcha Mori in Mountain View.', clip: true },
  { by: 'areweeatingyet', place: 'Matcha Mori', city: 'Mountain View', brand: 'b_matchamorimountainview', reel: reel('DgNgwF4Py5p'), credit: 'Review by @areweeatingyet at Matcha Mori in Mountain View.', clip: true },
  { by: 'k.traaaaan', place: 'Yume Mori', city: 'Berkeley', brand: 'b_yumemori', reel: reel('DgQbuUyPnPg'), credit: 'Review by @k.traaaaan at Yume Mori in Berkeley.', clip: true },
  { by: 'foodieberrie', place: 'Matcha Mori', city: 'Mountain View', brand: 'b_matchamorimountainview', reel: reel('Dc9FOfZxcXa'), credit: 'Review by @foodieberrie at Matcha Mori in Mountain View.', clip: true },
  { by: 'the.ate8', place: 'Matcha Mori', city: 'Mountain View', brand: 'b_matchamorimountainview', reel: reel('DgebmjvhrNT'), credit: 'Review by @the.ate8 at Matcha Mori in Mountain View.', clip: true },
  { by: 'smhitzrhea', place: 'Alma Dessert', city: 'Sunnyvale', brand: 'b_almadessert', reel: reel('DgRZOpku9mr'), credit: 'Review by @smhitzrhea at Alma Dessert in Sunnyvale.', clip: true },
  // Batch 143.
  { by: 'thesnacksensei', place: 'Pho Daily', city: 'San Jose', brand: 'b_phodaily', reel: reel('Dgikz_rTsgn'), credit: 'Beef rib pho review by @thesnacksensei at Pho Daily in San Jose.', clip: true },
  { by: 'chaudownfood', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DghBK91R8-6'), credit: 'San Jose storefront and dishes, posted by @chaudownfood.', clip: true },
  { by: 'sfbayfood', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DdSzbfeirHI'), credit: 'Family-style meal at the San Jose location, reviewed by @sfbayfood.', clip: true },
  { by: 'dodo__eats', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DamNWrWPCPE'), credit: 'Tamarind fish and Thai favorites in San Jose, reviewed by @dodo__eats.', clip: true },
  { by: 'hallojessa', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DUcC47rj7At'), credit: 'Crab fried rice, satay and wings in San Jose, reviewed by @hallojessa.', clip: true },
  { by: 'travelwtiff', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DT4Ny46Ae0O'), credit: 'Vietnamese short ribs and garlic noodles in San Jose, reviewed by @travelwtiff.', clip: true },
  { by: 'acoupleofcooks', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DRvB44vE8yC'), credit: 'Tamarind fried fish and wings in San Jose, reviewed by @acoupleofcooks.', clip: true },
  { by: 'kelmeleats', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DQ776MLkbXm'), credit: 'Pad Kee Mao, curry and crispy garlic shrimp in San Jose, reviewed by @kelmeleats.', clip: true },
  { by: 'foodie.envy', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DQXUGIGksGY'), credit: 'Larb wings and tamarind fish at the Berryessa location, reviewed by @foodie.envy.', clip: true },
  { by: 'connieeatscali', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DQF7unWj1kd'), credit: 'Tamarind fish and Red Chili wings in San Jose, reviewed by @connieeatscali.', clip: true },
  { by: 'wafflebam', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DQDEr4pklRG'), credit: 'Roti and the short-rib combo from San Jose, reviewed by @wafflebam.', clip: true },
  { by: 'kimoni.eatss', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DP6xr-5jjXf'), credit: 'Tamarind fish fillet and wings in San Jose, reviewed by @kimoni.eatss.', clip: true },
  { by: 'martiwantsmore', place: 'Red Chili', city: 'San Jose', brand: 'b_redchili', reel: reel('DPc3m2rkfA3'), credit: 'Larb wings and tamarind fish in San Jose, reviewed by @martiwantsmore.', clip: true },
  { by: 'munchingwmunches', place: 'Simplycake Bakery', city: 'San Mateo', brand: 'b_simplycakebakery', reel: reel('DgibT4nzeZU'), credit: 'Pastries at Simplycake Bakery in San Mateo, reviewed by @munchingwmunches.', clip: true },
  { by: 'foodnboba', place: 'Matcha Mori', city: 'Mountain View', brand: 'b_matchamorimountainview', reel: reel('DgYtL0bCv7R'), credit: 'Matcha and mousse cakes at Matcha Mori, reviewed by @foodnboba during an invited visit.', clip: true },
  { by: 'karaxhuynh', place: 'Siam Station — Fremont', city: 'Fremont', brand: 'b_siamstationfremont', reel: reel('Dgg6C1yhiyU'), credit: 'Fremont opening visit by @karaxhuynh. Check Siam Station for current offers.', clip: true },
  { by: 'gillynova', place: 'Siam Station — Milpitas', city: 'Milpitas', brand: 'b_siamstationmilpitas', reel: reel('DggA_-bpMZ_'), credit: 'Siam Station in Milpitas, reviewed by @gillynova.', clip: true },
  { by: 'thesnobbiefoodie', place: 'Siam Station — Fremont', city: 'Fremont', brand: 'b_siamstationfremont', reel: reel('Dgd3kUYJe_o'), credit: 'Fremont opening visit by @thesnobbiefoodie. Check Siam Station for current offers.', clip: true },
  // Batch 144.
  { by: 'areweeatingyet', place: 'Ruay Mitr Chicken & Rice', city: 'San Francisco', brand: 'b_ruaymitr', reel: reel('Dgdr3O0PN1d'), credit: 'Thai chicken and rice at Ruay Mitr in San Francisco, reviewed by @areweeatingyet.', clip: true },
  // Batch 145.
  { by: 'travelwtiff', place: 'Blue Pagoda', city: 'San Jose', brand: 'b_bluepagoda', reel: reel('DggmoNPBhIq'), credit: 'Blue Pagoda’s November crab kaiseki dinner in San Jose, filmed by @travelwtiff.', clip: true },
  { by: 'siliconvalley.foodies', place: 'Blue Pagoda', city: 'San Jose', brand: 'b_bluepagoda', reel: reel('DgL9NwNIkcX'), credit: 'Blue Pagoda’s November crab kaiseki in San Jose, covered by @siliconvalley.foodies.', clip: true },
  { by: 'feel.her.vibe', place: 'Blue Pagoda', city: 'San Jose', brand: 'b_bluepagoda', reel: reel('DgEA16Ppy00'), credit: 'Jasmine’s review of Blue Pagoda’s autumn crab kaiseki in San Jose, posted by @feel.her.vibe.', clip: true },
  { by: 'charweeezy', place: 'Ox & Tiger', city: 'San Francisco', brand: 'b_oxandtiger', reel: reel('DgbVZQqgl46'), credit: 'A seasonal Filipino-Japanese tasting menu at Ox & Tiger, reviewed by @charweeezy.', clip: true },
  // Batch 147.
  { by: 'cestalmoco', place: 'Wagyu Factory — Oakland', city: 'Oakland', brand: 'b_wagyufactoryoakland', reel: reel('DgjfgJgIpw-'), credit: 'Wagyu barbecue and hot pot at the Oakland location, reviewed by @cestalmoco.', clip: true },
  { by: 'hotpa', place: 'Stan’s Donut Shop', city: 'Santa Clara', brand: 'b_stansdonutshop', reel: reel('DgifzIjyiu7'), credit: 'Blueberry buttermilk at Stan’s Donut Shop in Santa Clara, reviewed by @hotpa. Check the shop for its daily flavor.', clip: true },
  // Batch 148.
  {"by": "thismajourney", "place": "CaliKid Burgers", "city": "East Bay", "reel": "https://www.instagram.com/reel/Dgig2jEBeuu/", "credit": "Truffle burgers reviewed by @thismajourney. The original names both East Bay locations and describes a limited-time menu.", "clip": "creator"},
  {"by": "aymibabyeats", "place": "Brew & Banh Mi Cafe", "city": "Milpitas", "brand": "b_brewandbanhmi", "reel": "https://www.instagram.com/reel/Df1graFpQLS/", "credit": "Review by @aymibabyeats at Brew & Banh Mi Cafe in Milpitas.", "clip": "creator"},
  {"by": "teachingwithmsyi", "place": "Brew & Banh Mi Cafe", "city": "Milpitas", "brand": "b_brewandbanhmi", "reel": "https://www.instagram.com/reel/DfLgoehI0H2/", "credit": "Review by @teachingwithmsyi at Brew & Banh Mi Cafe in Milpitas.", "clip": true},
  {"by": "monaeatsnearby", "place": "Brew & Banh Mi Cafe", "city": "Milpitas", "brand": "b_brewandbanhmi", "reel": "https://www.instagram.com/reel/De9vgEPS04f/", "credit": "Review by @monaeatsnearby at Brew & Banh Mi Cafe in Milpitas.", "clip": "creator"},
  {"by": "singlecatm0m", "place": "Brew & Banh Mi Cafe", "city": "Milpitas", "brand": "b_brewandbanhmi", "reel": "https://www.instagram.com/reel/DexuRJwpNWX/", "credit": "Review by @singlecatm0m at Brew & Banh Mi Cafe in Milpitas.", "clip": "creator"},
  {"by": "hotpa", "place": "Brew & Banh Mi Cafe", "city": "Milpitas", "brand": "b_brewandbanhmi", "reel": "https://www.instagram.com/reel/DecQBL1pazs/", "credit": "Review by @hotpa at Brew & Banh Mi Cafe in Milpitas.", "clip": "creator"},
  {"by": "lub.to.eat", "place": "Brew & Banh Mi Cafe", "city": "Milpitas", "brand": "b_brewandbanhmi", "reel": "https://www.instagram.com/reel/DeH4nOTParI/", "credit": "Review by @lub.to.eat at Brew & Banh Mi Cafe in Milpitas.", "clip": "creator"},
  {"by": "bayarea.maganda.eats", "place": "Brew & Banh Mi Cafe", "city": "Milpitas", "brand": "b_brewandbanhmi", "reel": "https://www.instagram.com/reel/Dd1tuFWsRET/", "credit": "Review by @bayarea.maganda.eats at Brew & Banh Mi Cafe in Milpitas.", "clip": "creator"},
  {"by": "bayarea.foodie.adventures", "place": "Brew & Banh Mi Cafe", "city": "Milpitas", "brand": "b_brewandbanhmi", "reel": "https://www.instagram.com/reel/DdVPE0npyj0/", "credit": "Review by @bayarea.foodie.adventures at Brew & Banh Mi Cafe in Milpitas.", "clip": "creator"},
  {"by": "kam.hayeat", "place": "Brew & Banh Mi Cafe", "city": "Milpitas", "brand": "b_brewandbanhmi", "reel": "https://www.instagram.com/reel/DdFsfDTtzBy/", "credit": "Review by @kam.hayeat at Brew & Banh Mi Cafe in Milpitas.", "clip": "creator"},
  {"by": "hallojessa", "place": "Brew & Banh Mi Cafe", "city": "Milpitas", "brand": "b_brewandbanhmi", "reel": "https://www.instagram.com/reel/DckYcNTCNz2/", "credit": "Review by @hallojessa at Brew & Banh Mi Cafe in Milpitas.", "clip": "creator"},
  {"by": "sulli_eats", "place": "Devil & Angel Desserts — Serramonte", "city": "Daly City", "brand": "b_devilandangeldalycity", "reel": "https://www.instagram.com/reel/DglZgDnCwWH/", "credit": "Invited visit by @sulli_eats at Devil & Angel Desserts in Serramonte Center.", "clip": true},
  {"by": "thesnacksensei", "place": "The Crab Bay", "city": "San Jose", "brand": "b_thecrabbaysanjose", "reel": "https://www.instagram.com/reel/DgdmzjtKlLL/", "credit": "Filmed by @thesnacksensei and posted by @thebayarea.lifestyle for The Crab Bay in San Jose.", "clip": true},
  {"by": "jantrinanicole", "place": "Grace N’ Grub", "city": "Antioch", "brand": "b_gracengrub", "reel": "https://www.instagram.com/reel/DX-SfXQynzU/", "credit": "Grace N’ Grub’s smash burgers at Antioch’s Daily Bread Market, filmed by @jantrinanicole.", "clip": true},
  {"by": "theleia_edit", "place": "Grace N’ Grub", "city": "Antioch", "brand": "b_gracengrub", "reel": "https://www.instagram.com/reel/Dfc0crDBsUR/", "credit": "Wings at an earlier Grace N’ Grub pop-up, filmed by @theleia_edit. Hours and pricing shown are from the original post.", "clip": true},
  {"by": "grubwitmike", "place": "Grace N’ Grub", "city": "Antioch", "brand": "b_gracengrub", "reel": "https://www.instagram.com/reel/DSqvgKfkWE3/", "credit": "Review by @grubwitmike at Grace N’ Grub in Antioch.", "clip": true},
  {"by": "__tiiipppseats", "place": "Grace N’ Grub", "city": "Antioch", "brand": "b_gracengrub", "reel": "https://www.instagram.com/reel/DfPuBEigQTj/", "credit": "Wings at Grace N’ Grub’s former Buchanan Road pop-up, filmed by @__tiiipppseats. Check the business for current offers.", "clip": true},
  {"by": "chelchomps", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/DH4ft7NSsC3/", "credit": "Review by @chelchomps at ROBU Coffee in Mountain View.", "clip": "creator"},
  {"by": "xstina.eats", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/Dbbye9UPk6g/", "credit": "A seasonal ROBU Coffee menu reviewed by @xstina.eats in Mountain View.", "clip": true},
  {"by": "bennyeats.bayarea", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/DgVb4K-Jt_e/", "credit": "Review by @bennyeats.bayarea at ROBU Coffee in Mountain View.", "clip": true},
  {"by": "summer.ishungry", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/DgjTppWSVd2/", "credit": "ROBU’s seasonal drinks and sandos in Mountain View, reviewed by @summer.ishungry.", "clip": "creator"},
  {"by": "davefoodeats", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/Deu4DYKhxnb/", "credit": "Review by @davefoodeats at ROBU Coffee in Mountain View.", "clip": "creator"},
  {"by": "kimjsseats", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/DeH9Mx8SlkC/", "credit": "A past fall menu at ROBU Coffee in Mountain View, reviewed by @kimjsseats.", "clip": "creator"},
  {"by": "nomsbykat", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/Df3ho-mJbCB/", "credit": "Review by @nomsbykat at ROBU Coffee in Mountain View.", "clip": "creator"},
  {"by": "siliconvalley.foodies", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/DLqj3fpy9jS/", "credit": "Review by @siliconvalley.foodies at ROBU Coffee in Mountain View.", "clip": "creator"},
  {"by": "phoebe8food", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/DbJ74U4tW6F/", "credit": "Review by @phoebe8food at ROBU Coffee in Mountain View.", "clip": "creator"},
  {"by": "munchingwkat", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/DgArFlHhSae/", "credit": "Review by @munchingwkat at ROBU Coffee in Mountain View.", "clip": "creator"},
  {"by": "edmunchthefoodie", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/DPz61tID5qk/", "credit": "ROBU Coffee’s banana pudding drinks in Mountain View, reviewed by @edmunchthefoodie.", "clip": "creator"},
  {"by": "nomswithkels", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/DIiGZ6Jxujy/", "credit": "Review by @nomswithkels at ROBU Coffee in Mountain View.", "clip": true},
  {"by": "californiacalories", "place": "ROBU Coffee", "city": "Mountain View", "brand": "b_robucoffee", "reel": "https://www.instagram.com/reel/DPhrvVDEhCD/", "credit": "Review by @californiacalories at ROBU Coffee in Mountain View.", "clip": true},
  {"by": "anaisfelt", "place": "Melt Me Creamery", "city": "Berkeley", "brand": "b_meltmecreamery", "reel": "https://www.instagram.com/reel/DSk6ZBnknON/", "credit": "Holiday flavors at Melt Me Creamery in Berkeley, reviewed by @anaisfelt. Flavors rotate.", "clip": true},
  {"by": "there.is.will", "place": "Bonbon Matcha", "city": "Cupertino", "brand": "b_bonbonmatchacupertino", "reel": "https://www.instagram.com/reel/Df_tOXKMC62/", "credit": "Invited visit by @there.is.will at Bonbon Matcha in Cupertino. The opening offer in the original post has ended.", "clip": "creator"},
  {"by": "munchingwkat", "place": "Shish Grill", "city": "San Ramon", "brand": "b_theshishgrill", "reel": "https://www.instagram.com/reel/DgQiRF2yP9J/", "credit": "Review by @munchingwkat at Shish Grill in San Ramon.", "clip": "creator"},
  {"by": "eatwithmichie", "place": "OH CRAB!", "city": "Oakland", "brand": "b_ohcraboakland", "reel": "https://www.instagram.com/reel/DgnzqKgBE6X/", "credit": "Review by @eatwithmichie at OH CRAB! in Oakland.", "clip": true},
  {"by": "itsjackandannie", "place": "OH CRAB!", "city": "Oakland", "brand": "b_ohcraboakland", "reel": "https://www.instagram.com/reel/DgbP5hiherg/", "credit": "Seafood boil at OH CRAB! in Oakland, reviewed by @itsjackandannie.", "clip": true},
  {"by": "ivkicks", "place": "The Crab Bay", "city": "San Jose", "brand": "b_thecrabbaysanjose", "reel": "https://www.instagram.com/reel/DgfneNsvdWi/", "credit": "Filmed by @ivkicks and posted by @thecrabbaysj at The Crab Bay in San Jose.", "clip": true},
  {"by": "ivkicks", "place": "Kiin D Thai", "city": "Vacaville", "brand": "b_kiindthai", "reel": "https://www.instagram.com/reel/DgIbUr_uRF1/", "credit": "Review by @ivkicks at Kiin D Thai in Vacaville.", "clip": true},
  {"by": "ivkicks", "place": "Chikin Drip", "city": "San Jose", "brand": "b_chikindripsanjose", "reel": "https://www.instagram.com/reel/Df2au9NuwL9/", "credit": "Review by @ivkicks at Chikin Drip in San Jose.", "clip": true},
  {"by": "munchingwkat", "place": "Fork It Pasta To Go", "city": "San Mateo", "brand": "b_forkitpasta", "reel": "https://www.instagram.com/reel/DgWCZRLSUtW/", "credit": "Review by @munchingwkat at Fork It Pasta To Go in San Mateo.", "clip": "creator"},
  {"by": "takeoutwithtuck", "place": "Town Biscuits", "city": "Oakland", "brand": "b_townbiscuits", "reel": "https://www.instagram.com/reel/DfA5eQbS50W/", "credit": "Review by @takeoutwithtuck at Town Biscuits in Oakland.", "clip": true},
  {"by": "booziebrunch", "place": "Town Biscuits", "city": "Oakland", "brand": "b_townbiscuits", "reel": "https://www.instagram.com/reel/DVypcowCPbp/", "credit": "Review by @booziebrunch at Town Biscuits in Oakland.", "clip": "creator"},
  {"by": "livingvivalakillah", "place": "Town Biscuits", "city": "Oakland", "brand": "b_townbiscuits", "reel": "https://www.instagram.com/reel/DdNITuuveZ8/", "credit": "Review by @livingvivalakillah at Town Biscuits in Oakland.", "clip": "creator"},
  {"by": "melsotel", "place": "Town Biscuits", "city": "Oakland", "brand": "b_townbiscuits", "reel": "https://www.instagram.com/reel/DdumXeav0jR/", "credit": "Review by @melsotel at Town Biscuits in Oakland.", "clip": "creator"},
  {"by": "bestinthegamme", "place": "Town Biscuits", "city": "Oakland", "brand": "b_townbiscuits", "reel": "https://www.instagram.com/reel/DeSGn7GBpoM/", "credit": "Review by @bestinthegamme at Town Biscuits in Oakland.", "clip": "creator"},
  {"by": "daeatzwitbri", "place": "Town Biscuits", "city": "Oakland", "brand": "b_townbiscuits", "reel": "https://www.instagram.com/reel/DfNnaRmyuUG/", "credit": "Review by @daeatzwitbri at Town Biscuits in Oakland.", "clip": "creator"},
  {"by": "valibabi", "place": "Town Biscuits", "city": "Oakland", "brand": "b_townbiscuits", "reel": "https://www.instagram.com/reel/Dgnm7GBPGzV/", "credit": "Review by @valibabi at Town Biscuits in Oakland.", "clip": "creator"},
  {"by": "bossybayreina", "place": "Town Biscuits", "city": "Oakland", "brand": "b_townbiscuits", "reel": "https://www.instagram.com/reel/DZh1R14BNTk/", "credit": "Review by @bossybayreina at Town Biscuits in Oakland.", "clip": true},
  {"by": "journeywith_amy", "place": "Town Biscuits", "city": "Oakland", "brand": "b_townbiscuits", "reel": "https://www.instagram.com/reel/DgllNMuhKRt/", "credit": "Review by @journeywith_amy at Town Biscuits in Oakland.", "clip": true},
  {"by": "ladyg.adventures", "place": "Daikon Korean BBQ", "city": "Vallejo", "brand": "b_daikonkoreanbbqvallejo", "reel": "https://www.instagram.com/reel/DEKh0IRJCZj/", "credit": "Review by @ladyg.adventures at Daikon Korean BBQ in Vallejo.", "clip": true},
  {"by": "hungrydanz", "place": "Daikon Korean BBQ", "city": "Vallejo", "brand": "b_daikonkoreanbbqvallejo", "reel": "https://www.instagram.com/reel/Cz-hGc7uWEq/", "credit": "Review by @hungrydanz at Daikon Korean BBQ in Vallejo.", "clip": true},
  {"by": "heybasha", "place": "Daikon Korean BBQ", "city": "Vallejo", "brand": "b_daikonkoreanbbqvallejo", "reel": "https://www.instagram.com/reel/C4t73b6piC8/", "credit": "Review by @heybasha at Daikon Korean BBQ in Vallejo.", "clip": true},
  {"by": "foodie_travel_happiness", "place": "Daikon Korean BBQ", "city": "Vallejo", "brand": "b_daikonkoreanbbqvallejo", "reel": "https://www.instagram.com/reel/DgnaITKuYJZ/", "credit": "Review by @foodie_travel_happiness at Daikon Korean BBQ in Vallejo.", "clip": true},
  {"by": "grubwitmike", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DbJ8tLDR24X/", "credit": "Review by @grubwitmike at Babs Delta Diner — Glen Cove in Vallejo.", "clip": true},
  {"by": "sushiobsessedjoanne", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/Df1F_TKMk0W/", "credit": "Review by @sushiobsessedjoanne at Babs Delta Diner — Glen Cove in Vallejo.", "clip": "creator"},
  {"by": "eatwithsie", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DczeZszBzgE/", "credit": "Review by @eatwithsie at Babs Delta Diner — Glen Cove in Vallejo.", "clip": "creator"},
  {"by": "cooldad_coolermom", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DcmLoUJS3h0/", "credit": "Review by @cooldad_coolermom at Babs Delta Diner — Glen Cove in Vallejo.", "clip": "creator"},
  {"by": "realtorandreviewer", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DcCJZ5wyOF-/", "credit": "Filipino breakfast at the Glen Cove diner in Vallejo, reviewed by @realtorandreviewer.", "clip": true},
  {"by": "_whatarethechances_", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DZ4I4C0oNZD/", "credit": "Review by @_whatarethechances_ at Babs Delta Diner — Glen Cove in Vallejo.", "clip": "creator"},
  {"by": "jhawkeats", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DUjdd1CktDf/", "credit": "Glen Cove breakfast reviewed by @jhawkeats, who also mentions visiting the Suisun location.", "clip": "creator"},
  {"by": "0palhaven", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DUXNVHRkffY/", "credit": "Review by @0palhaven at Babs Delta Diner — Glen Cove in Vallejo.", "clip": "creator"},
  {"by": "firstdibs.bayarea", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DUMdudgkm7l/", "credit": "Review by @firstdibs.bayarea at Babs Delta Diner — Glen Cove in Vallejo.", "clip": "creator"},
  {"by": "foodiemompickyfam", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DUJAgHrlIpj/", "credit": "Review by @foodiemompickyfam at Babs Delta Diner — Glen Cove in Vallejo.", "clip": "creator"},
  {"by": "cestalmoco", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DTUAqk-iXOv/", "credit": "Glen Cove breakfast by @cestalmoco at the location featured in the original.", "clip": "creator"},
  {"by": "sushiobsessedjoanne", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DS53BZrktNt/", "credit": "Review by @sushiobsessedjoanne at Babs Delta Diner — Glen Cove in Vallejo.", "clip": "creator"},
  {"by": "tastewith.rach", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DRgSQpGESyE/", "credit": "Glen Cove brunch reviewed by @tastewith.rach. The original also mentions the Suisun City diner.", "clip": "creator"},
  {"by": "whatthejessi_", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DQyEorFkbl5/", "credit": "Filmed by @whatthejessi_ at Babs in Glen Cove, featuring @gruba_dubdub and @carmiiina_.", "clip": "creator", "featuring": ["gruba_dubdub", "carmiiina_"]},
  {"by": "gruba_dubdub", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DQyANIHkYQM/", "credit": "Filmed by @gruba_dubdub at the Glen Cove opening with @carmiiina_ and @heywhatthejessi, as credited in the original.", "clip": true, "featuring": ["carmiiina_"]},
  {"by": "dinewithclydeandjy", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DQws1lPCUT3/", "credit": "Invited visit by @dinewithclydeandjy at Babs Delta Diner in Glen Cove.", "clip": true},
  {"by": "jaytoodamnsicc", "place": "Babs Delta Diner — Glen Cove", "city": "Vallejo", "brand": "b_babsdeltadinerglencove", "reel": "https://www.instagram.com/reel/DQaLxYvDmiU/", "credit": "Review by @jaytoodamnsicc at Babs Delta Diner — Glen Cove in Vallejo.", "clip": "creator"},
  {"by": "eatwithjohana", "place": "Supreme Crab AYCE", "city": "San Jose", "brand": "b_supremecrabayce", "reel": "https://www.instagram.com/reel/Dglx9c2O87Y/", "credit": "Seafood and wagyu buffet at Supreme Crab in San Jose, reviewed by @eatwithjohana.", "clip": true},
  {"by": "aprilhannah", "place": "Toyitos Mini Bites", "city": "San Leandro", "brand": "b_toyitosminibites", "reel": "https://www.instagram.com/reel/DB9UiY7y2Or/", "credit": "Toyitos’ frozen treats, reviewed by @aprilhannah. The original tagged Oakland.", "clip": true},
  {"by": "love_me_some_mimi", "place": "The Crab Bay", "city": "San Jose", "brand": "b_thecrabbaysanjose", "reel": "https://www.instagram.com/reel/DggKucfREpq/", "credit": "Filmed by @love_me_some_mimi and posted by @thebayarea.lifestyle for The Crab Bay in San Jose.", "clip": true},
  {"by": "munchingwkat", "place": "Bibim Grill", "reel": "https://www.instagram.com/reel/DgjDzGTSiZ_/", "credit": "Build-your-own Korean bowls at Bibim Grill, filmed by @munchingwkat during an invited visit.", "clip": "creator"},
  {"by": "sisicooksandeats", "place": "Little Plearn Thai Kitchen", "city": "Berkeley", "brand": "b_littleplearnthaikitchen", "reel": "https://www.instagram.com/reel/DgooAI8ycgt/", "credit": "Review by @sisicooksandeats at Little Plearn Thai Kitchen in Berkeley.", "clip": true},
  {"by": "foodandsachi", "place": "Thiên Lý Vietnamese Kitchen", "city": "South San Francisco", "brand": "b_thienlyhouse", "reel": "https://www.instagram.com/reel/DgqDm7bPDUg/", "credit": "Bánh mì and Vietnamese coffee at Thiên Lý in South San Francisco, reviewed by @foodandsachi. The bundle was announced through Dec 20 in the original post.", "clip": true},
  // Batch 149.
  {"by": "bayarea_fooddreamz", "place": "Wagyu Factory — Oakland", "city": "Oakland", "brand": "b_wagyufactoryoakland", "reel": "https://www.instagram.com/reel/Dgqj8G8B-Ld/", "credit": "All-you-can-eat Japanese BBQ and hot pot at Wagyu Factory in Oakland, reviewed by @bayarea_fooddreamz.", "clip": "creator"},
  {"by": "irenedony", "place": "Chubby Cattle BBQ — Pleasanton", "city": "Pleasanton", "brand": "b_chubbycattlebbqpleasanton", "reel": "https://www.instagram.com/reel/DgptEf3tVZk/", "credit": "Gold-tier wagyu at Chubby Cattle BBQ in Pleasanton, reviewed by @irenedony in collaboration with @californiaslatest. Membership pricing is from the original post.", "clip": "creator", "featuring": ["californiaslatest"]},
  // Batch 150.
  {"by": "thesnacksensei", "place": "Sol Taqueria", "city": "Berkeley", "brand": "b_soltaqueria", "reel": "https://www.instagram.com/reel/DNEIiYayt3N/", "credit": "Brunch at Sol Taqueria in Berkeley, reviewed by @thesnacksensei. Instagram collaboration with @soltaqueriaberkeley.", "clip": true, "featuring": ["soltaqueriaberkeley"]},
  {"by": "smackinfood", "place": "Sol Taqueria", "city": "Berkeley", "brand": "b_soltaqueria", "reel": "https://www.instagram.com/reel/DJ-gYFaJMHo/", "credit": "Molcajete, huarache and tacos at Sol Taqueria in Berkeley, reviewed by @smackinfood. Instagram collaboration with @soltaqueriaberkeley.", "clip": true, "featuring": ["soltaqueriaberkeley"]},
  {"by": "andoperdidatraveling", "place": "Sol Taqueria", "city": "Berkeley", "brand": "b_soltaqueria", "reel": "https://www.instagram.com/reel/C__qr8xyaVk/", "credit": "Jalisco-style cooking at Sol Taqueria in Berkeley, reviewed by @andoperdidatraveling. Instagram collaboration with @soltaqueriaberkeley.", "clip": "creator", "featuring": ["soltaqueriaberkeley"]},
  {"by": "butch_wyld_", "place": "Sol Taqueria", "city": "Berkeley", "brand": "b_soltaqueria", "reel": "https://www.instagram.com/reel/DXNOhfgEhlG/", "credit": "Sol Taqueria in Berkeley, reviewed by @butch_wyld_.", "clip": true},
  {"by": "smackinfood", "place": "World Wrapps", "city": "Bay Area", "reel": "https://www.instagram.com/reel/DfnvQIeORqa/", "credit": "Wraps and agua frescas at World Wrapps, reviewed by @smackinfood. Instagram collaboration with @worldwrapps.", "clip": "creator", "featuring": ["worldwrapps"]},
  {"by": "smackinfood", "place": "M Dumpling", "city": "San Ramon", "brand": "b_mdumpling", "reel": "https://www.instagram.com/reel/DekUbtKh0VT/", "credit": "Potstickers and soup dumplings at M Dumpling in San Ramon, reviewed by @smackinfood. Instagram collaboration with @m_dumpling_.", "clip": true, "featuring": ["m_dumpling_"]},
  {"by": "smackinfood", "place": "Dish N Dash — Cupertino", "city": "Cupertino", "brand": "b_dishndashcupertino", "reel": "https://www.instagram.com/reel/DduOMadvoCb/", "credit": "Kebabs and Middle Eastern plates at Dish N Dash in Cupertino, reviewed by @smackinfood. Instagram collaboration with @dishdashrestaurants.", "clip": true, "featuring": ["dishdashrestaurants"]},
  {"by": "smackinfood", "place": "Binge Coffee House — San Francisco", "city": "San Francisco", "reel": "https://www.instagram.com/reel/Dch_cXstrNT/", "credit": "Vietnamese coffee at Binge Coffee House in San Francisco, reviewed by @smackinfood. Instagram collaboration with @bingecoffeehouse.", "clip": "creator", "featuring": ["bingecoffeehouse"]},
  {"by": "smackinfood", "place": "George + Kin’s", "city": "Napa", "brand": "b_georgeandkins", "reel": "https://www.instagram.com/reel/Dal8D9mhtjz/", "credit": "Pancakes and diner brunch at George + Kin’s in Napa, reviewed by @smackinfood. Instagram collaboration with @georgeandkins.", "clip": true, "featuring": ["georgeandkins"]},
  {"by": "smackinfood", "place": "Son & Garden — Menlo Park", "city": "Menlo Park", "brand": "b_sonandgardenmenlopark", "reel": "https://www.instagram.com/reel/DZbV5OPpPaa/", "credit": "Brunch at Son & Garden on Merrill Street in Menlo Park, reviewed by @smackinfood. Instagram collaboration with @sonandgarden.", "clip": true, "featuring": ["sonandgarden"]},
  {"by": "blacktigereats", "place": "Son & Garden — San Francisco", "city": "San Francisco", "brand": "b_sonandgardensanfrancisco", "reel": "https://www.instagram.com/reel/DgitCz_MHNx/", "credit": "Loco moco and brunch at Son & Garden on Polk Street, reviewed by @blacktigereats. Instagram collaboration with @sonandgarden.", "clip": true, "featuring": ["sonandgarden"]},
  {"by": "bayarea.moms", "place": "Son & Garden — San Francisco", "city": "San Francisco", "brand": "b_sonandgardensanfrancisco", "reel": "https://www.instagram.com/reel/DfsgipIy6K_/", "credit": "Afternoon tea and drinks at Son & Garden in San Francisco, reviewed by @bayarea.moms. Instagram collaboration with @sonandgarden.", "clip": true, "featuring": ["sonandgarden"]},
  {"by": "traveljeanieous", "place": "Son & Garden — San Francisco", "city": "San Francisco", "brand": "b_sonandgardensanfrancisco", "reel": "https://www.instagram.com/reel/DfNJWtXPfe3/", "credit": "Matcha pancakes during a Halloween visit to Son & Garden in San Francisco, filmed by @traveljeanieous. Instagram collaboration with @sonandgarden.", "clip": true, "featuring": ["sonandgarden"]},
  {"by": "irenieeweeniee", "place": "Son & Garden — San Francisco", "city": "San Francisco", "brand": "b_sonandgardensanfrancisco", "reel": "https://www.instagram.com/reel/DepMH3zTBSx/", "credit": "Brunch and tea at Son & Garden in San Francisco, reviewed by @irenieeweeniee. Instagram collaboration with @sonandgarden.", "clip": true, "featuring": ["sonandgarden"]},
  {"by": "smackinfood", "place": "Kodawari Japanese Cuisine", "city": "San Mateo", "brand": "b_kodawarisushi", "reel": "https://www.instagram.com/reel/DY-EmQ8h7Xn/", "credit": "Kaisen don and beef katsu at Kodawari in San Mateo, reviewed by @smackinfood. Instagram collaboration with @kodawarijapanesecuisine.", "clip": true, "featuring": ["kodawarijapanesecuisine"]},
  {"by": "smackinfood", "place": "Ace King BBQ", "city": "Newark", "brand": "b_acekingbbq", "reel": "https://www.instagram.com/reel/DWm_J8tjw6T/", "credit": "Skewers at Ace King BBQ in Newark, reviewed by @smackinfood. Instagram collaboration with @acekingnewark.", "clip": "creator", "featuring": ["acekingnewark"]},
  // Batch 151.
  {"by": "celineeats", "place": "Buri Buri Burlingame", "city": "Burlingame", "brand": "b_buriburiburlingame", "reel": "https://www.instagram.com/reel/DVcckNViRKA/", "credit": "Building a sushi box by the piece. Filmed by @celineeats. Instagram collaboration with @buriburiburlingame.", "clip": true, "featuring": ["buriburiburlingame"]},
  {"by": "noellexplores", "place": "Buri Buri Burlingame", "city": "Burlingame", "brand": "b_buriburiburlingame", "reel": "https://www.instagram.com/reel/DfqhVRsRmnG/", "credit": "Nigiri and rolls in a build-your-own sushi box. Filmed by @noellexplores. Instagram collaboration with @buriburiburlingame.", "clip": true, "featuring": ["buriburiburlingame"]},
  {"by": "__tiiipppseats", "place": "Buri Buri Burlingame", "city": "Burlingame", "brand": "b_buriburiburlingame", "reel": "https://www.instagram.com/reel/DXuiE7igFQw/", "credit": "The Buri Buri stop from a Burlingame food crawl. Filmed by @__tiiipppseats. Instagram collaboration with @buriburiburlingame.", "clip": "creator", "featuring": ["buriburiburlingame"]},
  {"by": "orangeginger", "place": "Buri Buri Burlingame", "city": "Burlingame", "brand": "b_buriburiburlingame", "reel": "https://www.instagram.com/reel/DSv4UgCD9FC/", "credit": "Mix-and-match sushi by the piece. Filmed by @orangeginger. Instagram collaboration with @buriburiburlingame.", "clip": "creator", "featuring": ["buriburiburlingame"]},
  {"by": "beaut.eats", "place": "Buri Buri Burlingame", "city": "Burlingame", "brand": "b_buriburiburlingame", "reel": "https://www.instagram.com/reel/DSQL-KGjwGi/", "credit": "Build-your-own nigiri and sushi bento. Filmed by @beaut.eats. Instagram collaboration with @bayareafeast.", "clip": "creator", "featuring": ["bayareafeast"]},
  {"by": "mamamarquez888", "place": "Buri Buri Burlingame", "city": "Burlingame", "brand": "b_buriburiburlingame", "reel": "https://www.instagram.com/reel/DSLlXYMEnNn/", "credit": "Sushi rolls and nigiri from the Burlingame counter. Filmed by @mamamarquez888. Instagram collaboration with @buriburiburlingame.", "clip": "creator", "featuring": ["buriburiburlingame"]},
  {"by": "kimoni.eatss", "place": "Buri Buri Burlingame", "city": "Burlingame", "brand": "b_buriburiburlingame", "reel": "https://www.instagram.com/reel/DSLXPi6kgA7/", "credit": "A look inside Buri Buri during its grand opening. Filmed by @kimoni.eatss. Instagram collaboration with @downtownburlingame.", "clip": true, "featuring": ["downtownburlingame"]},
  {"by": "aloha_stephanie", "place": "Buri Buri Burlingame", "city": "Burlingame", "brand": "b_buriburiburlingame", "reel": "https://www.instagram.com/reel/DTWF6S9kplA/", "credit": "A sushi picnic after a visit to Buri Buri. Filmed by @aloha_stephanie.", "clip": "creator"},
  {"by": "carolsaebee", "place": "Buri Buri Burlingame", "city": "Burlingame", "brand": "b_buriburiburlingame", "reel": "https://www.instagram.com/reel/DdKQ_kay7bG/", "credit": "A visit to Buri Buri’s downtown Burlingame sushi counter. Filmed by @carolsaebee.", "clip": "creator"},
  {"by": "kimmy.eatz", "place": "Buri Buri Burlingame", "city": "Burlingame", "brand": "b_buriburiburlingame", "reel": "https://www.instagram.com/reel/DS5_eiPkpDZ/", "credit": "Building a sushi box in Burlingame. Filmed by @kimmy.eatz.", "clip": "creator"},
  {"by": "biteswithnatalia", "place": "Yami Bowl Bar & BBQ", "city": "San Jose", "brand": "b_yamibowl", "reel": "https://www.instagram.com/reel/DgsjIo5S5fw/", "credit": "Noodles and barbecue at Yami Bowl. Filmed by @biteswithnatalia. Instagram collaboration with @thebayarea.lifestyle.", "clip": "creator", "featuring": ["thebayarea.lifestyle"]},
  {"by": "shane.shmacks", "place": "Chowrasta — Fremont", "city": "Fremont", "brand": "b_chowrastafremont", "reel": "https://www.instagram.com/reel/Dgqw9nmRayX/", "credit": "A tasting at Chowrasta in Fremont. Filmed by @shane.shmacks. Instagram collaboration with @chowrastafca.", "clip": true, "featuring": ["chowrastafca"]},
  {"by": "vithsensemarketing", "place": "Chowrasta — Fremont", "city": "Fremont", "brand": "b_chowrastafremont", "reel": "https://www.instagram.com/reel/DaldKNGvDyt/", "credit": "How Chowrasta makes dum biryani. Filmed by @vithsensemarketing.", "clip": true},
  {"by": "vithsensemarketing", "place": "Chowrasta — Fremont", "city": "Fremont", "brand": "b_chowrastafremont", "reel": "https://www.instagram.com/reel/Daa6_OKpK1X/", "credit": "From Chowrasta’s kitchen to the table. Filmed by @vithsensemarketing. Instagram collaboration with @chowrastafca.", "clip": true, "featuring": ["chowrastafca"]},
  {"by": "withcarmina", "place": "Traballo’s Backyard BBQ", "city": "Benicia", "brand": "b_traballosbackyardbbq", "reel": "https://www.instagram.com/reel/Dgq2ZSlAICL/", "credit": "A look at the Mini Backyard Boogie platter. Filmed by @withcarmina. Instagram collaboration with @backyardbbq707.", "clip": true, "featuring": ["backyardbbq707"]},
  {"by": "realtorandreviewer", "place": "Traballo’s Backyard BBQ", "city": "Benicia", "brand": "b_traballosbackyardbbq", "reel": "https://www.instagram.com/reel/Db3wZ5xvSJ7/", "credit": "Brisket and sides from Traballo’s. Filmed by @realtorandreviewer. Instagram collaboration with @backyardbbq707.", "clip": true, "featuring": ["backyardbbq707"]},
  {"by": "bayareafoodz", "place": "Traballo’s Backyard BBQ", "city": "Benicia", "brand": "b_traballosbackyardbbq", "reel": "https://www.instagram.com/reel/DRVugO3gc5i/", "credit": "Inside the family-run barbecue kitchen. Filmed by @bayareafoodz. Instagram collaboration with @backyardbbq707.", "clip": true, "featuring": ["backyardbbq707"]},
  {"by": "bayarea707citytours", "place": "Traballo’s Backyard BBQ", "city": "Benicia", "brand": "b_traballosbackyardbbq", "reel": "https://www.instagram.com/reel/DOznVTNkavq/", "credit": "Brisket sandwich and fries at Traballo’s. Filmed by @bayarea707citytours.", "clip": "creator"},
  {"by": "yay_area_food_reviews", "place": "Traballo’s Backyard BBQ", "city": "Benicia", "brand": "b_traballosbackyardbbq", "reel": "https://www.instagram.com/reel/DeI_XNBSj9O/", "credit": "A barbecue plate at Traballo’s in Benicia. Filmed by @yay_area_food_reviews.", "clip": "creator"},
  // Batch 152.
  {"by": "charlikestoeat", "place": "Heads & Tails Barbecue", "city": "Berkeley", "brand": "b_headsandtailsbarbecue", "reel": "https://www.instagram.com/reel/DWpmIGVjDUP/", "credit": "A Tex-Mex barbecue tasting in Berkeley. Filmed by @charlikestoeat. Instagram collaboration with @headsandtailsbarbecue.", "clip": true, "featuring": ["headsandtailsbarbecue"]},
  {"by": "snackateriansf", "place": "Thiên Lý Vietnamese Kitchen", "city": "South San Francisco", "brand": "b_thienlyhouse", "reel": "https://www.instagram.com/reel/Dgs6ihQTnNV/", "credit": "Bún bò Huế and bánh khọt at Thiên Lý. Filmed by @snackateriansf. Instagram collaboration with @thienly.us.", "clip": true, "featuring": ["thienly.us"]},
  {"by": "trexeatseverything", "place": "Um.Ma", "city": "San Francisco", "brand": "b_ummasf", "reel": "https://www.instagram.com/reel/DgsTG5lT_Qe/", "credit": "Galbi and Korean comfort food at Um.Ma in the Inner Sunset. Filmed by @trexeatseverything. Instagram collaboration with @californiaslatest.", "clip": "creator", "featuring": ["californiaslatest"]},
  {"by": "trexeatseverything", "place": "Fiery Hot Pot and Grill", "city": "San Francisco", "brand": "b_fieryhotpotandgrill", "reel": "https://www.instagram.com/reel/DgDUoXLTpPC/", "credit": "All-you-can-eat hot pot and Korean barbecue on Irving Street. Filmed by @trexeatseverything. Instagram collaboration with @fiery_sf.", "clip": true, "featuring": ["fiery_sf"]},
  {"by": "grubwitmike", "place": "Katsu Burger", "city": "Santa Clara", "brand": "b_katsuburgersantaclara", "reel": "https://www.instagram.com/reel/DgtbkkXRskx/", "credit": "A katsu burger tasting in Santa Clara. Filmed by @grubwitmike. Instagram collaboration with @katsuburger.ca.", "clip": true, "featuring": ["katsuburger.ca"]},
  {"by": "_whatarethechances_", "place": "Insomnibar", "city": "San Jose", "brand": "b_insomnibar", "reel": "https://www.instagram.com/reel/DgrRgzSobVC/", "credit": "Matcha and drinks at Insomnibar in San Jose. Filmed by @_whatarethechances_. Instagram collaboration with @insomnibar.", "clip": "creator", "featuring": ["insomnibar"]},
  {"by": "love_me_some_mimi", "place": "The Crab Bay", "city": "San Jose", "brand": "b_thecrabbaysanjose", "reel": "https://www.instagram.com/reel/DgqASQ2PNnT/", "credit": "Lobster and a seafood boil at The Crab Bay on South White Road. Filmed by @love_me_some_mimi. Instagram collaboration with @thecrabbaysj, @thebayarea.lifestyle.", "clip": true, "featuring": ["thecrabbaysj", "thebayarea.lifestyle"]},
  {"by": "eatwithsie", "place": "Bula Pies Fiji", "city": "Vallejo", "brand": "b_bulapies", "reel": "https://www.instagram.com/reel/DglCKffMFqH/", "credit": "A steak and cheese pie from Bula Pies Fiji in Vallejo. Filmed by @eatwithsie. Instagram collaboration with @jackfrooteats.", "clip": true, "featuring": ["jackfrooteats"]},
  {"by": "chelchomps", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DdzFJliSnbF/", "credit": "Salt breads and cakes from Milldang. Filmed by @chelchomps.", "clip": true},
  {"by": "bayarea.foodies", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DVSZ-hvkVRq/", "credit": "A salt bread tasting at Milldang. Filmed by @bayarea.foodies.", "clip": "creator"},
  {"by": "badies.af", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DbyO_UqpwWm/", "credit": "A look inside the bakery and its salt breads. Filmed by @badies.af.", "clip": "creator"},
  {"by": "bayarea.foodie.san", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DfgCfF0M8AK/", "credit": "Salt bread and cakes in Santa Clara. Filmed by @bayarea.foodie.san.", "clip": true},
  {"by": "thesnobbiefoodie", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DT1diMhkQMn/", "credit": "Croissants and salt bread at the Milldang counter. Filmed by @thesnobbiefoodie. Instagram collaboration with @food_drinks_travels.", "clip": "creator", "featuring": ["food_drinks_travels"]},
  {"by": "byjoannelee", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DgF96aISzvt/", "credit": "A visit to Milldang in Santa Clara. Filmed by @byjoannelee.", "clip": "creator"},
  {"by": "lizzys.munchies", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DUmhlpfgPqs/", "credit": "Trying Milldang’s Korean salt bread. Filmed by @lizzys.munchies. Instagram collaboration with @milldang_official.", "clip": true, "featuring": ["milldang_official"]},
  {"by": "ayetealicious", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DczgnqJviV2/", "credit": "Salt bread and pastries at Milldang. Filmed by @ayetealicious. Instagram collaboration with @lecubsusa.", "clip": "creator", "featuring": ["lecubsusa"]},
  {"by": "charweeezy", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DdFvT_ygKVx/", "credit": "Onion cream and other salt breads at Milldang. Filmed by @charweeezy.", "clip": "creator"},
  {"by": "baeareafo0die", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DbvhEWlR4ki/", "credit": "A look at ribbon croissants and other Milldang pastries. Filmed by @baeareafo0die. Instagram collaboration with @food_drinks_travels. The creator disclosed an invitation.", "clip": "creator", "featuring": ["food_drinks_travels"]},
  {"by": "kam.hayeat", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DeNn-3mhpi5/", "credit": "Salt bread, a ribbon croissant and mango cake in Santa Clara. Filmed by @kam.hayeat.", "clip": true},
  {"by": "munchingwkat", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DeknfB5hZ0K/", "credit": "Pastries and salt bread from Milldang. Filmed by @munchingwkat.", "clip": "creator"},
  {"by": "curated.by.lucy", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DfyNZdOzTrO/", "credit": "Sweet and savory salt bread, croissants and cakes at Milldang. Filmed by @curated.by.lucy. The creator disclosed an invitation.", "clip": "creator"},
  {"by": "hungryhungryheejin", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DUXEwtTj8BT/", "credit": "Trying Milldang’s salt bread in Santa Clara. Filmed by @hungryhungryheejin.", "clip": "creator"},
  {"by": "annna_eats", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DbrwsFjtx4T/", "credit": "Pastry and cake cases at Milldang. Filmed by @annna_eats.", "clip": "creator"},
  {"by": "sfbayfood", "place": "Milldang Bakery & Coffee", "city": "Santa Clara", "brand": "b_milldang", "reel": "https://www.instagram.com/reel/DfSU3PxCqPm/", "credit": "Salt bread and cakes at the bakery counter. Filmed by @sfbayfood.", "clip": "creator"},
  {"by": "bayarea.foodie.san", "place": "Wooga Korean BBQ", "city": "Cupertino", "brand": "b_woogakoreanbbq", "reel": "https://www.instagram.com/reel/Dglpq-_zyBb/", "credit": "Korean barbecue and noodles at Wooga in Cupertino. Filmed by @bayarea.foodie.san.", "clip": "creator"},
  // Batch 153.
  {"by": "locoeatz", "place": "Melt Me Creamery", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DgvFBX1AiAp/", "credit": "A hot chocolate and ice cream tasting at Melt Me Creamery. Review by @locoeatz.", "clip": true, "brand": "b_meltmecreamery"},
  {"by": "foodiejudy_sf", "place": "Melt Me Creamery", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DP47YwRD6Cy/", "credit": "A tasting of Melt Me Creamery’s rotating ice cream flavors. Review by @foodiejudy_sf. Instagram collaboration with @meltme.creamery.", "clip": true, "brand": "b_meltmecreamery", "featuring": ["meltme.creamery"]},
  {"by": "dchangshangry", "place": "Melt Me Creamery", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DNbmbbWSaCD/", "credit": "A look at several flavors at Melt Me Creamery in Berkeley. Review by @dchangshangry. Instagram collaboration with @meltme.creamery.", "clip": "creator", "brand": "b_meltmecreamery", "featuring": ["meltme.creamery"]},
  {"by": "mianguyen.__", "place": "Melt Me Creamery", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DN7RxIsDsMr/", "credit": "An ice cream counter visit in downtown Berkeley. Review by @mianguyen.__. Instagram collaboration with @meltme.creamery.", "clip": true, "brand": "b_meltmecreamery", "featuring": ["meltme.creamery"]},
  {"by": "sheluvs2grub", "place": "Melt Me Creamery", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DNrFz8FZLu1/", "credit": "A tasting of Asian-inspired ice cream flavors at Melt Me Creamery. Review by @sheluvs2grub. Instagram collaboration with @meltme.creamery.", "clip": "creator", "brand": "b_meltmecreamery", "featuring": ["meltme.creamery"]},
  {"by": "k.traaaaan", "place": "Noodle Dynasty", "city": "Berkeley", "reel": "https://www.instagram.com/reel/Dgs5mUSSeVZ/", "credit": "A noodle soup tasting at Noodle Dynasty. Review by @k.traaaaan. Instagram collaboration with @noodle.dynasty.", "clip": true, "brand": "b_noodledynasty", "featuring": ["noodle.dynasty"]},
  {"by": "jeaninthebay", "place": "Noodle Dynasty", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DghOEdcPoYZ/", "credit": "A bowl of oxtail noodle soup at Noodle Dynasty on Telegraph Avenue. Review by @jeaninthebay. Instagram collaboration with @noodle.dynasty.", "clip": true, "brand": "b_noodledynasty", "featuring": ["noodle.dynasty"]},
  {"by": "phoebe8food", "place": "Noodle Dynasty", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DaRTBvzNp8g/", "credit": "Hand-pulled noodle soups at Noodle Dynasty. Prices in the clip are from the original visit. Review by @phoebe8food. Instagram collaboration with @noodle.dynasty.", "clip": true, "brand": "b_noodledynasty", "featuring": ["noodle.dynasty"]},
  {"by": "lifestylebyangiee", "place": "Noodle Dynasty", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DZllEM-suM6/", "credit": "A visit for noodle soup and sides at Noodle Dynasty. Review by @lifestylebyangiee. Instagram collaboration with @noodle.dynasty.", "clip": "creator", "brand": "b_noodledynasty", "featuring": ["noodle.dynasty"]},
  {"by": "eatswithvinni", "place": "Noodle Dynasty", "city": "Berkeley", "reel": "https://www.instagram.com/reel/DZd7CafJi0f/", "credit": "Beef rib noodle soup at the Telegraph Avenue location. Review by @eatswithvinni. Instagram collaboration with @telegraphberkeley.", "clip": true, "brand": "b_noodledynasty", "featuring": ["telegraphberkeley"]},
  {"by": "celineeats", "place": "MITK Taiwanese Kitchen — Hayward", "city": "Hayward", "reel": "https://www.instagram.com/reel/DZYqW7UJD0y/", "credit": "A pork belly fan tuan from MITK. This review predates the Cabot Boulevard move. Review by @celineeats. Instagram collaboration with @mitkfantuan.", "clip": true, "brand": "b_mitktaiwanesekitchen", "featuring": ["mitkfantuan"]},
  {"by": "edmunchthefoodie", "place": "MITK Taiwanese Kitchen — former Whipple Road location", "city": "Hayward", "reel": "https://www.instagram.com/reel/DZ8v6y0isAc/", "credit": "A fan tuan tasting from MITK’s former Whipple Road location. The current Hayward storefront is on Cabot Boulevard. Review by @edmunchthefoodie. Instagram collaboration with @ieatnorcal.", "clip": true, "brand": "b_mitktaiwanesekitchen", "featuring": ["ieatnorcal"]},
  {"by": "thesnobbiefoodie", "place": "MITK Taiwanese Kitchen — Walnut Creek pickup", "city": "Walnut Creek", "reel": "https://www.instagram.com/reel/DcrclxtSMFR/", "credit": "A previous Walnut Creek preorder pickup. Check the business’s current pickup schedule before visiting. Review by @thesnobbiefoodie. Instagram collaboration with @mitkfantuan.", "clip": "creator", "featuring": ["mitkfantuan"]},
  // Batch 154.
  {"by": "hannahhrreid_", "place": "Dolores Deluxe", "reel": "https://www.instagram.com/reel/Dd4F2tWBgnr/", "clip": "creator", "credit": "A visit to Dolores Deluxe in San Francisco. Review by @hannahhrreid_.", "city": "San Francisco", "brand": "b_doloresdeluxe"},
  {"by": "megannguye", "place": "Harumi AYCE", "reel": "https://www.instagram.com/reel/Dgjlzp_NN2i/", "clip": true, "credit": "A visit to Harumi AYCE in Livermore. Review by @megannguye.", "city": "Livermore", "brand": "b_harumiayce"},
  {"by": "lovemissfit", "place": "Cali Alley", "reel": "https://www.instagram.com/reel/De-8VphOiXN/", "clip": true, "credit": "A visit to Cali Alley in Berkeley. Review by @lovemissfit. Instagram collaboration with @cali.alley.", "city": "Berkeley", "brand": "b_calialley", "featuring": ["cali.alley"]},
  {"by": "dchangshangry", "place": "Cali Alley", "reel": "https://www.instagram.com/reel/DQv0FOZEzbU/", "clip": true, "credit": "A visit to Cali Alley in Berkeley. Review by @dchangshangry. Instagram collaboration with @cali.alley.", "city": "Berkeley", "brand": "b_calialley", "featuring": ["cali.alley"]},
  {"by": "nikita.grubs", "place": "Cali Alley", "reel": "https://www.instagram.com/reel/C4mG9V4P8Vb/", "clip": "creator", "credit": "A visit to Cali Alley in Berkeley. Review by @nikita.grubs. Instagram collaboration with @cali.alley.", "city": "Berkeley", "brand": "b_calialley", "featuring": ["cali.alley"]},
  {"by": "foodiejudy_sf", "place": "Cali Alley", "reel": "https://www.instagram.com/reel/C4Jusj4Pb7i/", "clip": "creator", "credit": "A visit to Cali Alley in Berkeley. Review by @foodiejudy_sf. Instagram collaboration with @cali.alley.", "city": "Berkeley", "brand": "b_calialley", "featuring": ["cali.alley"]},
  {"by": "lucass_carmodyy", "place": "Midnite Theories", "reel": "https://www.instagram.com/reel/Ddwzv4tyTf5/", "clip": true, "credit": "An earlier Midnite Comedy show at the Polk Street skate shop. Check the shop for upcoming events. Review by @lucass_carmodyy. Instagram collaboration with @joinmutuals.", "city": "San Francisco", "brand": "b_midnighttheories", "featuring": ["joinmutuals"]},
  {"by": "midnitetheories", "place": "Midnite Theories", "reel": "https://www.instagram.com/reel/DH6ZO2SvFjL/", "clip": true, "credit": "The Midnite Theories skate team on film. Posted by @midnitetheories. Instagram collaboration with @tertbag.", "city": "San Francisco", "brand": "b_midnighttheories", "featuring": ["tertbag"]},
  {"by": "kayl_johnson", "place": "Midnite Theories", "reel": "https://www.instagram.com/reel/DGkE-DPRB_x/", "clip": true, "credit": "Kayl Johnson’s mural inside the Polk Street shop. Review by @kayl_johnson.", "city": "San Francisco", "brand": "b_midnighttheories"},
  {"by": "midnitetheories", "place": "Midnite Theories", "reel": "https://www.instagram.com/reel/DIHeFL-yEwh/", "clip": true, "credit": "A skate segment featuring Felipe Gouveia. The original post credits @corneiliousnorgren tentatively. Posted by @midnitetheories. Instagram collaboration with @felipegouveia77.", "city": "San Francisco", "brand": "b_midnighttheories", "featuring": ["felipegouveia77"]},
  {"by": "hella._local.mo", "place": "Brazuca Açaí", "reel": "https://www.instagram.com/reel/DgvCyFys1kR/", "clip": "creator", "credit": "A visit to Brazuca Açaí in Richmond. Review by @hella._local.mo. Instagram collaboration with @brazuca.acaii.", "city": "Richmond", "brand": "b_brazucaacai", "featuring": ["brazuca.acaii"]},
  {"by": "ivkicks", "place": "Food truck fruit bowl", "reel": "https://www.instagram.com/reel/DXMr8ECDh4s/", "clip": "creator", "credit": "A visit to a food truck found through Facebook Marketplace. Review by @ivkicks. Instagram collaboration with @ieatnorcal.", "featuring": ["ieatnorcal"]},
  {"by": "alanisramireza", "place": "Brazuca Açaí", "reel": "https://www.instagram.com/reel/DLBOUujyuXG/", "clip": "creator", "credit": "A visit to Brazuca Açaí in Richmond. Review by @alanisramireza. Instagram collaboration with @brazuca.acaii.", "city": "Richmond", "brand": "b_brazucaacai", "featuring": ["brazuca.acaii"]},
  {"by": "_wheresthefoodat", "place": "Brazuca Açaí", "reel": "https://www.instagram.com/reel/DAcYKw4vsNS/", "clip": "creator", "credit": "A visit to Brazuca Açaí in Richmond. Review by @_wheresthefoodat. Instagram collaboration with @brazuca.acaii.", "city": "Richmond", "brand": "b_brazucaacai", "featuring": ["brazuca.acaii"]},
  {"by": "areweeatingyet", "place": "Brazuca Açaí — Palo Alto visit", "reel": "https://www.instagram.com/reel/C8XIhaRJ0bX/", "clip": "creator", "credit": "An earlier Palo Alto açaí visit. The clip does not list today’s locations. Review by @areweeatingyet. Instagram collaboration with @ieat.bayarea.", "city": "Palo Alto", "featuring": ["ieat.bayarea"]},
  {"by": "grubwitmike", "place": "Brazuca Açaí", "reel": "https://www.instagram.com/reel/C6r_cOiv5jy/", "clip": "creator", "credit": "A visit to Brazuca Açaí in Richmond. Review by @grubwitmike. Instagram collaboration with @brazuca.acaii.", "city": "Richmond", "brand": "b_brazucaacai", "featuring": ["brazuca.acaii"]},
  {"by": "aztec.ed", "place": "Brazuca Açaí", "reel": "https://www.instagram.com/reel/CuSG_8tpl9e/", "clip": "creator", "credit": "A visit to Brazuca Açaí in Richmond. Review by @aztec.ed. Instagram collaboration with @brazuca.acaii.", "city": "Richmond", "brand": "b_brazucaacai", "featuring": ["brazuca.acaii"]},
  {"by": "andoperdidatraveling", "place": "Brazuca Açaí", "reel": "https://www.instagram.com/reel/CtxYsEopKOi/", "clip": "creator", "credit": "A visit to Brazuca Açaí in Richmond. Review by @andoperdidatraveling. Instagram collaboration with @brazuca.acaii.", "city": "Richmond", "brand": "b_brazucaacai", "featuring": ["brazuca.acaii"]},
  {"by": "itsslydiia", "place": "World Wrapps", "reel": "https://www.instagram.com/reel/DeQhPo8SkRr/", "clip": "creator", "credit": "An excerpt from World Wrapps. Review by @itsslydiia. Instagram collaboration with @worldwrapps.", "city": "Bay Area", "featuring": ["worldwrapps"]},
  {"by": "itsslydiia", "place": "El Rincon de Rita", "reel": "https://www.instagram.com/reel/DcutYlQS0IT/", "clip": true, "credit": "A visit to El Rincon de Rita in San Jose. Review by @itsslydiia. Instagram collaboration with @elrinconderita.sj.", "city": "San Jose", "brand": "b_elrinconderita", "featuring": ["elrinconderita.sj"]},
  {"by": "itsslydiia", "place": "Om Sabor", "reel": "https://www.instagram.com/reel/DbE1NMTJ2VB/", "clip": true, "credit": "A visit to Om Sabor in San Francisco. Review by @itsslydiia.", "city": "San Francisco", "brand": "b_omsabor"},
  {"by": "itsslydiia", "place": "Pints of Joy — Palo Alto", "reel": "https://www.instagram.com/reel/DXlCsMOkj7Z/", "clip": true, "credit": "Scoops from Pints of Joy in Palo Alto. Check the shop for current prices and offers. Review by @itsslydiia. Instagram collaboration with @ricksicecream.", "city": "Palo Alto", "brand": "b_pintsofjoypaloalto", "featuring": ["ricksicecream"]},
  {"by": "itsslydiia", "place": "Whisper", "reel": "https://www.instagram.com/reel/DXnsdbfkggv/", "clip": true, "credit": "A visit to Whisper in San Mateo. Review by @itsslydiia. Instagram collaboration with @whisper.sanmateo.", "city": "San Mateo", "brand": "b_whisperfusion", "featuring": ["whisper.sanmateo"]},
  {"by": "catfitness3", "place": "Om Sabor", "reel": "https://www.instagram.com/reel/DgWBThTBE4V/", "clip": true, "credit": "A visit to Om Sabor in San Francisco. Review by @catfitness3. Instagram collaboration with @omsabor.", "city": "San Francisco", "brand": "b_omsabor", "featuring": ["omsabor"]},
  {"by": "jonnysitalianice", "place": "Jonny’s Italian Ice", "reel": "https://www.instagram.com/reel/DgvV24lSaT1/", "clip": true, "credit": "A visit to Jonny’s Italian Ice in Sunnyvale. Posted by @jonnysitalianice.", "city": "Sunnyvale", "brand": "b_jonnysitalianice"},
  {"by": "davefoodeats", "place": "Jonny’s Italian Ice", "reel": "https://www.instagram.com/reel/DblkEwkJ93m/", "clip": true, "credit": "A visit to Jonny’s Italian Ice in Sunnyvale. Review by @davefoodeats. Instagram collaboration with @jonnysitalianice.", "city": "Sunnyvale", "brand": "b_jonnysitalianice", "featuring": ["jonnysitalianice"]},
  {"by": "hotpa", "place": "Jonny’s Italian Ice", "reel": "https://www.instagram.com/reel/Da5eEGXJ3Xk/", "clip": "creator", "credit": "A visit to Jonny’s Italian Ice in Sunnyvale. Review by @hotpa. Instagram collaboration with @jonnysitalianice.", "city": "Sunnyvale", "brand": "b_jonnysitalianice", "featuring": ["jonnysitalianice"]},
  {"by": "mianguyen.__", "place": "Jonny’s Italian Ice", "reel": "https://www.instagram.com/reel/DazRSzWP6q7/", "clip": "creator", "credit": "A visit to Jonny’s Italian Ice in Sunnyvale. Review by @mianguyen.__. Instagram collaboration with @jonnysitalianice.", "city": "Sunnyvale", "brand": "b_jonnysitalianice", "featuring": ["jonnysitalianice"]},
  {"by": "the.ate8", "place": "Jonny’s Italian Ice", "reel": "https://www.instagram.com/reel/DazGsmUhLEV/", "clip": "creator", "credit": "A visit to Jonny’s Italian Ice in Sunnyvale. Review by @the.ate8. Instagram collaboration with @jonnysitalianice.", "city": "Sunnyvale", "brand": "b_jonnysitalianice", "featuring": ["jonnysitalianice"]},
  {"by": "truly_athi", "place": "Jonny’s Italian Ice", "reel": "https://www.instagram.com/reel/DaiS84FPe8E/", "clip": "creator", "credit": "A visit to Jonny’s Italian Ice in Sunnyvale. Review by @truly_athi. Instagram collaboration with @jonnysitalianice.", "city": "Sunnyvale", "brand": "b_jonnysitalianice", "featuring": ["jonnysitalianice"]},
  {"by": "eatwith_tracy", "place": "Jonny’s Italian Ice", "reel": "https://www.instagram.com/reel/DaT0FL7P-3v/", "clip": "creator", "credit": "Italian ice and soft serve from Sunnyvale. Check the shop for the current pet treats and specials. Review by @eatwith_tracy. Instagram collaboration with @jonnysitalianice.", "city": "Sunnyvale", "brand": "b_jonnysitalianice", "featuring": ["jonnysitalianice"]},
  {"by": "dchangshangry", "place": "Jonny’s Italian Ice", "reel": "https://www.instagram.com/reel/DZ9Ef0KT5P_/", "clip": "creator", "credit": "A visit to Jonny’s Italian Ice in Sunnyvale. Review by @dchangshangry. Instagram collaboration with @jonnysitalianice.", "city": "Sunnyvale", "brand": "b_jonnysitalianice", "featuring": ["jonnysitalianice"]},
  {"by": "bayarea_buzz", "place": "Jonny’s Italian Ice", "reel": "https://www.instagram.com/reel/DZ88oILItSX/", "clip": "creator", "credit": "A visit to Jonny’s Italian Ice in Sunnyvale. Review by @bayarea_buzz. Instagram collaboration with @jonnysitalianice.", "city": "Sunnyvale", "brand": "b_jonnysitalianice", "featuring": ["jonnysitalianice"]},
  {"by": "baeareafo0die", "place": "Jonny’s Italian Ice", "reel": "https://www.instagram.com/reel/DZ5DPntx09y/", "clip": "creator", "credit": "A visit to Jonny’s Italian Ice in Sunnyvale. Review by @baeareafo0die. Instagram collaboration with @ieatnorcal.", "city": "Sunnyvale", "brand": "b_jonnysitalianice", "featuring": ["ieatnorcal"]},
  {"by": "kimoni.eatss", "place": "Jonny’s Italian Ice", "reel": "https://www.instagram.com/reel/DZlXOZtvT2S/", "clip": "creator", "credit": "A visit to Jonny’s Italian Ice in Sunnyvale. Review by @kimoni.eatss. Instagram collaboration with @jonnysitalianice.", "city": "Sunnyvale", "brand": "b_jonnysitalianice", "featuring": ["jonnysitalianice"]},
  {"by": "realtorandreviewer", "place": "Fowl + Fare", "reel": "https://www.instagram.com/reel/DgyDikPhmZo/", "clip": true, "credit": "A visit to Fowl + Fare in Alameda. Review by @realtorandreviewer. Instagram collaboration with @fowlfare.", "city": "Alameda", "brand": "b_fowlfare", "featuring": ["fowlfare"]},
  {"by": "thebayarea.lifestyle", "place": "Teriyaki City Grill", "reel": "https://www.instagram.com/reel/Dgxu36XzUSi/", "clip": true, "credit": "Sushi rolls and bento at Teriyaki City Grill. Filmed by @food_adventures21. Posted by @thebayarea.lifestyle. Instagram collaboration with @thecrabbaysj.", "city": "Hayward", "brand": "b_teriyakicitygrillhayward", "featuring": ["thecrabbaysj"]},
  {"by": "hungryhungryheejin", "place": "Teriyaki City Grill — Hayward", "reel": "https://www.instagram.com/reel/Df5ZJKBSjQV/", "clip": true, "credit": "Sushi and bento at the Hayward location. The original review discloses a Pepsi partnership. Review by @hungryhungryheejin. Instagram collaboration with @teriyakicitygrill.", "city": "Hayward", "brand": "b_teriyakicitygrillhayward", "featuring": ["teriyakicitygrill"]},
  {"by": "dchangshangry", "place": "CaliKid Burgers ’n Shakes — Pleasant Hill", "reel": "https://www.instagram.com/reel/DgwmErWzRz9/", "clip": true, "credit": "A seasonal truffle menu in Pleasant Hill. Check the restaurant for current specials. Review by @dchangshangry. Instagram collaboration with @bayareafeast.", "city": "Pleasant Hill", "brand": "b_calikidburgerspleasanthill", "featuring": ["bayareafeast"]},
  {"by": "bayarea_fooddreamz", "place": "Toyitos Mini Bites", "reel": "https://www.instagram.com/reel/DgySBnUM2pK/", "clip": true, "credit": "A visit to Toyitos Mini Bites in San Leandro. Review by @bayarea_fooddreamz.", "city": "San Leandro", "brand": "b_toyitosminibites"},
  {"by": "eatwithsie", "place": "Char’s Hot Dogs", "reel": "https://www.instagram.com/reel/DQh_IrNEoCi/", "clip": true, "credit": "A visit to Char’s Hot Dogs in Benicia. Review by @eatwithsie. Instagram collaboration with @ieatnorcal.", "city": "Benicia", "brand": "b_charshotdogs", "featuring": ["ieatnorcal"]},
  {"by": "hotpa", "place": "Boondoggies", "reel": "https://www.instagram.com/reel/Dgsz9TuTc33/", "clip": true, "credit": "A visit to Boondoggies in Brentwood. Review by @hotpa. Instagram collaboration with @therealboondoggies.", "city": "Brentwood", "brand": "b_boondoggies", "featuring": ["therealboondoggies"]},
  {"by": "volha_creative", "place": "Noriega Cafe", "reel": "https://www.instagram.com/reel/DfV3kr3IXKG/", "clip": true, "credit": "A visit to Noriega Cafe in San Francisco. Review by @volha_creative. Instagram collaboration with @noriegacafesf.", "city": "San Francisco", "brand": "b_noriegacafe", "featuring": ["noriegacafesf"]},
  {"by": "volha_creative", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/De-nqbDowuQ/", "clip": "creator", "credit": "A visit to Mimosas of Willow Glen in San Jose. Review by @volha_creative. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "thesnacksensei", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DekXMf0oHUX/", "clip": "creator", "credit": "A visit to Mimosas of Willow Glen in San Jose. Review by @thesnacksensei. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "aztec.ed", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DLsY36XxWIK/", "clip": "creator", "credit": "A visit to Mimosas of Willow Glen in San Jose. Review by @aztec.ed. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "thesnacksensei", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DKDAqncS6DV/", "clip": "creator", "credit": "A visit to Mimosas of Willow Glen in San Jose. Review by @thesnacksensei. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "thesnacksensei", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DIZarwHy8zf/", "clip": "creator", "credit": "A visit to Mimosas of Willow Glen in San Jose. Review by @thesnacksensei. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "thesnacksensei", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DHXYQszRO4m/", "clip": "creator", "credit": "A visit to Mimosas of Willow Glen in San Jose. Review by @thesnacksensei. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "thesnacksensei", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DFixdP2yvL_/", "clip": "creator", "credit": "An earlier Valentine’s cocktail menu in Willow Glen. Review by @thesnacksensei. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "thesnacksensei", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DEoQthlsVDA/", "clip": "creator", "credit": "A visit to Mimosas of Willow Glen in San Jose. Review by @thesnacksensei. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "charweeezy", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DDvZVF0yP9L/", "clip": "creator", "credit": "An earlier holiday cocktail menu in Willow Glen. Review by @charweeezy. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "thesnacksensei", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DDSlEIfyLQy/", "clip": "creator", "credit": "An earlier holiday cocktail menu in Willow Glen. Review by @thesnacksensei. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "smackinfood", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DDAbNMFSj7L/", "clip": "creator", "credit": "A visit to Mimosas of Willow Glen in San Jose. Review by @smackinfood. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "soyagustintorres", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DCrfUahvu7r/", "clip": "creator", "credit": "A visit to Mimosas of Willow Glen in San Jose. Review by @soyagustintorres. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "yogetasworld", "place": "Mimosas of Willow Glen", "reel": "https://www.instagram.com/reel/DCkhpATSzTe/", "clip": "creator", "credit": "A visit to Mimosas of Willow Glen in San Jose. Review by @yogetasworld. Instagram collaboration with @mimosasofwillowglen.", "city": "San Jose", "brand": "b_mimosaswillowglen", "featuring": ["mimosasofwillowglen"]},
  {"by": "yourglobalfoodiebff", "place": "Pakaoma", "reel": "https://www.instagram.com/reel/Df5w-OvvF7U/", "clip": true, "credit": "A visit to Pakaoma in El Cerrito. Review by @yourglobalfoodiebff. Instagram collaboration with @pakaoma.thai.lao.", "city": "El Cerrito", "brand": "b_pakaoma", "featuring": ["pakaoma.thai.lao"]},
  {"by": "travelwtiff", "place": "Pakaoma", "reel": "https://www.instagram.com/reel/DfLJhKOSGz2/", "clip": true, "credit": "A visit to Pakaoma in El Cerrito. Review by @travelwtiff. Instagram collaboration with @pakaoma.thai.lao.", "city": "El Cerrito", "brand": "b_pakaoma", "featuring": ["pakaoma.thai.lao"]},
  {"by": "0palhaven", "place": "Pakaoma", "reel": "https://www.instagram.com/reel/Dcg0RQYs5WZ/", "clip": "creator", "credit": "A visit to Pakaoma in El Cerrito. Review by @0palhaven. Instagram collaboration with @ieatnorcal.", "city": "El Cerrito", "brand": "b_pakaoma", "featuring": ["ieatnorcal"]},
  {"by": "foodie_travel_happiness", "place": "Pakaoma", "reel": "https://www.instagram.com/reel/DcG8ptCu6Mt/", "clip": "creator", "credit": "A visit to Pakaoma in El Cerrito. Review by @foodie_travel_happiness. Instagram collaboration with @pakaoma.thai.lao.", "city": "El Cerrito", "brand": "b_pakaoma", "featuring": ["pakaoma.thai.lao"]},
  {"by": "thekhaysie", "place": "Pakaoma", "reel": "https://www.instagram.com/reel/DbwOcluy_dO/", "clip": "creator", "credit": "A visit to Pakaoma in El Cerrito. Review by @thekhaysie. Instagram collaboration with @pakaoma.thai.lao.", "city": "El Cerrito", "brand": "b_pakaoma", "featuring": ["pakaoma.thai.lao"]},
  {"by": "yummylouey", "place": "Pakaoma", "reel": "https://www.instagram.com/reel/DbggLz9BUxE/", "clip": "creator", "credit": "A visit to Pakaoma in El Cerrito. Review by @yummylouey. Instagram collaboration with @pakaoma.thai.lao.", "city": "El Cerrito", "brand": "b_pakaoma", "featuring": ["pakaoma.thai.lao"]},
  {"by": "wthellydanyelly", "place": "Gusto Mio Focacceria", "reel": "https://www.instagram.com/reel/DgypksIB6hO/", "clip": "creator", "credit": "A visit to Gusto Mio Focacceria in Walnut Creek. Review by @wthellydanyelly.", "city": "Walnut Creek", "brand": "b_gustomiofocacceria"},
  // Batch 155.
  {"by": "yummylouey", "place": "Little Sheep", "city": "Newark", "brand": "b_littlesheepnewark", "reel": "https://www.instagram.com/reel/Dgydd47hz4z/", "clip": "creator", "credit": "Review by @yummylouey at Little Sheep, Newark."},
  {"by": "yummylouey", "place": "Wagyu Factory — Oakland", "city": "Oakland", "brand": "b_wagyufactoryoakland", "reel": "https://www.instagram.com/reel/DghGOPyhoQ9/", "clip": "creator", "credit": "Review by @yummylouey at Wagyu Factory — Oakland, Oakland. Instagram collaboration with @wagyu.factory.", "featuring": ["wagyu.factory"]},
  {"by": "connieeatscali", "place": "Mumu Hot Pot — Pleasanton", "city": "Pleasanton", "brand": "b_mumuhotpotpleasanton", "reel": "https://www.instagram.com/reel/DggoF3YuRS7/", "clip": true, "credit": "Review by @connieeatscali at Mumu Hot Pot — Pleasanton, Pleasanton. Instagram collaboration with @mumuhotpot.usa.", "featuring": ["mumuhotpot.usa"]},
  {"by": "thismajourney", "place": "Mumu Hot Pot — Pleasanton", "city": "Pleasanton", "brand": "b_mumuhotpotpleasanton", "reel": "https://www.instagram.com/reel/Dgf8kelhhQm/", "clip": true, "credit": "Review by @thismajourney at Mumu Hot Pot — Pleasanton, Pleasanton. Instagram collaboration with @mumuhotpot.usa.", "featuring": ["mumuhotpot.usa"]},

  // Batch 156.
  {"by": "circlespoon", "place": "Wagyu Master", "city": "San Jose", "brand": "b_wagyumastersanjose", "reel": "https://www.instagram.com/reel/DgywhUPh8Rq/", "clip": true, "credit": "Review by @circlespoon at Wagyu Master, San Jose."},
  {"by": "circlespoon", "place": "Twinflame", "city": "Oakland", "reel": "https://www.instagram.com/reel/Dcur9wgPiO_/", "credit": "Review by @circlespoon at Twinflame, Oakland. Closing excerpt. Open the original for the complete review.", "clip": true, "brand": "b_twinflameoakland"},
  {"by": "circlespoon", "place": "Master Oh", "city": "Santa Clara", "reel": "https://www.instagram.com/reel/Dbt7aPMvqWW/", "credit": "Review by @circlespoon at Master Oh, Santa Clara. Instagram collaboration with @masteroh_santaclara.", "clip": true, "brand": "b_masteroh", "featuring": ["masteroh_santaclara"]},
  {"by": "circlespoon", "place": "Binge Coffee House — San Francisco", "city": "San Francisco", "reel": "https://www.instagram.com/reel/Dao1fy_p_t2/", "credit": "Review by @circlespoon at Binge Coffee House — San Francisco, San Francisco. Instagram collaboration with @bingecoffeehouse.", "clip": "creator", "featuring": ["bingecoffeehouse"]},
  {"by": "circlespoon", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/DabGctlB4Pw/", "credit": "Review by @circlespoon at Yumee Katsu, Castro Valley. Instagram collaboration with @yumeekatsucastro.", "clip": true, "brand": "b_yumeekatsucastrovalley", "featuring": ["yumeekatsucastro"]},
  {"by": "sjfoodgram", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/Db6UbF9v2MK/", "credit": "Review by @sjfoodgram at Yumee Katsu, Castro Valley. Instagram collaboration with @yumeekatsucastro.", "clip": true, "brand": "b_yumeekatsucastrovalley", "featuring": ["yumeekatsucastro"]},
  {"by": "baygirlseat", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/Db4vQ-eojgb/", "credit": "Review by @baygirlseat at Yumee Katsu, Castro Valley. Instagram collaboration with @yumeekatsucastro.", "clip": true, "brand": "b_yumeekatsucastrovalley", "featuring": ["yumeekatsucastro"]},
  {"by": "hangrypotato", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/Db4ZORhyaPU/", "credit": "Review by @hangrypotato at Yumee Katsu, Castro Valley. Instagram collaboration with @yumeekatsucastro, @ieatnorcal, @thebayarea.lifestyle. The creator discloses an invited visit.", "clip": true, "brand": "b_yumeekatsucastrovalley", "featuring": ["yumeekatsucastro", "ieatnorcal", "thebayarea.lifestyle"]},
  {"by": "edmunchthefoodie", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/DbwnbYOCL8R/", "credit": "Review by @edmunchthefoodie at Yumee Katsu, Castro Valley. Instagram collaboration with @thebayarea.lifestyle, @yumeekatsucastro.", "clip": "creator", "brand": "b_yumeekatsucastrovalley", "featuring": ["thebayarea.lifestyle", "yumeekatsucastro"]},
  {"by": "baeareafo0die", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/DblMx66xjcg/", "credit": "Review by @baeareafo0die at Yumee Katsu, Castro Valley. Instagram collaboration with @ieatnorcal, @food_drinks_travels, @lecubsusa, @yumeekatsucastro, @thebayarea.lifestyle. The creator discloses an invited visit.", "clip": "creator", "brand": "b_yumeekatsucastrovalley", "featuring": ["ieatnorcal", "food_drinks_travels", "lecubsusa", "yumeekatsucastro", "thebayarea.lifestyle"]},
  {"by": "eatswithvinni", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/DbcFH4zJT84/", "credit": "Review by @eatswithvinni at Yumee Katsu, Castro Valley. Instagram collaboration with @yumeekatsucastro, @thebayarea.lifestyle, @californiaslatest.", "clip": "creator", "brand": "b_yumeekatsucastrovalley", "featuring": ["yumeekatsucastro", "thebayarea.lifestyle", "californiaslatest"]},
  {"by": "hungere.for.diy", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/DbDpM0phzZ8/", "credit": "Review by @hungere.for.diy at Yumee Katsu, Castro Valley. Instagram collaboration with @yumeekatsucastro.", "clip": "creator", "brand": "b_yumeekatsucastrovalley", "featuring": ["yumeekatsucastro"]},
  {"by": "katmusicworld", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/Da7L4kazbpT/", "credit": "Review by @katmusicworld at Yumee Katsu, Castro Valley. Instagram collaboration with @yumeekatsucastro. The creator discloses a complimentary visit.", "clip": "creator", "brand": "b_yumeekatsucastrovalley", "featuring": ["yumeekatsucastro"]},
  {"by": "masuda_eats", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/Da4LQQRshkB/", "credit": "Review by @masuda_eats at Yumee Katsu, Castro Valley. Instagram collaboration with @yumeekatsucastro, @californiaslatest.", "clip": "creator", "brand": "b_yumeekatsucastrovalley", "featuring": ["yumeekatsucastro", "californiaslatest"]},
  {"by": "milktea_karen", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/DaypDXsPXra/", "credit": "Review by @milktea_karen at Yumee Katsu, Castro Valley. Instagram collaboration with @yumeekatsucastro.", "clip": "creator", "brand": "b_yumeekatsucastrovalley", "featuring": ["yumeekatsucastro"]},

  {"by": "eatwithkings", "place": "Yumee Katsu", "city": "Castro Valley", "reel": "https://www.instagram.com/reel/DatrJUbJQQT/", "credit": "Review by @eatwithkings at Yumee Katsu, Castro Valley. Instagram collaboration with @yumeekatsucastro.", "clip": "creator", "brand": "b_yumeekatsucastrovalley", "featuring": ["yumeekatsucastro"]},

  {"by": "liveitholistic", "place": "Pound4Pound Grilled Burgers", "reel": "https://www.instagram.com/reel/Dgyi1I_NQ8D/", "credit": "Review by @liveitholistic at Pound4Pound Grilled Burgers, Alameda.", "clip": true, "brand": "b_pound4poundalameda", "city": "Alameda"},
  {"by": "thealamedapulse", "place": "Pound4Pound Grilled Burgers", "reel": "https://www.instagram.com/reel/DfIvdNcBc5S/", "credit": "Review by @thealamedapulse at Pound4Pound Grilled Burgers, Alameda. With @pound4poundgrilledburgers.", "clip": true, "brand": "b_pound4poundalameda", "city": "Alameda", "featuring": ["pound4poundgrilledburgers"]},
  {"by": "thismajourney", "place": "Stereo 41", "reel": "https://www.instagram.com/reel/Dg0P2n0NRyl/", "credit": "Review by @thismajourney at Stereo 41, Walnut Creek. With @stereo41hifi.", "clip": true, "brand": "b_stereo41walnutcreek", "city": "Walnut Creek", "featuring": ["stereo41hifi"]},
  {"by": "realtorandreviewer", "place": "Stereo 41", "reel": "https://www.instagram.com/reel/DgdUudbvP77/", "credit": "Review by @realtorandreviewer at Stereo 41, Walnut Creek. With @eatwalnutcreek, @stereo41hifi.", "clip": true, "brand": "b_stereo41walnutcreek", "city": "Walnut Creek", "featuring": ["eatwalnutcreek", "stereo41hifi"]},
  {"by": "hungrydanz", "place": "Stereo 41", "reel": "https://www.instagram.com/reel/DgbRZBGROCT/", "credit": "Review by @hungrydanz at Stereo 41, Walnut Creek. With @ieatnorcal, @stereo41hifi, @eatwalnutcreek.", "clip": true, "brand": "b_stereo41walnutcreek", "city": "Walnut Creek", "featuring": ["ieatnorcal", "stereo41hifi", "eatwalnutcreek"]},
  {"by": "daeatzwitbri", "place": "Stereo 41", "reel": "https://www.instagram.com/reel/DfpSNS1B7Vt/", "credit": "Review by @daeatzwitbri at Stereo 41, Walnut Creek. With @ieatnorcal, @eatwalnutcreek, @stereo41hifi.", "clip": true, "brand": "b_stereo41walnutcreek", "city": "Walnut Creek", "featuring": ["ieatnorcal", "eatwalnutcreek", "stereo41hifi"]},
  {"by": "thesnacksensei", "place": "Ofie’s Kitchen", "reel": "https://www.instagram.com/reel/DG9bs3ASy0S/", "credit": "Review by @thesnacksensei at Ofie’s Kitchen, Concord. With @ofieskitchen.", "clip": true, "brand": "b_ofieskitchen", "city": "Concord", "featuring": ["ofieskitchen"]},
  {"by": "itsjorfav", "place": "Ofie’s Kitchen", "reel": "https://www.instagram.com/reel/C9yV-hsPdaZ/", "credit": "Review by @itsjorfav at Ofie’s Kitchen, Concord. With @ofieskitchen.", "clip": true, "brand": "b_ofieskitchen", "city": "Concord", "featuring": ["ofieskitchen"]},
  {"by": "booziebrunch", "place": "Cosecha", "reel": "https://www.instagram.com/reel/Dgnt1dyo7Vd/", "credit": "Review by @booziebrunch at Cosecha, Concord. With @cosechaconcord.", "clip": true, "brand": "b_cosechaconcord", "city": "Concord", "featuring": ["cosechaconcord"]},
  {"by": "bayarea_fooddreamz", "place": "Rob’s Zombies", "reel": "https://www.instagram.com/reel/DAUN8_nvJRP/", "credit": "Review by @bayarea_fooddreamz at Rob’s Zombies, Concord. With @robs_zombies.", "clip": true, "brand": "b_robszombies", "city": "Concord", "featuring": ["robs_zombies"]},
  {"by": "bayareafoodz", "place": "Crazy Block Cheesecakes", "reel": "https://www.instagram.com/reel/Dg00o0iRyDj/", "credit": "Review by @bayareafoodz at Crazy Block Cheesecakes, Oakland. In collaboration with @crazyblockcheesecakes. Footage by @thepatrickjmiller and @anthjavier. Edited by @anthjavier.", "clip": true, "brand": "b_crazyblockcheesecakes", "city": "Oakland", "featuring": ["crazyblockcheesecakes", "thepatrickjmiller", "anthjavier"]},
  {"by": "oliviiacai", "place": "Mumu Hot Pot", "reel": "https://www.instagram.com/reel/Dg1BTtzzEB3/", "credit": "Review by @oliviiacai at Mumu Hot Pot, Pleasanton. With @mumuhotpot.usa.", "clip": true, "brand": "b_mumuhotpotpleasanton", "city": "Pleasanton", "featuring": ["mumuhotpot.usa"]},
  {"by": "hotpa", "place": "JARS by Fabio Viviani", "reel": "https://www.instagram.com/reel/Dg0XZuXJ8_M/", "credit": "Review by @hotpa at JARS by Fabio Viviani, Emeryville. With @jarsemeryville, @ohanaichiban.", "clip": true, "brand": "b_jarsemeryville", "city": "Emeryville", "featuring": ["jarsemeryville", "ohanaichiban"]},
  {"by": "alanisramireza", "place": "JARS by Fabio Viviani", "reel": "https://www.instagram.com/reel/DZVvM57S6N8/", "credit": "Review by @alanisramireza at JARS by Fabio Viviani, Emeryville. With @jarsbyfabioviviani, @jarsemeryville, @karensitarica_.", "clip": true, "brand": "b_jarsemeryville", "city": "Emeryville", "featuring": ["jarsbyfabioviviani", "jarsemeryville", "karensitarica_"]},
  {"by": "realtorandreviewer", "place": "JARS by Fabio Viviani", "reel": "https://www.instagram.com/reel/DYQKDOqybrE/", "credit": "Review by @realtorandreviewer at JARS by Fabio Viviani, Emeryville. With @jarsemeryville.", "clip": true, "brand": "b_jarsemeryville", "city": "Emeryville", "featuring": ["jarsemeryville"]},
  {"by": "ivkicks", "place": "JARS by Fabio Viviani", "reel": "https://www.instagram.com/reel/DXetPtUDqME/", "credit": "Review by @ivkicks at JARS by Fabio Viviani, Emeryville. With @ieatnorcal, @jarsbyfabioviviani, @jarsemeryville.", "clip": "creator", "brand": "b_jarsemeryville", "city": "Emeryville", "featuring": ["ieatnorcal", "jarsbyfabioviviani", "jarsemeryville"]},
  {"by": "djshellheart", "place": "JARS by Fabio Viviani", "reel": "https://www.instagram.com/reel/DW94z4OEhL_/", "credit": "Review by @djshellheart at JARS by Fabio Viviani, Emeryville. With @jarsemeryville.", "clip": "creator", "brand": "b_jarsemeryville", "city": "Emeryville", "featuring": ["jarsemeryville"]},
  {"by": "djshellheart", "place": "DJ Shellheart live set", "reel": "https://www.instagram.com/reel/DZ5WlP5tjyt/", "credit": "Performance and post by @djshellheart. Filmed by @arianasade.", "clip": "creator", "featuring": ["arianasade"]},
  {"by": "yuleydasantoss", "place": "JARS by Fabio Viviani", "reel": "https://www.instagram.com/reel/DZvyF4yS9zj/", "credit": "Review by @yuleydasantoss at JARS by Fabio Viviani, Emeryville. With @jarsemeryville.", "clip": "creator", "brand": "b_jarsemeryville", "city": "Emeryville", "featuring": ["jarsemeryville"]},
  {"by": "bayareajessbling", "place": "JARS by Fabio Viviani", "reel": "https://www.instagram.com/reel/DYnsZw3AzMR/", "credit": "Review by @bayareajessbling at JARS by Fabio Viviani, Emeryville. With @jarsbyfabioviviani, @explorewithjessbling, @jarsemeryville.", "clip": "creator", "brand": "b_jarsemeryville", "city": "Emeryville", "featuring": ["jarsbyfabioviviani", "explorewithjessbling", "jarsemeryville"]},
  {"by": "karensitarica_", "place": "JARS by Fabio Viviani", "reel": "https://www.instagram.com/reel/DWmhcB3Etcr/", "credit": "Review by @karensitarica_ at JARS by Fabio Viviani, Emeryville. With @jarsbyfabioviviani, @alanisramireza, @jarsemeryville.", "clip": "creator", "brand": "b_jarsemeryville", "city": "Emeryville", "featuring": ["jarsbyfabioviviani", "alanisramireza", "jarsemeryville"]},
  {"by": "alanisramireza", "place": "JARS by Fabio Viviani", "reel": "https://www.instagram.com/reel/DVoxNrNkstr/", "credit": "Review by @alanisramireza at JARS by Fabio Viviani, Emeryville. With @jarsemeryville, @karensita.333.", "clip": "creator", "brand": "b_jarsemeryville", "city": "Emeryville", "featuring": ["jarsemeryville", "karensita.333"]},
  {"by": "0palhaven", "place": "JARS by Fabio Viviani", "reel": "https://www.instagram.com/reel/DVW6LowEkgf/", "credit": "Review by @0palhaven at JARS by Fabio Viviani, Emeryville. With @jarsbyfabioviviani, @ieatnorcal, @jarsemeryville.", "clip": "creator", "brand": "b_jarsemeryville", "city": "Emeryville", "featuring": ["jarsbyfabioviviani", "ieatnorcal", "jarsemeryville"]},

  {"by": "martiebautista", "place": "Hoagie's World of Hoagies", "brand": "b_worldofhoagies", "reel": "https://www.instagram.com/reel/Dg27xO-Txfk/", "credit": "Review by @martiebautista at Hoagie's World of Hoagies, Berkeley. With @fvj15_.", "city": "Berkeley", "featuring": ["fvj15_"], "clip": true},
  {"by": "jovana.camberos", "place": "Wagyu Factory", "brand": "b_wagyufactoryoakland", "reel": "https://www.instagram.com/reel/Dg3vlcaN234/", "credit": "Review by @jovana.camberos at Wagyu Factory, Oakland.", "city": "Oakland", "clip": "creator"},
  {"by": "yulmoo_l", "place": "The Cats", "brand": "b_thecats", "reel": "https://www.instagram.com/reel/Dg3vIHBhIq6/", "credit": "Review by @yulmoo_l at The Cats, Los Gatos.", "city": "Los Gatos", "clip": "creator"},
  {"by": "k.traaaaan", "place": "Gregory’s Gourmet Desserts", "brand": "b_gregorysgourmetdesserts", "reel": "https://www.instagram.com/reel/Dg0hraMvB1k/", "credit": "Review by @k.traaaaan at Gregory’s Gourmet Desserts, Oakland. With @gregorysgourmetdesserts.", "city": "Oakland", "featuring": ["gregorysgourmetdesserts"], "clip": "creator"},
  {"by": "mitsblog", "place": "Katsu Burger", "brand": "b_katsuburgersantaclara", "reel": "https://www.instagram.com/reel/Dg3r9J0Ob7A/", "credit": "Review by @mitsblog at Katsu Burger, Santa Clara. With @katsuburger.ca.", "city": "Santa Clara", "featuring": ["katsuburger.ca"], "clip": true},
  {"by": "thesnobbiefoodie", "place": "Pizzalina", "brand": "b_pizzalinawalnutcreek", "reel": "https://www.instagram.com/reel/Dg3JBxTz-A2/", "credit": "Review by @thesnobbiefoodie at Pizzalina, Walnut Creek. With @eatwalnutcreek.", "city": "Walnut Creek", "featuring": ["eatwalnutcreek"], "clip": true},
  {"by": "whatsgooddough", "place": "Pizzalina", "brand": "b_pizzalinawalnutcreek", "reel": "https://www.instagram.com/reel/DgsnE3lunzu/", "credit": "Pizza styles at Pizzalina, posted by @whatsgooddough with @eatpizzalina.", "featuring": ["eatpizzalina"], "clip": true},
  {"by": "eatwithtanika", "place": "Slice of Homage Pizza", "brand": "b_sohpizza", "reel": "https://www.instagram.com/reel/De14N2ZJL2J/", "credit": "Review by @eatwithtanika with @sliceofhomage. The original lists both Sunnyvale and San Jose.", "featuring": ["sliceofhomage"], "clip": true},
  {"by": "k.traaaaan", "place": "Lovely's Burgers", "city": "Oakland", "brand": "b_lovelysburgersoakland", "reel": "https://www.instagram.com/reel/Dgihk_pvIpX/", "clip": true, "credit": "Smash burger review by @k.traaaaan at Lovely’s in Oakland."},
  {"by": "bayareafoodz", "place": "Slice of Homage — Downtown San Jose", "city": "San Jose", "reel": "https://www.instagram.com/reel/Dg8i9pNIrep/", "clip": true, "credit": "A tribute from @bayareafoodz to @sliceofhomage, filmed in downtown San Jose."},
  {"by": "bayarea.foodie.adventures", "place": "Gusto Mio Focacceria", "city": "Walnut Creek", "brand": "b_gustomiofocacceria", "reel": "https://www.instagram.com/reel/Dg9IhhVhKfe/", "clip": "creator", "credit": "Focaccia sandwiches and pizza, filmed by @bayarea.foodie.adventures."},
  {"by": "rainaiscrazy", "place": "Mikiya Wagyu Shabu House", "city": "Irvine", "reel": "https://www.instagram.com/reel/Dg9PjzPh3jB/", "clip": true, "credit": "@rainaiscrazy at @mikiya_irvine with @simplyzooted, @danvsworld_, @mikiya.official and @bunswithbenefits.", "featuring": ["mikiya_irvine", "simplyzooted", "danvsworld_", "mikiya.official", "bunswithbenefits"]},
  {"by": "jetsetjanine", "place": "Wagyu Factory", "city": "Oakland", "brand": "b_wagyufactoryoakland", "reel": "https://www.instagram.com/reel/DhBW9q9B_Wy/", "clip": "creator", "credit": "Hosted visit to Wagyu Factory in Oakland by @jetsetjanine in collaboration with @wagyu.factory.", "featuring": ["wagyu.factory"]},
  {"by": "theubebae", "place": "Ling Nam Express", "city": "Union City", "reel": "https://www.instagram.com/reel/DhHb6JZPk-Z/", "clip": true, "credit": "@theubebae and @grubwitmike try ube churro cheesecake señorita bread at @lingnam.us in Union City. Posted by @theubebae with a shout-out to @spintronixevents.", "featuring": ["grubwitmike"]},
  {"by": "snackateriansf", "place": "Lemon Crab", "city": "Hayward", "brand": "b_lemoncrabhayward", "reel": "https://www.instagram.com/reel/DhOX2A6yEVl/", "clip": true, "credit": "Seafood boil at Lemon Crab in Hayward by @snackateriansf with @lemoncrab_hayward.", "featuring": ["lemoncrab_hayward"]},
  {"by": "hotpa", "place": "X Noodles & Dumplings", "city": "Brentwood", "brand": "b_xnoodledumpling", "reel": "https://www.instagram.com/reel/DhOR204pVc2/", "clip": true, "credit": "Brentwood noodles and dumplings by @hotpa with @xnoodlesca and @ohanaichiban.", "featuring": ["xnoodlesca", "ohanaichiban"]},
  {"by": "snackateriansf", "place": "Supreme Crab — Fisherman’s Wharf", "city": "San Francisco", "reel": "https://www.instagram.com/reel/DhPM9oehvqP/", "clip": true, "credit": "Fisherman’s Wharf seafood buffet in San Francisco by @snackateriansf with @supremecrabbuffet.", "featuring": ["supremecrabbuffet"]},
  {"by": "lifebyvivien", "place": "OH CRAB!", "city": "Oakland", "brand": "b_ohcraboakland", "reel": "https://www.instagram.com/reel/DhM2JNpRSqp/", "clip": "creator", "credit": "Oakland seafood boil by @lifebyvivien with @ohcrab_seafoodboil, @foodieschingones and @vivilovestoeat.", "featuring": ["ohcrab_seafoodboil", "foodieschingones", "vivilovestoeat"]},
  {"by": "orangeginger", "place": "GEN X Korean BBQ House — Westgate", "city": "San Jose", "reel": "https://www.instagram.com/reel/DhMRyvuNF84/", "clip": true, "credit": "Hosted visit to GEN X in Westgate, San Jose, by @orangeginger with @genxkbbq and @californiaslatest.", "featuring": ["genxkbbq", "californiaslatest"]},
  {"by": "whattheconnie", "place": "FiRE+iCE Interactive Grill + Bar", "city": "San Francisco", "brand": "b_fireicepier39", "reel": "https://www.instagram.com/reel/DhOc3VtuCuw/", "clip": true, "credit": "@whattheconnie’s invited visit to @fireandicegrill at Pier 39."},
  {"by": "rockotango", "place": "FiRE+iCE Interactive Grill + Bar", "city": "San Francisco", "brand": "b_fireicepier39", "reel": "https://www.instagram.com/reel/DhD7VaCOkpk/", "clip": true, "credit": "A holiday gathering at Pier 39 by @rockotango with @fireandicegrill.", "featuring": ["fireandicegrill"]},
  {"by": "araafterthemove", "place": "FiRE+iCE Interactive Grill + Bar", "city": "San Francisco", "brand": "b_fireicepier39", "reel": "https://www.instagram.com/reel/DgqxnTux3-v/", "clip": true, "credit": "An invited visit to Pier 39 by @araafterthemove with @fireandicegrill.", "featuring": ["fireandicegrill"]},
  {"by": "soomtimes_", "place": "FiRE+iCE Interactive Grill + Bar", "city": "San Francisco", "brand": "b_fireicepier39", "reel": "https://www.instagram.com/reel/DgbPhCOpLhJ/", "clip": "creator", "credit": "An invited visit to Pier 39 by @soomtimes_ with @fireandicegrill.", "featuring": ["fireandicegrill"]},
  {"by": "thehungrycurator", "place": "FiRE+iCE Interactive Grill + Bar", "city": "San Francisco", "brand": "b_fireicepier39", "reel": "https://www.instagram.com/reel/DgYukZ3JCli/", "clip": "creator", "credit": "A return to the waterfront grill by @thehungrycurator with @fireandicegrill.", "featuring": ["fireandicegrill"]},
  {"by": "carlacharisse_", "place": "FiRE+iCE Interactive Grill + Bar", "city": "San Francisco", "brand": "b_fireicepier39", "reel": "https://www.instagram.com/reel/Df8Nk3bupwc/", "clip": "creator", "credit": "Pier 39 dining by @carlacharisse_ with @fireandicegrill, @ieatnorcal and @californiaslatest.", "featuring": ["fireandicegrill", "ieatnorcal", "californiaslatest"]},
  {"by": "littlenursejade", "place": "FiRE+iCE Interactive Grill + Bar", "city": "San Francisco", "brand": "b_fireicepier39", "reel": "https://www.instagram.com/reel/Dfsf572Tc6_/", "clip": true, "credit": "A waterfront dinner at Pier 39 by @littlenursejade with @fireandicegrill.", "featuring": ["fireandicegrill"]},
  {"by": "locoeatz", "place": "Daughter Thai Kitchen", "city": "Oakland", "brand": "b_daughterthai", "reel": "https://www.instagram.com/reel/DhQmYtxAL8I/", "clip": true, "credit": "A visit to Montclair by @locoeatz with @foodieschingones, @daughterthaikitchen, @loco.network, @bayareakulture_.", "featuring": ["foodieschingones", "daughterthaikitchen", "loco.network", "bayareakulture_"]},
  {"by": "festusfeasts", "place": "Z & Y Restaurant", "city": "San Francisco", "brand": "b_zandyrestaurant", "reel": "https://www.instagram.com/reel/Dg01EZot_Bl/", "clip": true, "credit": "Sichuan food in Chinatown with Renee, posted by @festusfeasts with @zandyrestaurant.", "featuring": ["zandyrestaurant"]},
  {"by": "justmostie", "place": "Fusion Buffet", "city": "Concord", "brand": "b_fusionbuffetconcord", "reel": "https://www.instagram.com/reel/DhRYozuz0hl/", "clip": true, "credit": "A buffet tour at Sunvalley Shopping Center by @justmostie with @visitconcordca, @fusionbuffetconcord, @sunvalleyshoppingcenter.", "featuring": ["visitconcordca", "fusionbuffetconcord", "sunvalleyshoppingcenter"]},
  {"by": "orangeginger", "place": "Supreme Crab AYCE", "city": "San Jose", "brand": "b_supremecrabayce", "reel": "https://www.instagram.com/reel/Dg8sr7SSO23/", "clip": true, "credit": "A visit to the Coleman Avenue buffet by @orangeginger with @supreme_crab_ayce, @californiaslatest.", "featuring": ["supreme_crab_ayce", "californiaslatest"]},
  {"by": "charweeezy", "place": "Blue Pagoda", "city": "San Jose", "brand": "b_bluepagoda", "reel": "https://www.instagram.com/reel/DhRfIFkgGX4/", "clip": "creator", "credit": "A bluefin tuna and omakase event by @charweeezy with @bluepagodasj.", "featuring": ["bluepagodasj"]},
  {"by": "charweeezy", "place": "Show de Carnes", "city": "Sausalito", "brand": "b_showdecarnessausalito", "reel": "https://www.instagram.com/reel/Ctc2H5sNlmu/", "clip": true, "credit": "Hosted visit to the Sausalito steakhouse by @charweeezy with @showdecarnesusa.", "featuring": ["showdecarnesusa"]},
  {"by": "ivkicks", "place": "Aung MayLiKa", "city": "Benicia", "brand": "b_aungmaylikabenicia", "reel": "https://www.instagram.com/reel/DhTFx4XT3IQ/", "clip": true, "credit": "Burmese cooking on First Street by @ivkicks with @209_live, @aungmaylika_firststreet, @ieatnorcal, @bayareakulture_.", "featuring": ["209_live", "aungmaylika_firststreet", "ieatnorcal", "bayareakulture_"]},
  {"by": "thesnacksensei", "place": "Aung MayLiKa", "city": "Benicia", "brand": "b_aungmaylikabenicia", "reel": "https://www.instagram.com/reel/DU2BuCTiDc3/", "clip": true, "credit": "A taste of Benicia by @thesnacksensei with @aungmaylika_firststreet.", "featuring": ["aungmaylika_firststreet"]},
  {"by": "bayareafoodz", "place": "Aung MayLiKa", "city": "Benicia", "brand": "b_aungmaylikabenicia", "reel": "https://www.instagram.com/reel/DEDXhH1yVMu/", "clip": true, "credit": "A family dinner in Benicia by @bayareafoodz with @aungmaylika_firststreet.", "featuring": ["aungmaylika_firststreet"]},
  {"by": "eatwithsie", "place": "Aung MayLiKa", "city": "Benicia", "brand": "b_aungmaylikabenicia", "reel": "https://www.instagram.com/reel/DDp9Cl0yggj/", "clip": true, "credit": "A First Street review by @eatwithsie with @visitbenicia, @aungmaylika_firststreet.", "featuring": ["visitbenicia", "aungmaylika_firststreet"]},
  {"by": "pxyu_sin98", "place": "Aung MayLiKa", "city": "Benicia", "brand": "b_aungmaylikabenicia", "reel": "https://www.instagram.com/reel/DbPEVKbvnOn/", "clip": "creator", "credit": "Catfish chowder in Benicia by @pxyu_sin98 with @aungmaylika_firststreet.", "featuring": ["aungmaylika_firststreet"]},
  {"by": "she_bluitt", "place": "Slice House by Tony Gemignani — Brentwood", "city": "Brentwood", "brand": "b_slicehousebrentwood", "reel": "https://www.instagram.com/reel/DhUgByARr9I/", "clip": true, "credit": "Pizza at The Streets of Brentwood by @she_bluitt."},
  {"by": "snackateriansf", "place": "Cajun Bowl", "city": "San Bruno", "brand": "b_cajunbowlsanbruno", "reel": "https://www.instagram.com/reel/DhnwrugS6x-/", "clip": true, "credit": "A San Bruno seafood boil by @snackateriansf with @cajun_bowl.", "featuring": ["cajun_bowl"]},
  {"by": "azydesta", "place": "Romana Pizzeria", "city": "Danville", "brand": "b_romanapizzeria", "reel": "https://www.instagram.com/reel/DhoxCKZAmpr/", "clip": true, "credit": "Pizza and hot honey on Hartz Avenue by @azydesta with @bayareakulture_, @wthellydanyelly, @bayareauzi, @thebayareafeed, @romanapizzeria251.", "featuring": ["bayareakulture_", "wthellydanyelly", "bayareauzi", "thebayareafeed", "romanapizzeria251"]},

]

/*
  The foodies' own pages, including the yellow overflow. The first 24 keep
  their original order and seats (categories.ts:
  "Food reviewer"). Monogram tiles until they send a picture.
*/
const PALETTE = ['#1F1B24', '#24161A', '#13201C', '#1B1F2A', '#2A1D12', '#191919']
export const FOODIE_SEED: LocalSeed[] = FOODIE_PAGES.filter((f) => !f.brand).map((f, i) => ({
  slug: `foodie-${f.handle.replace(/[^a-z0-9]+/g, '-')}`,
  name: f.name,
  label: f.label,
  cuisine: f.cuisine ?? 'Food reviewer',
  tagline: `${f.cuisine ? 'Reviews and visits' : 'Bay Area food reviews'}, @${f.instagram ?? f.handle}`,
  color: PALETTE[i % PALETTE.length],
  icon: f.icon,
  glow: f.glow,
  instagram: f.instagram,
  prep: 0,
  category: 'Foodie',
  logoTemplate: 'wordmark',
  logoLines: [f.label],
  logoFace: 'script',
  contactOnly: `${f.name} ${f.cuisine ? 'shares reviews and visits' : 'reviews Bay Area food'} on Instagram as @${f.instagram ?? f.handle}. The places reviewed are below. Open one to watch the review or visit the business on BEASTY.`,
  items: [],
}))
