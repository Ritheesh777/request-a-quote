import { AirVent, Droplets, Hammer, type LucideIcon, PaintRoller, Sparkles, Truck, Wrench, Zap } from "lucide-react";
import type { PhotoSource } from "@/shared/components/photo";
import acRepairA from "@/photos/ac-repair-a.jpg";
import acRepairB from "@/photos/ac-repair-b.jpg";
import cleaningA from "@/photos/cleaning-a.jpg";
import cleaningB from "@/photos/cleaning-b.jpg";
import electricalA from "@/photos/electrical-a.jpg";
import electricalB from "@/photos/electrical-b.jpg";
import handymanA from "@/photos/handyman-a.jpg";
import handymanB from "@/photos/handyman-b.jpg";
import home from "@/photos/home.jpg";
import movingA from "@/photos/moving-a.jpg";
import movingB from "@/photos/moving-b.jpg";
import paintingA from "@/photos/painting-a.jpg";
import paintingB from "@/photos/painting-b.jpg";
import plumbingA from "@/photos/plumbing-a.jpg";
import plumbingB from "@/photos/plumbing-b.jpg";

export const HOME_PHOTO: PhotoSource = { image: home, focus: "22% 50%" };

/** Icon, photos and an example title for each category. */
const looks: Record<string, { Icon: LucideIcon; photos: [PhotoSource, PhotoSource]; example: string }> = {
  Cleaning: {
    Icon: Sparkles,
    photos: [
      { image: cleaningA, focus: "50% 10%" },
      { image: cleaningB, focus: "45% 8%" },
    ],
    example: "Deep clean a 2-bedroom flat",
  },
  "AC repair": {
    Icon: AirVent,
    photos: [
      { image: acRepairA, focus: "40% 10%" },
      { image: acRepairB, focus: "42% 35%" },
    ],
    example: "Bedroom AC is leaking water",
  },
  Plumbing: {
    Icon: Droplets,
    photos: [
      { image: plumbingA, focus: "66% 45%" },
      { image: plumbingB, focus: "46% 15%" },
    ],
    example: "Fix a leaking kitchen tap",
  },
  Electrical: {
    Icon: Zap,
    photos: [
      { image: electricalA, focus: "32% 8%" },
      { image: electricalB, focus: "70% 40%" },
    ],
    example: "Fit four ceiling lights",
  },
  Painting: {
    Icon: PaintRoller,
    photos: [
      { image: paintingA, focus: "46% 15%" },
      { image: paintingB, focus: "70% 35%" },
    ],
    example: "Repaint the living room",
  },
  Moving: {
    Icon: Truck,
    photos: [
      { image: movingA, focus: "58% 10%" },
      { image: movingB, focus: "66% 12%" },
    ],
    example: "Move a 1-bedroom flat",
  },
  Handyman: {
    Icon: Hammer,
    photos: [
      { image: handymanA, focus: "42% 12%" },
      { image: handymanB, focus: "46% 28%" },
    ],
    example: "Mount a 65-inch TV",
  },
};

const fallback = { Icon: Wrench, photos: [HOME_PHOTO, HOME_PHOTO], example: "Fix a leaking kitchen tap" };

export const categoryLook = (category: string) => looks[category] ?? fallback;

/** Each category has two photos. They take turns every eight requests, so a list does not repeat one photo. */
export const requestPhoto = (request: { id: number; category: string }) =>
  categoryLook(request.category).photos[Math.floor(request.id / 8) % 2];
