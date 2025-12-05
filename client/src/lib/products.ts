// todo: remove mock functionality - replace with API calls

import heroBanner from '@assets/generated_images/stationery_hero_banner_image.png';
import penFinderBanner from '@assets/generated_images/pen_finder_banner_image.png';
import labelFinderBanner from '@assets/generated_images/label_finder_banner_image.png';
import carouselYellow from '@assets/generated_images/carousel_banner_yellow.png';
import carouselMint from '@assets/generated_images/carousel_banner_mint.png';
import ballpointPen from '@assets/generated_images/premium_ballpoint_pen_product.png';
import gelPenSet from '@assets/generated_images/gel_pen_set_product.png';
import notebooks from '@assets/generated_images/pastel_notebooks_stack.png';
import labelMaker from '@assets/generated_images/label_maker_product.png';
import markersSet from '@assets/generated_images/markers_set_product.png';
import fountainPen from '@assets/generated_images/fountain_pen_product.png';
import stickyNotes from '@assets/generated_images/sticky_notes_product.png';
import highlighters from '@assets/generated_images/highlighters_set_product.png';
import mechanicalPencil from '@assets/generated_images/mechanical_pencil_product.png';
import washiTape from '@assets/generated_images/washi_tape_product.png';
import writingCategory from '@assets/generated_images/writing_category_image.png';
import paperCategory from '@assets/generated_images/paper_category_image.png';
import labelingCategory from '@assets/generated_images/labeling_category_image.png';
import markersCategory from '@assets/generated_images/markers_category_image.png';

export const BANNERS = {
  hero: heroBanner,
  penFinder: penFinderBanner,
  labelFinder: labelFinderBanner,
  carousel: [heroBanner, carouselYellow, carouselMint],
};

export const CATEGORIES = [
  { id: 'writing', name: 'Writing', image: writingCategory, color: 'bg-love-pink/10' },
  { id: 'paper', name: 'Paper', image: paperCategory, color: 'bg-love-blue/10' },
  { id: 'labeling', name: 'Labeling', image: labelingCategory, color: 'bg-love-mint/10' },
  { id: 'markers', name: 'Markers', image: markersCategory, color: 'bg-love-yellow/10' },
];

export const BRANDS = [
  'Croxley',
  'Dymo',
  'Sharpie',
  'Parker',
  'Paper Mate',
  'Waterman',
  'Pilot',
  'Staedtler',
  'Faber-Castell',
  'Zebra',
];

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  isNew?: boolean;
  isSale?: boolean;
  description: string;
  penType?: string;
  inkColor?: string;
  labelType?: string;
  labelSize?: string;
  sku: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Premium Ballpoint Pen',
    brand: 'Parker',
    category: 'writing',
    price: 299,
    image: ballpointPen,
    rating: 5,
    isNew: true,
    description: 'A premium ballpoint pen with smooth ink flow and elegant design. Perfect for everyday writing.',
    penType: 'Ballpoint',
    inkColor: 'Black',
    sku: 'PKR-BP-001',
  },
  {
    id: 2,
    name: 'Rainbow Gel Pen Set',
    brand: 'Paper Mate',
    category: 'writing',
    price: 149,
    originalPrice: 199,
    image: gelPenSet,
    rating: 4,
    isSale: true,
    description: '12-piece gel pen set in vibrant rainbow colors. Great for journaling and creative projects.',
    penType: 'Gel',
    inkColor: 'Multi',
    sku: 'PM-GEL-012',
  },
  {
    id: 3,
    name: 'Pastel Notebook Collection',
    brand: 'Croxley',
    category: 'paper',
    price: 89,
    image: notebooks,
    rating: 5,
    description: 'Beautiful pastel notebooks in 4 colors. Lined pages with quality paper.',
    sku: 'CRX-NB-004',
  },
  {
    id: 4,
    name: 'Professional Label Maker',
    brand: 'Dymo',
    category: 'labeling',
    price: 599,
    image: labelMaker,
    rating: 5,
    isNew: true,
    description: 'Create professional labels for home and office. Easy to use with multiple tape sizes.',
    labelType: 'Tape',
    labelSize: '12mm',
    sku: 'DYM-LM-001',
  },
  {
    id: 5,
    name: 'Permanent Markers Set',
    brand: 'Sharpie',
    category: 'markers',
    price: 129,
    image: markersSet,
    rating: 4,
    description: 'Assorted permanent markers in 8 colors. Quick-drying and fade-resistant.',
    sku: 'SHP-PM-008',
  },
  {
    id: 6,
    name: 'Rose Gold Fountain Pen',
    brand: 'Waterman',
    category: 'writing',
    price: 899,
    originalPrice: 1099,
    image: fountainPen,
    rating: 5,
    isSale: true,
    description: 'Elegant fountain pen with rose gold finish. Includes converter for bottled ink.',
    penType: 'Fountain',
    inkColor: 'Blue',
    sku: 'WTM-FP-RG1',
  },
  {
    id: 7,
    name: 'Colorful Sticky Notes',
    brand: 'Croxley',
    category: 'paper',
    price: 45,
    image: stickyNotes,
    rating: 4,
    description: 'Pastel sticky notes in various sizes. Strong adhesive that removes cleanly.',
    sku: 'CRX-SN-100',
  },
  {
    id: 8,
    name: 'Neon Highlighter Pack',
    brand: 'Staedtler',
    category: 'markers',
    price: 79,
    image: highlighters,
    rating: 5,
    isNew: true,
    description: '5 neon highlighters with chisel tip. Bright colors for easy text marking.',
    sku: 'STD-HL-005',
  },
  {
    id: 9,
    name: 'Professional Mechanical Pencil',
    brand: 'Pilot',
    category: 'writing',
    price: 159,
    image: mechanicalPencil,
    rating: 4,
    description: 'Premium mechanical pencil with metal body. 0.5mm lead for precise writing.',
    penType: 'Mechanical Pencil',
    inkColor: 'Graphite',
    sku: 'PLT-MP-05',
  },
  {
    id: 10,
    name: 'Decorative Washi Tape Set',
    brand: 'Faber-Castell',
    category: 'labeling',
    price: 69,
    image: washiTape,
    rating: 4,
    isSale: true,
    originalPrice: 99,
    description: '10 rolls of decorative washi tape in various patterns. Perfect for crafts.',
    labelType: 'Tape',
    labelSize: '15mm',
    sku: 'FC-WT-010',
  },
  {
    id: 11,
    name: 'Precision Gel Pen',
    brand: 'Zebra',
    category: 'writing',
    price: 49,
    image: gelPenSet,
    rating: 4,
    description: 'Ultra-smooth gel pen with 0.7mm tip. Ideal for smooth writing.',
    penType: 'Gel',
    inkColor: 'Black',
    sku: 'ZBR-GP-07',
  },
  {
    id: 12,
    name: 'Label Tape Refills',
    brand: 'Dymo',
    category: 'labeling',
    price: 149,
    image: labelMaker,
    rating: 5,
    description: 'Pack of 3 label tape refills. Compatible with most Dymo label makers.',
    labelType: 'Labels',
    labelSize: '24mm',
    sku: 'DYM-LT-003',
  },
];

export const PEN_TYPES = ['Ballpoint', 'Gel', 'Fountain', 'Mechanical Pencil', 'Rollerball'];
export const INK_COLORS = ['Black', 'Blue', 'Red', 'Green', 'Multi', 'Graphite'];
export const LABEL_TYPES = ['Tape', 'Stickers', 'Labels'];
export const LABEL_SIZES = ['6mm', '9mm', '12mm', '18mm', '24mm'];
