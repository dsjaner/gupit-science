title: How do scientists know how sea level changed in the past? We read it from the seafloor
seo: How Scientists Know Past Sea Level: Reading the Seafloor
date: 2026-12-30
summary: A seafloor survey around Pag-asa Island, explained with the speed, slope and graphs you learned in school. Sonar, tides and 20,000 years of sea level.
pic: b-star.webp
share: share-sea-level-article.jpg

This research sounds complicated. It has sonar, coral reefs and 20,000 years of history in it. But the ideas that hold it together are ones you already met in school: speed, slope and a graph with time at the bottom.

Here is the whole thing in one line. We measured the shape of the seafloor, and that shape told us how the sea rose ([Janer et al 2023](https://doi.org/10.56899/152.01.22)).

## A normal survey day

When we were surveying around Pag-asa, a small island about 500 kilometers from mainland Palawan, the main equipment we needed was a single-beam sonar. You might picture a big research ship. Ours was a rubber boat, with the sonar fixed to a metal pole on its side, about 30 centimeters under the water ([Janer et al 2023](https://doi.org/10.56899/152.01.22)).

The sonar pings a sound signal straight down, again and again, as the boat moves. Each ping gives one number: how deep the seafloor is right below you. One number says very little. Thousands of them, side by side, start to look like a landscape.

![A sonar screen in a yellow case on a boat, recording while the sea moves behind it. The screen shows a map of Pag-asa Island and the echoes from the seafloor](blog-sonar-screen-pag-asa.webp)
The sonar while it is recording. The top half of the screen is a map of the island and the points we marked. The bottom half is the sound coming back.

**The science: echoes.** The ping goes down, hits the seafloor and comes back. Sound travels at about 1,500 meters per second in seawater ([Discovery of Sound in the Sea, mapping the seafloor](https://dosits.org/people-and-sound/examine-the-earth/map-the-sea-floor/)). If the echo takes 0.1 second to return, the sound traveled 150 meters. That is down and back, so the seafloor is 75 meters below. [Learn about waves and sound](https://gupitscience.com/physics/waves-light-and-sound/)

![A boat sends a ping down 75 meters to the seafloor in 0.05 second, and the echo comes back up 75 meters in another 0.05 second](blog-sonar-echo-depth.webp)
Down and back is two trips, so we divide by 2. Image made by Claude (AI).

A single beam only sees what is directly under the boat, so where the boat goes matters a lot. We would go in zigzag patterns, forming a grid, to really cover a certain portion of the seafloor continuously. We ran 25 lines going out from the island, 300 meters apart, then a few more lines cutting across them ([Janer et al 2023](https://doi.org/10.56899/152.01.22)). Where two lines cross, the depths should agree. If they don’t, something is wrong and you need to find out what.

Then, at the end of it, we would back up the data. It’s the least exciting part of the day, but you can’t easily go back to an island that far just because a file is gone.

## Back in the lab

Once we got to the lab, all that time on the water would turn into something very plain: an XYZ file. It is a long list with three columns, which are latitude, longitude and depth. The first two say where the boat was. The third says how deep it was there.

**The science: coordinates.** It is the same X and Y you plot in class. On a map, longitude is your X, because it goes left and right, and latitude is your Y, because it goes up and down ([NOAA, latitude](https://oceanservice.noaa.gov/facts/latitude.html); [NOAA, longitude](https://oceanservice.noaa.gov/facts/longitude.html)). Then add depth as Z. X, Y and Z are three numbers, so now you have three dimensions. That is all an XYZ file is.

![Left, a point on graph paper with X and Y axes. Right, a boat at sea where longitude is X, latitude is Y and depth is Z. Below, three example rows of an XYZ file](blog-xyz-latitude-longitude-depth.webp)
Same graph paper, plus depth. The numbers in the table are an example, not our data. Image made by Claude (AI).

But we can’t map those numbers yet, because the sea was moving up and down while we were measuring. The same spot can give you one depth in the morning and another in the afternoon, even if the seafloor did not move at all. So we apply a tidal correction. We note what time each measurement was collected, check how high the tide was at that time, and take that part out.

![Low tide on the shore of Pag-asa Island. One person walks beside a shallow channel, next to a part of the reef flat that is out of the water](blog-low-tide-pag-asa.webp)
Low tide at Pag-asa Island. Part of the reef flat is out of the water.

**The science: tides.** The sea surface rises and falls during the day ([NOAA, tides](https://tidesandcurrents.noaa.gov/faq.html)), so the same spot looks deeper at high tide. At Pag-asa the tidal range measured in 2017 was 0.86 meters ([Janer et al 2023](https://doi.org/10.56899/152.01.22)). Say the seafloor is flat and really 10 meters deep. At high tide the sonar reads 10.43 meters, and at low tide it reads 9.57. Skip the correction and your map shows a step that isn’t there. Take the tide out, and it is flat again. [Learn why tides happen](https://gupitscience.com/astronomy/moon-phases-eclipses-and-tides/)

![A boat at high tide and at low tide over the same flat seafloor. Without tidal correction the map shows a false step. With tidal correction the seafloor is flat at 10 meters](blog-tidal-correction.webp)
The boat goes up and down with the tide. The seafloor doesn’t. The tide is drawn bigger than it is, so you can see it. Image made by Claude (AI).

After we correct the tides, we generate the bathymetry data by mapping. We plot all the points, and the computer fills in the gaps between our lines. For the deeper areas, we used a more detailed map from NAMRIA, the country’s mapping agency ([Janer et al 2023](https://doi.org/10.56899/152.01.22)). This is the part where a list of numbers becomes a place, with flat areas, slopes and cliffs that nobody can see from the boat.

**The science: bathymetry.** Bathymetry is a map of the shape of the seafloor, like a map of hills and valleys on land, only underwater ([NOAA, bathymetry](https://oceanexplorer.noaa.gov/ocean-fact/bathymetry/)). [Learn about the ocean floor](https://gupitscience.com/oceanography/how-scientists-map-the-seafloor-with-sonar/)

## What the map showed

The seafloor around Pag-asa goes down like a staircase. There are four steps, at 7 to 10, 36 to 45, 82 to 90 and 115 to 120 meters deep ([Janer et al 2023](https://doi.org/10.56899/152.01.22)). The top step is today’s reef. The deeper ones are old reefs that the rising sea left behind.

Coral reefs grow close to the sea surface, so an old reef tells you roughly where the sea used to be. During the last ice age, around 19,000 to 22,000 years ago, the sea was about 120 meters lower than today ([Liu et al 2004](https://doi.org/10.1016/j.margeo.2004.06.009)). When the ice melted, the sea rose in fast bursts with pauses in between ([Liu et al 2004](https://doi.org/10.1016/j.margeo.2004.06.009)). The reefs settled during the pauses and were left behind in the bursts ([Janer et al 2023](https://doi.org/10.56899/152.01.22); [Blanchon and Shaw 1995](https://researchhub.com/paper/7754533/reef-drowning-during-the-last-deglaciation-evidence-for-catastrophic-sea-level-rise-and-ice-sheet-collapse)).

The deeper steps are lower than sea level history says they should be. Our explanation is that the ground itself has been sinking: about 1.2 millimeters a year between 15,000 and 12,000 years ago, then about 0.3 millimeters a year ([Janer et al 2023](https://doi.org/10.56899/152.01.22)).

**The science: rates.** A rate is how much something changes in a given time ([OpenStax, rates of change](https://openstax.org/books/algebra-1/pages/4-8-2-average-rate-of-change-and-slope)). A third of a millimeter a year sounds like nothing. But 0.3 millimeters times 4,200 years is about 1.3 meters. The highest point we measured on Pag-asa Island is only 2.6 meters above sea level ([Janer et al 2023](https://doi.org/10.56899/152.01.22)). [Learn about ratios and rates](https://gupitscience.com/math/ratios-rates-and-percent/)

## It’s really just speed

Now for the part I want you to notice. We had the depths of those stair-like shapes. We compared them with sea level records from other studies, which already had ages ([Liu et al 2004](https://doi.org/10.1016/j.margeo.2004.06.009)). So now we had depth and time.

Depth over time. If you think about it, that’s like speed. A car’s speed is how far it went, divided by how long it took ([OpenStax, speed](https://openstax.org/books/physics/pages/2-2-speed-and-velocity)). The speed of the sea is how high it rose, divided by how long it took.

**Let’s do it once.** The sea rose about 120 meters between roughly 19,000 and 7,000 years ago ([Liu et al 2004](https://doi.org/10.1016/j.margeo.2004.06.009)). That is 120,000 millimeters in 12,000 years, or about 10 millimeters a year.

And once you have speed, you have a few other things from math class for free:

| What you learned in school | What it means here | Lesson
| Speed | How many millimeters the sea rose each year | [Speed and velocity](https://gupitscience.com/physics/speed-velocity-and-acceleration/)
| Slope | Put time at the bottom of a graph and sea level on the side. The steepness of the line is that speed ([OpenStax, slope](https://openstax.org/books/elementary-algebra/pages/4-4-understand-slope-of-a-line)). | [Slope](https://gupitscience.com/math/linear-equations-and-slope/)
| Average | 10 millimeters a year is the slope from the start to the end. It hides everything in between. | [Averages](https://gupitscience.com/math/averages-and-probability/)
| First derivative | The slope at one moment, not over the whole trip ([OpenStax, derivative](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative)) | [Rate of change](https://gupitscience.com/math/limits-and-rate-of-change/)

The last two are where it gets interesting. The average is 10 millimeters a year, but the sea did not rise at one steady speed. In the fastest burst, one study puts it at about 80 millimeters a year ([Liu et al 2004](https://doi.org/10.1016/j.margeo.2004.06.009)). Another study, using reefs in Barbados, puts the same burst at 24 ([Fairbanks 1990](https://doi.org/10.1029/PA005i006p00937)). During the pauses, it was close to zero.

That is what the staircase is. Where the line on the graph goes almost flat, the sea paused, and the reef had time to grow wide. That made a step. Where the line shoots up, the sea rose too fast for the reef. That made the drop between two steps.

Here is the part I find really interesting. The first picture is a graph, with time at the bottom. The second is an actual place, the seafloor beside the island. They are two different things, but the graph mimics the shape of the seafloor. Follow the dotted lines from 1 to 4: every time the graph goes flat, there is a flat step under the water.

![An XY graph of sea level over the last 20,000 years, and under it a drawing of an island with palm trees and the seafloor going down in four steps. Each flat part of the graph lines up with a flat step on the seafloor](blog-sea-level-graph-and-seafloor.webp)
Simplified drawing. The depths of the steps are from our paper, and their widths are not to scale. The sea level line follows [Liu et al 2004](https://doi.org/10.1016/j.margeo.2004.06.009), the record used in the paper. The deeper steps sit lower than the pauses because the ground has been sinking. Image made by Claude (AI).

So when you look at the seafloor around Pag-asa, you are looking at a graph of the sea’s speed, built by corals. If you can find the slope of a line, you can follow this research.

## If you want to do this too

It’s really fun to do. It sounds like there’s a lot going on, but actually, we just sit on the boat, talk and look at the screen. We do it in the morning, when the sea isn’t too wavy. The sonar does its pings, the boat follows its lines, and you watch the seafloor show up little by little.

So if you’re a student and you’re wondering if this kind of work is for you, that’s my advice: try it. It’s really fun.

## Lessons that go with this article

- [How scientists map the seafloor with sonar](https://gupitscience.com/oceanography/how-scientists-map-the-seafloor-with-sonar/)
- [Sea level: how we measure it and why it changes](https://gupitscience.com/oceanography/sea-level-rise-how-it-is-measured/)

## Sources

- Main paper: Janer and others (2023), [Development of Pag-asa Reefs, West Philippine Sea: Role of Relative Sea Level Change and Wave Exposure](https://doi.org/10.56899/152.01.22), Philippine Journal of Science 152(1), 291 to 306.
- Blanchon and Shaw (1995), [Reef drowning during the last deglaciation](https://researchhub.com/paper/7754533/reef-drowning-during-the-last-deglaciation-evidence-for-catastrophic-sea-level-rise-and-ice-sheet-collapse), Geology 23(1), 4 to 8.
- Fairbanks (1990), [The age and origin of the “Younger Dryas climate event” in Greenland ice cores](https://doi.org/10.1029/PA005i006p00937), Paleoceanography 5(6), 937 to 948.
- Liu and others (2004), [Holocene development of the Yellow River’s subaqueous delta, North Yellow Sea](https://doi.org/10.1016/j.margeo.2004.06.009), Marine Geology 209, 45 to 67.
- The basic science: NOAA on [latitude](https://oceanservice.noaa.gov/facts/latitude.html), [longitude](https://oceanservice.noaa.gov/facts/longitude.html), [tides](https://tidesandcurrents.noaa.gov/faq.html) and [bathymetry](https://oceanexplorer.noaa.gov/ocean-fact/bathymetry/). Discovery of Sound in the Sea on [mapping the seafloor](https://dosits.org/people-and-sound/examine-the-earth/map-the-sea-floor/). OpenStax textbooks on [rates](https://openstax.org/books/algebra-1/pages/4-8-2-average-rate-of-change-and-slope), [speed](https://openstax.org/books/physics/pages/2-2-speed-and-velocity), [slope](https://openstax.org/books/elementary-algebra/pages/4-4-understand-slope-of-a-line) and [the derivative](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative).
