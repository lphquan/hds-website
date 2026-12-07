// Static data for the first draft (two pages only). Replaced by Supabase in T2/T5.
// Images live in public/demo/ and come from HDS's own public Jimdo site. Quân chose to commit them
// (2026-12-07). Two stamped drawing sheets stay out of git: see .gitignore.

export type DemoImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  kind?: 'photo' | 'drawing';
};

export type DemoProject = {
  slug: string;
  title: string;
  suburb: string;
  buildingType: string;
  year?: number;
  summary?: string;
  cover: DemoImage;
  gallery: DemoImage[];
  hasPage: boolean;
};

export const studio = {
  name: 'Harry Design Studio',
  phoneDisplay: '0490 334 341',
  phoneHref: 'tel:+61490334341',
  email: 'info@harrydesignstudio.com',
  suburb: 'Maroubra NSW',
  abn: '44 803 028 374',
  bdaa: '6602',
  linkedin: 'https://www.linkedin.com/company/harrydesignstudio',
};

export const heroImage: DemoImage = {
  src: '/demo/park-view-1.jpg',
  width: 2400,
  height: 1602,
  alt: 'Two-storey white rendered duplex at dusk, with stone feature wall and timber battens, Ryde',
};

export const projects: DemoProject[] = [
  {
    slug: 'la-casa-rose-bay',
    title: 'La Casa Rose Bay',
    suburb: 'Rose Bay',
    buildingType: 'Alterations and additions',
    summary:
      'A hillside home reworked in a Coastal Spanish style. We gained approval from Woollahra Council for a garage on the boundary and a new entry path, opened up the living, kitchen and dining rooms, and stepped the floor levels down the slope so the house now runs straight through to the pool and garden, with the Harbour Bridge in view.',
    cover: {
      src: '/demo/la-casa-1c.jpg',
      width: 1309,
      height: 872,
      alt: 'Coastal Spanish style house with terracotta roof tiles above a sloping street lawn, Rose Bay',
    },
    gallery: [
      { src: '/demo/la-casa-3.jpg', width: 1308, height: 872, alt: 'View across Rose Bay to the Sydney Harbour Bridge' },
      { src: '/demo/la-casa-5.jpg', width: 1308, height: 872, alt: 'Rear of the house with pool, glass fence and enclosed upper verandah' },
      { src: '/demo/la-casa-4.jpg', width: 1090, height: 872, alt: 'Living room with full-height glazing towards the harbour' },
      { src: '/demo/la-casa-6.jpg', width: 872, height: 872, alt: 'White kitchen with marble benchtops and dark timber island' },
      { src: '/demo/la-casa-7.jpg', width: 1308, height: 872, alt: 'Dining room on herringbone timber floor, opening to the outdoor terrace' },
      { src: '/demo/la-casa-9.jpg', width: 1308, height: 872, alt: 'Sitting room with gas fireplace and open timber stair' },
      { src: '/demo/la-casa-8.jpg', width: 1308, height: 872, alt: 'Formal room with black and white chequered floor and grand piano' },
      {
        src: '/demo/la-casa-2.jpg',
        width: 2400,
        height: 1239,
        alt: 'Axonometric massing study of the house on its sloping site',
        kind: 'drawing',
      },
    ],
    hasPage: true,
  },
  {
    slug: 'park-view-summer-duet',
    title: 'Park View Summer Duet',
    suburb: 'Ryde',
    buildingType: 'Duplex',
    cover: {
      src: '/demo/park-view-2.jpg',
      width: 1974,
      height: 1310,
      alt: 'Double-height living room with linear fireplace and large windows to the park',
    },
    gallery: [],
    hasPage: false,
  },
  {
    slug: 'east-hill-twins',
    title: 'East Hill Twins',
    suburb: 'East Hills',
    buildingType: 'Duplex',
    cover: {
      src: '/demo/east-hill-1.jpg',
      width: 1308,
      height: 872,
      alt: 'Pair of two-storey duplex homes with timber-clad balconies and garage doors',
    },
    gallery: [],
    hasPage: false,
  },
  {
    slug: 'barley-twist-house',
    title: 'Barley Twist House',
    suburb: 'Kingsford',
    buildingType: 'Heritage alterations',
    cover: {
      src: '/demo/barley-1.jpg',
      width: 1416,
      height: 944,
      alt: 'Brick bungalow with arched verandah behind terraced lawns and a patterned brick fence, Kingsford',
    },
    gallery: [],
    hasPage: false,
  },
  {
    slug: 'the-gables-oasis',
    title: 'The Gables Oasis',
    suburb: 'Gables',
    buildingType: 'New house',
    cover: {
      src: '/demo/gables-1.jpg',
      width: 2400,
      height: 1349,
      alt: 'Line drawing of a two-storey house with curved forms and a corner void',
      kind: 'drawing',
    },
    gallery: [],
    hasPage: false,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug && p.hasPage);
}
