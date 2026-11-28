import aac from "@/assets/aac_blocks.jpg.asset.json";
import jali from "@/assets/terracotta_jali_stock.jpg.asset.json";
import cladding from "@/assets/cladding_bricks.jpg.asset.json";
import paver from "@/assets/paver_blocks_laid.jpg.asset.json";
import red from "@/assets/red_bricks.jpg.asset.json";
import flyash from "@/assets/fly_ash_bricks.jpg.asset.json";
import cover from "@/assets/cover_blocks.jpg.asset.json";
import kavelu from "@/assets/roofing_tiles_kavelu.jpg.asset.json";
import aggregates from "@/assets/aggregates.jpg.asset.json";
import adhesive from "@/assets/construction_adhesives.jpg.asset.json";
import jaliFacade from "@/assets/commercial_jali_facade.jpg.asset.json";
import boundary from "@/assets/boundary_wall_landscape.jpg.asset.json";
import hero from "@/assets/hero_facade.jpg.asset.json";

export type Category = "Blocks & Bricks" | "Architectural" | "Landscaping" | "Roofing" | "Site Essentials";

export interface Product {
  slug: string;
  name: string;
  category: Category;
  short: string;
  description: string;
  applications: string[];
  images: { src: string; alt: string }[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "aac-blocks",
    name: "AAC Blocks",
    category: "Blocks & Bricks",
    short: "Lightweight blocks for faster, cleaner masonry work.",
    description:
      "Autoclaved aerated concrete blocks are a popular choice for modern walling. Their light weight makes handling easier on site, and their even size supports neat, quick masonry for homes and commercial buildings.",
    applications: ["Internal and external walls", "Residential buildings", "Commercial and multi-storey projects", "Partition walls"],
    images: [{ src: aac.url, alt: "Stacked AAC blocks at a construction materials yard" }],
  },
  {
    slug: "terracotta-jali",
    name: "Terracotta Jali",
    category: "Architectural",
    short: "Natural ventilation with beautiful light and shadow.",
    description:
      "Terracotta jali blocks bring natural ventilation, soft daylight and a timeless architectural character to any elevation. Available in ready stock at our yard — come and see the patterns in person.",
    applications: ["Front elevations", "Screen walls and partitions", "Staircase and balcony screens", "Boundary wall accents"],
    images: [
      { src: jali.url, alt: "Ready stock of terracotta jali blocks at Shrii Ram Enterprisesz" },
      { src: jaliFacade.url, alt: "Terracotta jali screen on a building facade" },
    ],
  },
  {
    slug: "cladding-bricks",
    name: "Cladding Bricks",
    category: "Architectural",
    short: "Exposed-brick character for modern elevations.",
    description:
      "Cladding bricks give walls the warm, crafted look of exposed brickwork. Ideal for feature walls, facades and interiors that need a refined natural finish.",
    applications: ["Exterior facades", "Interior feature walls", "Columns and pillars", "Commercial frontages"],
    images: [
      { src: cladding.url, alt: "Wall finished with terracotta cladding bricks" },
      { src: hero.url, alt: "Residence facade with brick cladding and jali" },
    ],
  },
  {
    slug: "paver-blocks",
    name: "Paver Blocks",
    category: "Landscaping",
    short: "Durable, colourful paving for every outdoor surface.",
    description:
      "Interlocking paver blocks create strong, attractive outdoor surfaces. Mix colours and patterns to define driveways, walkways and courtyards.",
    applications: ["Driveways and parking", "Walkways and footpaths", "Courtyards and gardens", "Society and campus roads"],
    images: [
      { src: paver.url, alt: "Red, yellow and grey interlocking paver blocks laid in a pattern" },
      { src: boundary.url, alt: "Garden path of paver blocks beside a brick boundary wall" },
    ],
  },
  {
    slug: "red-bricks",
    name: "Red Bricks",
    category: "Blocks & Bricks",
    short: "Trusted clay bricks for strong, lasting walls.",
    description:
      "Classic red clay bricks remain a dependable choice for load-bearing and boundary walls across residential and commercial construction.",
    applications: ["Load-bearing walls", "Boundary walls", "Residential construction", "Foundations and plinths"],
    images: [{ src: red.url, alt: "Stack of red clay bricks" }],
  },
  {
    slug: "fly-ash-bricks",
    name: "Fly Ash Bricks",
    category: "Blocks & Bricks",
    short: "Uniform, eco-conscious bricks for everyday building.",
    description:
      "Fly ash bricks offer a uniform size and smooth finish, making them a practical, eco-conscious option for walls in all kinds of projects.",
    applications: ["Walls and partitions", "Residential buildings", "Industrial sheds", "Boundary walls"],
    images: [{ src: flyash.url, alt: "Grey fly ash bricks stacked on pallets" }],
  },
  {
    slug: "cover-blocks",
    name: "Cover Blocks",
    category: "Site Essentials",
    short: "Keep reinforcement correctly spaced for concrete work.",
    description:
      "Cover blocks hold steel reinforcement at the right distance from the formwork so concrete covers the steel properly in slabs, beams and columns.",
    applications: ["Roof slabs", "Beams and columns", "Footings", "RCC work of all sizes"],
    images: [{ src: cover.url, alt: "Concrete cover blocks placed on steel reinforcement" }],
  },
  {
    slug: "roofing-tiles-kavelu",
    name: "Roofing Tiles (Kavelu)",
    category: "Roofing",
    short: "Traditional clay roofing with natural cooling.",
    description:
      "Kavelu clay roofing tiles bring a traditional look and natural comfort to sloped roofs, verandas and farmhouses.",
    applications: ["Sloped roofs", "Farmhouses and resorts", "Verandas and gazebos", "Heritage-style homes"],
    images: [{ src: kavelu.url, alt: "Terracotta kavelu roofing tiles on a sloped roof" }],
  },
  {
    slug: "aggregates",
    name: "Aggregates",
    category: "Site Essentials",
    short: "Crushed stone and sand for concrete and base work.",
    description:
      "Construction aggregates for concrete, plaster and base layers — supplied for both small home projects and bulk site requirements.",
    applications: ["Concrete mixes", "Road and paver base", "Plaster and masonry", "Foundation work"],
    images: [{ src: aggregates.url, alt: "Piles of crushed stone aggregates and sand" }],
  },
  {
    slug: "construction-adhesives",
    name: "Construction Adhesives",
    category: "Site Essentials",
    short: "Block and tile adhesives for neat, strong bonding.",
    description:
      "Adhesives for fixing blocks, tiles and cladding, helping your team achieve cleaner joints and dependable bonding.",
    applications: ["AAC block jointing", "Tile fixing", "Cladding installation", "Repair work"],
    images: [{ src: adhesive.url, alt: "Trowel applying construction adhesive" }],
  },
];

export const CATEGORIES: Category[] = ["Blocks & Bricks", "Architectural", "Landscaping", "Roofing", "Site Essentials"];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
