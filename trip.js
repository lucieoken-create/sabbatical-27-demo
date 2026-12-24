
const people=['Hazel','Otis','Mabel','Ziggy','Clem','Basil'];
const countries=['Australia','New Zealand','Japan'];
// Shared across the HTML controls, globe and downloadable route cards.
const tourColor='#348aff';
const weatherColors={high:'#ffdb58',low:'#95d4ff'};
const countryColors=['#ff914e','#63dfbf','#ffa3c7'];
const times=['Australia/Sydney','Pacific/Auckland','Asia/Tokyo'];
const crewNZ=[0,1,4,2],duo=[0,1];
const sources=[
['Sydney Observatory Hill · Bureau of Meteorology','https://www.bom.gov.au/climate/averages/tables/cw_066062_All.shtml'],
['Melbourne Olympic Park · Bureau of Meteorology','https://www.bom.gov.au/climate/averages/tables/cw_086338_All.shtml'],
['Auckland · NIWA via Figure.NZ','https://figure.nz/chart/suDfDLV40cwPuZWq-SieAAVRCwyf6BPo5'],
['Queenstown · NIWA via Figure.NZ','https://figure.nz/chart/suDfDLV40cwPuZWq-W7lnE9qXOJZVj3uZ'],
['Milford Sound · Visit Fiordland','https://www.discoverfiordland.com/weather-and-what-to-wear/'],
['Wānaka Airport · climate table','https://en.wikipedia.org/wiki/Lake_W%C4%81naka#Climate'],
['Tokyo · Japan Meteorological Agency','https://www.data.jma.go.jp/stats/data/en/normal/normal.html'],
['Kutchan · Japan Meteorological Agency','https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_d.php?block_no=47433&day=&month=2&prec_no=16&view=p1s&year=']
];
const doc='https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/greenstone-and-caples-conservation-areas/things-to-do/greenstone-and-caples-tracks/';
const eta='https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601',nzeta='https://nzeta.immigration.govt.nz/',nztd='https://www.travellerdeclaration.govt.nz/';
const kit={
 core:['The essentials','Passport & entry approvals','Travel insurance details','Offline bookings & maps','Phone, cables & battery pack','Travel adapter for your destinations','Everyday toiletries & personal medication','Underwear, socks & sleepwear','Refillable water bottle'],
 sun:['Summer days','High-SPF sunscreen & lip balm','Sunglasses & sun hat','Breathable tops & shorts','Comfortable walking shoes','Light sweater for evenings','Light button-down for sun cover or lunch'],
 swim:['By the water','Swimsuit','Sandals','Quick-dry towel & wet bag'],
 dinner:['Evenings out','One dinner base, like dark trousers or a midi dress','Walkable flats, sleek sneakers or ankle boots','One nicer top or fine knit to rewear','Small crossbody & favorite earrings'],
 stands:['A day in the stands','Tickets saved to your phone','Long-sleeve sun shirt','Light jacket for the evening','Airy cotton dress or skirt with bike shorts','Cap or visor for the stands'],
 rain:['Sun to showers','Hooded waterproof jacket','Small daypack & dry pouch'],
 fly:['Milford Sound','Non-aerosol insect repellent','Packed lunch & snacks','Warm layer for the deck','Camera or charged phone'],
 ride:['Arrowtown','Bike-friendly shorts & sneakers','Helmet if riding, or confirm rental','Fresh shirt to change into for lunch'],
 hike:['Four days on the track','Fitted overnight pack with waterproof liner','Broken-in hiking boots & spare socks','Rain pants, fleece & insulating layer','Thermals, warm hat & gloves','Sleeping bag & dry clothes for camp','Headlamp & backup batteries','Four days of food plus extra','Stove, cookware & fuel sourced locally','Water treatment & bottles','First-aid kit & blister care','Offline topo maps & emergency shelter','Group emergency beacon & trip plan','Insect repellent & rubbish bags','Two quick-dry hiking tops to rotate','Dry sleep socks in a waterproof bag','Light camp shoes or sandals'],
 camp:['Greenstone campsite','Tent, pegs & groundsheet to share','Sleeping mat for each camper'],
 reset:['Between stops','Laundry sheets & separate dirty bag','Clean travel outfit in a packing cube'],
 city:['Tokyo winter','Warm coat & knitwear','Scarf & gloves','Cushioned shoes that slip off easily','Compact umbrella','Transit card, yen & small coin purse','Foldable bag for shopping','Thin thermal top or tights','Clean socks for shoes-off venues'],
 snow:['Ski days','Waterproof ski shell & pants','Merino base layers & ski socks','Insulating midlayer','Helmet & goggles with a low-light lens','Ski gloves, liners & neck warmer','Grippy waterproof boots','Skis, boots & poles or confirmed rentals','Pass or lift ticket plan','Second dry base layer & ski socks','Dry sweater and pants for après-ski'],
 tour:['Guided touring','Individual guide form completed','Backcountry cover & rescue terms verified','Touring setup, skins & compatible boots','Touring pack & spare warm layer','Lunch, water & snacks','Original passport for the day','Verify guide-issued beacon, shovel & probe']
};
const stops=[
{city:'Sydney',label:'Sydney',country:0,days:[24,28],loc:[151.209,-33.8688],crew:[0,1,2],wx:[26,18.8,0,'sun','Warm coastal days'],weather:'A sunny stretch on the coastal walk can turn into a breezy ferry ride. Keep a light shirt in your beach bag for the ride back.',stay:'The Salty Lorikeet',area:'Somewhere near the harbour',laundry:'Paid hotel laundry. Save the first big wash for Melbourne.',highlight:'Ocean pools, the harbour & dinner at The Soggy Chip',kits:['sun','swim','dinner','rain'],tip:'Keep swimwear, sunscreen and a change of clothes in your carry-on. You can swim before the room is ready.',plan:[
['Jan 22–24','Booked','Cross the date line','Hazel and Otis leave Chicago at noon via Vancouver. Mabel leaves Seattle at 1 pm via Honolulu. All three land in Sydney in time for a late breakfast.'],
['Jan 24','Idea','First look at the harbour','Drop bags, then walk around Circular Quay to the Opera House. Save the ferry for a day with more energy.','Sydney Opera House'],
['Jan 25','Planned','A slow museum morning','Meet at the Art Gallery of New South Wales. Otis wants the gift shop first.','Art Gallery of New South Wales'],
['Jan 26','Idea','The Bondi day','Swim early, walk a stretch of the coast, then nap like it’s your job.','Bondi Beach Sydney'],
['Jan 26 · 6:30 pm','Booked','The Soggy Chip','A table for three under Hazel. Ask for the window.'],
['Jan 28','Check','Sydney to Melbourne','Flight 202 leaves at 2 pm. Hazel still has to add a checked bag for the boomerang.']
],prep:'For U.S. passports, check individual Australian ETA approvals well before departure.',links:[['Australian ETA',eta]]},
{city:'Melbourne',label:'Melbourne',country:0,days:[28,30],loc:[144.963,-37.814],crew:[0,1,3,2],wx:[26.8,16.5,1,'part','Hot days, cooler nights'],weather:'Two very different outfits in one day. Plan for exposed seats at midday, then take a layer you can pull on after sunset.',stay:'Laneway Loft',area:'Up a laneway, past the mural',laundry:'Private washer and dryer. Wash summer outfits before the early flight.',highlight:'A day at the cricket, laneway coffee & dumplings',kits:['sun','stands','dinner','reset'],tip:'Save tickets offline and check the bag policy at the ground. Pack the New Zealand flight bag before dinner.',plan:[
['Jan 28','Booked','Meet up with Ziggy','Ziggy flies in from Denver with one enormous hat. The loft is the base for two nights.'],
['Jan 29 · 11 am','Booked','A day at the cricket','Four seats in the shade. Nobody in the group knows the rules yet.','Melbourne Cricket Ground'],
['Jan 29 · 8 pm','Booked','Dumpling Department','A table for four. Leave time to walk back from the ground.'],
['Jan 30 · 8 am','Idea','One last flat white','Pick a laneway, any laneway. Try the National Gallery of Victoria if the flight slips.','National Gallery of Victoria'],
['Jan 30 · 1 pm','Booked','Fly to Queenstown','Hazel, Otis and Mabel take Flight 303 and land at 6 pm local time. Ziggy’s leg ends here.']
],prep:'Check New Zealand entry approvals before departure. Submit the traveller declaration during the 24 hours before the flight. Clean and declare used outdoor gear.',links:[['New Zealand declaration',nztd]]},
{city:'Auckland',label:'Auckland',country:1,days:[29,30],loc:[174.764,-36.849],crew:[4],wx:[23.9,16.1,2,'part','Mild harbour breezes'],weather:'Warm afternoons and cooler mornings call for a light layer. Pack the rain shell at the top of the bag.',stay:'The Jet Lag Inn',area:'Clem’s pick · near the water',laundry:'Laundry unknown. Pack one night’s essentials together.',highlight:'Clem’s arrival night before the Queenstown meet-up',kits:['sun','rain'],tip:'Keep one clean outfit in the cabin bag, with hiking boots easy to reach for inspection.',plan:[
['Jan 27–29','Booked','Clem flies in via Houston','Leave Toronto on Jan 27 and arrive in Auckland on the morning of Jan 29. This overnight overlaps with the cricket in Melbourne.'],
['Jan 29','Idea','A low-key landing day','Stretch your legs by the waterfront and keep the rest of the day free for jet lag.','Auckland Viaduct Harbour'],
['Jan 30 · 3 pm','Booked','Flight 404 to Queenstown','Arrive at 5 pm, an hour ahead of the Melbourne flight. Clem has promised to hold a sign.'],
['Feb 10 · 4 pm','Booked','Clem & Mabel fly out','Both depart Auckland on Flight 808 via Houston. Clem continues to Toronto and Mabel to Seattle.']
],prep:'Clem only on arrival. Mabel flies straight to Queenstown. Everyone submits a traveller declaration for their own journey.',links:[['NZeTA',nzeta],['Traveller declaration',nztd]]},
{city:'Queenstown',label:'Queenstown',country:1,days:[30,33],loc:[168.662,-45.031],crew:crewNZ,wx:[22,9.9,3,'part','Sunny days, crisp nights'],weather:'It can feel like two seasons between breakfast and lunch. Keep a fleece handy and use the sunny afternoon to dry gear.',stay:'The Woolly Merino',area:'A short walk from the lake',laundry:'Private washer and dryer. Start the circuit with dry socks and layers.',highlight:'A lakeside base for Milford Sound & Arrowtown',kits:['sun','rain','reset','hike'],tip:'Stock up here for the circuit, including stove fuel bought locally. Set aside a clean change of clothes for the drive to Wānaka.',plan:[
['Jan 30 · 5–6 pm','Booked','The four meet at the airport','Clem arrives from Auckland. Hazel, Otis and Mabel fly in from Melbourne.'],
['Jan 30','Check','Pick up the rental car','Confirm the late pickup and space for four travelers, four packs and one boomerang.'],
['Jan 30','Idea','Lakefront & burgers','A short walk beside Lake Wakatipu, then something you need two hands to eat.','Queenstown lakefront'],
['Jan 31','Booked','Milford Sound fly–cruise–fly','Check the weather first. See the Milford stop for pickup and packing details.',4],
['Feb 1','Planned','Arrowtown by bike','A flexible day before the circuit. Leave daylight for groceries and packing.',5],
['Feb 2','Check','On to the track','Finalize the trailhead ride and where the extra bags will stay.',6]
],prep:'Settle the Milford shuttle or self-drive plan at least a day ahead.',links:[]},
{city:'Milford Sound',label:'Milford Sound',country:1,days:[31,31],loc:[167.925,-44.67],crew:crewNZ,wx:[19.5,10.7,4,'rain','Frequent rain & spray'],weather:'January averages about 667 mm of rain here. A wet day can bring waterfalls to life, but flying depends on the operator’s weather call.',stay:'The Woolly Merino',area:'Queenstown · day trip',laundry:'Same Queenstown base. Dry damp layers there after the cruise.',highlight:'Scenic flights over the Alps & a cruise through the fiord',kits:['rain','sun','fly'],tip:'Bring lunch and water. Choose a non-aerosol repellent for the flight.',plan:[
['Jan 30','Check','Shuttle or self-drive','Tell the operator which one by the evening before.'],
['Jan 31 · early','Check','Make the weather call','Wait for the operator’s go-ahead before leaving the house.'],
['Jan 31 · 11 am–3 pm','Booked','Fly, cruise, fly','All four are on the trip. Fly from Queenstown, cruise Milford Sound / Piopiotahi and fly back. Mabel has called the window seat.','Milford Sound Piopiotahi']
],prep:'Keep the afternoon flexible if clouds affect flight operations. The operator makes the final call.',links:[]},
{city:'Arrowtown',label:'Arrowtown',country:1,days:[32,32],loc:[168.835,-44.94],crew:crewNZ,wx:[22,9.9,3,'sun','Cool start, warm ride'],proxy:'Nearby Queenstown',weather:'Queenstown gives a regional guide. Expect a cool start and warmer riding in direct sun. Check wind and showers before choosing a bike route.',stay:'The Woolly Merino',area:'Queenstown · day trip',laundry:'Last night with a washer and dryer before the huts.',highlight:'An e-bike loop, historic streets & a very long lunch',kits:['sun','ride','rain'],tip:'Bring shoes that work on flat pedals and cobbled streets. Confirm helmets with the rental shop.',plan:[
['Feb 1 · morning','Planned','Explore Arrowtown','Start on Buckingham Street. Walk beside the river or pick up e-bikes if the weather plays along.','Buckingham Street Arrowtown'],
['Feb 1 · afternoon','Idea','A long lunch','Possible late lunch at The Gilded Crumb. Nobody has booked it, and everyone thinks someone else did.'],
['Feb 1 · evening','Planned','Back to Queenstown','Pick up trail food and split the shared gear. Tomorrow is the first hut night.']
],prep:'The day is penciled in. Bike hire, lunch and transport are still flexible.',links:[]},
{city:'Greenstone–Caples',label:'Greenstone',country:1,days:[33,36],loc:[168.21,-44.86],crew:crewNZ,wx:[22,9.9,3,'rain','Wet, exposed stretches'],proxy:'Queenstown valley only',weather:'The numbers are a lowland reference. Expect colder, wetter conditions at McKellar Saddle. Review DOC track alerts, stream levels and the mountain forecast before leaving.',stay:'Huts along the track',area:'Two huts, then hut or campsite',laundry:'No laundry. Seal a warm, dry sleeping outfit separately.',highlight:'Four days on foot, three nights out & McKellar Saddle',kits:['rain','hike','camp'],tip:'The huts have no gas stoves. Split up cookware, locally sourced fuel, food and the emergency beacon. Campers need shelter and sleeping mats.',plan:[
['Feb 2','Booked','First hut night','All four have bunks. Check road conditions and fords before setting out.'],
['Feb 3','Booked','Over McKellar Saddle','Follow the valley to the saddle, then descend to the second hut. Otis is in charge of snacks.'],
['Feb 4','Booked','Greenstone Valley','Hazel and Otis have bunks. Mabel and Clem are sharing a tent and a grudge about who carries it.'],
['Feb 5','Planned','Walk out & head to Wānaka','Arrange pickup before leaving on day one. Check stream and weather conditions each morning.']
],prep:'Use DOC’s full route and safety notes. Allow for delays, carry emergency communications and leave the route and return plan with someone off the track.',links:[['DOC track & alerts',doc],['Mountain forecasts','https://www.metservice.com/mountains-and-parks']]},
{city:'Wānaka',label:'Wānaka',country:1,days:[36,39],loc:[169.137,-44.697],crew:crewNZ,wx:[23.8,10.9,5,'part','Warm lake days'],weather:'A warm afternoon at the lake can cool off fast when the breeze picks up. Keep the shell handy for a boat ride or an evening walk.',stay:'Driftwood & Sons',area:'Lake house · sauna',laundry:'Private washer and dryer. Wash trail gear and dry boots before repacking.',highlight:'Sauna, lake swims & one big day out',kits:['swim','sun','rain','reset'],tip:'Keep a swim kit accessible for the sauna. Wash the trail clothes first so there’s time to dry everything before Japan.',plan:[
['Feb 5','Booked','Trade the huts for a sauna','Three nights together at the lake house. Start laundry and keep dinner simple.'],
['Feb 6–7','Idea','Choose one big outing','A glacier hike, a jet boat or a bike trail. Clem has made a spreadsheet. Nothing is reserved.'],
['Feb 6–7','Idea','Leave a lake day open','Walk the shore to the Wānaka Tree, swim or spend the afternoon in town.','That Wanaka Tree'],
['Feb 8','Planned','Back to Queenstown','Allow time to refuel, unload and return the car.',8]
],prep:'Pick a weather-friendly day for the larger outing. Keep at least one day completely open after the hike.',links:[]},
{city:'Queenstown',label:'Queenstown · Airport',country:1,days:[39,40],loc:[168.737,-45.021],crew:crewNZ,wx:[22,9.9,3,'part','Chilly early start'],weather:'Pack one warm outfit for the early airport run. Tokyo will feel cooler when you land, especially after sunset.',stay:'Runway Rest',area:'Airport night · Hazel & Otis',laundry:'Paid valet service. Finish the big wash in Wānaka.',highlight:'Return the car, split the group & switch seasons',kits:['reset','rain'],tip:'Move a sweater and winter coat into the cabin bag if you’re continuing to Japan. Keep passports and chargers handy.',plan:[
['Feb 8 · afternoon','Planned','Drive back together','All four return from Wānaka. Refuel before dropping the car at the airport.','Queenstown Airport'],
['Feb 8 · evening','Booked','Airport hotel for two','Hazel and Otis have a room. Set three alarms.'],
['Feb 9 · 6 am','Booked','Tokyo via Auckland','Hazel and Otis take Flight 505, change in Auckland and land in Tokyo in the evening.'],
['Before Feb 10','Check','Mabel & Clem’s onward plans','Confirm Queenstown to Auckland flights and the overnight stay. Both fly home from Auckland on Feb 10.']
],prep:'The four-person drive ends here. The airport hotel is booked for Hazel and Otis only.',links:[]},
{city:'Tokyo',label:'Tokyo · Ebisu',country:2,days:[40,44],loc:[139.71,35.646],crew:duo,wx:[10.9,2.1,6,'sun','Bright, cold city days'],weather:'Layer for cold sidewalks and heated trains. A coat with room for knitwear will do more work than a bulky ski outfit.',stay:'Hotel Tiny Elevator',area:'Ebisu · first stay',laundry:'In-room washer and dryer. Pack a small bag for Hokkaido.',highlight:'Daikanyama books, Shibuya shops & Golden Gai after dark',kits:['city','reset','dinner'],tip:'Ask both hotels about forwarding the large bags to Ginza. Hold on to the ski kit, passport and anything needed in Niseko.',plan:[
['Feb 9 · evening','Booked','Land in Tokyo','Allow time for the train to Ebisu. The hotel knows it will be a late arrival.'],
['Feb 10–12','Idea','Ebisu to Nakameguro','Wander via Daikanyama T-Site, then try Gyoza Moon. Keep time for shops along the river.','Daikanyama T-Site'],
['Feb 10–12','Idea','Meiji Jingu to Shibuya','Harajuku, Cat Street and Omotesando, then lunch at Standing Room Sushi. Reserve Shibuya Sky if you want the view.','Shibuya Sky'],
['One evening','Planned','Golden Gai','Dinner and neon in Shinjuku followed by a tiny bar. Aim for the earlier night to protect the pre-flight alarm.','Shinjuku Golden Gai'],
['Feb 13 · 9 am','Booked','Haneda to New Chitose','Flight 606. Sit on the left for the mountains, then take the bus to Niseko.']
],prep:'Choose timed tickets before fixing the rest of the day. Set up transit cards and download Japanese for offline translation.',links:[['Shibuya Sky','https://www.shibuya-scramble-square.com/sky/']]},
{city:'Niseko',label:'Niseko',country:2,days:[44,47],loc:[140.7,42.86],crew:[0,1,5],wx:[-2,-10.4,7,'snow','Deep winter & snow'],proxy:'Early February · Kutchan',weather:'Nearby Kutchan gives a town baseline. The mountain can be much colder and windier. Follow the guide’s briefing for conditions and terrain.',stay:'The Powder Kettle',area:'Slopeside · open-air bath',laundry:'Coin laundry in the basement. Bring spare dry gloves and socks.',highlight:'Resort laps, a guided touring day & onsen nights',kits:['snow','tour','dinner'],tip:'The guide supplies avalanche gear. Arrange touring equipment and lunch separately. Check the ski bag allowance on the bus.',plan:[
['Feb 13 · 1 pm','Booked','The snow bus','Hazel and Otis ride up from New Chitose. Basil flies in from Austin and has never seen this much snow.'],
['Feb 14 · 7 pm','Booked','The Squid Lantern','A table for three after skiing. Give the walk extra time in the snow.'],
['Feb 15 · all day','Booked','Backcountry day with a guide','A private day for three. Expect to be very tired and very smug by late afternoon.'],
['Feb 14','Planned','Resort laps & a soak','Hazel and Otis have passes. Save an evening for the open-air bath.','Niseko United'],
['Feb 16 · noon','Check','Bus back to New Chitose','Two seats requested. Confirm them before relying on this one.']
],prep:'Each skier needs the guide form, a touring setup and verified backcountry insurance including rescue terms. Confirm Basil’s flights and lift access.',links:[]},
{city:'Tokyo',label:'Tokyo · Ginza',country:2,days:[47,51],loc:[139.769,35.667],crew:duo,wx:[10.9,2.1,6,'part','Cold mornings & evenings'],weather:'Tsukiji is an outdoor breakfast. A scarf, gloves and a hot drink will earn their place before the shops open.',stay:'The Folded Map Hotel',area:'Ginza · second stay',laundry:'In-room washer and dryer. Dry the last ski layers before flying.',highlight:'Tsukiji breakfast, Jimbocho books & a final cocktail',kits:['city','dinner','reset'],tip:'Leave room for stationery and ceramics. Use dry ski layers to cushion fragile finds in the suitcase.',plan:[
['Feb 16 · evening','Booked','Back to Haneda','Flight 707 from New Chitose. Check any forwarded luggage on arrival.'],
['Feb 17–19','Idea','Market morning, bookshop afternoon','Try Tsukiji Outer Market on an open day. Browse Ginza stationery, then head to Jimbocho for used books, coffee and curry.','Tsukiji Outer Market'],
['Feb 17–19','Idea','Choose one winter treat','teamLab Borderless would make a good post-ski afternoon. Asakusa and Ueno are a flexible alternative.','teamLab Borderless Azabudai Hills'],
['Final evening','Idea','One last drink','Try Bar Paper Umbrella or wander into a local izakaya.'],
['Feb 20','Booked','Two ways home','Otis leaves in the morning via Vancouver to Portland. Hazel has the afternoon flight to Chicago and lands before taking off. Time zones are great.']
],prep:'Plan separate airport rides. Ask the hotel about luggage storage for the last few hours.',links:[['teamLab Borderless','https://www.teamlab.art/e/tokyo/']]}
];

function when(i){let [s,e]=stops[i].days;return (s>31?'Feb ':'Jan ')+(s>31?s-31:s)+(s===e?'':'–'+(e>31&&s<=31?'Feb ':'')+(e>31?e-31:e))}
function stopName(i){return i===6?'Greenstone–Caples':stops[i].label}
