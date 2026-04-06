const imageModules = import.meta.glob('../../rsc/photos/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
});

const altById = {
  '627466951': 'Bright kitchen corner with wood cabinetry and mosaic backsplash',
  '627466978': 'Lakeside balcony with seating and open-air view',
  '627466993': 'Open living area with dining table and bedroom connection',
  '627467001': 'Minimal bedroom detail with soft bedding and filtered daylight',
  '627467023': 'Bedroom view with neatly prepared linens and calm palette',
  '627467035': 'Dining corner opening into the rest of the apartment',
  '627467047': 'Refined living area with warm textures and lounge seating',
  '627467065': 'Apartment kitchen with natural wood finishes and worktop detail',
  '627467117': 'Interior composition showing light, furniture, and decorative accents',
  '627467130': 'Balcony perspective overlooking the water and mountains',
  '627467167': 'Open-plan living room with dining area and cozy seating',
  '627467195': 'Clean modern room with warm flooring and soft wall tones',
  '627467206': 'Well-lit apartment detail highlighting layout and decor',
  '627467217': 'Comfortable interior angle with layered lighting and furnishings',
  '627467228': 'Wide lake view with calm reflections and open sky',
  '627467264': 'Room detail with balanced styling and natural light',
  '627467267': 'Bedroom angle with crisp linens and simple furnishings',
  '627467277': 'Bedroom with folded towels and minimalist storage',
  '627467294': 'Restful sleeping area with soft daylight and neutral styling',
  '627467303': 'Interior composition with bedroom and hallway connection',
  '627467333': 'Vertical interior detail emphasizing volume and light',
  '627467383': 'Focused bedroom view framed by curtains and morning light',
  '627467410': 'Relaxed apartment corner with clean furnishings',
  '627467428': 'Open room image showing practical flow and welcoming design',
  '627467441': 'Apartment detail featuring textures, finishes, and natural warmth',
  '627467456': 'Vertical balcony or exterior detail with open outlook',
  '627467487': 'Bedroom window scene with soft curtains and folded linens',
  '627766999': 'Exterior-facing room detail with bright natural tones',
  '627767451': 'Interior perspective with warm wood, artwork, and clear flow',
  '627767609': 'Apartment corner with decorative styling and calm atmosphere',
  '627768881': 'Interior view balancing rest, dining, and circulation',
  '644540331': 'Bedroom angle with clean lines and quiet palette',
  '644541019': 'Styled room detail with modern apartment character',
  '644541023': 'Vertical room detail capturing texture and brightness',
  '831695636': 'Wide apartment photograph with polished presentation',
  '831695640': 'Interior composition highlighting comfort and layout',
};

const landscapePriority = [
  '627467167',
  '627467035',
  '627467047',
  '627466951',
  '627467130',
  '627467228',
  '627466978',
];

const portraitPriority = ['627467487', '627467383', '627467001', '627467023', '627467333'];

const featureSet = {
  hero: '627467167',
  about: ['627467035', '627467277'],
  view: '627467130',
  detail: '627467487',
  contact: '627466951',
};

function inferOrientation(id) {
  if (portraitPriority.includes(id)) {
    return 'portrait';
  }

  return 'landscape';
}

function sortByPriority(items, priorityIds) {
  const ranking = new Map(priorityIds.map((id, index) => [id, index]));

  return [...items].sort((a, b) => {
    const left = ranking.has(a.id) ? ranking.get(a.id) : Number.MAX_SAFE_INTEGER;
    const right = ranking.has(b.id) ? ranking.get(b.id) : Number.MAX_SAFE_INTEGER;

    if (left !== right) {
      return left - right;
    }

    return a.id.localeCompare(b.id);
  });
}

function normalizeImage([path, src]) {
  const id = path.split('/').pop().replace(/\.[^.]+$/, '');

  return {
    id,
    src,
    alt: altById[id] ?? 'Room interior photograph',
    orientation: inferOrientation(id),
  };
}

export function buildRoomImageSet() {
  const all = Object.entries(imageModules).map(normalizeImage);
  const landscapes = sortByPriority(all.filter((image) => image.orientation === 'landscape'), landscapePriority);
  const portraits = sortByPriority(all.filter((image) => image.orientation === 'portrait'), portraitPriority);

  const findById = (id) => all.find((image) => image.id === id);

  if (all.length === 0) {
    return {
      all: [],
      hero: null,
      about: [],
      view: null,
      detail: null,
      contact: null,
      gallery: [],
    };
  }

  const hero = findById(featureSet.hero) ?? landscapes[0] ?? all[0];
  const about = featureSet.about
    .map(findById)
    .filter(Boolean);
  const view = findById(featureSet.view) ?? landscapes[1] ?? hero;
  const detail = findById(featureSet.detail) ?? portraits[0] ?? hero;
  const contact = findById(featureSet.contact) ?? landscapes[2] ?? hero;

  const featuredIds = new Set([hero.id, view.id, detail.id, contact.id, ...about.map((image) => image.id)]);
  const gallery = [
    hero,
    ...about,
    view,
    detail,
    contact,
    ...landscapes.filter((image) => !featuredIds.has(image.id)),
    ...portraits.filter((image) => !featuredIds.has(image.id)),
  ];

  return {
    all,
    hero,
    about: about.length === 2 ? about : gallery.filter(Boolean).slice(1, 3),
    view,
    detail,
    contact,
    gallery: gallery.filter(Boolean),
  };
}
