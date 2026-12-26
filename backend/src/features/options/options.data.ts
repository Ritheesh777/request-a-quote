/** The allowed choices. The frontend loads these from GET /api/options, so they live in one place. */
export const CATEGORIES = [
  "Cleaning",
  "AC repair",
  "Plumbing",
  "Electrical",
  "Painting",
  "Moving",
  "Handyman",
] as const;

export const CITIES = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Al Ain",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
] as const;
