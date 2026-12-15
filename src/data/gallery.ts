const root = "https://duhvjxxyipcfeywsminh.supabase.co/storage/v1/object/public/chp-gallery";

type Credit = { source?: string; license?: 'NASA' | 'CC BY 4.0'; author: string; file: string; position?: string };

function album(slug: string, title: string, views: [number | string, string, Credit?][]) {
  return {
    slug,
    title,
    photos: views.map(([id, alt, credit]) => ({
      src: typeof id === "string" && id.startsWith("/") ? id : `${root}/${slug}/${typeof id === "number" ? `view-${id}` : id}.webp`,
      alt,
      credit,
    })),
  };
}

export const albums = [
  album("barabisi", "CHP Surroundings", [
    [0, "A river of cloud winding through the hills of Barabisi"],
    [46, "Yellow flowers along the edge of a hillside field"],
    [22, "Snow peaks framed by branches"],
    [23, "A stand of pines above the hillside path"],
    [3, "Distant peaks beyond the forested ridges"],
    [6, "Late light on the terraced fields"],
    [66, "Sunlight breaking through clouds over the valley"],
    [8, "A grassy slope beneath tall pines"],
    [45, "A clearing among the trees"],
    [27, "Green terraces beneath a cloudy sky"],
    [59, "A steep wooded valley seen between trees"],
    [14, "Hillside homes below the snowy skyline"],
  ]),
  album("munsyari", "Munsiyari / Adi Kailash / Milam Glacier", [
    [32, "Horses grazing beneath the snow peaks of Munsiyari"],
    ["/gallery/adi-reflection.webp", "Adi Kailash reflected in still water", { author: "Geet Arts", file: "Adi Kailash1.jpg" }],
    ["/gallery/milam-orbit.webp", "The Milam Glacier region and neighbouring Himalayan peaks from orbit", { author: "NASA Johnson Space Center", file: "ISS010-E-10625 - View of India - Garhwal Himalayas - Nanda Devi Goup - Milam Glacier - Panwali Doar - Maiktoli - Dunagiri - Hathi Parbat - Gauri Parbat - Gangotri Glacier (cropped).jpg", license: "NASA" }],
    [94, "Yellow blooms against a snowy mountain backdrop"],
    ["/gallery/adi-summit.webp", "Clouds rolling over the summit of Adi Kailash", { author: "Pradip4india", file: "Adi Kailash.jpg" }],
    [31, "Blue ridges beneath the high peaks"],
    [95, "A flower garden facing the mountains"],
    [26, "Pink light on the peaks above the rooftops"],
    ["khaliya-snow", "Sunlit snow on the slopes of Khaliya Bugyal",
      { author: "Vaibhav78545", file: "Khaliya Bugyal Munsiyari.jpg", position: "50% 0%" }],
    ["/gallery/adi-kund.webp", "The rocky shore of Parvati Kund beneath Adi Kailash", { author: "Kcsr.ntl", file: "Parvati Kund at Adi-Kailash.jpg" }],
    [34, "A winter skyline framed by bare branches"],
    ["birthi-rainbow", "A rainbow in the spray above the rocks at Birthi Falls",
      { author: "Spandan chowdhury", file: "Rainbow at Birthi Falls.jpg" }],
    ["panchachuli-dawn", "First light behind the Panchachuli peaks from Munsiyari",
      { author: "Suresh Karia", file: "Panchchuli II from Munsiyari.jpg" }],
    ["/gallery/adi-winter.webp", "Snow across the slopes of Adi Kailash", { author: "Himalayan Dream Treks", file: "Adi Kailash Parvat.jpg", position: "50% 34%" }],
    [33, "Clouds gathering between two trees"],
    ["/gallery/milam-valley.webp", "Milam Glacier in 2009. The red arrow marks the glacier’s end.", { author: "© 2019 Mal, Mehta, Singh, Schickhoff & Bisht", file: "Frontiers in Environmental Science, Fig. 1B", source: "https://doi.org/10.3389/fenvs.2019.00042", license: "CC BY 4.0" }],
    [35, "Mountain slopes seen through winter trees"],
    ["panchachuli-range", "The snow-covered Panchachuli range above the forested ridges of Munsiyari",
      { author: "Arjunhaarith16", file: "Panchachuli peaks.jpg", position: "50% 17%" }],
  ]),
  album("pithoragarh", "Pithoragarh", [
    [21, "Pithoragarh spread across the valley beneath white clouds"],
    [28, "The Indian flag above the surrounding hills"],
    [35, "A blanket of low cloud between dark ridges"],
    [26, "The sun at the edge of the ridgeline"],
    [20, "Steps leading to a temple entrance"],
    [30, "City lights across the valley at night"],
    [36, "Clouds rising over the wooded hills"],
    [34, "A snow-covered bend in the forest road"],
    [31, "An illuminated hilltop above the city"],
    [24, "Broken clouds catching the light above the valley"],
    [32, "Morning mist below a sunlit hillside"],
    [23, "A hillside emerging from the clouds"],
  ]),
];
