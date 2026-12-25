// Rules data for the game. Curse wording is summarised, not copied from the printed cards.
// {a/b/c} picks the value for a small, medium or large game.
const SIZES={S:{n:'Small',hide:30,zone:.4,photo:10,move:10},M:{n:'Medium',hide:60,zone:.4,photo:10,move:20},L:{n:'Large',hide:180,zone:.8,photo:20,move:60}};
const MI=1.609344;
const POI={airport:'commercial airport',mountain:'mountain',park:'park',amuse:'amusement park',zoo:'zoo',aqua:'aquarium',golf:'golf course',museum:'museum',cinema:'cinema',hospital:'hospital',library:'library',consulate:'foreign consulate'};
const near=Object.entries(POI).map(([k,n])=>({k,n,f:'near'}));
const CATS={
 match:{n:'Matching',draw:3,keep:1,ans:['Yes','No'],qs:[{k:'line',n:'transit line',f:'line',h:'Only for seekers who are riding now. The answer is yes only if their train will stop at the hider’s station, not if it just passes through.'},{k:'len',n:'station name length',f:'len'},{k:'street',n:'street or path'},{k:'adm1',n:'1st administrative division',h:'England everywhere on this map, so the answer is always yes.'},{k:'adm2',n:'2nd administrative division',h:'Greater London everywhere on this map, so the answer is always yes.'},{k:'adm3',n:'3rd administrative division (borough)',f:'dist'},{k:'adm4',n:'4th administrative division (ward)'},{k:'mass',n:'landmass (side of the Thames)',f:'mass',h:'The app treats the Thames as the only divider and the Isle of Dogs as north. Agree on canals and docks yourselves.'},...near]},
 measure:{n:'Measuring',draw:3,keep:1,ans:['Closer','Further'],qs:[{k:'rail',n:'rail station',f:'dist'},{k:'hsr',n:'high-speed train line'},{k:'intl',n:'international border',h:'There is none inside Zones 1–2, so this gets a null answer. The hider still draws cards.'},{k:'bregion',n:'1st administrative division border',h:'There is none inside Zones 1–2, so this gets a null answer. The hider still draws cards.'},{k:'bdist',n:'2nd administrative division border',h:'There is none inside Zones 1–2, so this gets a null answer. The hider still draws cards.'},{k:'sea',n:'sea level'},{k:'water',n:'body of water'},{k:'coast',n:'coastline',h:'The Thames here is under a mile wide, so it is not coastline under the rules: null answer.'},...near.map(q=>({...q,f:'dist'}))]},
 radar:{n:'Radar',draw:2,keep:1,ans:['Yes','No'],qs:[.25,.5,1,3,5,10,25,50,100].map(m=>({k:'r'+m,m,f:'radar'})).concat({k:'rx',n:'another distance',f:'radar'})},
 thermo:{n:'Thermometer',draw:2,keep:1,ans:['Hotter','Colder'],qs:[{k:'t.5',m:.5,z:'SML',f:'thermo'},{k:'t3',m:3,z:'SML',f:'thermo'},{k:'t10',m:10,z:'ML',f:'thermo'},{k:'t50',m:50,z:'L',f:'thermo'}]},
 photo:{n:'Photo',draw:1,keep:1,ans:['Photo sent'],qs:[
  ['any building visible from the station','SML','Stand directly outside a station entrance. Show the roof and both sides, with the top in the top third of the frame.'],['the widest street','SML','Show both sides of the street.'],['a tree','SML','Show the whole tree.'],['the tallest structure in your sightline','SML','Tallest from where you stand. Show the top and both sides, with the top in the top third.'],['you','SML','Selfie, arm extended, default lens, no zoom.'],['the sky','SML','Phone on the ground, pointing straight up, no zoom.'],
  ['the tallest building visible from the station','ML','Stand directly outside a station entrance.'],['your nearest street or path, traced','ML','Trace it from intersection to intersection; it must be on the mapping app.'],['two buildings','ML','From the bottom up to four storeys.'],['a restaurant interior','ML','Through the window from outside, no zoom.'],['a park','ML','No zoom, 5 feet from any obstruction.'],['a grocery store aisle','ML','From the end of the aisle, no zoom.'],['a place of worship','ML','A 5 ft × 5 ft section with three distinct elements.'],['a train platform','ML','A 5 ft × 5 ft section with three distinct elements.'],
  ['half a mile of streets, traced','L','Continuous, five turns, no doubling back, north–south oriented.'],['the tallest mountain visible from the station','L','Up to 3× zoom, top in the top third.'],['the biggest body of water in your zone','L','Up to 3× zoom, both sides or the horizon.'],['five buildings','L','From the bottom up to four storeys.']].map(([n,z,h],i)=>({k:'p'+i,n,z,h}))},
 tent:{n:'Tentacles',draw:4,keep:2,z:'ML',ans:[],qs:[...['museum','library','cinema','hospital'].map(k=>({k,n:POI[k],m:1,z:'ML',f:'tent'})),{k:'metro',n:'metro line',m:15,z:'L'},...['zoo','aqua','amuse'].map(k=>({k,n:POI[k],m:15,z:'L',f:'tent'}))]}
};
// Deck: 55 time bonuses, 21 power-ups, 24 curses. m = minutes by game size.
const CARDS={t0:{t:'t',c:25,m:[2,3,5]},t1:{t:'t',c:15,m:[4,6,10]},t2:{t:'t',c:10,m:[6,9,15]},t3:{t:'t',c:3,m:[8,12,20]},t4:{t:'t',c:2,m:[12,18,30]},
 veto:{t:'p',c:4,n:'Veto',d:'Play instead of answering. The seekers get no answer and you draw nothing.'},rand:{t:'p',c:4,n:'Randomise',d:'Play instead of answering. A random unasked question from the same category replaces it.'},
 d1:{t:'p',c:4,n:'Discard 1, draw 2',d:'Discard one other card, then draw and keep two.',x:1},d2:{t:'p',c:4,n:'Discard 2, draw 3',d:'Discard two other cards, then draw and keep three.',x:2},
 dup:{t:'p',c:2,n:'Duplicate',d:'Becomes a copy of any other card in your hand. Unplayed, it copies your best time bonus at the end.'},x1:{t:'p',c:2,n:'Draw 1, expand 1',d:'Draw a card and hold one more card for the rest of the round.'},
 move:{t:'p',c:1,n:'Move',d:'Discard your hand and reveal your station. You get {10/20/60} minutes to set up a new zone while the seekers freeze. Not in the end game.'}};
