/**
 * Life Map — Data Points
 * 
 * Each location has:
 *   - type: "lived" (purple) or "visited" (green/cyan)
 *   - title: Name of the place
 *   - coords: [latitude, longitude]
 *   - dates: Date range string
 *   - sortDate: YYYYMM numeric for chronological ordering (start date)
 *   - blurb: Short description
 *   - image: URL or placeholder image
 */

const LOCATIONS = [
    // ── Places Lived ─────────────────────────────────────
    {
        type: "lived",
        title: "Walla Walla, WA",
        coords: [46.0655, -118.3284],
        dates: "February 1982 - August 1984",
        sortDate: 198202,
        blurb: "The place place of Jenn's birth birth. This is where our stroy begins, in a sleepy east Washington town, a legend is born. Jennifer Rodhe Williams takes her first breaths, and the world shudders in awe.",
        image: "img/lived/wallawalla.png"
    },
    {
        type: "lived",
        title: "Los Angeles, CA",
        coords: [34.0522, -118.2437],
        dates: "August 1984 - August 1986",
        sortDate: 198408,
        blurb: "While her Dad studied in LA, Jenn was left to fend for herself in gang territory in Anaheim. She broke the glass ceiling as the first ever toddler to win a gang war.",
        image: "img/lived/LA.png"
    },
    {
        type: "lived",
        title: "Pendelton, OR",
        coords: [45.6789, -118.8567],
        dates: "August 1986  - August 1987",
        sortDate: 198608,
        blurb: "YEEHAW!! Here Jenn coudlve learned to be a cowboy, if she wasn't so busy pottytraining. Jenn spent a few years in her Dad's hometown, ranch country.",
        image: "img/lived/pendelton.png"
    },
    {
        type: "lived",
        title: "Mexico City, Mexico",
        coords: [19.4326, -99.1332],
        dates: "August 1987 - August 1988",
        sortDate: 198708,
        blurb: "At the age of 5, Jenn moves abroad because her Dad had the bright idea of being a missionary. She spends one year in Mexico City, and learns 8 words of Spanish.",
        image: "img/lived/mexicocity.png"
    },
    {
        type: "lived",
        title: "Guatemala City, Guatemala",
        coords: [14.6091, -90.5064],
        dates: "August 1988 - August 1997",
        sortDate: 198808,
        blurb: "Jenn moves to Guatemala, where she does remedial kindergarden (haha). Guatemala becomes her home, the place she grew up in her most formative years. The beatufil weather and the looming civil war shape Jenn into the person she is today, a parent with millitary grade torture techniques.",
        image: "img/lived/guatemala.png"
    },
    {
        type: "lived",
        title: "San Fernando de Henares, Spain",
        coords: [40.42386, -3.53261],
        dates: "August 1997 - June 2001",
        sortDate: 199708,
        blurb: "Jenn moves from Guatemala to Madrid, where she will be entering highschool. On her first day, she meets a boy, who she thinks might be cute for all of 2 seconds before he falls out of his chair laughing at her. Here, Jenn meets Charles and falls in love, terroizing the public of the Greater Madrid Area with overdone PDA. She graduates high school with a B in math due because she is a girl.",
        image: "img/lived/madrid.png"
    },
    {
        type: "lived",
        title: "Fort Walton Beach, FL",
        coords: [30.3735, -86.6183],
        dates: "June 2001 - June 2006",
        sortDate: 200106,
        blurb: "Following Charles's assignment, Jenn tries to join the surfer lifestlye of the most elegant part of America, Lower Alabama. Although that life wasn't meant for her, she still enjoyed it?",
        image: "img/lived/ft Walton.png"
    },
    {
        type: "lived",
        title: "Fairfield, CA",
        coords: [38.2505, -122.0440],
        dates: "June 2006 - June 2008",
        sortDate: 200606,
        blurb: "Jenn moves with Charles as he is stationed at Travis AFB. Here, Jenn completes the most important task of her life, giving birth to her firts child, the Chosen One.",
        image: "img/lived/fairfield.png"
    },
    {
        type: "lived",
        title: "Leesburg, VA",
        coords: [39.1134, -77.5536],
        dates: "June 2008 - Present",
        sortDate: 200806,
        blurb: "At last, Jenn is finally able to settle down. Leesburg is where the 2nd child is born (its okay, the sequle is never as good as the original), and where Jenn beginsto have a life as an old person. She is a stay at home mom for a while, but eventaully even her endless patience is exhausted by her children, and she goes back to school to become a nurse. She then spends the remainder of her days looking up people's butts at stupid babies.",
        image: "img/lived/leesburg.png"
    },

    // ── Places Visited ───────────────────────────────────

    {
        type: "visited",
        title: "England",
        coords: [52.3555, -1.1743],
        dates: "June 1998",
        sortDate: 199806,
        blurb: "Some weird situation where Jenn styed with a teacher in England for a while, maybe in Jersey? The teacher was a creep and it was an oversight by her parents.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Liechtenstein",
        coords: [47.1319, 9.5255],
        dates: "June 1999",
        sortDate: 199906,
        blurb: "Jenn drove through at some point and there were no ATMs in the entire nation.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Some random Church in France",
        coords: [46.1319, 3.4255],
        dates: "June 2004",
        sortDate: 200406,
        blurb: "Jenn and Charles have a weird raod trip with the Williamses, and there is sickness and luggae on laps.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Frankfurt, Germany",
        coords: [50.1109, 8.6821],
        dates: "June 2004",
        sortDate: 200406,
        blurb: "Jenn and Charles visit family stationed in Ramstein I think I can't rememebr back this far I'm guessing. There is strange pooping involved",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Seoul, South Korea",
        coords: [37.5665, 126.9780],
        dates: "June 2005",
        sortDate: 200506,
        blurb: "Jenn visits Charles while he's stationed in South Korea.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Osaka, Japan",
        coords: [34.693758170859845, 135.50198996296156],
        dates: "June 2005",
        sortDate: 200506,
        blurb: "Jenn and Charles take a break from Korea to see what Japan ahs to offer, only to discover there are a LOT of weird pooping situations, and that Japanese is hard to read if you can't read Japanese.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Livingston, Zambia",
        coords: [-17.92377, 25.85744],
        dates: "July 2016",
        sortDate: 202001,
        blurb: "Jenn and Charles begin their most harrowing adventure yet, traveling with elemantary schoolers to the ends of the earth. The waterfalls and elephants do not dissapoint.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Cape Town, South Africa",
        coords: [-33.9249, 18.4241],
        dates: "July 2016",
        sortDate: 202001,
        blurb: "Jenn and Co embark to a wonderful coastal city with a tiny bit of aparthied. But mostly fun and good times.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Barcelona, Spain",
        coords: [41.3851, 2.1734],
        dates: "July 2018",
        sortDate: 202007,
        blurb: "Jenn and Charles dare to take a trip with two children, 8 and 10, and survive, possibly having a good time too.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Amsterdam, Netherlands",
        coords: [52.3676, 4.9041],
        dates: "July 2018",
        sortDate: 201807,
        blurb: "Jenn and Charles get the bright idea to take their small chidlren to the Adult capital of the world, forever scaring them and making them into the wrteched devils they are today.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Lake Como, Italy",
        coords: [45.94853472789655, 9.258660695803109],
        dates: "September 2021",
        sortDate: 202109,
        blurb: "For the celebration of the aging one passing one year closer to the eternal sleep, Jenn and Charles take a trip to Lake Como, because Jenn loves Italy and pasta and dumb things like that.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Puerto Jimenez, Costa Rica",
        coords: [8.529019986119361, -83.33914220124891],
        dates: "April 2022",
        sortDate: 202103,
        blurb: "A jungle retreat in the heart of monkey territory. An inspiration to drag us all to Gautemala, no doubt.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Sydney, Australia",
        coords: [-33.8688, 151.2093],
        dates: "March 2023",
        sortDate: 202303,
        blurb: "One of the world's great cities, explored by Jenn. Here, she enjoyed being the enemey, as parents do.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Queenstown, New Zealand",
        coords: [-45.0312, 168.6626],
        dates: "March 2023",
        sortDate: 202303,
        blurb: "A beuatful mountain vista was bless by the presence of Jenn and Co",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Auckland, New Zealand",
        coords: [-36.8485, 174.7633],
        dates: "March 2023",
        sortDate: 202303,
        blurb: "One of the stinkiest places on earht grew stinker upon the arival of Jenn and Co, and Hobbiton was cool too.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Madiera, Portugal",
        coords: [32.6415, -16.9078],
        dates: "September 2023",
        sortDate: 202305,
        blurb: "Jenn and Charles celebreate Charles' 40th brithday in the the birthplace of the second greatest footballer of all time, Cristiano Ronaldo (after yours truly, of course).",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Lisbon, Portugal",
        coords: [38.7223, -9.1393],
        dates: "September 2023",
        sortDate: 202309,
        blurb: "For Charles's birthday, the love birds spend time in a country I quite frankly would never enjoy stepping foot in.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Lima, Peru",
        coords: [-12.0464, -77.0428],
        dates: "March 2024",
        sortDate: 202402,
        blurb: "One of the cities in the world.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Cusco and Machu Picchu, Peru",
        coords: [-13.5320, -72.0472],
        dates: "March 2024",
        sortDate: 202403,
        blurb: "Jenn and co take a trip out ot the beatufil Andes to dsicover that they are not the atheletes they thought they were, but are blown away by the valleys and mountains dotted with Incan and Spanish history.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Quito, Ecuador",
        coords: [-0.1807, -78.4678],
        dates: "April 2024",
        sortDate: 202404,
        blurb: "A brief yet worthile trip to the equator for Jenn and co, who did not fall for any toursit traps.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Galapagos Islands, Ecuador",
        coords: [-1.0000, -90.0000],
        dates: "April 2024",
        sortDate: 202404,
        blurb: "A stunning and unique archipelago that left Jenn and co enchanted and speechless, but also red and bitten.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Valencia, Spain",
        coords: [39.4699, -0.3763],
        dates: "October 2024",
        sortDate: 202410,
        blurb: "An anniversary trip to the country where they fell inloove, Jenn and Charles explore a new city they plan on moving to (wishful thinking).",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Tikal, Guatemala",
        coords: [17.224167, -89.622222],
        dates: "March 2025",
        sortDate: 202503,
        blurb: "Monkeys, temples, potholes, and jungles, Jenn shows off the most stunning yet most miserable parts of her home country to her family. ",
        image: "img/travel/jungle.png"
    },
    {
        type: "visited",
        title: "Antigua, Guatemala",
        coords: [14.5577, -90.7326],
        dates: "March 2025",
        sortDate: 202503,
        blurb: "Jenn enjoys copious company in the eternal destination of her heart.",
        image: "img/travel/antigua.png"
    },
    {
        type: "visited",
        title: "Cadiz, Spain",
        coords: [36.52872221854941, -6.293245656625043],
        dates: "October 2026",
        sortDate: 202610,
        blurb: "Lots of time at the beach, lots of time in the car, lots of fun for Jenn and Co.",
        image: "img/travel/spain.png"
    },
    {
        type: "visited",
        title: "Gibraltar",
        coords: [36.1393, -5.35],
        dates: "October 2026",
        sortDate: 202610,
        blurb: "Jenn hated it here. 0/10.",
        image: "img/travel/gibraltar.JPG"
    },
    {
        type: "visited",
        title: "Granada, Spain",
        coords: [37.1773, -3.5986],
        dates: "October 2026",
        sortDate: 202610,
        blurb: "Jenn and her family (+ Betty) enjoyed the rustic city and gorgoues landscapes of Granada.",
        image: "img/travel/granada.jpg"
    },
    {
        type: "visited",
        title: "Madrid, Spain",
        coords: [40.4168, -3.7038],
        dates: "November 2026",
        sortDate: 202602,
        blurb: "Jenn, in her infinite JENNerousity, took her favoirite child on a graduation trip to Madrid, involving lots of food, soccer, and wine.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Lake Atitlan, Guatemala",
        coords: [14.706080, -91.196156],
        dates: "February 2026",
        sortDate: 202602,
        blurb: "Jenn enjoyed her spiritual homeland with her sisters.",
        image: "img/travel/sistrip.png"
    },
    {
        type: "visited",
        title: "Singapore",
        coords: [1.3521, 103.8198],
        dates: "March 2026",
        sortDate: 202503,
        blurb: "Jenn explored a lovely city with her favorite people, and also Raine.",
        image: "img/travel/Singapore.png"
    },
    {
        type: "visited",
        title: "Chaing Mai, Thailand",
        coords: [18.7883, 98.9853],
        dates: "April 2026",
        sortDate: 202503,
        blurb: "Jenn wandered the jungle with elephants and ate delicious food.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Ko Samui, Thailand",
        coords: [9.556674794655962, 100.05811565116548],
        dates: "April 2026",
        sortDate: 202503,
        blurb: "A lovely beach time with Jenn's best friends.",
        image: "img/travel/example.png"
    },
    {
        type: "visited",
        title: "Camino de Santiago, Spain",
        coords: [42.8769, -8.5450],
        dates: "May 2026",
        sortDate: 202604,
        blurb: "Here, Jenn walked many days and miles with her mother.",
        image: "img/travel/camino.png"
    },
];
