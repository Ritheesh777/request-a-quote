// Invented sample data. No real people or companies.
export const samples = [
  { title: "Deep clean a flat before moving in", category: "Cleaning", budgetAed: 450, city: "Dubai", hours: 2,
    quotes: [["Sample Shine Co", 420], ["Example Home Care", 480], ["Demo Cleaners", 395]] },
  { title: "Bedroom AC is leaking water", category: "AC repair", budgetAed: 300, city: "Sharjah", hours: 5,
    quotes: [["Sample Cooling", 250]] },
  { title: "Move a 1-bedroom flat from Al Nahda to Al Reem Island", category: "Moving", budgetAed: 1400, city: "Abu Dhabi", hours: 9,
    quotes: [["Demo Movers", 1350], ["Example Relocation", 1600]] },
  { title: "Fit four ceiling lights in the living room", category: "Electrical", budgetAed: 350, city: "Dubai", hours: 20, quotes: [] },
  { title: "Repaint a villa majlis in off-white", category: "Painting", budgetAed: 2200, city: "Al Ain", hours: 28,
    quotes: [["Sample Painters", 2100], ["Demo Decor", 1950], ["Example Finishes", 2400], ["Test Colour Works", 2250]] },
  { title: "Replace a kitchen sink mixer tap", category: "Plumbing", budgetAed: 180, city: "Ajman", hours: 47,
    quotes: [["Example Plumbing", 160], ["Sample Pipes", 175]] },
  { title: "Mount a 65-inch TV and hide the cables", category: "Handyman", budgetAed: 250, city: "Dubai", hours: 72, quotes: [] },
  { title: "Weekly cleaning for a small office", category: "Cleaning", budgetAed: 900, city: "Umm Al Quwain", hours: 120,
    quotes: [["Demo Cleaners", 850], ["Sample Shine Co", 960]] },
  { title: "Service three split AC units before summer", category: "AC repair", budgetAed: 540, city: "Ras Al Khaimah", hours: 96,
    quotes: [["Demo Air", 500]] },
] satisfies { quotes: [string, number][]; [key: string]: unknown }[];