// b: blocks questions until cleared · mins: lasts this long · all: lasts all round · pay: cards to discard
[['Luxury Car','Photograph a car. Seekers must photograph a more expensive one before their next question.','A photo of a car',{b:1}],
['Bridge Troll','Seekers must ask their next question from under a bridge.','Seekers at least {1/5/30} miles away',{b:1}],
['Drained Brain','Pick three questions from different categories. Seekers cannot ask them for the rest of the round.','Discard your hand',{all:1,pay:'hand'}],
['Water Weight','Each seeker must carry 2 litres of liquid for the rest of the round, and get it before their next question. Lose any of it and the hider gains {30/30/60} minutes.','Seekers within 1,000 ft (300 m) of a body of water',{b:1}],
['Zoologist','Photograph a wild animal. Seekers must photograph a wild one of the same class (fish, bird, mammal, reptile, amphibian or bug) before their next question.','A photo of a wild animal',{b:1}],
['Egg Partner','Seekers must get an egg before their next question, and it joins their team. If any team member is cracked or abandoned, the hider gains {30/45/60} minutes. Not in the end game.','Discard 2 cards',{b:1,pay:2}],
['Jammed Door','For {30/60/180} minutes, seekers must roll 7 or more on two dice to go through any doorway into a building or vehicle. Retry a door after {5/10/15} minutes.','Discard 2 cards',{mins:[30,60,180],pay:2}],
['Spotty Memory','One question category is always disabled. Seekers roll a die for it now and again after each question.{ With five categories, reroll a six.//}','Discard a time bonus',{all:1,pay:1,of:'t'}],
['Bird Guide','Film a bird in one take, up to {5/10/15} minutes. Seekers must film one for at least as long before their next question.','Film a bird',{b:1}],
['Unguided Tourist','Send an unzoomed Street View image, showing a structure other than a road, from within 500 ft (150 m) of the seekers. They must find it in person, without the internet, before using transport or asking a question.','Seekers must be outside',{b:1}],
['Ransom Note','The next question must be made of words or letters cut from printed material, at least five words long.','Spell out ‘ransom note’ as a ransom note',{b:1}],
['Mediocre Travel Agent','Send the seekers to a public place within {0.25/0.25/0.5} miles of them for at least {5/5/10} minutes. They send three holiday photos and bring you a souvenir. Lose it and the hider gains {30/45/60} minutes.','The place must be further from you than they are, and they must be off transit',{b:1}],
['Impressionable Consumer','Seekers must visit a place or buy a product they saw advertised at least 100 ft (30 m) away from it, before their next question.','The seekers’ next question is free',{b:1,free:1}],
['U-Turn','Seekers must get off at the next stop, if other transit serves it within {30/30/60} minutes.','Their next stop is further from you than they are',{}],
['Cairn','Stack a free-standing rock tower in one attempt. Seekers must match its height in rocks before their next question. Scatter the rocks afterwards.','Build a rock tower',{b:1}],
['Distant Cuisine','Find a restaurant in your zone serving a specific foreign cuisine. Seekers must visit one from a country at least as far away before their next question.','You must be at the restaurant',{b:1}],
['Lemon Phylactery','Each seeker must attach a lemon to their clothes or skin before the next question. If one comes off, the hider gains {30/45/60} minutes. Not in the end game.','Discard a power-up',{b:1,pay:1,of:'p'}],
['Gambler’s Feet','For {20/40/60} minutes, seekers must roll a die and may take only that many steps before rolling again. Ignore it wherever stopping would be unsafe.','Roll a die: an even number means no effect',{mins:[20,40,60]}],
['Hidden Hangman','Seekers must beat you at hangman (five letters, seven wrong guesses) before their next question or boarding. Ten minutes between tries; it clears ten minutes after loss {1/2/3}.','Discard 2 cards',{b:1,pay:2}],
['Endless Tumble','Seekers must roll a die at least 100 ft (30 m) and land a 5 or 6 before their next question. If it hits someone, the hider gains {10/20/30} minutes.','Roll a die: a 5 or 6 means no effect',{b:1}],
['Right Turn','For {20/40/60} minutes, seekers can turn only right at street intersections. At a dead end they may turn around.','Discard a card',{mins:[20,40,60],pay:1}],
['Urban Explorer','For the rest of the round, seekers cannot ask questions on transit or in a station.','Discard 2 cards',{all:1,pay:2}],
['Overflowing Chalice','Draw one extra card (but keep no more than usual) for each of the next three questions.','Discard a card',{pay:1,extra:3}],
['Labyrinth','Draw a solvable maze in up to {10/20/30} minutes, without research. Seekers must solve it before their next question.','Draw a maze',{b:1}]
].forEach(([n,d,cost,o],i)=>CARDS['c'+i]={t:'c',c:1,n,d,cost,...o});

