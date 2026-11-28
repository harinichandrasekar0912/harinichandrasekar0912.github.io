(function () {
  /*
    Image structure for each finished project (AVIF with a WebP fallback; the viewer asks for the .avif sibling when the browser can decode it):
    assets/images/work/project-id/thumb-800.webp / thumb-1200.webp   overview tile (index.html, 7:5, srcset)
    assets/images/work/project-id/hero-1600.webp                     "image" below: viewer hero + first panel (7:5)
    assets/images/work/project-id/panel-02.webp ... panel-NN.webp    one image per later panel: a "board" composed of several whole
                                                                     pictures (the important ones larger), about 0.95 to 1.85 wide

    Panels: the first has only "heading" and "body" (its picture is the project image above); every later panel has
      heading, body, image, alt and ratio (width / height of the picture; the viewer sizes the frame from it, nothing is cropped).
    Pictures inside the popup are shown in colour; the overview tiles are grey (CSS).
    Overview tiles load lazily; viewer images load only when a project is opened (the hero and panel 2 are warmed when a tile is
    hovered or touched, the other panels are requested as they come near the screen).
    "meta" is an optional one-line fact strip under the summary on the first panel.
    "ritual" (optional) names a short playable piece in scripts/play/ that runs on the dark stage before the panels (skippable).
    "liveUrl" (optional) is the address of the live work: when it is filled in, the last panel ends with a link ("liveLabel") to it.
    "introLinks" (optional) is a list of { url, label } links shown on the first panel, under the fact line.
  */
  window.HariniProjectData = [
    {
      id: "project-01",
      title: "pause",
      image: "assets/images/work/project-01/hero-1600.webp",
      alt: "Render of the Buckingham Canal edge: a stone arched bridge crosses still water beside a planted two-storey framework, with two people walking along the bank.",
      summary: "Can a station slow us down? An adaptive reuse proposal for the Thiruvanmiyur MRTS station and the Buckingham Canal edge, Chennai. Students, workers and travellers move between obligations, with little reason to notice the spaces they pass through. In the midst of chaos, can you be courageous enough to be calm?",
      meta: "adaptive reuse, public realm · 2025 · revit, d5 render, photoshop · academic group project, team of 2",
      panels: [
        {
          heading: "pause",
          body: ""
        },
        {
          heading: "opening up the station",
          body: "Remove. Open. Plant. Connect. The design starts by subtracting: removing low floor plates, opening the canal-facing side and filtering western light through a jaali. Beneath the viaduct, a planted structural framework makes a shaded public route. Reuse before replacement: the existing concrete viaduct, an inserted structural framework and a planted public edge. Left, the exploded isometric; right, the framework walkway under creepers and the canal-side promenade.",
          image: "assets/images/work/project-01/panel-02.webp",
          alt: "A tall exploded isometric of the station in pale layers with an inserted red framework, beside a render of a walkway under a braced framework covered with creepers and a render of a canal-side promenade at sunset.",
          ratio: 1.284
        },
        {
          heading: "reclaiming the station's volume",
          body: "Opening the existing structure to light and public occupation. The long section runs the length of the station and viaduct; removing the low intermediate floor plates opens up a generous vertical volume inside. Below, two cross-sections: one from the road and a raised walkway across the framed building to the canal, a new relationship with the water's edge; one through the station, with more height and a more open interior.",
          image: "assets/images/work/project-01/panel-03.webp",
          alt: "A long section drawn along the station and the planted viaduct, above two cross-sections: one from a road and raised walkway across a two-storey frame to the canal, one through the station with a pitched roof over a tall central volume and staircases on both sides.",
          ratio: 1.464
        },
        {
          heading: "designing the pause",
          body: "Stillness is translated into four spatial cues rather than a single quiet room: framed views, filtered light, transparent edges and planting offer moments to notice, reorient and stay, while circulation continues around them. Inside, a public room: reclaimed volume, everyday activity and places to linger. The render shows the station interior with the opened-up volume.",
          image: "assets/images/work/project-01/panel-04.webp",
          alt: "Render of the opened-up station interior: tall concrete columns, galleries with railings, a timber floor, planters with young trees and a person sitting on a bench.",
          ratio: 1.414
        },
        {
          heading: "a different commute",
          body: "One journey, eight moments. A storyboard of a familiar commute tests how a station offering shade, views and places to sit could change the journey from a route to an experience. Above it, the plinth-level plan with its shops, food court and canal-side walkway, and the plan strip with the five render views.",
          image: "assets/images/work/project-01/panel-05.webp",
          alt: "Three long drawings stacked: the plinth-level plan along the canal edge, a plan strip with five round render views set on it, and a storyboard of eight frames following one commute.",
          ratio: 1.757
        },
        {
          heading: "public space beyond transit",
          body: "A place to gather, rest and remain. Under the viaduct, the framework turns leftover infrastructure into a usable public room with stairs and shops. The shopping complex and food court connect the residential area, the IT corridor and the canal edge. In the midst of chaos, a place to pause.",
          image: "assets/images/work/project-01/panel-06.webp",
          alt: "Render of a public space under the viaduct: a paved court dappled with shade, a stair rising on the left, shopfronts in the middle and hanging creepers overhead.",
          ratio: 1.415
        }
      ]
    },
    {
      id: "project-02",
      title: "spatial archive",
      image: "assets/images/work/project-02/hero-1600.webp",
      alt: "Home view of the Spatial Archive prototype, where drawings, photographs, notes and two 3D models (sample apartment material) float in a dark three-dimensional field, tied together by thin threads.",
      summary: "What if where something sits could say what it means? Spatial Archive is a three-dimensional research archive, built as a working web prototype. Research for one project ends up spread across folders, and folders cannot show how the pieces relate. Here, images, notes, drawings and 3D models sit in one navigable field, and the position of each item carries part of its meaning. The apartment material shown is sample content.",
      meta: "interaction design, web prototype · 2026 · hand sketches, javascript, three.js · individual project",
      ritual: "where-it-sits",
      /* the address of the live archive goes here once it is online; the link stays hidden while this is empty (label: DRAFT copy) */
      liveUrl: "https://harini.xyz/spatial-archive/",
      liveLabel: "open the live archive ↗",
      introLinks: [
        { url: "https://harini.xyz/spatial-archive/", label: "try the prototype at harini.xyz/spatial-archive ↗" },
        { url: "https://github.com/harinichandrasekar0912/spatial-archive", label: "see the code on github ↗" }
      ],
      panels: [
        {
          heading: "spatial archive",
          body: ""
        },
        {
          heading: "from folders to space",
          body: "It began with four ways of keeping research: loose clutter, a folder tree, a 2D board and a 3D workspace. Folders hide how things relate, and a board keeps everything on one plane. Ten studies tested grids, frames, points and floors. Study 7, a field of dots over a floor, was developed further: the dots give position without enclosing anything, and the floor gives items somewhere to stand.",
          image: "assets/images/work/project-02/panel-02.webp",
          alt: "Hand-drawn sheet with four ways of keeping research across the top, from loose clutter to a three-dimensional workspace, and ten spatial studies below, with the workspace and Study 7 outlined in red.",
          ratio: 1.302
        },
        {
          heading: "the chosen field",
          body: "Study 7, the dotted matrix and floor, was built as the landing field: white points on black, glowing faintly where the pointer rests. The landing page behaviour is sketched in five stages, from an empty screen to the starting field: empty, dots appear, field forms, gentle sway, inviting.",
          image: "assets/images/work/project-02/panel-03.webp",
          alt: "Study 7, a hand-drawn dotted matrix and floor outlined in red, beside the built landing page, a near-black screen with a field of white points and the words \"start with an idea\", above a hand-drawn strip of five landing page stages.",
          ratio: 1.420
        },
        {
          heading: "placing, grouping, connecting",
          body: "Three actions organise the material: place an item, move related items together to form a group, and tie a thread to make a link explicit. The sketch shows the three steps. Below, in the built workspace, items placed close together form a group, and a thread is a manual link between two items. The content shown is sample material.",
          image: "assets/images/work/project-02/panel-04.webp",
          alt: "A hand-drawn sequence in three steps: place the assets in the workspace, move them closer to form groups, then connect them with threads. Below, two screens of the built workspace show a group of items and a thread between items (sample material).",
          ratio: 1.049
        },
        {
          heading: "workspace behaviour and depth layers",
          body: "In the first build the workspace had depth but behaved like a flat board. Items now sit on layers and can be pushed back or brought forward. Assets enter the archive, form groups and connect across them. A 2D workspace works only along X and Y, a 3D workspace also along Z, depth. The same view, before and after an item is pushed back one layer (sample material).",
          image: "assets/images/work/project-02/panel-05.webp",
          alt: "Two hand drawings of the workspace: asset types entering a three-dimensional workspace, and three groups of items tied by red threads above a row from product to connections. To the right, a hand drawing of a flat 2D workspace beside a 3D one, and two screenshots of the same view before and after an item is pushed back one layer (sample material).",
          ratio: 1.246
        },
        {
          heading: "user flow and camera model",
          body: "From opening the site to a project workspace: open site, landing, enter the archive, projects page, select or create a project, then the project workspace. The camera model: pan looks left or right, tilt looks up or down, forward zoom moves into the archive, and recentre returns to the centre before a transition.",
          image: "assets/images/work/project-02/panel-06.webp",
          alt: "A hand-drawn row of six screens, from opening the site through the landing field and the projects page to a project workspace, above a hand-drawn diagram of the camera: three steps of recentring and zooming in, a key to pan, tilt, zoom and recentre, and a camera inside a field of dots.",
          ratio: 0.981
        },
        {
          heading: "drawn first, then built",
          body: "Transitions were planned as storyboards before they were coded. An abrupt switch between screens would break the sense of moving through one space. When a project opens, the selected card breaks into particles, a floor forms and the material settles into place. Search follows the same logic: the camera travels to the result instead of jumping to it.",
          image: "assets/images/work/project-02/panel-07.webp",
          alt: "Hand-drawn storyboard of twelve frames showing a project card breaking into dots, a floor appearing and the material settling into the workspace.",
          ratio: 1.334
        },
        {
          heading: "landing to projects",
          body: "Interface elements emerge from the navigated space: the landing page recentres and zooms, panels emerge and expand, and the projects resolve. Below, two frames of the built transition: recentre, then the projects resolve. The project names shown are sample material.",
          image: "assets/images/work/project-02/panel-08.webp",
          alt: "A hand-drawn strip of six frames moving from the dotted landing field to a grid of project tiles, above two screens of the built transition: the landing field recentring, then a grid of project tiles resolving (sample project names).",
          ratio: 1.441
        },
        {
          heading: "project entry, built",
          body: "Disintegrate, swirl, burst, floor, materialise: the selected card breaks into dust, a floor forms and the material settles into place. The frames run from the projects page to the settled workspace. The projects and images shown are sample material.",
          image: "assets/images/work/project-02/panel-09.webp",
          alt: "Five built frames of the project entry, from a card dissolving into dust and a swirl to a burst, a field of dots and a floor with footprints, beside the settled workspace with notes, drawings and models (sample material).",
          ratio: 1.783
        },
        {
          heading: "search and looking closely",
          body: "The camera travels to the matching item. Four frames: the word typed, two in flight, and the view settled on the match. Below, an image opened in the focus view, with its title, tags and notes, and a massing model turned in the focus view. Three-dimensional material can be opened, rotated and inspected on its own. The images shown are sample material.",
          image: "assets/images/work/project-02/panel-10.webp",
          alt: "Four screenshots of search, from the word \"render\" typed to the view arriving at an apartment render, above two focus views: a masterplan drawing opened large beside a panel with its title, tags and notes, and a white massing model (sample material).",
          ratio: 1.367
        },
        {
          heading: "the archive in use",
          body: "Images, PDFs, notes, drawings and 3D models share one workspace. A drawing can sit above the model it belongs to, and items open in a focus view and keep their position between sessions. It has not yet been formally tested with other people. The next step is a short think-aloud study, to see whether arranging research spatially helps people find connections. Where something sits can say what it means.",
          image: "assets/images/work/project-02/panel-11.webp",
          alt: "A flat drawing of a building massing floating above the matching white 3D massing model in the dark workspace, with a thin thread running between them (sample material).",
          ratio: 1.753
        },
        {
          heading: "the demo",
          body: "A short walkthrough of the working prototype: projects laid out in space, drawings, PDFs and 3D models brought into one workspace, items pushed and pulled through depth, and a search that flies straight to what it finds. The apartment material shown is sample content.",
          video: "assets/videos/spatial-archive/spatial-archive-demo.mp4",
          poster: "assets/videos/spatial-archive/poster.webp",
          alt: "Demo video of the Spatial Archive prototype running on a laptop.",
          ratio: 1.778
        }
      ]
    },
    {
      id: "project-03",
      title: "rainy madras",
      image: "assets/images/work/project-03/hero-1600.webp",
      alt: "A rendered view down a narrow lane in low evening sun: sunlit plaster walls, a blue drum and a wooden chair by a doorway, and wet ground with puddles and fallen leaves running back between balconied houses.",
      summary: "Can one walk show how unevenly a city is cared for? A walk from a restored lakefront into a flooded lane, Chennai, 2050. The evening after the monsoon, the lakefront promenade is dry and the drains work. Around the corner, a narrow lane is still under water, and still lived in. The invented street is filmed as one continuous walk, so the contrast between the two places is seen rather than explained.",
      meta: "environment design, cinematic lighting · 2026 · sketchup, unreal engine 5, blender · individual, personal project",
      introLinks: [{ url: "rainy-madras/", label: "watch the film at harini.xyz/rainy-madras", sameTab: true }],
      panels: [
        {
          heading: "rainy madras",
          body: ""
        },
        {
          heading: "one street, two cities",
          body: "The street is invented, a composite inspired by Ambattur, on Chennai's western edge. A maintained promenade and storm drain line the lake. Around the corner the paving stops: fourteen houses face a narrow lane that sits lower than the road, so the water the drain cannot take collects there. The profile below, with its vertical scale exaggerated eleven times, shows standing water up to 14 cm deep.",
          image: "assets/images/work/project-03/panel-02.webp",
          alt: "A rendered view along the lakeside road in evening light, above a long section from the lake up to the promenade and down into the lane, where a pale band of standing water sits above the lowest point.",
          ratio: 1.281
        },
        {
          heading: "lakefront and lane",
          body: "Public care on the lakefront, private coping in the lane. The two sections show what the city provides and what residents do instead: municipal workers sweep and clear the drains, while residents sweep, wade and lift their things onto high shelves. Both are drawn at the same scale, about 40 m apart along the same walk.",
          image: "assets/images/work/project-03/panel-03.webp",
          alt: "A two-part section diagram: the lakefront on the left with a shade tree, solar street light, bench and trench drain, and the lane on the right with a house in section, standing water, a raised plinth and a high shelf, above a table comparing what each side has.",
          ratio: 1.800
        },
        {
          heading: "planning the walk",
          body: "The brief began as ten shot stations along the lakefront road and the lane, with arrows for the viewer's movement. The final plan is one continuous walk: one take, seven stills, each drawn with its field of view. The street was modelled to scale from a dimensioned plan, so every level, puddle and doorstep follows from it. Site model, from above: lakefront, drain and lane.",
          image: "assets/images/work/project-03/panel-04.webp",
          alt: "Top: a plan of the promenade, road and footpath and the lane between fourteen lots, with a red camera path through seven numbered stations and their fields of view. Below: the earlier plan with ten shot stations, and a SketchUp model of the street seen from above.",
          ratio: 1.251
        },
        {
          heading: "building the world",
          body: "The street was blocked out in SketchUp from the plan and refined over thirteen passes with a fixed camera, so each change could be judged in the same view. Below, fourteen houses, each adapted differently: the north and south frontages are drawn with lot numbers, heights and the hero buildings. They are design intent, not construction drawings.",
          image: "assets/images/work/project-03/panel-05.webp",
          alt: "Thirteen views of the lane entry from the same camera in two rows, labelled Pass 1 to Pass 13, above two rows of colourful house elevations, the north and south frontages, each lot labelled.",
          ratio: 1.470
        },
        {
          heading: "stage by stage",
          body: "Six views of the lane, in order: SketchUp blockout, SketchUp dressed, Unreal import, Unreal clay, first materials, Unreal weathered. In Unreal Engine the work moved to surfaces: worn plaster, wet floors, patched doors.",
          image: "assets/images/work/project-03/panel-06.webp",
          alt: "Six views of the lane in a grid, read left to right and top to bottom: a dark SketchUp blockout, a dressed SketchUp view, then Unreal renders with imported SketchUp colours, grey clay, first materials and finally weathered plaster with wet floors.",
          ratio: 1.170
        },
        {
          heading: "surfaces and the drain",
          body: "Two options for the same wall: a richer Chennai colour with tactile paint, and a muted, more weathered palette. Choices such as which paint had faded, or how high the water stains reached, were compared side by side. Below, the drain before it was reworked, left, and in the final still, right.",
          image: "assets/images/work/project-03/panel-07.webp",
          alt: "A board comparing two surface palettes on the same two views, a richer Chennai colour with tactile paint on the left and a muted, more weathered palette on the right, above an earlier render of the lane drain and the finished backlit still.",
          ratio: 1.130
        },
        {
          heading: "light tells the story",
          body: "An overcast morning made the lane flat; a low evening sun gave it structure. On the lakefront the sky is open and the light is even; in the lane the sky narrows to a strip, so light arrives in pools, as the plan shows. The colour frames and value curve follow the walk: bright lakefront, dark lane, lighter at the end. The light changes with the place, not the time.",
          image: "assets/images/work/project-03/panel-08.webp",
          alt: "The lane entry under a flat overcast sky and in low evening sun, above a dark lighting plan showing each pool of light, a row of seven blurred colour frames and a line graph of average value along the walk: 38% on the lakefront, 42% at the drain, 18% in the lane and 25% at the far end.",
          ratio: 1.536
        },
        {
          heading: "locking the look",
          body: "Each round changed one idea at a time. Round 4 (top left) built on the depth version: a refined version, a warm palette and a cool palette, each across four shots. Three versions across every shot: FINAL4, FINAL6 (the middle ground) and FINAL5. The look was locked on FINAL6. Every version was checked in grey values before colour (the drain, bottom left).",
          image: "assets/images/work/project-03/panel-09.webp",
          alt: "Lighting studies: a board of sixteen small frames from Round 4, a posterised study of the backlit drain in a few flat grey values, and a tall board comparing three lighting versions, FINAL4, FINAL6 and FINAL5, across seven shots.",
          ratio: 1.510
        },
        {
          heading: "a lane that is lived in",
          body: "The lane is poorer than the lakefront but more alive, and the everyday work of coping says more than distress would: sweeping water back to the drain, wading with a bag held clear, lifting boxes to a high shelf. Planks are laid across the water as stepping stones.",
          image: "assets/images/work/project-03/panel-10.webp",
          alt: "A rendered view along a flooded lane: a yellow bicycle in the foreground, planks laid across the water as stepping stones, and washing hung across the far end.",
          ratio: 1.779
        },
        {
          heading: "to the end of the walk",
          body: "Overflow, backlit against the low sun: the lane sits lower than the road, so the water the drain cannot take collects there. Deeper in, light arrives only in pools. At home, belongings are lifted to the high shelf. Looking back, both places are in one frame: the flooded lane runs back to the bright lakefront where the walk began.",
          image: "assets/images/work/project-03/panel-11.webp",
          alt: "Four views along the walk: a backlit drain spout gushing into a leaf-strewn puddle, a view deep into the flooded lane with a yellow bicycle and planks, a small plastered room with a high shelf of steel vessels, and a view back up the lane to the bright lakefront.",
          ratio: 1.766
        },
        {
          heading: "the film",
          body: "A real-time environment I built in Unreal Engine 5, in one continuous walk from a well kept lakefront road in Chennai into a neglected, flooded lane. I wrote the story and directed the camera, the sequence and the light.",
          video: "assets/videos/rainy-madras/rainy-madras-film.mp4",
          poster: "assets/videos/rainy-madras/poster.webp",
          alt: "Rainy Madras, the film: one continuous walk from the lakefront road into the flooded lane.",
          ratio: 1.778
        }
      ]
    },
    {
      id: "project-04",
      title: "shade",
      image: "assets/images/work/project-04/hero-1600.webp",
      alt: "Model view of the courtyard façades of the office campus: bands of orange vertical fins in front of dark glass, following the floors at different heights, around a pale courtyard.",
      summary: "A façade study grown out of an IT office campus on Chennai's OMR, a group project by a team of 2 in the sixth-semester studio, 2025. Its courtyard façades used vertical fins that responded to the changing floor heights. In 2026, I returned to the project independently to test whether those fins could perform better environmentally, without losing the logic of the original design. First, I needed to understand the rule that placed them there.",
      meta: "façade study, climate-responsive design · 2025 to 2026 · revit, rhino, grasshopper, radiance, blender · individual study built on a group studio project, team of 2",
      panels: [
        {
          heading: "shade",
          body: ""
        },
        {
          heading: "the office campus",
          body: "The original studio project: an IT office campus on Chennai's OMR, a group project by a team of 2 in the sixth-semester studio. Staggered volumes are arranged around a central courtyard. With the aerial view: the raumplan sketch (more height means more importance), the massing sketch labelling the louvres, jaali and green roof, a perspective section with floor plates at different levels, and the front and right elevations.",
          image: "assets/images/work/project-04/panel-02.webp",
          alt: "Six drawings of the original studio project on one board: an aerial perspective of the stepped office campus around a courtyard, a raumplan sketch of boxes at different heights, a labelled massing sketch, a perspective section, and the front and right elevations.",
          ratio: 1.381
        },
        {
          heading: "the plinth plan and five levels",
          body: "The plinth-level plan: the ground floor, around the central courtyard. The courtyard-facing façades are the ones selected for study. Levels 1 to 5 follow in order, two down the right and three along the bottom: the floor plates change shape from level to level around the courtyard.",
          image: "assets/images/work/project-04/panel-03.webp",
          alt: "The plinth-level plan of the campus, large at top left, with the floor plans of levels 1 to 5 beside and below it, each wrapped around the courtyard.",
          ratio: 1.313
        },
        {
          heading: "the fins follow the floors",
          body: "The building steps between 3 m spaces for individual work, 6 m volumes for collaboration and 9 m shared spaces. The original fins follow the first storey of each volume, screening the occupied eye-level glazing while keeping the glass above clear for daylight. Traced against the model, the rule holds across approximately 99% of the courtyard glazing. Whether it also gave effective solar protection was still unknown.",
          image: "assets/images/work/project-04/panel-04.webp",
          alt: "View across the courtyard corner of the original building, with horizontal bands of vertical fins at different storeys and clear glass between and above them.",
          ratio: 1.502
        },
        {
          heading: "the rule behind the fins",
          body: "Each floor gets fins along its first 3 m, so there is no harsh sun at eye level; in taller spaces, light comes in high, through the clear glass. More height, more importance. The floors sit at different levels, so the fins do too. Checked against the floor slabs in the Revit model, the fin bands follow the floor plates along 99% of the courtyard glass.",
          image: "assets/images/work/project-04/panel-05.webp",
          alt: "Three section diagrams of a one-, two- and three-storey space, each with fins on the lowest 3 m, figures at eye level and sun rays stopped by the fins, above an unfolded elevation of the west and north wings showing the fins, the floor plates and the 6 m and 9 m spaces.",
          ratio: 1.557
        },
        {
          heading: "reading chennai's sun",
          body: "The façade was tested against a year of Chennai's sun, with the building set to true north. The analysis drew attention to a problem the original pattern did not reveal: low-angle morning sunlight striking the east-facing courtyard glass. The identical fins performed unevenly across the two wings, blocking roughly two-thirds of direct sun on one façade but less than half on the other. One fin, two very different results.",
          image: "assets/images/work/project-04/panel-06.webp",
          alt: "Polar sun path diagram for Chennai, with a figure-of-eight loop for each daylight hour of the year, coloured by temperature, and arcs for the solstices and the equinox.",
          ratio: 1.106
        },
        {
          heading: "same fin, different job",
          body: "Chennai is hot and humid all year, with the sun almost overhead (top left: temperature and humidity). Top right: direct beam and diffuse sky over a year, on a surface facing each direction. Below: direct sun on the glass behind the fins, with and without them, storey by storey. The same fin does a different job on each wing.",
          image: "assets/images/work/project-04/panel-07.webp",
          alt: "Across the top, charts of Chennai's monthly temperature range and humidity and a radial chart of sun on surfaces facing each direction. Below, paired bar charts for the north wing and the west wing comparing direct sun on the glass with the fins removed and with the original fins, storey by storey.",
          ratio: 1.359
        },
        {
          heading: "from data to a moving fin",
          body: "Static variations in fin depth and spacing helped only modestly: of thirty fixed options for the north wing (SSW), only the deepest and densest beat the original fins, by 5 to 15%. Rather than replace the courtyard pattern, I retained the original fin bays and explored movement as the new variable. In Grasshopper, climate inputs, geometric limits and solar-response rules informed the blade configuration and hourly angles.",
          image: "assets/images/work/project-04/panel-08.webp",
          alt: "A scatter plot of thirty fixed fin options for the north wing, direct sun on the glass against view openness, with a dashed line for the original fins, above the long Grasshopper definition that takes the façade model and the measured sun and ends in blade geometry, angles and exports.",
          ratio: 1.053
        },
        {
          heading: "six-metre zones, five states",
          body: "The original fin rhythm is retained and grouped into independently controlled six-metre zones: north wing (SSW) above, west wing (ESE) below. One zone, 60 degrees either side of open: closed against low sun from one side, partial block, open and parked, partial block, closed from the other side. The façade did not need a new visual language. It needed a new way to react to the sun.",
          image: "assets/images/work/project-04/panel-09.webp",
          alt: "Two elevation diagrams, north wing above and west wing below, with the original fin bays hatched and one six-metre control zone boxed, over a row of five renders of one zone from closed at one side through open to closed at the other, labelled with their angles.",
          ratio: 1.450
        },
        {
          heading: "the fin, resolved",
          body: "The original fin zones are preserved, each six-metre zone turning its blades together on one actuator, with a fail-safe open position. Above: one zone exploded along the façade normal (curtain wall, slab-edge brackets, tie-bar, actuator, blades), and a close view of the linked blades. Below: the exploded axonometric, and the same blades through 21 April. Preliminary design development, not for fabrication.",
          image: "assets/images/work/project-04/panel-10.webp",
          alt: "An exploded view of one control zone and a close render of the linked blades on pivot shafts, above an exploded axonometric line drawing with numbered labels and six frames of the same blades through 21 April.",
          ratio: 1.663
        },
        {
          heading: "the same light, before and after",
          body: "The west wing (ESE) at 09:00 on 21 March, with the real shadows of the blades, and the blade rhythm and depth on the north wing (SSW) at 15:30 on 21 March. In each pair the original fixed fins are on the left and the same fins made kinetic are on the right.",
          image: "assets/images/work/project-04/panel-11.webp",
          alt: "Two before and after render pairs of the courtyard façade, the original fixed fins on the left and the kinetic blades on the right: the west wing in morning sun above, and a close view of the north wing below.",
          ratio: 1.494
        },
        {
          heading: "the view inside, and the numbers",
          body: "View from an upper office floor, 14:00 on 21 December: original fins left, kinetic blades right. Behind the fin bays, direct sun is 24% less (north wing) and 35% less (west wing); total solar 3% and 17% less; daylight (sDA300) 46% and 47%. Solar and daylight simulations only: a simulated design improvement, not a verified operational-energy saving. The fins still follow the floors; their angles now follow the sun.",
          image: "assets/images/work/project-04/panel-12.webp",
          alt: "A before and after render from inside an office looking out across the courtyard, above a table of big figures for each wing: direct sun on the glass, total solar, direct-sun hours, view openness and daylight, with a footnote on the method.",
          ratio: 1.202
        }
      ]
    },
    {
      id: "project-05",
      title: "staircase",
      image: "assets/images/work/project-05/hero-1600.webp",
      alt: "Render of a semicircular stair of glass treads on one curved steel spine, sweeping up across a plain room with a window wall at dusk.",
      summary: "Can a semicircular stair work with a single supporting spine and still look light? The initial design uses glass treads supported by a curved steel spine, forming a semicircular stair with an open appearance. The study examined whether the proposed form could carry the required loads. A physical model helped establish the module arrangement; structural analysis and revisions followed.",
      meta: "structural design, design development · revit, robot structural analysis, python, blender, d5 render · individual, academic project",
      panels: [
        {
          heading: "staircase",
          body: ""
        },
        {
          heading: "first design and physical model",
          body: "Revit model of the original scheme: glass treads supported by a curved steel spine, forming a semicircular stair with an open appearance. A physical model, built by hand, helped establish the module arrangement; structural analysis and revisions followed. It is shown from above and from low down.",
          image: "assets/images/work/project-05/panel-02.webp",
          alt: "The first Revit design as a line drawing of glass treads stepping along a curved spine, beside two views of the hand-built model: from above, black rods fanning round a half circle, and from low down, clear treads on dark frames.",
          ratio: 1.541
        },
        {
          heading: "a repeated tread module",
          body: "The stair contains twenty repeated tread assemblies around a curved steel spine. Each assembly uses steel rods to support a glass tread at four points: rods, node block, bearings and glass tread, shown exploded, repeated along the spine and as a single module. The module layout was developed through physical and digital models.",
          image: "assets/images/work/project-05/panel-03.webp",
          alt: "One tread module shown exploded, with a glass tread lifted above a dark node block, steel rods and bearing discs, beside the same module assembled and the modules repeating along the dark steel spine.",
          ratio: 1.632
        },
        {
          heading: "plan, elevation and section",
          body: "The plan is half a circle, two metres from the centre. In elevation the spine forms a half circle and tapers along its length. The section is cut through one typical module, where a tread meets the spine.",
          image: "assets/images/work/project-05/panel-04.webp",
          alt: "Three drawings of the stair: the plan of the half circle with the twenty tread modules and the section marks, the elevation, and the section through one typical module.",
          ratio: 1.011
        },
        {
          heading: "tracing the load path",
          body: "The Revit geometry was transferred into Robot Structural Analysis, allowing the same model to be checked without rebuilding it. Load-path studies followed forces from the tread through the rods and spine, here for a 4.5 kN point load at the outer edge of a tread. Initial checks showed overstressed members, particularly in the slender rods supporting the glass corners.",
          image: "assets/images/work/project-05/panel-05.webp",
          alt: "Colour drawing of the load path through one tread: a 4.5 kN load at the glass edge passing through the bearings and rods into the spine plate, with numbered notes and an inset of the whole stair.",
          ratio: 1.566
        },
        {
          heading: "from model to analysis",
          body: "The workflow, step by step: every dimension in the analysis comes from the Revit model, with no geometry retyped. Below, how each module carries its tread (tension and compression), and the movement of the whole stair under a full crowd load as a colour map, not exaggerated: the largest movement is 4.1 mm, on the outer glass; the spine moves 2.6 mm, against a limit of 19.1 mm.",
          image: "assets/images/work/project-05/panel-06.webp",
          alt: "The eight-step workflow from the Revit model to a checked structure, with the model, the analytical model and the utilisation result; below it, force diagrams for one module and the whole stair, and a colour map of movement under a full crowd load.",
          ratio: 1.224
        },
        {
          heading: "revising the structure",
          body: "Several structural options were compared while retaining the semicircular form. Thickening the spine and adding supports beneath the stair were not taken forward. The revised scheme uses larger rods where needed, welded module connections and glass balustrades that contribute to stability. The glass balustrade became part of the structure. Left: tripod supports and a thin glass ribbon. Right: the structural glass, which Revit draws solid grey.",
          image: "assets/images/work/project-05/panel-07.webp",
          alt: "Three Revit views of the stair spine: rod tripods propping it from below, a thin glass ribbon, and the structural glass balustrade that was adopted, drawn solid grey.",
          ratio: 1.849
        },
        {
          heading: "first model and final design",
          body: "Same form, same loads, same scale: above, the first model with its failing members beside the final design; below, the design evolution in numbers. All 185 members that initially failed the modelled strength checks passed in the revised analysis. Members failing: 185, 1, then 0. Highest utilisation: 18.66, 1.14, then 0.62.",
          image: "assets/images/work/project-05/panel-08.webp",
          alt: "Two member utilisation plots, the first model with many failing members in red and the final design with none, above a results table; below, a table and bar chart of three design stages.",
          ratio: 1.031
        },
        {
          heading: "spine options and footfall",
          body: "Spine options compared at the same scale, then the footfall response of eight design options against the limit for a public stair. Improved, but not yet enough for a public stair. Proposed dampers have not yet been verified.",
          image: "assets/images/work/project-05/panel-09.webp",
          alt: "Seven spine cross-sections drawn to scale as bars for the base and the top, above a bar chart comparing the footfall response of eight design options with the limit for a public stair.",
          ratio: 1.160
        },
        {
          heading: "the revised stair",
          body: "The revised stair retains the original semicircular form. Under the modelled loads, it meets the strength checks and has limited deflection. Footfall vibration is still above the target for a busy public stair. Proposed dampers have not yet been verified, and the glass connections require further review. The work remains a preliminary structural study, not a certified design.",
          image: "assets/images/work/project-05/panel-10.webp",
          alt: "Render looking up at the revised stair from the floor of the room, with glass treads on rod frames along the curved steel spine and the glass balustrade above.",
          ratio: 1.421
        },
        {
          heading: "module and joint details",
          body: "Bearings, nodes and glass fixings: the tread bearing, node block and balustrade fixing in section, with the module seen from below and the node block in 3D. The glass connections require further review.",
          image: "assets/images/work/project-05/panel-11.webp",
          alt: "Three joint drawings at larger scale (tread bearing, node block and balustrade fixing), above a close view of the module from below and a 3D view of the node block.",
          ratio: 1.018
        },
        {
          heading: "under the flight",
          body: "A low view from under the flight: the dark curved spine below and the two glass balustrade ribbons above. One spine, twenty modules. The work remains a preliminary structural study, not a certified design.",
          image: "assets/images/work/project-05/panel-12.webp",
          alt: "Render of the whole stair from low on the underside: the dark curved spine below and the two glass balustrade ribbons above.",
          ratio: 1.264
        }
      ]
    },
    {
          id: "project-06",
          title: "beyond physical constraints",
          image: "assets/images/work/project-06/hero-1600.webp",
          alt: "A yellow 1920s tram marked Alexanderplatz Unter den Linden stops on a cobbled street in the 1920s Berlin Project in Second Life, with the Brandenburg Gate behind it and avatars in period clothes on the pavements.",
          summary: "If the reason for a staircase has gone, why is the staircase still there? Architecture Beyond Physical Constraints is my undergraduate dissertation for the Bachelor of Architecture at the School of Architecture and Planning, Anna University, Chennai. It asks which architectural rules persist in virtual worlds, where people can fly, teleport or pass through walls, and why. Three worlds that have run for years, the 1920s Berlin Project in Second Life, WesterosCraft in Minecraft and The Black Cat in VRChat, are read through one simple bypass test, a movement study, avatar counts, six design studies and a survey of 40 adults.",
          meta: "research, virtual environments · 2026 · documents and maps, movement study, avatar counts, design studies, survey · individual project, undergraduate dissertation",
          /* the address of the dissertation PDF goes here if it is hosted; the link stays hidden while this is empty (label: DRAFT copy) */
          liveUrl: "",
          liveLabel: "read the dissertation ↗",
          panels: [
            {
              heading: "beyond physical constraints",
              body: ""
            },
            {
              heading: "one wall, four rules",
              body: "In a building, gravity, structure and the human body decide where walls, floors and stairs go. In a virtual world a wall only stops you if the software says so, yet these worlds are still full of entrances, streets, stairs and landmarks. So, when physical constraints are reduced or removed, which architectural rules persist, and why? Below, the four groups of reading and the gap they leave, a Second Life lecture that kept seats and a podium as signals but dropped shelter, and four kinds of constraint narrowed to five reasons.",
              image: "assets/images/work/project-06/panel-02.webp",
              alt: "A drawn strip of one wall under four rules: a wall that stops a figure, a wall with no collision, a wall the figure could jump but still avoids, and a wall locked behind permission or payment. Below, a drawn map of four groups of literature around the gap, a table of lecture room features in physical life and in Second Life, and four types of constraint linked to five reasons.",
              ratio: 1.670
            },
            {
              heading: "the bypass test",
              body: "Each element, such as a gate or a stair, is put through three questions: can people get past it another way, if so do they still use it, and why is it there? It is enforced, kept and used, or kept but ignored, and its reason is recorded as platform, simulated physics, convention, design intent or use. Five kinds of evidence feed one analysis sheet, and a reason is better supported where the sources agree. Where nobody was seen going round an element, the result is inferred and provisional.",
              image: "assets/images/work/project-06/panel-03.webp",
              alt: "A drawn flow chart of the bypass test: an element is either enforced, kept and used, or kept but ignored, and then given one of five reasons. Below, a drawn chart of five kinds of evidence, from documents and maps to the survey, feeding one analysis sheet for every element.",
              ratio: 1.094
            },
            {
              heading: "1920s berlin, second life",
              body: "A 1920s city centre, loosely based on a 1923 map of Berlin Mitte, fitted onto one region 256 metres across. Visitors arrive by train and walk through narrow streets to Unter den Linden and the Brandenburg Gate. Flying is allowed on only one Relaxed Rules Day a year, and some flats are façades with doors and windows but no rooms behind, because the platform limits how much can be built. The owner puts back constraints the software removed, and the architecture is kept mainly to be read. Drawn from the project's documents, without a site visit.",
              image: "assets/images/work/project-06/panel-04.webp",
              alt: "Five drawn frames of the arrival in Berlin, from the station through a narrow street and a boulevard lined with trees to the Brandenburg Gate. Below, a diagram of the route along Unter den Linden with landmarks and thresholds, four layers of rules from the platform to the architecture, a schematic street section with a tram, and a façade whose windows open either onto a usable room or onto nothing.",
              ratio: 1.784
            },
            {
              heading: "king's landing, westeroscraft",
              body: "WesterosCraft has been recreating Westeros in Minecraft since 2011, under building standards that read like planning regulations; each of King's Landing's 5,201 houses was approved in stages by moderators. Inside its wall the city is about 1,160 by 870 metres and roughly 78% built, with all five of Lynch's elements: paths, edges, districts, nodes and landmarks. A green slope, not a door, separates the Red Keep from the city. Even a narrow lane is 8 to 10 times as wide as a player: the streets follow the look of a city, not the avatar's body.",
              image: "assets/images/work/project-06/panel-05.webp",
              alt: "A drawn map of King's Landing read as paths, edges, districts, nodes and landmarks, beside an approximate map of the walled city in black and white, built against open, classified from the public Live Map. Below, a drawn section from the bay over the Red Keep, the city and the Dragonpit hill to the city wall and the fields, not to scale.",
              ratio: 1.501
            },
            {
              heading: "where players went",
              body: "Player positions on the public Live Map were read every 10 seconds over two sessions, with anonymous labels only. Of 19,968 moves, 51% were standing still, 37% walking and only 0.9% warps. Most arrivals into King's Landing came by warp and none through a landward gate, yet 7 of 15 warp landings fell just inside one gatehouse: the gate is bypassed as a passage but kept as an address. 57% of the readings inside the walls fell within 150 m of three landmarks covering 22% of the city, where open space is kept around them. Two weekday sessions on one server, so a small sample.",
              image: "assets/images/work/project-06/panel-06.webp",
              alt: "Every recorded move on the Live Map, walking in green, faster moves in orange and warps dashed, across the whole map and inside King's Landing, beside charts of players online, the speed of each move and the share of time. Below, a bar chart of time spent near the Red Keep, the Great Sept and the Dragonpit against their share of the city's area, and two grid maps of how built up each 25 metre square is and how dark its roofs are.",
              ratio: 1.560
            },
            {
              heading: "the black cat, vrchat",
              body: "A bar in VRChat, public since 2021, with more than 130 million recorded visits. Visitors pass a vestibule and a hallway into the main room, where an upper gallery looks down on the bar, and the mirrors are the main attraction. Five counts, 10 minutes apart, found 86 of 115 positions at the bar, the mirrors and the booths, and three on the stairs. Some rooms, such as the kitchen, the balcony and the secret doors, open only to paying supporters. One visit only, so people passing through are missed.",
              image: "assets/images/work/project-06/panel-07.webp",
              alt: "A drawn diagram of the route through The Black Cat, from the vestibule and hallway to the main room, the upper lounge and the rooms locked to supporters. Below, a drawn section through the atrium where people in the upper gallery watch those at the bar, and a table of avatars counted in seven zones every ten minutes, darkest at the bar and the mirrors.",
              ratio: 1.381
            },
            {
              heading: "six studies, forty answers",
              body: "I drew six design studies for a shared space where nothing forces any element, from a raised terrace and a ring of floating platforms to a base like a house and two linked rooms. Each keeps a floor, a place to arrive, a central meeting place and a quiet area. In the survey, 40 adults imagined a hangout where everyone can fly or teleport: a gathering space (35), a quieter area (34) and a floor (33) were chosen most, and stairs (16), roofs (15) and closable doors (14) least. Respondents with design training chose a landmark more often and walls less often, though the sample is too small to tell.",
              image: "assets/images/work/project-06/panel-08.webp",
              alt: "Six drawn design studies, each as a plan and an axonometric, with symbols for arrival, gathering, quiet area, landmark and flight. Below, a survey chart of which of ten elements 40 respondents would include, from a gathering space at 88% to closable doors at 35%, and a chart comparing people with and without a design background.",
              ratio: 1.175
            },
            {
              heading: "why it is there",
              body: "The worlds' own documents explain 13 of 22 elements by design intent and 12 by convention, and only two by use. The survey points elsewhere: use for gathering and quiet areas, design intent for arrival points and paths, simulated physics for floors and convention for stairs. Four patterns appear: rules that remain useful, rules that survive as signs, rules that are added on purpose, and rules that change form or disappear. Where the platform removes a limit, people add one back, through a flying ban, a review board or a paywall.",
              image: "assets/images/work/project-06/panel-09.webp",
              alt: "A table of what the documents of the 1920s Berlin Project, WesterosCraft and The Black Cat say each element is for, above a survey chart of the main reason given for seven elements, coloured by platform, simulated physics, convention, design intent and use.",
              ratio: 0.947
            },
            {
              heading: "eight lenses",
              body: "The hypothesis is partly supported: removing physical constraints does not remove architectural rules, but more of them become choices. After Jesse Schell, the findings are set out as eight lenses: the bypass, who else is here, inner contradiction, something to cling to, the illusion of freedom, the avatar's body, who holds the key, and used or read. The drawing is a small virtual hangout designed with them; it has not been built or tested. The fieldwork was short and I classified the evidence alone, so the next step is a design test with users. Cover picture: the 1920s Berlin Project in Second Life, by Jo Yardley, CC BY-SA 3.0.",
              image: "assets/images/work/project-06/panel-10.webp",
              alt: "A drawn axonometric of a small virtual hangout: an entrance path and a ramp to a raised platform, a round central gathering space, a tall landmark tower, a quiet room with walls, an open area and a dashed line marking the option to fly between spaces.",
              ratio: 1.803
            }
          ]
        },
    {
          id: "project-07",
          title: "casa tranquilo",
          image: "assets/images/work/project-07/hero-1600.webp",
          alt: "Isometric view of Casa Tranquilo shown as a photonegative, light lines on black: a two-storey house under a hip roof with a skylight over the courtyard, a swimming pool alongside and trees around the garden walls.",
          summary: "How much of a house can a set of drawings explain? Casa Tranquilo is a house in Goa, India, designed by DADO Architecture Studio, North Goa. I made its architectural drawings as freelance work for the studio: two site plans, three floor plans, four sections, two elevations, an isometric view and an exploded axonometric view, thirteen drawings in all. DADO published the project on ArchDaily on 13 November 2026, with my drawings in the project gallery. The design of the house is the studio's; the drawings are entirely mine.",
          meta: "architectural drawings, publication · 2026 · freelance drawing set for DADO Architecture Studio, published on ArchDaily",
          liveUrl: "https://www.archdaily.com/1188078/casa-tranquilo-dado",
          liveLabel: "see it on archdaily ↗",
      introLinks: [{ url: "https://www.archdaily.com/1188078/casa-tranquilo-dado", label: "see the publication on archdaily ↗" }],
          panels: [
            {
              heading: "casa tranquilo",
              body: ""
            },
            {
              heading: "two site plans",
              body: "The house sits at the far end of a long, narrow plot, reached from the road through an entrance gate and a driveway. The first site plan shows the ground floor in its setting; the second shows the roof, with the tiled hip roof, the skylight over the courtyard and the terraces.",
              image: "assets/images/work/project-07/panel-02.webp",
              alt: "Two long site plans stacked: a narrow plot running from the road to the house at its far end, first with the ground floor plan and then with the roof plan, each with a numbered legend, north point and scale bar.",
              ratio: 1.439
            },
            {
              heading: "the ground floor",
              body: "The rooms are arranged around a central courtyard, with the patio and swimming pool on the south side. The legend numbers seventeen spaces, from the foyer, living and TV room and bar to the kitchen, staff room and gardens. The section lines are marked around the edge of the plan.",
              image: "assets/images/work/project-07/panel-03.webp",
              alt: "Ground floor plan of the house with cut walls in black, furniture and planting in grey, a courtyard in the middle and a pale blue swimming pool to the south, with a numbered legend and scale bar below.",
              ratio: 1.280
            },
            {
              heading: "first floor and roof",
              body: "Upstairs, three bedrooms, terraces and a balcony sit around the courtyard. Above them, the tiled hip roof has a skylight over the courtyard. The exploded axonometric view lifts the house apart into its three layers: the roof, the first floor, and the ground floor with the garden.",
              image: "assets/images/work/project-07/panel-04.webp",
              alt: "The roof plan above the first floor plan on the left, beside a tall exploded axonometric view on the right in which the hip roof with its skylight, the first floor and the ground floor with the garden and pool float one above another.",
              ratio: 1.449
            },
            {
              heading: "four sections",
              body: "On the left, the two longitudinal sections, AA' and BB', run the length of the house through the bedrooms, staff quarters and living and TV room. On the right, the cross sections CC' and DD' cut through the master bedroom, the courtyard garden and the deck over the swimming pool. Figures and trees give the scale.",
              image: "assets/images/work/project-07/panel-05.webp",
              alt: "Four sections in a grid: two long sections through the two-storey house on the left, two shorter cross sections on the right stepping down to the swimming pool, each with cut slabs in black, small figures, pale trees and a numbered legend.",
              ratio: 1.790
            },
            {
              heading: "north and south elevations",
              body: "The north and south faces of the house, two storeys under the hip roof, with trees drawn in pale grey in front. The design is by DADO Architecture Studio; the drawing set is mine, published with the project on ArchDaily.",
              image: "assets/images/work/project-07/panel-06.webp",
              alt: "The north elevation above the south elevation, both drawn as fine grey lines: a two-storey house with a low hip roof, large openings and pale trees in front, with level markers and a scale bar.",
              ratio: 1.204
            }
          ]
        },
    {
      id: "project-08",
      title: "reweaving ambattur",
      image: "assets/images/work/project-08/hero-1600.webp",
      alt: "Render of the elevated plaza's lake viewing terrace at sunset: people at a railing looking over Ambattur Lake, a curved bench and trees in silhouette against an orange sky.",
      summary: "Can a suburb built for industry become a fifteen minute neighbourhood? Reweaving Ambattur is an urban design study of Ambattur and Athipet, a former industrial suburb on Ambattur Lake in north west Chennai, made by a group in the ninth semester studio. The neighbourhood already holds most of what daily life needs, but its amenities sit in the wrong places and its streets and lake edge are hard to walk. My part, worked out with one teammate, was four of the group's proposals: incubation blocks, people first streets, an urban park and an elevated plaza on the lake. The study is being written up as a research paper with one co-author for the NASA India Research Conference.",
      meta: "urban design, research paper · 2026 · site survey, mapping, revit · academic group project",
      panels: [
        {
          heading: "reweaving ambattur",
          body: ""
        },
        {
          heading: "an industrial suburb on its lake",
          body: "Ambattur grew around one of the largest industrial estates in South India, and its roads, bus routes and housing were laid out to serve industry. Ambattur Lake shrank from 692.83 acres in 1972 to 429.14 acres in 2016, nearly 40% lost to building around it. The group mapped land use, streets, transit, amenities, public life, safety and water, and layered every issue on one problem map (right). Ambattur is a latent fifteen minute neighbourhood: the ingredients exist, but they do not work together.",
          image: "assets/images/work/project-08/panel-02.webp",
          alt: "A satellite map of west Chennai with Ambattur Lake and the industrial estate, above four maps of the lake in 1972, 1991, 2005 and 2016 as it shrinks; beside them, the problem map with the site boundary in red, pedestrian conflict zones in blue, open drains in brown and a long legend.",
          ratio: 1.579
        },
        {
          heading: "my part: four proposals",
          body: "Within the group's plan, my teammate and I took four proposals: incubation blocks, people first streets, an urban park and an elevated plaza on the lake. Each began as a principle sketch. Amenities placed within a fifteen minute walk of home; footpaths widened and protected, traffic slowed and junctions made safe; a green core on the lake that holds monsoon water; and a public deck over parking that links the lake and the city.",
          image: "assets/images/work/project-08/panel-03.webp",
          alt: "Four line sketches with short texts: a mounded park draining to a pond with a raised walk, a public deck over ground parking with a tree rising through it and a bridge, a street grid with vacant plots turned into blocks with walking circles, and a truck street turned into a tree-lined street and junction network.",
          ratio: 1.218
        },
        {
          heading: "incubation blocks",
          body: "A fifteen minute walk is not the same distance for everyone: 1.2 km for an adult, 800 m for an older person. Measured at an older person's pace, more than half of older people had no daily need within fifteen minutes, and the map shades every home by the essentials it cannot reach. Seven small blocks sit on reserved parks and public land inside the housing clusters, each a park with rooms: some reserved for the cluster's measured needs, the rest flexible and run by residents, after Bogotá's care blocks. Below, the routes of an older woman, an older man and a parent with a pram, before and after.",
          image: "assets/images/work/project-08/panel-04.webp",
          alt: "A chart of the distance walked in fifteen minutes by an adult, a child, an older person and a wheelchair user, with the share lacking a daily need today and with the proposals; an isometric map with homes shaded brown by the essentials out of reach; a plan of the block sites with catchment circles joined by dotted lines; and three small maps comparing long existing routes with short proposed ones.",
          ratio: 1.390
        },
        {
          heading: "people first streets",
          body: "Streets in Ambattur are connected for vehicles but poor for walking: of four main roads studied, only one has a footpath, and heavy vehicles share space with people. All 56.8 km of streets were sorted into ten types by movement, place and measured width. At the meeting of the Chennai Tiruvallur High Road and Vanagaram Road, twelve conflict points between walkers and vehicles are reduced to one with a four stage signal.",
          image: "assets/images/work/project-08/panel-05.webp",
          alt: "An isometric street network with heavy vehicle routes and circular sketches of people walking beside trucks and buses, next to a plan of every street coloured by type; below, a diagram of the main junction today with twelve conflict points and the proposed signal in four stages.",
          ratio: 1.025
        },
        {
          heading: "street by street, within the right of way",
          body: "Each street type has a section and an isometric, today and proposed, checked against Indian footpath guidance and Chennai's policy for walking and cycling. Every new section fits the existing right of way, so no land is acquired: footpaths, cycle tracks and tree verges replace the earth shoulders where trucks park. Works are phased, from paint, a levelled slab and a hump within 18 months to a flush shared street in three to five years, shown on a 6 m residential street.",
          image: "assets/images/work/project-08/panel-06.webp",
          alt: "Three rows for the Chennai Tiruvallur High Road and two stretches of Vanagaram Road, each with an isometric and a section today and a section and an isometric proposed, with dimensions; below, three isometrics of a 6 m residential street: today, a quick tactical phase and the permanent shared street.",
          ratio: 0.969
        },
        {
          heading: "the urban park",
          body: "A forest park of 8.8 ha on the lake edge turns flood prone low ground into a sponge: a retention pond, a detention lawn and four rainwater tanks hold about 10,900 cubic metres. Gardens for play, older people and co-working meet on the lawn, where all three age groups cross paths. A flea market and parking form a buffer between the park and the industrial estate, and give the waterfront vendors a proper place.",
          image: "assets/images/work/project-08/panel-07.webp",
          alt: "The master plan of the park with its pond, open air theatre, lawns, food court, a U shaped block around the flea market and the parking, with key figures; a row of four diagrams on the level difference, water flow, the buffer to industry and age groups; and an aerial isometric of the whole park.",
          ratio: 1.006
        },
        {
          heading: "inside the park",
          body: "A 500 m raised timber walk winds through the park at 1.5 m above the lawns, passing 54 retained trees and easing down to the main walks at six junctions. Below, the boardwalk over the retention pond, the open air theatre, a shaded seating court and the covered flea market.",
          image: "assets/images/work/project-08/panel-08.webp",
          alt: "A render of the raised timber walk on posts winding through trees, with notes on its route, deck, height and junctions; below, four renders: a boardwalk and round deck over a pond, an open air theatre seen from above, stone seats under a timber pergola, and a covered market arcade.",
          ratio: 1.454
        },
        {
          heading: "the elevated plaza",
          body: "Ambattur has no civic place on its lake, and cars park on its streets. The plaza is a public deck at +9.00 m over two levels of parking with 264 spaces, holding a library, a work garden, an amphitheatre, a lake viewing terrace, a play garden and a market terrace. A woven timber canopy and a lattice funnel with a tree rising through it mark the centre, and a bridge reaches the waterfront promenade.",
          image: "assets/images/work/project-08/panel-09.webp",
          alt: "The plaza plan with a circular canopy at its centre and gardens around it, beside an east to west and a north to south section through the deck, parking and the buildings behind, and two renders: a tree inside a lattice funnel, and seating under a woven timber canopy.",
          ratio: 1.815
        },
        {
          heading: "the rest of the group's plan",
          body: "The other proposals in the group's plan were developed by other members of the group: active street edges, modular bus stops and last mile links, reused open land, a gradual transition for industrial land, and a reclaimed waterfront with a footbridge across the lake road. Together with the park and the plaza they form one public edge along the lake. Modelled on the same measure, older people without a daily need within fifteen minutes fall from 53% to 6%, and children from 35% to 1%. These gains are modelled, not measured: many proposals depend on agency consent and changes of use, and a fuller test needs residents' participation and monitoring.",
          image: "assets/images/work/project-08/panel-10.webp",
          alt: "The master plan of all sites as an exploded isometric, the street network above a massing model of the neighbourhood with the sites labelled; beside it, a sketch of a covered footbridge over the lake road, an exploded modular bus stop with labelled parts, and an aerial render of a landscaped court with a ribbed timber canopy beside industrial sheds.",
          ratio: 1.515
        }
      ]
    },
    {
      id: "archive-hackathon",
      title: "cmda hackathon",
      image: "assets/images/archive/hackathon/hero-1600.webp",
      alt: "Coloured masterplan of a park beside the beach: tree groves, lawns, sports courts, a food court and a central fountain inside a square site, with the sand and the sea filling the right side.",
      summary: "What should a park by the sea give to the people who already gather there? A recreational park designed with one teammate for the CMDA hackathon 2023, on East Coast Road in Palavakkam, a coastal suburb of Chennai known for its beach and its long standing fishing community. The area has easy pedestrian access and a living culture of informal street vending and public gathering. Inspired by that coastal identity, the park is laid out around a central gathering space that radiates outward like ripples in water.",
      meta: "landscape design, public space · 2023 · revit, photoshop · hackathon entry, team of 2",
      panels: [
        {
          heading: "cmda hackathon",
          body: ""
        },
        {
          heading: "a park like ripples",
          body: "A musical fountain with seating sits at the centre, with tree groves, lawn seating, a children's play area and an open air theatre around it. Sport keeps to the inland edge, a food court takes the corner nearest the beach, and a club house, a library, a yoga and open gym court and a second open air theatre fill the rest. Below, the long drawing from the sheet, with a woven lattice canopy and small pavilions along the park's edge.",
          image: "assets/images/archive/hackathon/panel-02.webp",
          alt: "The coloured masterplan of the park with the beach and the sea to the right, above a long drawing of the park's edge: a boundary wall, a woven lattice canopy dipping down to the ground, small pavilions with benches, and rows of bare trees behind.",
          ratio: 1.077
        },
        {
          heading: "the plan in line",
          body: "The same masterplan as a line drawing, before colour: the paths, courts, seating, play equipment and the stepped edges of the fountain, set among the surrounding streets.",
          image: "assets/images/archive/hackathon/panel-03.webp",
          alt: "Black and white line drawing of the park masterplan within its street blocks: a square site with a food court of tables in one corner, sports courts along one side, a stepped fountain at the centre, a play area, lawns with hexagonal seating, a library and two theatres.",
          ratio: 1.018
        }
      ]
    },
    {
      id: "archive-apartment",
      title: "apartment design",
      image: "assets/images/archive/apartment/hero-1600.webp",
      alt: "Render of a five storey apartment complex in pale stone: stacked blocks with deep balconies on slender columns, a planted court under the raised floors, a stone boundary wall and a lawn in front.",
      summary: "How do you make homes that stay interesting long after move in? A housing complex for the high income group on a site of roughly three acres on Mount Poonamallee Road in Porur, Chennai, made in the fifth semester architecture studio. Two blocks of homes sit deep in the site on either side of an axis set by two old trees, joined above by a bridge volume, with shared courts and breakout terraces at the heart and a compact office on the street.",
      meta: "housing, architectural design · 2024 · revit · individual project",
      panels: [
        {
          heading: "apartment design",
          body: ""
        },
        {
          heading: "the site and its trees",
          body: "The site lies on Mount Poonamallee Road in a mixed residential precinct, with strong visibility. One quarter of the frontage holds a compact office to animate the street, and the homes sit deeper in the site for privacy, light and air. Above, the masterplan at ground level; below, the context model with the project picked out in colour.",
          image: "assets/images/archive/apartment/panel-02.webp",
          alt: "Above, the ground level masterplan: an irregular site on Mount Poonamallee Road with an office near the entrance, two residential blocks around courts, a pool, a badminton court, an outdoor play area and trees. Below, a white context model of the surrounding neighbourhood with the project in dark pink.",
          ratio: 1.177
        },
        {
          heading: "two blocks on one axis",
          body: "The line between two existing trees became the axis that shapes views, shade and breezes. Two blocks of homes were set on either side of it, voids were carved for a central court and stacked terraces, and push and pull moves broke down the bulk. A bridge volume joins the blocks at the upper levels and shades an undercroft for people on foot.",
          image: "assets/images/archive/apartment/panel-03.webp",
          alt: "Nine small massing diagrams joined by arrows: two plain blocks beside two trees are split, stepped, carved with courts and terraces, and finally joined by a bridge across the top.",
          ratio: 1.297
        },
        {
          heading: "one to four bedrooms",
          body: "Five unit types, from two one bedroom layouts to a four bedroom home of 140 sq m, shown as cut isometrics. Beside them, the floor plans at the third and fifth levels, where the bridge joins the two blocks, and the east west section through both blocks, the courts and the basement parking.",
          image: "assets/images/archive/apartment/panel-04.webp",
          alt: "Left, five cut isometric views of apartments stacked in a column. Right, two floor plans with units tinted in shades of pink and grey around open courts, and a long section through two blocks of five storeys with stair cores, a basement with cars, people and pink trees.",
          ratio: 1.024
        },
        {
          heading: "a frame that keeps the ground open",
          body: "A regular RCC column and beam grid keeps spans even and plans flexible, and pretensioned floor slabs widen the spans to open up interiors and lobbies. The bridge rests on deeper transfer members at the connection bays, so the ground stays as open as possible, and stair and lift cores on the axis give lateral stability. Left, the court beneath the raised floors.",
          image: "assets/images/archive/apartment/panel-05.webp",
          alt: "Left, a render of a planted court beneath raised apartment floors on tall slender columns, with balconies and a tree. Right, an isometric of the structural grid of columns and floor plates, and the column layout with its grid spacing.",
          ratio: 1.825
        },
        {
          heading: "terraces and courts",
          body: "Breakout terraces and a central court make daily life social and visible. Walkways with jaali screens look down into the planted court; below, the garden court, a path under the blocks and a living room.",
          image: "assets/images/archive/apartment/panel-06.webp",
          alt: "Above, a render looking into a planted court framed by four floors of open walkways with railings, stone walls and jaali screens, with residents walking and talking. Below, three smaller renders: a garden court with a fountain, a paved path beside a brick wall under the blocks, and a living room with a swing and a family.",
          ratio: 1.134
        }
      ]
    },
    {
      id: "archive-school",
      title: "school design",
      image: "assets/images/archive/school/hero-1600.webp",
      alt: "Render of a low elementary school in pale stone behind a lawn: a wide entrance with broad steps under a thin overhanging roof, two storey classroom blocks behind, mature trees, children on the grass and a curving drive with a car.",
      summary: "Can a school grow with its children, from small groups to the whole school? An elementary school on OMR at Sholinganallur, Chennai, for a community of IT families, following an International Baccalaureate brief from kindergarten to grade five with dedicated labs. The plan bends around a grove of mature trees: the admin block sits at the front for clear access and security, the classrooms sit behind around two courtyards, and shaded play areas keep children outdoors through the day.",
      /* year: the loose Revit model of this school dates from August 2024 (a building modelling assignment); the studio semester is not stated in the portfolio. To confirm. */
      meta: "school, architectural design · 2024 · revit · individual project",
      panels: [
        {
          heading: "school design",
          body: ""
        },
        {
          heading: "kept trees and a safe front",
          body: "The existing trees are kept and the first moves bend the plan around them. An admin block forms the front edge on the expressway and sets a safe gate; the classroom blocks sit behind and step to frame two courtyards, one for kindergarten and one for primary, and the north east grove opens out as a protected play field. Below, the masterplan at ground level and the context model.",
          image: "assets/images/archive/school/panel-02.webp",
          alt: "Two rows of massing diagrams joined by arrows, showing a block bending around a group of trees and breaking into stepped wings. Below, the ground level masterplan beside Rajiv Gandhi Expressway, with classrooms around two courts and trees to the north east, and a white context model with the school in pink.",
          ratio: 1.655
        },
        {
          heading: "classrooms that grow with the child",
          body: "Each age group has its own classroom layout, from pre KG to grades four and five. Clerestory bands bring soft top light, overhangs and orientation limit glare and heat, and cross ventilation keeps the air fresh. Spaces move from small groups to the classroom to the shared courts, so confidence and independence build over time.",
          image: "assets/images/archive/school/panel-03.webp",
          alt: "Left, four cut isometric classrooms with different furniture layouts. Middle, three renders: a classroom with round tables and a green wall, children sitting in a shaded open room, and a gallery overlooking a sports court. Right, the exploded isometric of the school, its upper floor above the ground floor with its two courtyards and trees.",
          ratio: 1.592
        },
        {
          heading: "courtyards and the grove",
          body: "Courtyards and shaded play areas stitch the blocks together and keep children outdoors through the day. Left, the play court under the overhang; right, the grove with seats around the trees. Below, the section through the longer axis.",
          image: "assets/images/archive/school/panel-04.webp",
          alt: "Two renders above: a play court with swings and slides under a deep concrete overhang, and a grassy grove with curved timber benches around trees. Below, a long section through the two storey classroom wings and the lower front block, with pink trees.",
          ratio: 1.820
        }
      ]
    },
    {
      id: "archive-lighting",
      title: "lighting design",
      image: "assets/images/archive/lighting/hero-1600.webp",
      alt: "Render of a boutique interior: a timber grid partition holding clothes and small mirrors, a stone clad wall lit by a hidden strip of light, a ring shaped chandelier, a timber counter and two people among the clothes racks.",
      summary: "How should light sit in a small shop? Lighting design and detailed drawings for a women's boutique: a floor plan, an electrical layout, two sections and a render. The lights are planned around what each part of the shop holds, with clusters of pendant lights over the displays and light along the edges of a lowered ceiling.",
      meta: "lighting design, interior detailing · 2024 · autocad · individual, academic project",
      panels: [
        {
          heading: "lighting design",
          body: ""
        },
        {
          heading: "plan, lights and sections",
          body: "Ethnic and formal wear line the walls, a long shoe display runs down the middle, and trial rooms, a measuring area and a designer space sit to one side, with a waiting area by the reception. The electrical layout places every light point and its wiring over the same plan. The two sections show the lowered ceiling and the pendant lights hanging over the displays.",
          image: "assets/images/archive/lighting/panel-02.webp",
          alt: "Four drawings on textured paper: the boutique floor plan with clothes racks, a shoe display, trial rooms and a waiting area; the electrical layout with red light points and orange dashed wiring; and two long sections with a lowered ceiling, clusters of red pendant lights, clothes rails and dress forms.",
          ratio: 1.779
        }
      ]
    },
    {
      id: "archive-rurals",
      title: "maramangalam",
      image: "assets/images/archive/rurals/hero-1600.webp",
      alt: "A documentation sheet for Maramangalam: maps of Tamil Nadu and Salem district, a contour map of the village along its roads, a ring diagram of distances to Yercaud and Salem, small sketches of transport, a sketch of a couple beside the story of the village's founding, and along the bottom an ink strip of the migration and first settlement, signed with the village name in script.",
      summary: "How does a hill village arrange itself around its slope, its crops and its gods? A rural settlement documentation of Maramangalam, a village of the Malaiyali hill people in the Shevaroy hills near Yercaud, Salem district, Tamil Nadu, said to have begun with one couple who came, settled and farmed here. The sheets record its landscape, livelihoods, houses, temples and gathering places, from village maps down to measured houses, and end with two small proposals drawn from what was found.",
      meta: "rural documentation, settlement study · 2024 · site survey, measured drawings, hand sketches · academic group project",
      panels: [
        {
          heading: "maramangalam",
          body: ""
        },
        {
          heading: "on the high ground",
          body: "Maramangalam is cold like Yercaud: summers are relatively hot, winters cool with fog or rain. Rain comes in a ten day stretch in June and fills the lowest ground, so houses keep to the higher ground and the low, wetter land is farmed. The terrain models show the settlement, the seasonal winds and the flood points, and the sun path shows why the houses turn to the south for warmth.",
          image: "assets/images/archive/rurals/panel-02.webp",
          alt: "A sun path dome over a cluster of white blocks; two grey terrain models with white arrows for the winter and summer winds; a large terrain model with green farmland on the lower slopes and the houses clustered higher up; a smaller model with the low ground shaded blue as flood points; and twelve circled sketches of local plants, from jackfruit and silver oak to marigold.",
          ratio: 1.306
        },
        {
          heading: "flowers, food and a shared purse",
          body: "Floriculture is the main income, with marigold, jasmine and rose, and crops are rotated to follow the rains; most families grow their own food, a habit traced back to a famine in the 1950s. The women keep a circular savings group and lend money to each other without interest. Work shapes the houses too: a shop opens straight off the living space, and a blacksmith forges right behind his house.",
          image: "assets/images/archive/rurals/panel-03.webp",
          alt: "Top: a crop rotation diagram stacking marigold, paddy and coffee fields with sowing and harvest charts, an exploded sketch of a household's food cycle with cattle, crops and a house, and sketches of villagers gathering bamboo rice and wild yams. Middle: a circle of women seated on the ground around a ledger, hands joined around a table of money, and a sketch of a blacksmith's open forge beside his house. Bottom: a shop with a corrugated roof, and two plans coloured by use, the shop house and the blacksmith's house.",
          ratio: 1.161
        },
        {
          heading: "a house on the slope",
          body: "Houses sit on cut and filled ground, with a thinnai at the front where most of the day is spent, a goat shelter, a chicken coop and, on larger plots, a kitchenette outside for warmth in the cold. One family's brick and Mangalore tile house was replaced by a cement house, and its rubble ground had to be levelled for the deeper foundations. The oldest measured house, about 60 years old, has mud walls on a stone foundation, and its thatch is now covered with tarp.",
          image: "assets/images/archive/rurals/panel-04.webp",
          alt: "An isometric of a white house with its pitched roof lifted off, a thinnai at the front, a yard, a goat shelter and a chicken coop; a sketch of a small tiled house on rough ground turning into a boxy cement house on a raised stone plinth; a rendered section of a thatched mud house with a woman standing inside; and an exploded sketch of the same house, its conical thatch frame lifted above mud walls on a stone foundation.",
          ratio: 1.473
        },
        {
          heading: "measured houses",
          body: "One measured house is built of stone in mud mortar with lime plaster, painted blue because the colour is available locally, under a Mangalore tile roof framed in three timbers: eucalyptus, jackfruit and silver oak. Its walls take in the day's heat and give it back at night. Another sits on ground with a natural edge that makes a front yard for goats, and has swapped its Mangalore tiles for cement asbestos sheet over the old timber frame, with the roof carried over the thinnai for shade.",
          image: "assets/images/archive/rurals/panel-05.webp",
          alt: "Top: a section through a blue house set in a misty pine forest, its yard edged by a low stone wall, and an exploded render of a tiled house with the roof and its timber frame lifted off. Bottom: the elevation of a blue house with a tiled roof, its section showing stone walls under a pitched roof, and the elevation of a longer blue house with a sheet roof and a woman at the door.",
          ratio: 1.794
        },
        {
          heading: "temples and gathering places",
          body: "Village life gathers at a few points: the bus stop in the morning, the school junction, and the porch of the Ganesha temple, where the women's group and the panchayat meet. Five temples stand in the village; the Murugan temple sits high above the main road, so people pray from the road while the priest climbs up each day, and a new Mariamman temple is being built with materials brought from Salem. Once a year the five day thiruvizha carries the goddess in procession from the Mariamman temple to the Vadakumalaiyan temple.",
          image: "assets/images/archive/rurals/panel-06.webp",
          alt: "A long map of the village road with coloured rings marking the bus stop, the school junction and the temple gathering space; a sketch section of the slope up to the Murugan temple with a figure praying from the road below; sketches of the Ganesha temple porch and of a carved temple tower; the old Mariamman temple beside the new one rising in scaffolding; and festival sketches of food stalls, the goddess's chariot, a pot breaking game and a lamp offering.",
          ratio: 1.289
        },
        {
          heading: "a porch for the village",
          body: "Government rooms for the women's group and the panchayat stand in the main settlement and a government wedding hall stays unused, but people still meet on the airy porch of the Ganesha temple and hold weddings at home. The proposal gives the village a porch of its own on the site of the old Mariamman temple near the school: an open hall for weddings and feasts, a dining space for the school's midday meal, a sunken place for the panchayat and the existing volleyball court, redeveloped. A second proposal turns the bus stop to face the main road, with more room and separate bike parking.",
          image: "assets/images/archive/rurals/panel-07.webp",
          alt: "An aerial render of the proposal: a hall with a dark pitched roof, an open court, a sunken square and long low buildings among trees; a second aerial view and a view out from under an open pillared roof; a coloured zoning plan beside the road; a sketch of people seated on the Ganesha temple porch; and a sketch of the new bus stop on a village road lined with poles and trees.",
          ratio: 1.814
        }
      ]
    },
    {
      id: "archive-residence",
      title: "residence design",
      image: "assets/images/archive/residence/hero-1600.webp",
      alt: "Render of a three storey villa in pale stone with planted railings on every level: a timber deck with loungers and tall glazing on the first floor, an infinity pool in front and a stepped back top floor.",
      summary: "How can a family home bring people together and still give each person room to withdraw? A villa in Besant Nagar, Chennai, for a family of five, facing the coast and its long views. The house is set back from the street behind a quiet green forecourt; life gathers in a double height living space, the first floor opens to a shaded verandah with an infinity pool, and the top floor steps back to hold the parents' suite.",
      /* year: not stated in the portfolio. A residence plan drawing in her files dates from October 2023, but it is not certain it is this project. To confirm, with the tools. */
      meta: "residential design, villa · 2023 · individual project",
      panels: [
        {
          heading: "residence design",
          body: ""
        },
        {
          heading: "set back from the street",
          body: "The volume moves away from the street to form a deep forecourt and a buffer. Three stacked levels set a clear vertical order with a double height cut at the ground; the first floor pushes out to form a verandah and pool terrace facing the sea, and the top floor retreats to reduce bulk and keep privacy and quiet. The massing steps, the parti diagram, the ground level plan and the long section.",
          image: "assets/images/archive/residence/panel-02.webp",
          alt: "Above, four massing diagrams of a block stepping back in three levels, a parti diagram of stacked bands around a stair, and the ground level plan with living, dining, kitchen, a garage for two cars and a round fountain in the forecourt. Below, the long section through the house and its terraces, with pink trees.",
          ratio: 1.747
        },
        {
          heading: "a double height heart",
          body: "Life gathers in a double height living space that flows to the dining and kitchen. A generous stair rises to the children's rooms, which overlook this heart. Below, the section through the shorter axis.",
          image: "assets/images/archive/residence/panel-03.webp",
          alt: "Two interior renders above: a tall brick stairwell with glass pendant lights and a bridge across it, and a living room under a high clerestory with a sofa and a television wall. Below, a cross section through three floors and a roof terrace, with people in every room.",
          ratio: 1.138
        },
        {
          heading: "privacy rises with height",
          body: "Stacked bands rise from the open ground to the family level and a secluded parents' realm, with the sea held as a steady horizon. The ground plane is open for daily life, and privacy increases with height, so family life stays close yet unforced. Right, a covered sit out and the forecourt with its fountain.",
          image: "assets/images/archive/residence/panel-04.webp",
          alt: "Left, an exploded isometric of the villa in three layers: the walled garden and ground floor, the first floor with its pool, and the stepped back top floor. Right, two renders: a covered sit out with folding timber doors beside planting, and the stone fountain in the forecourt in front of the house, with an older man walking.",
          ratio: 1.248
        }
      ]
    },
    {
      id: "archive-artworks",
      title: "artworks",
      image: "assets/images/archive/artworks/hero-1600.webp",
      alt: "Detail of a mandala drawn in fine white line on black: rings of petals, triangles and small flowers around a dense centre.",
      summary: "What does the hand learn away from the drawing board? Drawings and a painting from my portfolio: a mandala built ring by ring, portrait studies in black and white, and flowers in bright paint.",
      meta: "drawing, painting · pencil, pen, paint · personal work",
      panels: [
        {
          heading: "artworks",
          body: ""
        },
        {
          heading: "portrait studies",
          body: "Four portrait studies, worked from soft graded shading to dense dark fills. In the last, two faces sit side by side and one of them is drawn in colour.",
          image: "assets/images/archive/artworks/panel-02.webp",
          alt: "Four drawn portraits: a young woman in a dark beret looking back over her shoulder, a man with tousled hair holding the neck of a guitar, a young man in a dark jacket over a dotted shirt, and a man and a woman side by side, her face drawn in colour.",
          ratio: 1.176
        },
        {
          heading: "flowers in paint",
          body: "A painting of flowers on a dark branch: yellow, pink and deep red blooms with two buds, against a soft, mottled ground.",
          image: "assets/images/archive/artworks/panel-03.webp",
          alt: "Painting of yellow, pink and deep red flowers with green leaves, a pink bud and a blue bud on a dark branch, set against a pale, mottled background.",
          ratio: 0.988
        }
      ]
    }
  ];
})();
