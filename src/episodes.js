// Every episode on the site. To add one, copy a block, change it, and put its picture beside this file.
// "special" episodes have no number. Give an episode a "video" once its video is posted.
const TOPICS = {
  space: "Space", earth: "The Earth", atoms: "Atoms", air: "Sea and sky", life: "Life", people: "People"
};

const EPISODES = [
{ id: "solar-system-to-scale", cut: "b-ball.webp", n: 1, topic: "space", pic: "still-1.webp", video: "ep1.mp4", tool: "scale",
  title: "How big is the solar system, really?",
  dek: "Shrink the Sun to a basketball and Earth becomes a 2 millimeter dot. The next star is a continent away.",
  facts: [["2 mm", "Earth, if the Sun is a basketball"], ["778 m", "from that ball to Neptune"], ["6,900 km", "to the nearest star"]],
  body: [
    "Most pictures of the solar system cheat. They squeeze the planets together, because a true drawing would be almost entirely blank paper.",
    "So shrink everything by the same amount until the Sun is a basketball, 24 centimeters across. Earth is now 2 millimeters wide, smaller than a mung bean, and sits 26 meters away. The Moon is 7 centimeters from Earth. People have only ever gone about that far: in April 2026 the Artemis II crew flew around the Moon and set the distance record.",
    "Jupiter is the size of a coin, 134 meters from the ball. Neptune is almost 800 meters away, a ten-minute walk. Voyager 1, launched in 1977 and still flying, has covered about 4.5 kilometers of this map.",
    "And the next star, Proxima Centauri? Put the ball in Manila and the star is in Dubai, about 6,900 kilometers away. It is the size of a ping-pong ball. In between, there is almost nothing."
  ],
  src: [["NASA planetary fact sheet", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/"], ["NASA: where are the Voyagers now?", "https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/"], ["NASA: Artemis II distance record", "https://www.nasa.gov/news-release/nasas-artemis-ii-crew-eclipses-record-for-farthest-human-spaceflight"]],
  calc: "The scaled sizes and distances are our own arithmetic, from a Sun 1.39 million km wide." },

{ id: "history-of-earth-in-one-season", cut: "b-dino.webp", n: 2, topic: "earth", pic: "still-2.webp",
  title: "The history of Earth in one Christmas season",
  dek: "Squeeze 4.5 billion years into September 1 to Christmas Eve. Humans arrive eleven minutes before midnight.",
  facts: [["40 million", "years pass in each day"], ["Dec 19", "dinosaurs appear"], ["11:49 pm", "on the last night, humans arrive"]],
  body: [
    "In the Philippines, the Christmas season starts on September 1. That makes it a good ruler for something very long. Let September 1 be the day Earth formed, about 4.5 billion years ago, and let midnight on Christmas Eve be now. Every day is about 40 million years.",
    "The first signs of life show up before the end of September, and they are microbes. October is still microbes. So is most of November.",
    "Dinosaurs do not appear until December 19. By the morning of December 23 they are gone, apart from the birds.",
    "Our own species arrives at about 11:49 at night on December 24. The pyramids, every country, your grandmother and your phone all fit into the last ten seconds."
  ],
  updated: "2026-12-28",
  ask: [
    ["What if Earth's history were 24 hours long?", [
      "<b>Humans would arrive less than six seconds before midnight.</b> If Earth forms at midnight and now is the next midnight, each hour is about 188 million years and each second is about 52,000 years.",
      [["12:00 am", "Earth forms"], ["5:42 am", "The oldest widely accepted signs of life, all microbes"], ["9:20 pm", "Plants begin to live on land"], ["10:46 pm", "The oldest known dinosaurs"], ["11:39 pm", "The dinosaurs die out, apart from the birds"], ["11:59:54 pm", "Our own species appears"]],
      "The pyramids of Egypt, about 4,500 years old, would go up in the last tenth of a second."]]],
  src: [["USGS: when did dinosaurs live?", "https://pubs.usgs.gov/gip/dinosaurs/when.html"], ["Natural History Museum: oldest known Homo sapiens fossils", "https://www.nhm.ac.uk/discover/news/2017/june/oldest-known-homo-sapiens-fossils-discovered-in-morocco.html"], ["LiveScience: the oldest signs of life", "https://livescience.com/oldest-stromatolites-australia"], ["US National Park Service: when dinosaurs lived", "https://www.nps.gov/subjects/fossils/major-groups-of-dinosaurs.htm"], ["Wikipedia: age of Earth", "https://en.wikipedia.org/wiki/Age_of_Earth"], ["Natural History Museum: when plants moved onto land", "https://nhm.ac.uk/discover/news/2018/february/plant-life-on-earth-is-much-older-than-we-thought.html"]],
  calc: "The calendar dates and clock times are our own arithmetic, over 115 days and over 24 hours. For the clock we used 4.5 billion years for Earth, 3.43 billion for life, 500 million for land plants, 230 million for the first dinosaurs, 66 million for the last, and 300,000 for our species." },

{ id: "if-the-sun-vanished", cut: "b-sun.webp", n: 3, topic: "space", pic: "still-3.webp",
  title: "If the Sun vanished, how long until we knew?",
  dek: "Eight minutes and twenty seconds. Everything you see in the sky is old news.",
  facts: [["8 min 20 s", "for sunlight to reach Earth"], ["7.5", "trips around Earth in one second"], ["4 years", "for light from the nearest stars"]],
  body: [
    "If the Sun disappeared this instant, you would keep getting sunlight for another eight minutes and twenty seconds. You could cook a packet of noodles, and finish it.",
    "Nothing travels faster than light, but light still takes time. In one second it could circle Earth about seven and a half times. Crossing the gap from the Sun takes it 499 of those seconds.",
    "So everything in the sky is a little out of date. The Moon you see is from just over one second ago. Jupiter is from more than half an hour ago. The light from Alpha Centauri, the closest star system to ours, left more than four years ago.",
    "Look up tonight and you are not seeing the sky as it is. You are seeing many different pasts, all at once."
  ],
  deep: {
    slug: "how-long-sunlight-takes-to-reach-earth", seo: ["How long does sunlight take to reach Earth? The calculation", "How to calculate the 8 minutes and 20 seconds sunlight takes to reach Earth, why it changes through the year, and what gravity would do."], title: "How long does sunlight take to reach Earth?", lead: "The one-line calculation, and why gravity would be just as late.",
    eq: [["<i>t</i> = <span class='fr'><span><i>d</i></span><span><i>c</i></span></span>", "Time is distance divided by the speed of light."], ["<span class='fr'><span>149,598,000 km</span><span>299,792 km/s</span></span> <b>= 499 s</b>", "That is 8 minutes and 19 seconds, which we round to 8 minutes 20."]],
    text: [["What we assumed", "We used Earth's average distance. Our orbit is slightly oval, so the real delay runs from 8 min 11 s in early January to 8 min 27 s in early July."],
      ["Would we feel it sooner?", "No. In general relativity, changes in gravity also travel at the speed of light, so Earth would keep curving around an empty spot for the same 499 seconds. This has been tested. In 2017, gravitational waves and gamma rays from the same neutron star collision arrived 1.74 seconds apart. If the two signals left at nearly the same time, gravity and light move at the same speed to within a few parts in a thousand trillion."],
      ["Where the question breaks", "Mass and energy can't just disappear, so the equations have no answer for a Sun that is simply gone. The delay is real physics. The vanishing act is not."]],
    q: ["Neptune is about 4,495 million km from the Sun. How long would it stay sunlit?", "4,495,000,000 ÷ 299,792 is about 15,000 seconds, or 4 hours and 10 minutes."],
    src: [["NASA Earth fact sheet: distance from the Sun", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html"], ["Abbott and others, 2017: gravitational waves and gamma rays from GW170817", "https://arxiv.org/abs/1710.05834v2"]] },
  src: [["NASA: what is a light-day?", "https://science.nasa.gov/mission/voyager/voyager-1/voyager-1-what-is-a-light-day/"], ["NASA planetary fact sheet", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/"]],
  calc: "The Moon, Jupiter and round-the-Earth figures are distance divided by the speed of light." },

{ id: "iron-from-dead-stars", cut: "b-atom.webp", n: 4, topic: "space", pic: "still-4.webp",
  title: "Why is there dead star in your dinner?",
  dek: "The iron in blood was made by stars that exploded before Earth existed.",
  facts: [["3 to 4 g", "of iron in an adult body"], ["Billions", "of years old, all of it"], ["Hydrogen", "is older still"]],
  body: [
    "Blood is red because of iron. That is true of yours, and true of the pork in dinuguan, the Filipino stew this episode starts with. But that iron was not made on Earth.",
    "The iron came from stars that exploded billions of years ago, before Earth existed. Each blast threw iron out into space, where it mixed with gas and dust. That dust later gathered into the Sun, the Earth, the grass, the pig and lunch.",
    "You are part of the same story. An adult body carries three to four grams of iron, about the weight of a small coin. The calcium in your bones and the oxygen you breathe came out of exploding stars too.",
    "The hydrogen in your body is even older. It was made in the Big Bang itself."
  ],
  src: [["NASA Chandra: where the elements come from", "https://chandra.cfa.harvard.edu/chemistry/"], ["US National Institutes of Health: iron", "https://ods.od.nih.gov/factsheets/iron-healthProfessional/"]] },

{ id: "big-bang-on-tv", cut: "b-tv.webp", n: 5, topic: "space", pic: "still-5.webp",
  title: "Your grandmother's TV could see the Big Bang",
  dek: "About one percent of the static on an old set was the oldest light in the universe.",
  facts: [["1%", "of old TV static"], ["1964", "the hiss is discovered"], ["375,000", "years after the Big Bang"]],
  body: [
    "Turn an old television to an empty channel and it fills with dancing grey dots. About one percent of that static came from the Big Bang.",
    "In 1964, two scientists in New Jersey, Arno Penzias and Robert Wilson, kept hearing a hiss in a giant antenna. They checked for noise from New York City. They even blamed the pigeons living inside, and scrubbed out the droppings. The hiss stayed, day and night, from every part of the sky.",
    "It was the oldest light there is, released when the universe was only about 375,000 years old. If the universe were an eighty-year-old woman, this would be a photo from the day she was born.",
    "That light traveled for more than 13 billion years. Some of it ended its trip in somebody's living room."
  ],
  src: [["National University of Singapore: cosmic microwave background", "https://physics.nus.edu.sg/cosmic-microwave-background"], ["American Physical Society: the 1964 discovery", "https://www.aps.org/apsnews/2002/07/discovery-cosmic-microwave-background"], ["NASA: the oldest light, and the age of the universe", "https://science.nasa.gov/mission/wmap/wmap-overview/"]] },

{ id: "how-to-weigh-the-earth", cut: "b-earth.webp", n: 6, topic: "earth", pic: "still-6.webp",
  title: "How do you weigh the whole Earth?",
  dek: "One very shy man did it in 1798 with lead balls, a wire and a telescope.",
  facts: [["6 × 10²⁴ kg", "the mass of Earth"], ["158 kg", "each of the big lead balls"], ["About 1%", "how far off he was"]],
  body: [
    "No scale is big enough. In 1798 Henry Cavendish, a famously shy man in England, found a way around that at his own home.",
    "He used the fact that everything with mass pulls on everything else, including you and the chair you are on. He hung two small lead balls from a wire and set two giant ones beside them, each weighing 158 kilos. The pull between them was tiny, less than the weight of a grain of sand.",
    "Even a small breeze could ruin the reading, so he watched from outside the room through a telescope.",
    "Then he compared that tiny pull with the pull of the whole planet. His answer was about six followed by twenty-four zeros, in kilos, and he was only about one percent off."
  ],
  deep: {
    slug: "cavendish-experiment-mass-of-earth", seo: ["Cavendish experiment: how to calculate the mass of Earth", "The Cavendish experiment explained with the equation, the numbers and the error margins, and how two lead balls give the mass of Earth."], title: "How do two lead balls give you the mass of Earth?", lead: "The Cavendish experiment, worked out with numbers.",
    eq: [["<i>F</i> = <span class='fr'><span><i>G m M</i></span><span><i>r</i><sup>2</sup></span></span>", "Newton's law of gravity. With today's value of G, 0.73 kg and 158 kg balls whose centers are 22.5 cm apart pull on each other with 0.00000015 newtons."], ["<span><i>M</i><sub>Earth</sub> =</span> <span><i>M</i><sub>ball</sub></span> <span>× <span class='fr'><span><i>W</i></span><span><i>F</i></span></span></span> <span>× (<span class='fr'><span><i>R</i></span><span><i>r</i></span></span>)<sup>2</sup></span>", "Compare the small ball's weight, W, with that sideways pull, F. R is the radius of Earth. G cancels out, so you never need to know it."], ["<span>158 kg</span> <span>× 47,000,000</span> <span>× (<span class='fr'><span>6,371,000 m</span><span>0.225 m</span></span>)<sup>2</sup></span> <b>= 6.0 × 10<sup>24</sup> kg</b>", "The weight is about 47 million times stronger than the pull."]],
    text: [["What we assumed", "We treated Earth as a perfect ball and ignored its spin. We also took F from the modern value of G, so our numbers show how the method works. They are not a new measurement."],
      ["How far off was he, really?", "Cavendish never published a mass, or a value for G. He reported a density: 5.448 times that of water, give or take 0.033. NASA lists 5.513 today. That is 1.2 percent higher, and about two of his own error margins away."],
      ["What we still don't know well", "G itself. Gravity is so weak that labs still disagree about it. One review found that measurements made since 2000 differ by about 550 parts per million. Since M = g R² ÷ G, that doubt passes straight into the mass of Earth."]],
    q: ["On the Moon, g is about 1.62 m/s² and the radius is 1,737 km. What is the Moon's mass?", "Use M = g R² ÷ G. It gives about 7.3 × 10²² kg, roughly 1/80 of Earth."],
    src: [["NASA Earth fact sheet: mass, radius and density", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html"], ["Precision measurement of the Newtonian gravitational constant", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8290936"]] },
  src: [["American Physical Society: Cavendish weighs the world", "https://aps.org/apsnews/2008/06/1798-cavendish-weighs-world"], ["Wikipedia: Cavendish experiment", "https://en.wikipedia.org/wiki/Cavendish_experiment"]] },

{ id: "seashells-on-everest", cut: "b-everest.webp", n: 7, topic: "earth", pic: "still-7.webp",
  title: "Why are there seashells on top of Everest?",
  dek: "The highest rock on Earth used to be the bottom of the sea.",
  facts: [["40 to 50 million", "years since India met Asia"], ["6 cm or more", "a year, one moving plate"], ["4 cm", "a year, your fingernails"]],
  body: [
    "There are pieces of ancient sea creatures at the top of Mount Everest. Nobody carried them up. The top of Everest used to be the bottom of the sea.",
    "Earth's surface is not one solid piece. It is cracked, like the shell of a boiled egg, and the pieces move at roughly the speed your fingernails grow.",
    "Between forty and fifty million years ago, India ran into Asia. The old sea floor between them had nowhere to go, so it was pushed up, all the way into the sky.",
    "It is still happening. The plate under the sea east of the Philippines moves by at least six centimeters a year, and grinding plates are why the country has so many earthquakes and volcanoes. You are riding one of those pieces right now."
  ],
  src: [["Montana State University: Everest summit limestone", "https://montana.edu/everest/facts/summit-limestone.html"], ["USGS: the Himalayas", "https://pubs.usgs.gov/gip/dynamic/himalaya.html"], ["Fingernail growth study", "https://pubmed.ncbi.nlm.nih.gov/19744178/"], ["USGS: how plates move near the Philippines (PDF)", "https://earthquake.usgs.gov/product/poster/20120206/us/1481139506685/poster.pdf"]] },

{ id: "deeper-than-everest-is-tall", cut: "b-jelly.webp", n: 8, topic: "earth", pic: "still-8.webp",
  title: "The place where Everest would disappear",
  dek: "Two people reached the bottom of the Philippine Trench. Our trash was already there.",
  facts: [["10,045 m", "deep, where they landed"], ["4 hours", "to reach the bottom"], ["2 seats", "in the submarine"]],
  body: [
    "East of the island of Siargao, the sea floor drops into the Philippine Trench. It goes down more than ten kilometers. Stand Mount Everest in it and there would still be about a kilometer of water on top.",
    "At the bottom, the pressure is like balancing a small car on your thumbnail.",
    "In March 2021, the Filipino oceanographer Deo Onda and the American explorer Victor Vescovo went all the way down in a submarine built for two. The trip took about four hours.",
    "Then something floated by. A jellyfish? No, it was plastic. They also saw food packaging, old clothes and a teddy bear. It took people thousands of years to get there, and our trash got there first."
  ],
  updated: "2026-12-28",
  ask: [
    ["Is the Philippine Trench deeper than the Mariana Trench?", [
      "<b>No. The Mariana Trench is deeper by about 890 meters.</b> Its lowest point, the Challenger Deep, is 10,935 meters down. The Philippine Trench reaches 10,045 meters at the Emden Deep, where Onda and Vescovo landed.",
      "Some references still list the Philippine Trench at 10,540 meters. Even with that number, the Mariana Trench is deeper."]],
    ["So where does it rank?", [
      "<b>News reports of the dive called the Emden Deep the third deepest spot on Earth.</b> The Challenger Deep is first. The Horizon Deep in the Tonga Trench is second, at about 10,820 meters."]]],
  src: [["Philippine Daily Inquirer: the dive and the trash", "https://newsinfo.inquirer.net/1414777/emden-deep-yields-dirty-secret-trash"], ["GMA News: plastic mistaken for a jellyfish", "https://www.gmanetwork.com/news/scitech/science/782521/pinoy-scientist-mistakes-plastic-trash-in-emden-deep-for-jellyfish/story"], ["NOAA: the depth of the Challenger Deep, 2021", "https://repository.library.noaa.gov/view/noaa/33477"], ["Five Deeps Expedition: the Horizon Deep", "https://fivedeeps.com/?p=3560"], ["GMA News: the third deepest spot on Earth", "https://www.gmanetwork.com/news/lifestyle/hobbiesandactivities/780121/scientist-to-make-history-as-1st-filipino-to-reach-3rd-deepest-spot-on-earth/story/"], ["Wikipedia: Philippine Trench, for the 10,540 meter figure", "https://en.wikipedia.org/wiki/Philippine_Trench"]],
  calc: "The car on a thumbnail is our own arithmetic, from about one ton on each square centimeter. So is the 890 meters: 10,935 minus 10,045." },

{ id: "volcano-that-cooled-the-planet", cut: "b-earth.webp", n: 9, topic: "earth", pic: "still-9.webp",
  title: "The volcano that cooled the whole planet",
  dek: "Mount Pinatubo woke up in 1991. A forecast saved thousands of lives.",
  facts: [["10 weeks", "to watch it and warn people"], ["5,000+", "lives saved by the warning"], ["0.5 °C", "of cooling, worldwide"]],
  body: [
    "For about five hundred years, Mount Pinatubo in the Philippines was just a green mountain. In April 1991 came bursts of steam, and thousands of small earthquakes.",
    "Scientists had about ten weeks to answer one question: is it going to explode? They said yes. About 200,000 people left the lowlands around it, before and during the eruptions.",
    "On June 15 it erupted, sending ash 35 kilometers up or more, over three times higher than airliners fly. On the same day a typhoon came ashore. Rain made the ash so heavy that roofs collapsed, and more than 840 people died. The US Geological Survey says the forecast saved more than 5,000.",
    "The gas from Pinatubo spread around the world like a thin umbrella, and the whole Earth cooled by about half a degree."
  ],
  src: [["USGS: Pinatubo, 25 years on", "https://www.usgs.gov/news/remembering-mount-pinatubo-25-years-ago-mitigating-crisis"], ["USGS: benefits of forecasting the 1991 eruption (PDF)", "https://pubs.usgs.gov/fs/old.1997/fs113-97/fs113-97.pdf"], ["USGS: volcanic ash at Pinatubo", "https://volcanoes.usgs.gov/volcanic_ash/pinatubo_1991.html"], ["NASA: Pinatubo and the climate", "https://svs.gsfc.nasa.gov/stories/pinatubo_20010618/index.html"]] },

{ id: "biggest-crater-on-earth", cut: "b-crater.webp", n: 10, topic: "earth", pic: "still-10.webp",
  title: "Is this the biggest volcano crater on Earth?",
  dek: "It is 150 kilometers wide, and you have not seen it because it is under the sea.",
  facts: [["150 km", "from edge to edge"], ["70 × 45 km", "Yellowstone's, for comparison"], ["Not yet", "confirmed with rock samples"]],
  body: [
    "What may be the largest volcano crater on Earth is east of Luzon, in the Philippines. Few people have heard of it, because it is on the sea floor.",
    "It is about 150 kilometers wide. The one at Yellowstone, the famous supervolcano in the United States, is about 70 by 45 kilometers. So this one is about twice as wide as Yellowstone's longer side.",
    "A crater this big is not blown out from the top. The volcano empties from below, and then the roof falls in. Geologists call the result a caldera.",
    "It was found by Jenny Anne Barretto and her colleagues while they were studying the sea floor. She named it Apolaki, which means giant lord. The team says it still needs rock samples to be sure, which is why this page says may."
  ],
  updated: "2026-12-28",
  ask: [
    ["When did Apolaki last erupt?", [
      "<b>Millions of years ago, and nobody has an exact date for the crater itself.</b> The team that found it says volcanoes in this area were busiest about 48 to 41 million years ago, and the last activity was about 26 million years ago.",
      "They think the giant crater had already formed by about 41 million years ago. That is after the big dinosaurs died out, and long before there were people."]],
    ["Is it dangerous?", [
      "<b>No eruption is expected.</b> In 2019 Renato Solidum, then head of the Philippine volcano agency PHIVOLCS, said the volcano has been quiet for so long that people nearby should not worry."]]],
  src: [["GNS Science: the discovery", "https://www.gns.cri.nz/news/scientists-discover-what-might-be-the-worlds-largest-known-caldera/"], ["USGS: calderas, craters and the size of Yellowstone's", "https://www.usgs.gov/observatories/yvo/news/caldera-or-craterwhats-difference"], ["Barretto, Wood and Milsom, Marine Geology: the ages of Benham Rise and Apolaki", "https://www.sciencedirect.com/science/article/abs/pii/S0025322719300684"], ["GMA News: PHIVOLCS on Apolaki", "https://www.gmanetwork.com/news/scitech/science/712652/expect-no-eruption-at-world-s-largest-caldera-phivolcs/story"]],
  calc: "The comparison is our own arithmetic: 150 km against 70 km, the longer side of Yellowstone's caldera." },

{ id: "everyone-in-one-lime", cut: "b-lime2.webp", n: 11, topic: "atoms", pic: "still-11.webp",
  title: "Could every human fit inside one lime?",
  dek: "Yes, if you could crush us down to the density of an atomic nucleus. The math takes one line.",
  facts: [["8 billion", "people, with the space taken out"], ["A sugar cube", "or two is all the room they need"], ["Same weight", "as everyone alive today"]],
  body: [
    "You could fit every person on Earth inside one lime. You would only have to take out the empty space first.",
    "Nearly all the mass of an atom sits in its nucleus, and the nucleus is absurdly small. Picture an atom as big as a football stadium. The nucleus in the middle would be about the size of a green pea. The rest belongs to the electrons, which weigh almost nothing.",
    "So is your chair mostly nothing? That is the popular way to say it, and it is only half right. You do not fall through because electrons fill that space and refuse to be squeezed together.",
    "Squeeze out all that space and eight billion people would take up about as much room as a sugar cube or two, with plenty of lime to spare. It would still weigh as much as all of us. Please treat this as a thought experiment."
  ],
  deep: {
    slug: "are-atoms-mostly-empty-space", seo: ["Are atoms mostly empty space? The math and the catch", "Are atoms mostly empty space? See the nuclear density calculation behind the lime, and what quantum mechanics says about that empty space."], title: "Are atoms mostly empty space?", lead: "The nuclear density math behind the lime, and the part the popular version gets wrong.",
    eq: [["<i>V</i> = <span class='fr'><span><i>m</i></span><span><i>ρ</i></span></span>", "Volume is mass divided by density."], ["<span class='fr'><span>8 × 10<sup>9</sup> × 50 kg</span><span>2.3 × 10<sup>17</sup> kg/m<sup>3</sup></span></span> <b>= 1.7 × 10<sup>−6</sup> m<sup>3</sup></b>", "That is 1.7 cubic centimeters. A lime 5 cm wide holds about 65."]],
    text: [["What we assumed", "An average person of 50 kg, counting children, and one density for every nucleus. Use 62 kg instead and you get 2.2 cubic centimeters, still a small corner of the lime."],
      ["Are atoms really empty?", "Not in the way the stadium picture suggests. An electron is not a dot circling in a void. In quantum mechanics it is spread out as a cloud, and that cloud fills the atom. What is true is that more than 99.9 percent of the mass sits in the nucleus."],
      ["So why don't you fall through the floor?", "Two things stop you. Electrons repel each other because they have the same charge, and the Pauli exclusion principle stops them from piling into the same state."]],
    q: ["Crush the whole Earth, 5.97 × 10²⁴ kg, to the same density. How wide is the ball?", "The volume is 2.6 × 10⁷ m³, which makes a ball about 370 meters wide."],
    src: [["OpenStax University Physics: properties of nuclei", "https://openstax.org/books/university-physics-volume-3/pages/10-1-properties-of-nuclei"], ["Aeon: why the empty atom picture misunderstands quantum theory", "https://aeon.co/essays/why-the-empty-atom-picture-misunderstands-quantum-theory"]] },
  src: [["Astronomy magazine: the cubic centimeter", "https://www.astronomy.com/science/the-cubic-centimeter-a-cosmic-measuring-cup/"], ["PBS NewsHour: how big is a nucleus?", "https://www.pbs.org/newshour/science/just-ask-what-would-a-baseball-sized-atom-look-like"]],
  calc: "Astronomy magazine gets about 1 cubic centimeter. Our own estimate, at the density of a nucleus, is about 2. The stadium and the pea are a rounded picture, not a measurement." },

{ id: "marie-curies-notebooks", cut: "b-curie.webp", n: 12, topic: "atoms", pic: "still-12.webp",
  title: "Marie Curie's notebooks are still radioactive",
  dek: "They are more than a century old, and the library that holds them still keeps watch.",
  facts: [["1897", "the first notebook begins"], ["2", "Nobel Prizes, a first for anyone"], ["1,600 years", "for half of radium to decay"]],
  body: [
    "Marie Curie's notebooks sit in the National Library of France. Radioactive particles soaked into the paper and the covers, and they are still active. Anyone who wants to consult them needs a very specific reason, under a strict protocol.",
    "Radioactive means that some atoms are unstable. They break apart, and shoot out energy as they go. Curie, who discovered radium with her husband Pierre, handled radioactive material for years. The danger only became widely understood later.",
    "She won the Nobel Prize in Physics in 1903 and in Chemistry in 1911, the first person ever to win two. She died in 1934 of a blood disease that is often caused by radiation.",
    "Radium lasts. After 1,600 years, half of it will still be there. But a little radioactivity is ordinary. Bananas have it, and so do you, in amounts too small to worry about."
  ],
  updated: "2026-12-28",
  ask: [
    ["Can you see Marie Curie's notebooks?", [
      "<b>Yes, the easiest way is online.</b> The National Library of France has put <a href=\"https://gallica.bnf.fr/ark:/12148/btv1b8451521n/f1.item\">her third discovery notebook</a>, from 1898 to 1900, on its free website. The paper ones are only opened for very specific requests.",
      "Seeing them behind glass is safe. A radiation expert measured two notebooks in a display case and found that ten minutes in front of them gives you about 5,000 times less radiation than you get from nature in a day."]],
    ["How long will they stay radioactive?", [
      "<b>For thousands of years.</b> You may read that it will be over in 1,500 years, but radium does not switch off. Half of it is left after 1,600 years, half of that after 3,200, and about a thousandth after 16,000."]],
    ["Are they kept in lead boxes?", [
      "<b>Many articles say so, but the library's own pages do not mention it.</b> They describe the most contaminated pages being sealed, and some covers being coated in plastic."]]],
  src: [["National Library of France: are the notebooks radioactive? (in French)", "https://www.bnf.fr/fr/les-cahiers-de-marie-curie-conserves-la-bnf-sont-ils-radioactifs"], ["Nobel Prize: Marie Curie", "https://www.nobelprize.org/prizes/physics/1903/marie-curie/facts"], ["Nobel Prize: questions about Marie Curie", "https://nobelprize.org/prizes/physics/1903/marie-curie/questions-and-answers"], ["Science Museum, London: Marie Curie and radium", "https://blog.sciencemuseum.org.uk/marie-curie-radium"], ["US EPA: radium", "https://epa.gov/radiation/radionuclide-basics-radium"], ["US EPA: natural radioactivity in food", "https://epa.gov/radtown/natural-radioactivity-food"], ["Health Physics Society: are our bodies radioactive?", "https://hps.org/ate_faq/faqradbods/"], ["National Library of France: how the notebooks are protected (in French)", "https://www.bnf.fr/fr/un-heritage-qui-rayonne-les-carnets-de-marie-curie"]] },

{ id: "einstein-and-your-map", cut: "b-rider.webp", n: 13, topic: "atoms", pic: "still-13.webp",
  title: "Without Einstein, your dinner would get lost",
  dek: "The clocks in GPS satellites run fast. If nobody corrected them, maps would drift by kilometers a day.",
  facts: [["38 millionths", "of a second gained each day"], ["20,000 km", "up, where the satellites fly"], ["11 km", "of error a day, if ignored"]],
  body: [
    "Your phone knows where it is by listening to satellites. Each one carries a very exact clock, and the phone works out its position by comparing the times they send.",
    "There is a catch. Up there, time runs faster. Einstein worked out why more than a hundred years ago: gravity slows time down, and gravity is weaker 20,000 kilometers up. The satellites' speed slows their clocks a little, but gravity wins.",
    "The difference is 38 millionths of a second a day. That sounds like nothing. But the signals travel at the speed of light, which covers about 11 kilometers in that time.",
    "So if nobody corrected the clocks, your map could be wrong by that much after a single day, and your lunch could end up in a different city. When it arrives, thank your rider, and thank Einstein."
  ],
  src: [["Ohio State University: GPS and relativity (PDF)", "https://www.astronomy.ohio-state.edu/thompson.1847/1144/gps.pdf"]],
  calc: "The 11 km is our own arithmetic: 38 millionths of a second times the speed of light." },

{ id: "sharing-a-last-breath", cut: "b-hand.webp", special: "Special", topic: "atoms", pic: "still-0.webp",
  title: "Are you breathing someone's last breath?",
  dek: "Every breath you take probably holds a molecule from one breath taken in 1896.",
  facts: [["1 liter", "in one deep breath"], ["25 × 10²¹", "molecules in it"], ["1 or more", "in your next breath, on average"]],
  body: [
    "On December 30, 1896, in Manila, the writer and national hero Jose Rizal breathed out for the last time.",
    "One deep breath is about a liter of air. It holds roughly 25 followed by twenty-one zeros of molecules. The wind carried those over the city, and then around the world.",
    "After more than a century they are mixed in everywhere. There are so many of them that, on average, at least one is in the next breath you take, wherever you are.",
    "The same arithmetic works for anyone who lived long enough ago. The number is an average for well-mixed air, so it is a way of picturing how small molecules are, and how many there are."
  ],
  src: [["BBC Science Focus: are we breathing Caesar's last breath?", "https://www.sciencefocus.com/planet-earth/are-we-really-breathing-caesars-last-breath/"], ["Philippine Daily Inquirer: December 30, 1896", "https://usa.inquirer.net/186502/dec-30-1896-dr-jose-rizal-executed-in-bagumbayan"]],
  calc: "We applied the well-known estimate for Caesar's last breath to a later one." }
];

