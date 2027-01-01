/*
  One line drawing per BEASTY category, for its tile on BEASTY • Pages and its
  row in Search. Glenn, 2026-10-03: "What if we make the Home Screen BEASTY •
  Pages? Then have 24 top categories spots as the BEASTY categories on each
  spot? … Actually, finding icons isn't as hard as I thought."

  Drawn here, on a 24-unit grid, as stroked paths (round caps, no fill), so
  there is no icon set to license. A `dot` is a filled circle: [cx, cy, r].
*/
export interface CategoryGlyph {
  paths: string[]
  dots?: [number, number, number][]
  text?: string
}

const ring = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`

const chinese: CategoryGlyph = { paths: ['M5 10h14l-2 11H7Z', 'M5 10l2-4h10l2 4', 'M12 6v4', 'M9 6c0-4 6-4 6 0', 'M15 8l5-7', 'M17 9l4-6'] }

const sushi: CategoryGlyph = { paths: ['M3 12c0-3 4-5 9-5s9 2 9 5v5H3Z', 'M8 8v9', 'M16 8v9', 'M3 12h18', 'M5 3l13 2', 'M5 5l13 2'] }

export const CATEGORY_GLYPHS: Record<string, CategoryGlyph> = {
  music: { paths: ["M9 17V5l11-2v13", "M9 17a3 3 0 1 1-3-3h3", "M20 16a3 3 0 1 1-3-3h3"] },
  streetwear: { paths: ["M8 4 3 8l2 5 3-1v8h8v-8l3 1 2-5-5-4", "M8 4a4 4 0 0 0 8 0"] },
  boutique: { paths: ["M12 3c-3 0-3 4 0 4v2", "M12 9l9 6v2H3v-2Z"] },
  tech: { paths: ["M4 5h16v11H4Z", "M2 19h20", "M9 9h6v3H9Z"] },
  mexican: { paths: ["M3 16a9 9 0 0 1 18 0v2H3Z", "M5 13l3-3 3 2 3-3 4 3", "M7 18h10"] },
  mediterranean: { paths: ["M3 13h18a9 9 0 0 1-18 0Z", "M7 20h10", "M10 10c-2-4 2-6 4-7 1 4-1 7-4 7Z"] },
  middleeastern: { paths: ['M3 16h18', 'M4 16a8 5 0 0 0 16 0', 'M5 13a7 6 0 0 1 14 0', 'M9 10l1 1', 'M14 8l1 2', 'M16 12l1 1'] },
  indian: { paths: ['M4 11h16', 'M6 11c-3 3-3 8 3 9h6c6-1 6-6 3-9', 'M5 9c1-3 4-4 7-4s6 1 7 4Z', 'M12 5V3', 'M6 15h12'] },
  yemeni: { paths: ['M10 9h7l2 11H8Z', 'M11 9V6h5v3', 'M12.5 6V3', 'M9.5 11 4 7l1 6 4 3', 'M17 11h2a3 3 0 0 1 0 6h-.5', 'M7 21h13'] },
  soulfood: { paths: ['M2 12h15v1.5a4.5 4.5 0 0 1-4.5 4.5h-6A4.5 4.5 0 0 1 2 13.5Z', 'M17 13.5h5', 'M7 9c0-2 1.5-2 1.5-4', 'M11.5 9c0-2 1.5-2 1.5-4'] },
  chinese,
  chinese2: chinese,
  fruits: { paths: ['M12 8C6 4 2 9 4 15c1 4 4 8 8 5 4 3 7-1 8-5 2-6-2-11-8-7Z', 'M12 8c0-3-1-4-3-5', 'M13 6c1-3 3-4 6-4-1 3-3 5-6 4Z'] },
  katsu: { paths: ['M2 15h20l-3 4H5Z', 'M4 12c0-4 4-7 9-7s7 3 7 7Z', 'M10 6l-3 6', 'M14 5l-3 7', 'M18 7l-3 5'] },
  // Tea leaves over a salad bowl.
  burmese: { paths: ['M3 13h18a9 8 0 0 1-18 0Z', 'M12 13c-2-6 2-9 8-10-1 6-3 9-8 10Z', 'M12 13l4-5', 'M10 10C6 10 4 8 4 5c4 0 6 2 6 5Z'] },
  taiwanese: { paths: ['M4 15l8-8c2-2 6-1 8 1s2 4 0 6l-8 8', 'M4 15c-2 2-1 5 1 6s5 2 7 0 1-5-1-6-5-2-7 0Z', 'M7.5 17.5l1 1'] },
  massage: { paths: ['M3 17h18', 'M5 17v4', 'M19 17v4', 'M8 13h10l3 4', 'M5 8l4 3', 'M11 6l-1 5', 'M18 6l-1 5'], dots: [[5, 13, 2]] },
  ceviche: { paths: ['M3 13h18', 'M4 13a8 8 0 0 0 16 0', 'M9 21h6', 'M7 9c3-4 7-4 10 0-3 3-7 3-10 0Z', 'm17 9 4-3v6Z', 'M4 5h4', 'M6 3v4'] },
  bip: { paths: ['M5 21V9a7 7 0 0 1 14 0v12Z', 'M3 21h18'], text: 'BIP' },
  teas: { paths: ['M6 7h12l-1.5 14h-9Z', 'M5 7h14', 'M13 7l2-5h4', 'M7 13h10'], dots: [[10, 17, 0.9], [14, 18, 0.9], [12, 15, 0.9]] },
  matcha: { paths: ['M3 13h18c0 5-3 8-9 8s-9-3-9-8Z', 'M13 10l3-7 3 1-2 6', 'M15 6l3 1', 'M7 17c2 1 4 2 6 2'] },
  yakitori: { paths: ['M4 21 19 6', 'm6 12 6 6', 'm10 8 6 6', 'm14 4 6 6', 'M3 17c-1-1 0-2 1-1l4 4c1 1 0 2-1 1Z'] },
  vegan: { paths: ['M5 19c-4-9 2-15 16-16 0 14-6 20-14 16', 'M3 21 16 8', 'M8 16v-5', 'M8 16h5'] },
  froyo: { paths: ['M7 10h10l-1.6 10.5a1 1 0 0 1-1 .9H9.6a1 1 0 0 1-1-.9Z', 'M8 10c0-2 1.6-3 4-3s4 1 4 3', 'M10 7c0-1.6 1-2.6 2-3.6 1 1 2 2 2 3.6'] },
  hotpot: { paths: ['M4 11h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z', 'M12 11v9', 'M1 13h3', 'M20 13h3', 'M8 3c0 2-1 2-1 4', 'M13 3c0 2-1 2-1 4', 'M18 3c0 2-1 2-1 4'] },
  bbq: { paths: ['M3 10h18', 'M4 10a8 8 0 0 0 16 0', 'M8 17l-2 5', 'M16 17l2 5', 'M7 20h10', 'M8 3v4', 'M12 2v5', 'M16 3v4'] },
  dimsum: { paths: ['M3 12c0 5 18 5 18 0', 'M3 12v6c0 5 18 5 18 0v-6', 'M3 12c0-4 18-4 18 0', 'M7 10c0-4 4-4 4 0', 'M13 10c0-4 4-4 4 0', 'M9 7c0-4 4-4 4 0'] },
  ramen: { paths: ['M3 12h18', 'M4 12a8 8 0 0 0 16 0', 'M9 20h6', 'M14 3l6 6', 'M11 4l7 7', 'M8 9c0-1.5 1-1.5 1-3', 'M12 9c0-1.5 1-1.5 1-3'] },
  steakhouse: { paths: ['M5 9c0-3 3-5 7-5s7 2 7 5-2 9-7 9-7-3-7-6Z', 'M9.5 10.5c1-1 2.5-1 3.5 0s1 2.5 0 3.5', 'M3 21h18'] },
  catering: { paths: ['M3 17h18', 'M5 17a7 7 0 0 1 14 0', 'M12 10V8', 'M10.5 8h3', 'M4 20h16'] },
  diner: { paths: ['M3 13a9 9 0 0 0 18 0Z', 'M2 13h20', 'M8 9c0-2 1.5-2 1.5-4', 'M12 9c0-2 1.5-2 1.5-4', 'M16 9c0-2 1.5-2 1.5-4'] },
  health: { paths: ['M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z', 'M12 9.5v5', 'M9.5 12h5'] },
  games: { paths: ['M7 7h10c3 0 5 4 5 9 0 3-3 4-5 1l-2-2H9l-2 2c-2 3-5 2-5-1 0-5 2-9 5-9Z', 'M7 9v5', 'M4.5 11.5h5'], dots: [[16, 10, 1], [19, 13, 1]] },
  eats: { paths: ['M6 3v5a2 2 0 0 0 4 0V3', 'M8 3v18', 'M17 3c-2 2-3 5-3 9h3v9'] },
  sweets: { paths: ['M5 12c0-4 3-6 7-6s7 2 7 6Z', 'M6 12l1.5 9h9L18 12', 'M10 12l.5 9', 'M14 12l-.5 9'], dots: [[12, 3.5, 1.4]] },
  ayce: { paths: ['M3 12h18a9 9 0 0 1-18 0Z', 'M14 9l6-7', 'M17 9l5-5'] },
  coffee: { paths: ['M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z', 'M16 10h2a2 2 0 0 1 0 4h-2', 'M8 3v3', 'M12 3v3', 'M3 22h14'] },
  podcast: { paths: ['M10 3h4v9a2 2 0 0 1-4 0Z', 'M7 10a5 5 0 0 0 10 0', 'M12 15v5', 'M9 20h6', 'M4.5 7.5a9 9 0 0 0 0 7', 'M19.5 7.5a9 9 0 0 1 0 7'] },
  bagels: { paths: [
    'M3 12c0-4.4 4-7.5 9-7.5s9 3.1 9 7.5-4.1 7.6-9 7.6S3 16.4 3 12Z',
    'M9.3 11.3c0-1.1 1.2-2 2.7-2s2.7.9 2.7 2-1.2 2-2.7 2-2.7-.9-2.7-2Z',
    'M6.6 10l.7-.6M15.6 7.7l.8.5M16.6 14.4l.6-.6',
  ] },
  bakery: { paths: ['M4 12c0-4 3.6-6 8-6s8 2 8 6v7H4Z', 'M8.5 8.5l1.5 3', 'M12 7.5l1.5 3', 'M15.5 8.5l1.5 3'] },
  foodtrucks: { paths: ['M2 6h12v11H2Z', 'M14 10h4l3 3.5V17h-7', 'M4 9h7'], dots: [[6, 18.5, 2], [17.5, 18.5, 2]] },
  boutiques: { paths: ['M5 8h14l-1 13H6Z', 'M9 8V6a3 3 0 0 1 6 0v2'] },
  services: { paths: ['M15 3a5 5 0 0 0-4.6 6.9L3 17.3 6.7 21l7.4-7.4A5 5 0 0 0 21 9l-3.2 1.1-2.4-2.4L16.5 4.5A5 5 0 0 0 15 3Z'] },
  online: { paths: [ring(12, 12, 9), 'M3 12h18', 'M12 3c3.5 3.5 3.5 14.5 0 18', 'M12 3c-3.5 3.5-3.5 14.5 0 18'] },
  individuals: { paths: [ring(12, 8, 4), 'M4 21c0-4.5 3.6-7 8-7s8 2.5 8 7'] },
  tattoo: { paths: ['M14.5 3.5l6 6-9.5 9.5H5v-6Z', 'M5 19l-2 2', 'M11 7l6 6'] },
  barbershops: { paths: [ring(6, 18, 3), ring(18, 18, 3), 'M8.2 15.8L19 4', 'M15.8 15.8L5 4'] },
  salons: { paths: ['M10 3h4v5h-4Z', 'M7 10h10a1 1 0 0 1 1 1v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8a1 1 0 0 1 1-1Z', 'M9 15h6'] },
  gyms: { paths: ['M3 10v4', 'M6 6v12', 'M9 8v8', 'M9 12h6', 'M15 8v8', 'M18 6v12', 'M21 10v4'] },
  automotive: { paths: ['M3 16v-4l2.5-5h13L21 12v4Z', 'M6.5 11.5h11'], dots: [[7, 17.5, 2], [17, 17.5, 2]] },
  whips: { paths: [ring(12, 12, 9), ring(12, 12, 2.2), 'M3.4 10.5h6.4', 'M14.2 10.5h6.4', 'M12 14.2V21'] },
  realtors: { paths: ['M3 11l9-8 9 8', 'M5 9.5V21h14V9.5', 'M10 21v-6h4v6'] },
  photographers: { paths: ['M3 8h4l2-3h6l2 3h4v12H3Z', ring(12, 13.5, 4)] },
  djs: { paths: ['M4 15v-3a8 8 0 0 1 16 0v3', 'M4 15h3v6H4Z', 'M17 15h3v6h-3Z'] },
  artists: {
    paths: ['M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-3 1-2 3-2h2a3 3 0 0 0 3-3c0-4.5-4-8-9-8Z'],
    dots: [[7.5, 11, 1.3], [10, 7, 1.3], [15, 7, 1.3]],
  },
  cooks: { paths: ['M7 14a4 4 0 0 1-1-7.9A5 5 0 0 1 12 3a5 5 0 0 1 6 3.1A4 4 0 0 1 17 14', 'M7 14v7h10v-7', 'M7 17.5h10'] },
  foodies: { paths: ['M7 2h10v20H7Z', 'M11 9l4 3-4 3Z'] },
  ai: { paths: ['M6 6h12v12H6Z', 'M9.5 9.5h5v5h-5Z', 'M9 2v4', 'M15 2v4', 'M9 18v4', 'M15 18v4', 'M2 9h4', 'M2 15h4', 'M18 9h4', 'M18 15h4'] },
  athletes: { paths: [ring(12, 12, 9), 'M12 3v18', 'M3 12h18', 'M5.6 5.6c3 3 3 9.8 0 12.8', 'M18.4 5.6c-3 3-3 9.8 0 12.8'] },
  meats: { paths: ['M15 3c4 0 6 3 6 7 0 6-6 11-12 11-4 0-6-2-6-5 0-4 4-5 6-7s2-6 6-6Z', ring(15, 9, 2)] },
  dancers: { paths: ['M9 18V5l12-2v13', ring(6, 18, 3), ring(18, 16, 3)] },
  donations: { paths: ['M10 12C7 9 8 3 12 3s5 6 2 9', 'M9.5 21l5-9', 'M14.5 21l-5-9'] },
  pets: { paths: [ring(5.5, 9.5, 2.5), ring(5.5, 14.5, 2.5), ring(18.5, 9.5, 2.5), ring(18.5, 14.5, 2.5), 'M7.6 10.8h8.8', 'M7.6 13.2h8.8'] },
  pits: { paths: [], dots: [[12, 16, 4], [5.5, 10, 2], [9.5, 6, 2], [14.5, 6, 2], [18.5, 10, 2]] },
  models: { paths: ['M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z'] },
  media: { paths: ['M9 3h6v11a3 3 0 0 1-6 0Z', 'M5 11a7 7 0 0 0 14 0', 'M12 18v3', 'M9 21h6'] },
  juice: { paths: ['M6 8h12l-1.5 13h-9Z', 'M6.6 13h10.8', 'M12 8l2.5-6H18'] },
  bars: { paths: ['M4 4h16l-8 9Z', 'M7 7h10', 'M12 13v8', 'M8 21h8'] },
  events: { paths: ['M4 6h16v15H4Z', 'M4 10.5h16', 'M8 3v5', 'M16 3v5', 'M12 13l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4Z'] },
  parks: { paths: ['M3 21V4h14v17', 'M3 5h14', 'M8 5v8', 'M6 14h4', 'M17 11l4 10', 'M15 21h8'] },
  travel: { paths: ['M3 4l6 2 6-2 6 2v14l-6-2-6 2-6-2Z', 'M9 6v14', 'M15 4v14'] },
  sushi,
  omakase: sushi,
  cakes: { paths: ['M3 11h18v10H3Z', 'M3 15c2 3 4-3 6 0s4-3 6 0 4-3 6 0', 'M8 11V7', 'M16 11V7', 'M8 4v1', 'M16 4v1'] },
  kennels: { paths: ['M2 11 12 3l10 8', 'M5 9v12h14V9', 'M9 21v-6a3 3 0 0 1 6 0v6'] },
  korean: { paths: ['M3 12h18c0 5-4 9-9 9s-9-4-9-9Z', 'M8 7c-2-2 2-3 0-5', 'M15 7c-2-2 2-3 0-5', 'M14 10l7-7', 'M17 10l6-6'] },
  youth: { paths: [ring(7, 5, 2), 'M7 7v7', 'M3 3.5L7 9l4-5.5', 'M4.5 21L7 14l2.5 7', ring(17, 5, 2), 'M17 7v7', 'M13 3.5L17 9l4-5.5', 'M14.5 21L17 14l2.5 7'] },
  /* The 29 categories Glenn added after the first set had no drawing, so their
     tiles showed only the background: "Some are randomly blank" (Glenn,
     2026-11-16, and again 2026-11-18). tools/audit-categories.mjs now fails if
     a category is added without one. */
  adoptfoster: { paths: ['M3 11l9-8 9 8', 'M5 9.5V21h14V9.5', 'M12 18.5s-3.6-2.3-3.6-4.8a1.9 1.9 0 0 1 3.6-.9 1.9 1.9 0 0 1 3.6.9c0 2.5-3.6 4.8-3.6 4.8Z'] },
  filipino: { paths: ['M6.5 9h11l-1.6 12H8.1Z', 'M6.5 9a5.5 4 0 0 1 11 0', 'M7.2 14h9.6', 'M15 5.5l4-3.5'], dots: [[10, 17, 0.9], [13.5, 17.5, 0.9], [11.5, 11.5, 0.9]] },
  italian: { paths: ['M9 2v5a3 3 0 0 0 6 0V2', 'M12 2v5', 'M12 10v12', 'M7.5 12c3 1.2 6 1.2 9 0', 'M7.5 15c3 1.2 6 1.2 9 0'] },
  icecream: { paths: ['M7 11.5a5 5 0 0 1 10 0Z', 'M7.5 11.5 12 22l4.5-10.5', 'M9.3 14.5l5 2.5', 'M14.7 14.5l-5 2.5'], dots: [[12, 4.6, 1.2]] },
  mobilecart: { paths: ['M3 9c2-4 6-5 9-5s7 1 9 5Z', 'M12 9v4', 'M4 13h15v5H4Z', 'M19 14l3-2'], dots: [[7, 20.5, 1.5], [16, 20.5, 1.5]] },
  pho: { paths: ['M3 12h18', 'M4 12a8 8 0 0 0 16 0', 'M9 20h6', 'M14 2l-3 10', 'M18 3l-5 9', 'M12.2 6.5c-1.2 1.5.8 2.5-.4 4', 'M14.6 7.5c-1.2 1.5.8 2.5-.4 4'] },
  poke: { paths: ['M3 12h18', 'M4 12a8 8 0 0 0 16 0', 'M9 20h6', 'M5.5 8h3.5v4', 'M10.2 7h3.6v5', 'M15 8h3.5v4'] },
  cupcakes: { paths: ['M6.5 12h11l-1.5 9h-8Z', 'M10 12l.4 9', 'M14 12l-.4 9', 'M5.5 12c-1-3 2-4.5 3.5-4.5 0-2.5 1.8-3.5 3-3.5s3 1 3 3.5c1.5 0 4.5 1.5 3.5 4.5'], dots: [[12, 2.2, 1.1]] },
  pie: { paths: ['M3 12h18', 'M3 12c0-3.5 4-6 9-6s9 2.5 9 6', 'M4 12l1.5 6h13L20 12', 'M8 6.8 10 12', 'M12 6v6', 'M16 6.8 14 12'] },
  burritos: { paths: ['M6 7h11a5 5 0 0 1 0 10H6a5 5 0 0 1 0-10Z', 'M10 7l-2.5 10', 'M14.5 7 12 17'], dots: [[17.5, 10.5, 0.9], [19, 13, 0.9], [16.8, 13.8, 0.9]] },
  popupcatering: { paths: ['M3 9l3-5h12l3 5Z', 'M3 9c1.5 1.5 3 1.5 4.5 0s3 1.5 4.5 0 3 1.5 4.5 0 3 1.5 4.5 0', 'M5 10v11', 'M19 10v11', 'M8 16h8'] },
  elsalvadoran: { paths: ['M3 14c0-3 4-5 9-5s9 2 9 5-4 5-9 5-9-2-9-5Z', 'M7 6c0-1.5 1-1.5 1-3', 'M12 6c0-1.5 1-1.5 1-3', 'M17 6c0-1.5 1-1.5 1-3'], dots: [[8.5, 13, 0.9], [12.5, 15.5, 0.9], [15.5, 12.5, 0.9], [11, 11.8, 0.7]] },
  thai: { paths: ['M5 20c7 1 13-4 13-12', 'M5 20c-1.6-1.4-.8-3.4 1.4-3.4C11.6 16.6 15 13 15 8', 'M15 8c0-2 1.5-2 3 0', 'M16.5 6.5c0-2.5 1.5-4 4-4.5'] },
  peruvian: { paths: ['M6 21v-6c0-2 1-3 3-3h6.5', 'M15.5 12V5', 'M15.5 5c0-1.6 1-2.5 2.2-2.5S20 3.4 20 5v2h-4.5', 'M16.5 3V1.5', 'M19 3V1.5', 'M18 12v9', 'M9 21v-4', 'M6 15c-1.5 0-2-1-2-2'] },
  jamaican: { paths: ['M3 17a9 9 0 0 1 18 0Z', 'M4.2 12.5l1.7 1', 'M7.5 8.2l1 1.7', 'M12 7v2', 'M16.5 8.2l-1 1.7', 'M19.8 12.5l-1.7 1', 'M2 20h20'] },
  friedchicken: { paths: ['M10.5 13.5c-2.5-2.5-2.5-6.5.5-9s7.5-2.5 9.5 0 .5 7-2.5 9-5 2.5-7.5 0Z', 'M10.5 13.5 6 18', 'M6 18a1.6 1.6 0 1 1-2.2-.6A1.6 1.6 0 1 1 5.4 15.6'] },
  greek: { paths: ['M3 4h18', 'M5 7h14', 'M7 7v11', 'M10.3 7v11', 'M13.7 7v11', 'M17 7v11', 'M5 18h14', 'M3 21h18'] },
  chickensandwich: { paths: ['M5 10c0-4 3-6 7-6s7 2 7 6Z', 'M3 13l2-1.5 2 1.5 2-1.5 2 1.5 2-1.5 2 1.5 2-1.5 2 1.5 2-1.5', 'M5 16h14v1a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z'] },
  pizza: { paths: ['M3 5c6-3 12-3 18 0L12 22Z', 'M4.6 8.2c4.8-2.3 10-2.3 14.8 0'], dots: [[10, 11, 1.4], [14.2, 12, 1.4], [12, 16, 1.4]] },
  dumplings: { paths: ['M3 16c0-5 4-9 9-9s9 4 9 9c-3 2-15 2-18 0Z', 'M8 9l1.2 3', 'M12 7.5v3.5', 'M16 9l-1.2 3'] },
  sandwiches: { paths: ['M2 11c0-2.5 4-4 10-4s10 1.5 10 4Z', 'M2 13.5c1.5-1.2 3 1.2 4.5 0s3 1.2 4.5 0 3 1.2 4.5 0 3 1.2 4.5 0', 'M2 16h20c0 2-1 3-3 3H5c-2 0-3-1-3-3Z', 'M12 7V2', 'M12 2h3.5v2.2H12'] },
  donuts: { paths: [ring(12, 12, 9), ring(12, 12, 3), 'M10.4 6.3l1.7-.5', 'M16.4 8.4l.6 1.5', 'M17.6 13.8l-1.1 1.1', 'M12.6 17.8l-1.6.3', 'M7 15l-.7-1.4', 'M6.8 9.8l1.2-1.1'] },
  boba: { paths: ['M6 9h12l-1.5 12h-9Z', 'M6 9a6 4 0 0 1 12 0', 'M11.5 1.5l1 8.5'], dots: [[9.5, 18.5, 1], [12, 18.8, 1], [14.5, 18.5, 1], [10.8, 16.2, 1], [13.2, 16.2, 1]] },
  onigiri: { paths: ['M12 3c-2 0-9 12-9 15 0 2 2 3 4 3h10c2 0 4-1 4-3 0-3-7-15-9-15Z', 'M9 21v-5.5h6V21'] },
  wings: { paths: ['M3 18c4 0 10-2 13-6s5-8 5-9c-4 0-9 2-12 5S3 14 3 18Z', 'M8.5 15l-.8 3', 'M12.5 12.5l-.3 3.6', 'M15.8 9.5l.6 3'] },
  fish: { paths: ['M3 12c3-4.3 7.5-6.8 12-3l5-3v12l-5-3c-4.5 3.8-9 1.3-12-3Z'], dots: [[7, 11.5, 0.9]] },
  seafood: { paths: ['M6 14c0-3 3-5 6-5s6 2 6 5-3 4-6 4-6-1-6-4Z', 'M7.5 10.5 5 7', 'M5 7 3 3.5', 'M5 7l1.8-3.5', 'M16.5 10.5 19 7', 'M19 7l2-3.5', 'M19 7l-1.8-3.5', 'M6.2 15.5 2.5 16.5', 'M7.2 17.5l-2.4 2.5', 'M17.8 15.5l3.7 1', 'M16.8 17.5l2.4 2.5'], dots: [[10.3, 12, 0.9], [13.7, 12, 0.9]] },
  burgers: { paths: ['M4 11c0-4 3.6-6 8-6s8 2 8 6Z', 'M3 13.5c1.5-1 3 1 4.5 0s3 1 4.5 0 3 1 4.5 0 3 1 4.5 0', 'M4 16h16', 'M4 18.5h16v.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z'], dots: [[9, 8, 0.7], [12, 7, 0.7], [15, 8, 0.7]] },
  koreanbbq: { paths: [ring(12, 12, 8), 'M4.6 9h14.8', 'M4 12h16', 'M4.6 15h14.8', 'M1 12h3', 'M20 12h3'] },
  cookies: { paths: ['M20.6 9.5A9 9 0 1 1 14.5 3.4a3 3 0 0 0 3 3.6 3 3 0 0 0 3.1 2.5Z'], dots: [[8, 9, 1.1], [9, 15, 1.1], [13, 12.5, 1.1], [15.5, 16, 1.1]] },
}

/**
 * The 24 tiles on BEASTY • Pages, in order. Every other category is on More pages
 * and in Search. Bakery (Glenn, 2026-10-11) sits with the food pages after Coffee,
 * opening with ten bakeries; Meats, with one business, moved to More pages for it.
 */
export const PAGES_TILES: string[] = [
  'eats', 'sweets', 'ayce', 'coffee', 'bakery', 'foodtrucks',
  'boutiques', 'services', 'online', 'individuals', 'foodies', 'barbershops',
  'salons', 'gyms', 'automotive', 'whips', 'realtors', 'photographers',
  'djs', 'artists', 'cooks', 'tattoo', 'ai', 'athletes',
]
