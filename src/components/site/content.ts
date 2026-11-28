import paver from "@/assets/paver_blocks_laid.jpg.asset.json";
import jali from "@/assets/terracotta_jali_stock.jpg.asset.json";
import yard from "@/assets/yard_storefront.jpg.asset.json";
import hero from "@/assets/hero_facade.jpg.asset.json";
import facade from "@/assets/commercial_jali_facade.jpg.asset.json";
import boundary from "@/assets/boundary_wall_landscape.jpg.asset.json";
import cladding from "@/assets/cladding_bricks.jpg.asset.json";
import kavelu from "@/assets/roofing_tiles_kavelu.jpg.asset.json";
import aac from "@/assets/aac_blocks.jpg.asset.json";
import type { GalleryItem } from "./Gallery";

export const GALLERY: GalleryItem[] = [
  { src: jali.url, alt: "Ready stock of terracotta jali at Shrii Ram Enterprisesz", caption: "Terracotta jali — ready stock", group: "From our yard" },
  { src: paver.url, alt: "Multi-colour interlocking paver blocks laid in a pattern", caption: "Interlocking paver blocks", group: "From our yard" },
  { src: yard.url, alt: "Shrii Ram Enterprisesz showroom front with jali display", caption: "Our showroom, A.B. Road, Rau", group: "From our yard" },
  { src: hero.url, alt: "Residence facade with brick cladding and jali", caption: "Cladding & jali elevation", group: "Application ideas" },
  { src: facade.url, alt: "Commercial facade with terracotta jali screen", caption: "Jali screen facade", group: "Application ideas" },
  { src: boundary.url, alt: "Brick boundary wall and paver garden path", caption: "Boundary wall & landscaping", group: "Application ideas" },
  { src: cladding.url, alt: "Exposed cladding brick wall", caption: "Cladding brick feature wall", group: "Application ideas" },
  { src: kavelu.url, alt: "Kavelu clay roof tiles", caption: "Kavelu sloped roof", group: "Application ideas" },
  { src: aac.url, alt: "AAC blocks stacked for supply", caption: "AAC blocks for walling", group: "Application ideas" },
];

export const APPLICATIONS = [
  { title: "Residential Construction", text: "AAC blocks, bricks and adhesives for strong, well-finished homes.", img: hero.url },
  { title: "Commercial Buildings", text: "Dependable walling and facade materials for shops, offices and complexes.", img: facade.url },
  { title: "Exterior Architecture", text: "Cladding bricks and terracotta jali for elevations with character.", img: cladding.url },
  { title: "Landscaping", text: "Paver blocks for driveways, walkways, courtyards and gardens.", img: paver.url },
  { title: "Boundary Walls", text: "Red and fly ash bricks with jali accents for secure, attractive boundaries.", img: boundary.url },
  { title: "Modern Architectural Design", text: "Natural materials that bring light, shadow and warmth to modern spaces.", img: jali.url },
];
