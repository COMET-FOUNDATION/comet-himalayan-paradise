const root = "https://duhvjxxyipcfeywsminh.supabase.co/storage/v1/object/public/chp-gallery";

function album(slug: string, title: string, views: [number, string][]) {
  return {
    slug,
    title,
    photos: views.map(([id, alt]) => ({
      src: `${root}/${slug}/view-${id}.webp`,
      alt,
    })),
  };
}

export const albums = [
  album("barabisi", "Around CHP", [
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
  album("munsyari", "Munsyari", [
    [32, "Horses grazing beneath the snow peaks of Munsyari"],
    [95, "A flower garden facing the mountains"],
  ]),
  album("pithoragarh", "Pithoragarh", [
    [26, "The sun at the edge of the ridgeline"],
  ]),
];
