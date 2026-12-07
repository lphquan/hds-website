// Static project data for the draft. Replaced by Supabase in T2/T5.
// Photos come from the HDS "Portfolio HDS" folder (Quân, 2026-12-07), copied and resized by
// scripts/import-portfolio.mjs into public/projects/<slug>/. Sizes are read from portfolio-sizes.json.
import sizes from './portfolio-sizes.json';

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  kind?: 'photo' | 'render';
};

export type Project = {
  slug: string;
  title: string;
  suburb: string;
  buildingType: string;
  year?: number;
  summary?: string;
  images: ProjectImage[]; // the first image is the cover
};

export const studio = {
  name: 'Harry Design Studio',
  phoneDisplay: '0490 334 341',
  phoneHref: 'tel:+61490334341',
  email: 'info@harrydesignstudio.com',
  address: '2 Chichester St, Maroubra NSW 2035',
  abn: '44 803 028 374',
  bdaa: '6602',
  linkedin: 'https://www.linkedin.com/company/harrydesignstudio',
};

const sizeTable: Record<string, number[]> = sizes;

function img(slug: string, n: number, alt: string, kind: ProjectImage['kind'] = 'photo'): ProjectImage {
  const src = `/projects/${slug}/${String(n).padStart(2, '0')}.jpg`;
  const size = sizeTable[src];
  if (!size || size.length !== 2) throw new Error(`No size recorded for ${src}; run scripts/import-portfolio.mjs`);
  return { src, width: size[0], height: size[1], alt, kind };
}

export const projects: Project[] = [
  {
    slug: 'park-view-summer-duet',
    title: 'Park View Summer Duet',
    suburb: 'Ryde',
    buildingType: 'Duplex',
    images: [
      img('park-view-summer-duet', 1, 'Two-storey white rendered duplex at dusk, with stone feature wall and timber battens'),
      img('park-view-summer-duet', 2, 'Living room with linear fireplace and full-height windows to the park'),
      img('park-view-summer-duet', 3, 'Timber kitchen with a curved fluted island and brass pendant'),
      img('park-view-summer-duet', 4, 'Upstairs terrace with glass balustrade looking over the park'),
      img('park-view-summer-duet', 5, 'Dining area opening fully to the rear garden'),
      img('park-view-summer-duet', 6, 'Kitchen with stone splashback and fluted island bench'),
      img('park-view-summer-duet', 7, 'Main bedroom with sheer curtains and herringbone timber floor'),
      img('park-view-summer-duet', 8, 'Ensuite with freestanding bath and backlit round mirror'),
      img('park-view-summer-duet', 9, 'Media room with a starry ceiling and dark walls'),
    ],
  },
  {
    slug: 'la-casa-rose-bay',
    title: 'La Casa Rose Bay',
    suburb: 'Rose Bay',
    buildingType: 'Alterations and additions',
    summary:
      'A hillside home reworked in a Coastal Spanish style. We gained approval from Woollahra Council for a garage on the boundary and a new entry path, opened up the living, kitchen and dining rooms, and stepped the floor levels down the slope so the house now runs straight through to the pool and garden, with the Harbour Bridge in view.',
    images: [
      img('la-casa-rose-bay', 1, 'Coastal Spanish style house with terracotta roof tiles above a sloping street lawn'),
      img('la-casa-rose-bay', 2, 'View across Rose Bay to the Sydney Harbour Bridge'),
      img('la-casa-rose-bay', 3, 'Rear of the house with pool, glass fence and enclosed upper verandah'),
      img('la-casa-rose-bay', 4, 'Living room with full-height glazing towards the harbour'),
      img('la-casa-rose-bay', 5, 'White kitchen with marble benchtops and dark timber island'),
      img('la-casa-rose-bay', 6, 'Dining room on herringbone timber floor, opening to the terrace'),
      img('la-casa-rose-bay', 7, 'Sitting room with gas fireplace and open timber stair'),
      img('la-casa-rose-bay', 8, 'Formal room with black and white chequered floor and grand piano'),
      img('la-casa-rose-bay', 9, 'Balcony view to the Sydney CBD skyline'),
    ],
  },
  {
    slug: 'east-hill-twins',
    title: 'East Hill Twins',
    suburb: 'East Hills',
    buildingType: 'Duplex',
    images: [
      img('east-hill-twins', 1, 'Pair of two-storey duplex homes with timber-clad balconies and garage doors'),
      img('east-hill-twins', 2, 'Timber kitchen with marble splashback and island bench'),
      img('east-hill-twins', 3, 'Covered alfresco with outdoor kitchen, looking over the pool and garden'),
      img('east-hill-twins', 4, 'Living room with curved sofa and timber floor'),
      img('east-hill-twins', 5, 'Dining table beside the kitchen, under a glass pendant'),
      img('east-hill-twins', 6, 'Bathroom with twin basins, freestanding bath and timber vanity'),
      img('east-hill-twins', 7, 'Bedroom with highlight window and soft furnishings'),
      img('east-hill-twins', 8, 'Bathroom with walk-in shower and double vanity'),
    ],
  },
  {
    slug: 'barley-twist-house',
    title: 'Barley Twist House',
    suburb: 'Kingsford',
    buildingType: 'Heritage alterations',
    images: [
      img('barley-twist-house', 1, 'Render of the rear addition with folding doors opening to a stone terrace', 'render'),
      img('barley-twist-house', 2, 'Render of the rear addition at dusk with garden lighting', 'render'),
      img('barley-twist-house', 3, 'Render of the open living, dining and kitchen under a skylight', 'render'),
      img('barley-twist-house', 4, 'Render of the living room with curved sofa and stair beyond', 'render'),
      img('barley-twist-house', 5, 'Render of the front sitting room with fireplace', 'render'),
      img('barley-twist-house', 6, 'Render of a bedroom with arched wall lights', 'render'),
      img('barley-twist-house', 7, 'Render of a study with leather armchairs and bookshelves', 'render'),
    ],
  },
];

export const heroImage = projects[0].images[0];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