// What to type into Google Maps for each kind of place.
const GSEARCH={airport:'airport',mountain:'peak',park:'park',amuse:'amusement park',zoo:'zoo',aqua:'aquarium',golf:'golf course',museum:'museum',cinema:'cinema',hospital:'hospital',library:'library',consulate:'embassy'};
// Expansion Pack Vol. 1: 80 cards, summarised from the players' list "Hider Deck" (u/Jim777PS3, @d_ph).
// xc: copies in the expansion · payMin: discard at least this many bonus minutes · self: nothing for the seekers to do · zr: zone size multiplier
Object.assign(CARDS,{t5:{t:"t",c:0,xc:4,m:[24,36,60]},Q10:{t:'t',c:0,xc:4,m:[0,0,0],q:10},Q5:{t:'t',c:0,xc:4,m:[0,0,0],q:5},
 d3:{t:'p',c:0,xc:4,n:'Discard 3, draw 4',d:'Discard three other cards, then draw and keep four.',x:3},x2:{t:'p',c:0,xc:2,n:'Draw 2, expand 2',d:'Draw two cards and hold two more cards for the rest of the round.'},
 trap:{t:'p',c:0,xc:5,n:'Time trap',d:'Place it on any station and tell the seekers where. It gains {4/6/10} minutes every {15/30/60} minutes. If they ever visit or pass through, you win its value.',gain:[4,6,10],every:[15,30,60]},disme:{t:'p',c:0,xc:2,n:'Discard Me',d:'Discard this alone to pay the whole casting cost of any curse whose cost involves discarding cards.',no:1},nil:{t:'p',c:0,xc:5,n:'Nothing',d:'Does nothing. It cannot be played or used to pay a casting cost.',no:1}});
[['Anonymous Benefactor','Seekers must leave a pound in a public place and see a stranger take it before their next question. They cannot talk to strangers about it.','Donate money in the same way',{b:1}],
['Archaeologist','Photograph a building or structure whose age you can verify to within a century. Seekers must find one from the same century or earlier before their next question.','A photo of a building or structure',{b:1}],
['Bargain Hunter','Photograph a discounted price you found in a shop. Seekers must find an item discounted by at least the same percentage before their next question.','A photo of a price tag',{b:1}],
['Blind Wanderer','Seekers must ask their next question at least {1/3/10} miles from where they are now.','Seekers at least {2/6/20} miles away',{b:1}],
['Chasm','For each of the next three questions, seekers roll a die. On 1 to 4, that question is randomised.','Discard a Randomise',{pay:1,of:'rand'}],
['Clone','Note whether a stranger has long or short sleeves, long or short trousers or skirt, glasses, a hat and a bag. Seekers must find a stranger who matches on all five before their next question.','Find a stranger',{b:1}],
['Curious Explorer','Seekers must spend at least {10/20/30} minutes in a museum before their next question. If entry costs money, they may wait in the lobby or outside.','Seekers off transit within 0.5 miles (1 km) of a museum open for another hour',{b:1}],
['Data Leak','For the rest of the round, seekers must tell you their route and destination each time they board. They may get off elsewhere only if forced to.','Discard at least {4/6/10} minutes of time bonuses',{all:1,payMin:[4,6,10]}],
['Divine Blessing','For the rest of the round, you keep every card you draw. The hand limit still applies.','Discard 3 curses',{self:1,pay:3,of:'c',flag:'keepAll'}],
['Empty Mind','Choose any three cards from the deck for your hand. Play this as soon as you draw it, and choose before the next question.','You cannot draw cards for the rest of the round',{self:1,flag:'noDraw'}],
['Express Route','For {10/20/30} minutes, seekers cannot get off transit unless they reach the end of the line.','Discard at least {10/15/20} minutes of time bonuses',{mins:[10,20,30],payMin:[10,15,20]}],
['Featherless Flight','Throw a paper aeroplane once and measure the horizontal distance. Seekers must make, throw and retrieve one over at least that distance before their next question.','Throw and retrieve a paper aeroplane',{b:1}],
['5-Minute King','Remove all 5-minute bonuses from the deck for the rest of your round, then reshuffle.','Discard two 5-minute bonuses',{self:1,pay:2,of:'t0'}],
['Freewheeler','Seekers must ask their next three questions on moving transit.','Seekers at least {2/5/50} miles away',{}],
['Gilded Inquiry','Secretly choose a question. If the seekers ask it, it is vetoed and you draw and keep three extra cards.','The seekers’ next question is free',{self:1,free:1}],
['Grass-Toucher','Seekers must ask their next question at least 250 ft (75 m) from any street named on Google Maps. No trespassing.','You must be at least 250 ft (75 m) from any named street',{b:1}],
['Hide-and-Seek-Ception','All seekers but one close their eyes while the other hides at least 1,000 ft (300 m) away and out of sight. The rest must find them, without asking for information, before their next question.','Seekers off transit and at least 1,000 ft (300 m) from a station',{b:1}],
['Impenetrable Fog','For an hour, at each street intersection seekers assign every direction to numbers on a die, then roll to see which way to go.','Roll a die: an odd number means no effect',{mins:[60,60,60]}],
['Landline','For two hours, seekers may use their phones for the game only while charging from a wall socket.','Seekers at least {2/5/50} miles away',{mins:[120,120,120]}],
['Long Shot','Seekers have five minutes to guess your station once, and you must say if they are right. If they are wrong, they are frozen for {18/27/45} minutes.','Seekers within {2/5/50} miles of you',{}],
['Mind Meld','Two seekers say a word at the same moment. If the words differ, they wait {1/3/5} minutes, then each says a new word midway between the last two. No repeats or hints. No questions until they match.','Discard a card',{b:1,pay:1}],
['Non-Dominant Hand','For {30/45/60} minutes, seekers cannot use their dominant hand for anything in the game, including their phones.','Discard a card',{mins:[30,45,60],pay:1}],
['Okaihau Express','Seekers must film themselves singing all of ‘Okaihau Express’ by Peter Cape from memory, without help, before their next question. It is for you to prove a mistake. The lyrics are on the official expansion rules page.','Discard 3 time bonuses',{b:1,pay:3,of:'t'}],
['Open Mind','You no longer have a hand limit.','Discard your hand',{self:1,pay:'hand',lim:99}],
['Oracle','Seekers must call a coin flip correctly three times in a row before their next question. After a wrong call they wait {1/3/5} minutes.','Discard 2 cards',{b:1,pay:2}],
['Passenger Princess','Choose a seeker. For {30/45/60} minutes they cannot carry their own things, research, hold maps or discuss the game. They may help to clear curses if told to.','Discard 2 cards',{mins:[30,45,60],pay:2}],
['Plagued Word','For {1/1/2} hours, each question creates a circle of {0.25/1/5} miles in which no more questions can be asked until this ends.','Seekers at least {1/3/25} miles away',{mins:[60,60,120]}],
['Planespotter','Seekers must send you a photo of an aeroplane before their next question.','Seekers within 10 miles (15 km) of a commercial airport',{b:1}],
['Pomologist','Send a photo of a fruit and its Wikipedia page. Seekers must find the same type of fruit before their next question.','A photo of a fruit',{b:1}],
['Pong Champion','In up to three tries, throw a die into a container no wider than 6 in (15 cm). Seekers must match your distance before their next question, waiting {1/3/5} minutes between tries.','Land the die within three tries',{b:1}],
['Post Office','Seekers must post a letter containing their next question to your home address before asking it.','Seekers within 0.5 miles (1 km) of a post office open for the next hour, and you give them your address',{b:1}],
['Prophet','Put the top ten cards of the deck in any order you like.','Discard 2 cards',{self:1,pay:2}],
['Prosperous Home','The radius of the hiding zone grows by 50%.','Discard at least {10/15/20} minutes of time bonuses',{self:1,payMin:[10,15,20],zr:1.5}],
['Queue','Seekers must wait in line for at least five minutes before their next question. Each line must have at least two people, counts once only, and they cannot let anyone cut in.','You must be in a queue now',{b:1}],
['Quill','Before their next question, seekers must spell its category by photographing letters handwritten by other people. No letter can be used twice.','Seekers at least 500 ft (150 m) from any station',{b:1}],
['Rewind','Seekers must ask their next question from the exact place they asked the last one.','The last question must have been asked in the end game',{b:1}],
['Runner','For {30/45/60} minutes, seekers may only run or stand still.','Discard at least {4/6/10} minutes of time bonuses',{mins:[30,45,60],payMin:[4,6,10]}],
['Seabird','Seekers must photograph a bird within 10 ft (3 m) of a body of water. It clears by itself after {30/45/60} minutes.','Seekers off transit within 0.5 miles (1 km) of a natural body of water',{mins:[30,45,60]}],
['Seventh Seal','Your hiding time so far, without bonuses, is doubled. Later time is not.','Discard 6 curses',{self:1,pay:6,of:'c',flag:'seal'}],
['Shark','For {30/45/60} minutes, seekers cannot stop walking. Ignore it wherever walking on would be unsafe.','Discard a power-up',{mins:[30,45,60],pay:1,of:'p'}],
['Shrewd Critic','Without the internet, seekers must find and visit a place rated at least 4.3 on Google Maps before their next question. After a wrong guess they wait {2/5/10} minutes. No guessing on transit.','Seekers off transit within 500 ft (150 m) of a place rated at least 4.3',{b:1}],
['Sniper','Send a photo you took of the seekers. They have 60 seconds to photograph you and end your round. If they fail, you draw and keep five cards and lose your hand limit.','A photo showing all the seekers',{lim:99}],
['Soothsayer','For the rest of the round, you may predict each next question after a question is asked. If right, you earn three rewards; if wrong, none.','Discard a curse',{self:1,pay:1,of:'c'}],
['Strider','Walk or run any distance in 30 minutes. Seekers must cover the same distance together on foot before their next question.','Travel a distance on foot',{b:1}],
['Strongman','One hider does as many push-ups as they can in 15 minutes. Seekers must match the total between them, in the same style, before their next question.','Do the push-ups',{b:1}],
['Tiny Home','Time bonuses you hold at the end are worth 50% more.','The radius of your zone is halved. You must already be inside the smaller zone, and not in the end game',{self:1,zr:.5,flag:'tiny',ne:1}],
['Trickster','The hider may lie, or send a false photo, for one of the next three questions.','Discard a curse',{all:1,pay:1,of:'c',lie:1}],
['Untethered Spirit','You may move freely within your zone during the end game.','The seekers can track you instead of you tracking them',{self:1}],
['Void','For each of the next three questions, you roll a die. On 1 to 4, that question is vetoed.','Discard a Veto',{pay:1,of:'veto'}],
['Zipped Lip','For {10/20/30} minutes, seekers can communicate with each other only through gestures and closed-mouth sounds.','Discard a power-up',{mins:[10,20,30],pay:1,of:'p'}]
].forEach(([n,d,cost,o],i)=>CARDS['e'+i]={t:'c',c:0,xc:1,n,d,cost,...o});
