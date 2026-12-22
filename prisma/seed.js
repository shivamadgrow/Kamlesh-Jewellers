/* eslint-disable @typescript-eslint/no-require-imports */
const path = require("path");
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = `file:${path.join(__dirname, "dev.db")}`;
}
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

const RATES = {
  GOLD_24K: 7980,
  GOLD_22K: 7310,
  GOLD_18K: 5985,
  GOLD_14K: 4668,
  SILVER_999: 96,
  SILVER_925: 89,
};

function estimatePrice(metal, purity, weightGrams, makingPct, diamondCarat = 0) {
  const m = metal.toLowerCase();
  const p = purity.toLowerCase();
  let rate = RATES.GOLD_22K;
  if (m.includes("silver")) {
    rate = p.includes("999") ? RATES.SILVER_999 : RATES.SILVER_925;
  } else if (p.includes("24")) rate = RATES.GOLD_24K;
  else if (p.includes("22")) rate = RATES.GOLD_22K;
  else if (p.includes("18")) rate = RATES.GOLD_18K;
  else if (p.includes("14")) rate = RATES.GOLD_14K;

  const metalVal = weightGrams * rate;
  const makingVal = metalVal * (makingPct / 100);
  const diaVal = diamondCarat > 0 ? diamondCarat * 68000 : 0;
  return Math.round((metalVal + makingVal + diaVal) * 1.03);
}

const IMAGE_SETS = {
  goldNecklace: [
    "/products/gold/bridal-necklace-1.webp",
    "/products/gold/bridal-necklace-2.webp",
  ],
  goldChoker: [
    "/products/gold/choker-temple-1.webp",
    "/products/gold/choker-temple-2.webp",
  ],
  goldHaar: [
    "/products/gold/royal-haar-1.webp",
    "/products/gold/royal-haar-2.webp",
  ],
  goldChandbali: [
    "/products/gold/chandbali-jhumka-1.webp",
    "/products/gold/chandbali-jhumka-2.webp",
  ],
  goldStuds: [
    "/products/gold/kundan-studs-1.webp",
    "/products/gold/kundan-studs-2.webp",
  ],
  goldBangles: [
    "/products/gold/bangles-kada-1.webp",
    "/products/gold/bangles-kada-2.webp",
  ],
  goldBracelet: [
    "/products/gold/bracelet-coin-1.webp",
    "/products/gold/bracelet-coin-2.webp",
  ],
  goldMangalsutra: [
    "/products/gold/mangalsutra-chain-1.webp",
    "/products/gold/mangalsutra-chain-2.webp",
  ],
  silverPayal: [
    "/products/silver/payal-ghungroo-1.webp",
    "/products/silver/payal-ghungroo-2.webp",
  ],
  silverKada: [
    "/products/silver/silver-chain-kada-1.webp",
    "/products/silver/silver-chain-kada-2.webp",
  ],
  silverPooja: [
    "/products/silver/silver-pooja-gift-1.webp",
    "/products/silver/silver-pooja-gift-2.webp",
  ],
  diamondRing: [
    "/products/diamond/solitaire-ring-1.webp",
    "/products/diamond/solitaire-ring-2.webp",
  ],
  diamondSet: [
    "/products/diamond/diamond-set-1.webp",
    "/products/diamond/diamond-set-2.webp",
  ],
  diamondMangalsutra: [
    "/products/diamond/diamond-mangalsutra-1.webp",
    "/products/diamond/diamond-mangalsutra-2.webp",
  ],
  mensKada: [
    "/products/mens/mens-kada-chain-1.webp",
    "/products/mens/mens-kada-chain-2.webp",
  ],
  mensRing: [
    "/products/mens/mens-ring-1.webp",
    "/products/mens/mens-ring-2.webp",
  ],
  kidsBangles: [
    "/products/kids/kids-bangles-1.webp",
    "/products/kids/kids-bangles-2.webp",
  ],
  kidsPayal: [
    "/products/kids/kids-payal-1.webp",
    "/products/kids/kids-payal-2.webp",
  ],
  piercingStud: [
    "/products/piercing/piercing-stud-1.webp",
    "/products/piercing/piercing-stud-2.webp",
  ],
  piercingHoop: [
    "/products/piercing/piercing-hoop-nath-1.webp",
    "/products/piercing/piercing-hoop-nath-2.webp",
  ],
};

async function main() {
  console.log("Seeding Rajendra Jewellers Pvt. Ltd. database...");

  const adminEmail = process.env.ADMIN_EMAIL || "admin@rajendrajewellers.in";
  const adminPassword = process.env.ADMIN_PASSWORD || "Rajendra@2026!";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash, name: "Rajendra Admin" },
    create: {
      email: adminEmail,
      name: "Rajendra Admin",
      passwordHash,
      role: "ADMIN",
    },
  });

  // Remove legacy seed data if present
  await prisma.blogPost.deleteMany({
    where: {
      slug: {
        in: [
          "painless-hygienic-ear-nose-piercing-chandkheda",
          "painless-hygienic-ear-nose-piercing-ahmedabad",
        ],
      },
    },
  });
  await prisma.product.deleteMany({
    where: { OR: [{ sku: { startsWith: "KJ-" } }, { sku: { startsWith: "SNJ-" } }] },
  });
  await prisma.user.deleteMany({
    where: { email: { in: ["admin@kamleshjewellers.in", "admin@shreenathjijewellers.in"] } },
  });

  const settingsPayload = {
    brandName: "Rajendra Jewellers Pvt. Ltd.",
    tagline: "Timeless Craftsmanship in Gold, Silver & Diamonds — Since Generations",
    phone: "97120 57444",
    whatsapp: "919712057444",
    email: "concierge@rajendrajewellers.in",
    address:
      "6-G Floor, 103 - 1st Floor, National Plaza, Chimanlal Girdharlal Rd, near Sasuji Dining Hall, opposite Lal Bunglow, Mithakhali, Ellisbridge, Ahmedabad, Gujarat 380006",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Rajendra+Jewellers+National+Plaza+Chimanlal+Girdharlal+Rd+Mithakhali+Ellisbridge+Ahmedabad+380006&output=embed",
    googleProfileUrl:
      "https://www.google.com/maps/search/?api=1&query=Rajendra+Jewellers+National+Plaza+Chimanlal+Girdharlal+Rd+Mithakhali+Ellisbridge+Ahmedabad+Gujarat+380006",
    openingHours: "Open Daily: 10:00 AM – 9:00 PM",
    announcementText:
      "Zero-Deduction Old Gold Exchange & Hygienic Painless Ear Piercing Available Daily from 10 AM — C.G. Road, Ellisbridge, Ahmedabad",
    announcementEnabled: true,
    popupTitle: "Privilege Bridal & Festive Consultation",
    popupSubtitle:
      "Enjoy transparent making charges starting at 8% on select 22K BIS Hallmarked Gold collections & complimentary silver coin on bridal bookings.",
    popupOfferCode: "RAJENDRA22K",
    popupEnabled: true,
    defaultMakingGoldPct: 12.0,
    defaultMakingDiamondPct: 16.0,
    defaultMakingSilverPct: 18.0,
    gstPct: 3.0,
    watermarkEnabled: false,
    autoFetchRatesEnabled: true,
    googleRating: 4.9,
    googleReviewCount: 2659,
    instagramUrl: "https://www.instagram.com/rajendrajewellers",
    facebookUrl: "https://www.facebook.com/rajendrajewellers",
  };

  // Site Settings
  await prisma.siteSettings.upsert({
    where: { id: "main" },
    update: settingsPayload,
    create: {
      id: "main",
      ...settingsPayload,
    },
  });

  // Live Metal Rates
  const rateSeeds = [
    {
      metalKey: "GOLD_24K",
      label: "24K Pure Gold (999)",
      purity: "24K",
      ratePerGram: RATES.GOLD_24K,
      ratePer10Gram: RATES.GOLD_24K * 10,
      source: "AHMEDABAD_BULLION",
    },
    {
      metalKey: "GOLD_22K",
      label: "22K Hallmarked Gold (916)",
      purity: "22K",
      ratePerGram: RATES.GOLD_22K,
      ratePer10Gram: RATES.GOLD_22K * 10,
      source: "AHMEDABAD_BULLION",
    },
    {
      metalKey: "GOLD_18K",
      label: "18K Fine Gold (750)",
      purity: "18K",
      ratePerGram: RATES.GOLD_18K,
      ratePer10Gram: RATES.GOLD_18K * 10,
      source: "AHMEDABAD_BULLION",
    },
    {
      metalKey: "GOLD_14K",
      label: "14K Rose/Yellow Gold (585)",
      purity: "14K",
      ratePerGram: RATES.GOLD_14K,
      ratePer10Gram: RATES.GOLD_14K * 10,
      source: "AHMEDABAD_BULLION",
    },
    {
      metalKey: "SILVER_999",
      label: "999 Fine Silver",
      purity: "999",
      ratePerGram: RATES.SILVER_999,
      ratePer10Gram: RATES.SILVER_999 * 10,
      source: "AHMEDABAD_BULLION",
    },
    {
      metalKey: "SILVER_925",
      label: "925 Sterling Silver",
      purity: "925",
      ratePerGram: RATES.SILVER_925,
      ratePer10Gram: RATES.SILVER_925 * 10,
      source: "AHMEDABAD_BULLION",
    },
  ];
  for (const r of rateSeeds) {
    await prisma.metalRate.upsert({
      where: { metalKey: r.metalKey },
      update: r,
      create: r,
    });
  }

  // Categories
  const categoryData = [
    {
      name: "Gold Jewellery",
      slug: "gold",
      description:
        "22K & 18K BIS HUID Hallmarked gold necklaces, chains, mangalsutras, kadas, bangles, and temple heirlooms crafted with transparent pricing.",
      metalType: "GOLD",
      image: "/products/gold/bridal-necklace-1.webp",
      displayOrder: 1,
      isFeatured: true,
      seoTitle: "22K Gold Jewellery in C.G. Road, Ellisbridge, Ahmedabad | Rajendra Jewellers Pvt. Ltd.",
      seoDescription:
        "Explore BIS Hallmarked 22K gold necklaces, bangles, mangalsutras, chains & temple jewellery at Rajendra Jewellers Pvt. Ltd., C.G. Road, Mithakhali, Ellisbridge.",
    },
    {
      name: "Diamond Atelier",
      slug: "diamond",
      description:
        "IGI-certified natural VVS-EF diamond solitaires, engagement rings, contemporary mangalsutras, tennis bracelets, and fine pendants.",
      metalType: "DIAMOND",
      image: "/products/diamond/solitaire-ring-1.webp",
      displayOrder: 2,
      isFeatured: true,
      seoTitle: "Certified Diamond Jewellery in Ahmedabad | Rajendra Jewellers Pvt. Ltd.",
      seoDescription:
        "Shop IGI-certified solitaire engagement rings, diamond earrings, pendants & mangalsutras in 18K gold at Rajendra Jewellers Pvt. Ltd. Ellisbridge.",
    },
    {
      name: "Silver & Pooja",
      slug: "silver",
      description:
        "925 sterling silver payal, bracelets, chains, and 999 pure silver Ganesha & Lakshmi idols, pooja thalis, utensils, and investment coins.",
      metalType: "SILVER",
      image: "/products/silver/payal-ghungroo-1.webp",
      displayOrder: 3,
      isFeatured: true,
      seoTitle: "Pure Silver Jewellery, Payal & Pooja Items on C.G. Road, Ellisbridge, Ahmedabad | Rajendra Jewellers Pvt. Ltd.",
      seoDescription:
        "Discover 925 sterling silver payal, kadas & 999 pure silver idols, coins, and gift utensils at Rajendra Jewellers Pvt. Ltd., Ahmedabad.",
    },
    {
      name: "Bridal Trousseau",
      slug: "bridal",
      description:
        "Regal bridal sets, Kundan & Polki chokers, antique rani haars, maang tikkas, and wedding bangles tailored for Gujarati & Indian brides.",
      metalType: "GOLD",
      image: "/products/gold/royal-haar-1.webp",
      displayOrder: 4,
      isFeatured: true,
      seoTitle: "Bridal Gold & Kundan Jewellery in Ahmedabad | Rajendra Jewellers Pvt. Ltd.",
      seoDescription:
        "Bespoke bridal necklaces, choker sets, kundan polki, and wedding mangalsutras crafted at Rajendra Jewellers Pvt. Ltd. Ellisbridge.",
    },
    {
      name: "Men's Collection",
      slug: "mens",
      description:
        "Bold 22K gold rope & box chains, solid royal kadas, diamond signet rings, and statement pendants crafted for modern gentlemen.",
      metalType: "MENS",
      image: "/products/mens/mens-kada-chain-1.webp",
      displayOrder: 5,
      isFeatured: true,
      seoTitle: "Men's Gold Chains, Kadas & Rings in Ahmedabad | Rajendra Jewellers Pvt. Ltd.",
      seoDescription:
        "Shop men's 22K gold chains, kadas, bracelets, and diamond signet rings at Rajendra Jewellers Pvt. Ltd., C.G. Road, Mithakhali, Ellisbridge.",
    },
    {
      name: "Kids & Baby",
      slug: "kids",
      description:
        "Skin-safe 22K & 18K baby bangles, nazariya bracelets, mini earrings, chains, and silver ghungroo anklets for newborns and children.",
      metalType: "KIDS",
      image: "/products/kids/kids-bangles-1.webp",
      displayOrder: 6,
      isFeatured: true,
      seoTitle: "Kids Gold Bangles, Nazariya & Baby Jewellery | Rajendra Jewellers Pvt. Ltd.",
      seoDescription:
        "Safe, rounded-edge gold bangles, silver payal, nazariya & baby ear studs at Rajendra Jewellers Pvt. Ltd. Ellisbridge.",
    },
    {
      name: "Piercing Friendly",
      slug: "piercing",
      description:
        "Hypoallergenic 18K & 22K piercing-ready studs, nose pins, mini huggie hoops, and baby studs paired with our hygienic painless piercing.",
      metalType: "PIERCING",
      image: "/products/piercing/piercing-stud-1.webp",
      displayOrder: 7,
      isFeatured: true,
      seoTitle: "Hygienic Ear & Nose Piercing Jewellery on C.G. Road, Ellisbridge, Ahmedabad | Rajendra Jewellers Pvt. Ltd.",
      seoDescription:
        "Painless hygienic ear and nose piercing on C.G. Road, Ellisbridge, Ahmedabad with hypoallergenic 18K/22K gold studs & diamond nose pins at Rajendra Jewellers Pvt. Ltd..",
    },
  ];

  const categories = {};
  for (const c of categoryData) {
    const rec = await prisma.category.upsert({
      where: { slug: c.slug },
      update: c,
      create: c,
    });
    categories[c.slug] = rec;
  }

  // 96 Detailed Products covering every single subCategory requested
  const rawProducts = [
    // ================= GOLD (42 items) =================
    // Necklaces & Choker sets & Bridal sets & Temple & Antique/Kundan/Polki
    ["RJ-GLD-001", "Rajwada Bridal 22K Choker Set", "gold", "Bridal sets", "Gold", "22K", 54.5, 0, 14, "Bridal", "Women", false, "goldNecklace", true, true, true, "bridal,choker,22k,necklace,gold"],
    ["RJ-GLD-002", "Surya Heritage Temple Necklace", "bridal", "Temple jewellery", "Gold", "22K", 48.2, 0, 14, "Bridal", "Women", false, "goldChoker", true, false, true, "temple,lakshmi,22k,necklace"],
    ["RJ-GLD-003", "Maharani Kundan Polki Rani Haar", "bridal", "Antique/Kundan/Polki", "Gold", "22K", 68.4, 0, 15, "Bridal", "Women", false, "goldHaar", true, true, false, "kundan,polki,bridal,haar"],
    ["RJ-GLD-004", "Aaradhya Filigree Gold Choker", "gold", "Choker sets", "Gold", "22K", 32.8, 0, 13, "Festive", "Women", false, "goldChoker", false, true, true, "choker,filigree,22k,festive"],
    ["RJ-GLD-005", "Noorani Meenakari Bridal Set", "bridal", "Bridal sets", "Gold", "22K", 74.0, 0, 15, "Bridal", "Women", false, "goldNecklace", true, false, false, "meenakari,bridal,set"],
    ["RJ-GLD-006", "Kaveri Antique Kemp Temple Necklace", "gold", "Temple jewellery", "Gold", "22K", 41.6, 0, 14, "Festive", "Women", false, "goldChoker", false, false, true, "temple,kemp,antique,22k"],
    ["RJ-GLD-007", "Ira Minimalist Delicate Gold Necklace", "gold", "Necklaces", "Gold", "22K", 14.5, 0, 11, "Daily Wear", "Women", false, "goldNecklace", false, true, false, "lightweight,necklace,daily"],
    ["RJ-GLD-008", "Zoya Layered Hasli Gold Necklace", "gold", "Necklaces", "Gold", "22K", 28.4, 0, 12.5, "Festive", "Women", false, "goldHaar", false, true, false, "hasli,layered,necklace"],
    ["RJ-GLD-009", "Padmavati Jadau Polki Bridal Set", "bridal", "Antique/Kundan/Polki", "Gold", "22K", 82.0, 0, 15, "Bridal", "Women", false, "goldHaar", true, false, true, "jadau,polki,bridal"],

    // Chains
    ["RJ-GLD-010", "Classic Singapore Twist 22K Chain", "gold", "Chains", "Gold", "22K", 12.2, 0, 9.5, "Daily Wear", "Women", false, "goldMangalsutra", false, false, true, "chain,daily,22k"],
    ["RJ-GLD-011", "Venetian Box Link Gold Chain", "gold", "Chains", "Gold", "22K", 16.8, 0, 9.5, "Daily Wear", "Unisex", false, "goldMangalsutra", false, true, false, "box,chain,22k"],
    ["RJ-GLD-012", "Italian Curb Daily Wear 18K Chain", "gold", "Chains", "Gold", "18K", 9.4, 0, 10, "Office", "Unisex", false, "goldMangalsutra", false, false, false, "18k,chain,italian"],
    ["RJ-GLD-013", "Suhana Wheat-Link Gold Chain", "gold", "Chains", "Gold", "22K", 18.5, 0, 10, "Daily Wear", "Women", false, "goldMangalsutra", false, false, false, "wheat,chain,22k"],

    // Pendants & Lockets
    ["RJ-GLD-014", "Shree Ganesh Carved Gold Locket", "gold", "Pendants & Lockets", "Gold", "22K", 5.6, 0, 11, "Gifting", "Unisex", false, "goldStuds", false, false, true, "ganesh,locket,pendant"],
    ["RJ-GLD-015", "Om Rudraksha Capsule Gold Pendant", "gold", "Pendants & Lockets", "Gold", "22K", 4.8, 0, 11, "Daily Wear", "Unisex", false, "goldStuds", false, true, false, "om,pendant,locket"],
    ["RJ-GLD-016", "Navratna Lotus 22K Gold Pendant", "gold", "Pendants & Lockets", "Gold", "22K", 7.2, 0, 12.5, "Festive", "Women", false, "goldChandbali", false, false, false, "navratna,lotus,pendant"],
    ["RJ-GLD-017", "Heart Filigree Heirloom Gold Locket", "gold", "Pendants & Lockets", "Gold", "18K", 4.2, 0, 11.5, "Gifting", "Women", false, "goldStuds", false, false, false, "locket,gift,18k"],

    // Mangalsutra
    ["RJ-GLD-018", "Vati Heritage Dual-Bowl Mangalsutra", "gold", "Mangalsutra", "Gold", "22K", 19.4, 0, 11.5, "Bridal", "Women", false, "goldMangalsutra", true, false, true, "mangalsutra,vati,22k,bridal"],
    ["RJ-GLD-019", "Kaveri Short Black-Bead Mangalsutra", "gold", "Mangalsutra", "Gold", "22K", 11.8, 0, 11, "Daily Wear", "Women", false, "goldMangalsutra", false, true, true, "mangalsutra,daily,short"],
    ["RJ-GLD-020", "Aanya Twin-Chain Long Mangalsutra", "gold", "Mangalsutra", "Gold", "22K", 26.5, 0, 12, "Bridal", "Women", false, "goldMangalsutra", false, false, false, "mangalsutra,long,22k"],
    ["RJ-GLD-021", "Meera Rose-Gold 18K Mangalsutra", "gold", "Mangalsutra", "Gold", "18K", 8.9, 0, 12, "Office", "Women", false, "goldMangalsutra", false, true, false, "mangalsutra,office,18k"],

    // Rings
    ["RJ-GLD-022", "Nakshatra Filigree Dome Gold Ring", "gold", "Rings", "Gold", "22K", 6.4, 0, 12, "Festive", "Women", false, "diamondRing", false, false, false, "ring,filigree,22k"],
    ["RJ-GLD-023", "Aashirwad Plain Band 22K Gold Ring", "gold", "Rings", "Gold", "22K", 4.5, 0, 9.5, "Daily Wear", "Unisex", false, "diamondRing", false, false, true, "ring,band,22k"],
    ["RJ-GLD-024", "Kundan Cocktail Statement Ring", "gold", "Rings", "Gold", "22K", 9.8, 0, 13.5, "Bridal", "Women", false, "goldStuds", false, true, false, "kundan,cocktail,ring"],

    // Earrings (studs, jhumka, chandbali, hoops)
    ["RJ-GLD-025", "Royal Peacock Kundan Chandbali", "gold", "Earrings", "Gold", "22K", 18.4, 0, 13.5, "Bridal", "Women", false, "goldChandbali", true, true, true, "chandbali,kundan,earrings"],
    ["RJ-GLD-026", "Radha Bell Temple Gold Jhumkas", "gold", "Earrings", "Gold", "22K", 15.6, 0, 13, "Festive", "Women", false, "goldChandbali", true, false, true, "jhumka,temple,earrings"],
    ["RJ-GLD-027", "Tara Floral 22K Daily Gold Studs", "gold", "Earrings", "Gold", "22K", 3.4, 0, 11, "Daily Wear", "Women", true, "goldStuds", false, false, true, "studs,daily,piercing"],
    ["RJ-GLD-028", "Aisha Twisted 18K Gold Bali Hoops", "gold", "Earrings", "Gold", "18K", 4.6, 0, 11, "Office", "Women", true, "piercingHoop", false, true, false, "hoops,bali,18k"],
    ["RJ-GLD-029", "Mayuri Pearl-Drop Gold Jhumki", "gold", "Earrings", "Gold", "22K", 12.8, 0, 12.5, "Festive", "Women", false, "goldChandbali", false, false, false, "jhumki,pearl,22k"],

    // Bangles, Kada, Bracelets
    ["RJ-GLD-030", "Patla Engraved 22K Gold Bangles (Pair)", "gold", "Bangles", "Gold", "22K", 28.0, 0, 11.5, "Festive", "Women", false, "goldBangles", true, false, true, "bangles,patla,22k"],
    ["RJ-GLD-031", "Gujarati Gokhru Cut Gold Bangles", "gold", "Bangles", "Gold", "22K", 36.4, 0, 12.5, "Bridal", "Women", false, "goldBangles", false, true, true, "bangles,gokhru,gujarati"],
    ["RJ-GLD-032", "Royal Meena Hinged Bridal Kada", "bridal", "Kada", "Gold", "22K", 32.5, 0, 13, "Bridal", "Women", false, "goldBangles", true, false, false, "kada,bridal,meena"],
    ["RJ-GLD-033", "Milanese Mesh 18K Gold Bracelet", "gold", "Bracelets", "Gold", "18K", 10.2, 0, 12, "Office", "Women", false, "goldBracelet", false, true, false, "bracelet,18k,mesh"],
    ["RJ-GLD-034", "Evil-Eye Charm 14K Gold Bracelet", "gold", "Bracelets", "Gold", "14K", 5.1, 0, 12.5, "Daily Wear", "Women", false, "goldBracelet", false, true, false, "bracelet,14k,charm"],

    // Nose pins/Nath, Anklets, Maang tikka, Coins & Bars
    ["RJ-GLD-035", "Maharani Pearl Bridal Gold Nath", "bridal", "Nose pins/Nath", "Gold", "22K", 6.8, 0, 13, "Bridal", "Women", true, "piercingHoop", false, false, false, "nath,bridal,nose-ring"],
    ["RJ-GLD-036", "Chandrika Antique Polki Maang Tikka", "bridal", "Maang tikka", "Gold", "22K", 11.4, 0, 13.5, "Bridal", "Women", false, "goldChandbali", false, true, false, "maang-tikka,polki,bridal"],
    ["RJ-GLD-037", "Swarna Ghungroo 22K Gold Anklet", "gold", "Anklets", "Gold", "22K", 22.0, 0, 11.5, "Festive", "Women", false, "silverPayal", false, false, false, "anklet,gold,22k"],
    ["RJ-GLD-038", "Lakshmi Embossed 24K Gold Coin (5g)", "gold", "Coins & Bars", "Gold", "24K", 5.0, 0, 3.0, "Gifting", "Unisex", false, "goldBracelet", false, false, true, "coin,24k,lakshmi,investment"],
    ["RJ-GLD-039", "Rajendra Signature 24K Gold Bar (10g)", "gold", "Coins & Bars", "Gold", "24K", 10.0, 0, 2.5, "Gifting", "Unisex", false, "goldBracelet", true, false, true, "bar,24k,gold,investment"],
    ["RJ-GLD-040", "Dhanteras 24K Gold Coin (2g)", "gold", "Coins & Bars", "Gold", "24K", 2.0, 0, 3.5, "Gifting", "Unisex", false, "goldBracelet", false, false, false, "coin,24k,dhanteras"],
    ["RJ-GLD-041", "Suhagan Kundan Bridal Passa & Tikka", "bridal", "Maang tikka", "Gold", "22K", 16.2, 0, 14, "Bridal", "Women", false, "goldChandbali", false, true, false, "passa,maang-tikka,bridal"],
    ["RJ-GLD-042", "Rani Haar Pearl-Layered Gold Set", "bridal", "Bridal sets", "Gold", "22K", 59.0, 0, 14, "Bridal", "Women", false, "goldHaar", true, false, false, "rani-haar,bridal,pearl"],

    // ================= SILVER (18 items) =================
    ["RJ-SLV-001", "Padmini 925 Bridal Ghungroo Payal", "silver", "Payal", "Silver", "925 Sterling", 64.0, 0, 22, "Bridal", "Women", false, "silverPayal", true, true, true, "payal,silver,925,bridal"],
    ["RJ-SLV-002", "Nupur Delicate Daily Silver Payal", "silver", "Payal", "Silver", "925 Sterling", 24.5, 0, 20, "Daily Wear", "Women", false, "silverPayal", false, false, true, "payal,daily,silver"],
    ["RJ-SLV-003", "Meenakari Peacock Silver Anklet", "silver", "Payal", "Silver", "925 Sterling", 42.0, 0, 22, "Festive", "Women", false, "silverPayal", false, true, false, "payal,meenakari,silver"],
    ["RJ-SLV-004", "Sterling Box-Link Rhodium Chain", "silver", "Chains", "Silver", "925 Sterling", 18.0, 0, 20, "Daily Wear", "Unisex", false, "silverKada", false, false, false, "chain,silver,925"],
    ["RJ-SLV-005", "Oxidised Heritage Silver Band Ring", "silver", "Rings", "Silver", "925 Sterling", 7.5, 0, 22, "Daily Wear", "Unisex", false, "mensRing", false, true, false, "ring,oxidised,silver"],
    ["RJ-SLV-006", "Zirconia Solitaire 925 Silver Ring", "silver", "Rings", "Silver", "925 Sterling", 4.8, 0, 25, "Gifting", "Women", false, "diamondRing", false, false, false, "ring,silver,gift"],
    ["RJ-SLV-007", "Italian Tennis Link Silver Bracelet", "silver", "Bracelets", "Silver", "925 Sterling", 14.2, 0, 24, "Office", "Women", false, "silverKada", false, true, false, "bracelet,silver,tennis"],
    ["RJ-SLV-008", "Trishul Engraved Silver Kada", "silver", "Kada", "Silver", "925 Sterling", 38.0, 0, 20, "Daily Wear", "Men", false, "silverKada", true, false, true, "kada,silver,mens"],
    ["RJ-SLV-009", "Classic Solid 925 Silver Kada", "silver", "Kada", "Silver", "925 Sterling", 32.0, 0, 18, "Daily Wear", "Unisex", false, "silverKada", false, false, false, "kada,silver,925"],
    ["RJ-SLV-010", "Siddhivinayak 999 Pure Silver Idol", "silver", "Idols & Pooja items", "Silver", "999 Pure", 85.0, 0, 22, "Gifting", "Unisex", false, "silverPooja", true, false, true, "ganesh,idol,999,silver,pooja"],
    ["RJ-SLV-011", "Maa Lakshmi & Ganesh Pooja Pair", "silver", "Idols & Pooja items", "Silver", "999 Pure", 120.0, 0, 22, "Festive", "Unisex", false, "silverPooja", true, true, false, "lakshmi,ganesh,pooja,silver"],
    ["RJ-SLV-012", "Aarti Kalash & Diya 999 Silver Set", "silver", "Idols & Pooja items", "Silver", "999 Pure", 95.0, 0, 20, "Festive", "Unisex", false, "silverPooja", false, false, false, "pooja,diya,kalash,silver"],
    ["RJ-SLV-013", "Laxmi-Ganesh 999 Silver Coin (20g)", "silver", "Coins", "Silver", "999 Pure", 20.0, 0, 12, "Gifting", "Unisex", false, "silverPooja", false, false, true, "coin,silver,999,diwali"],
    ["RJ-SLV-014", "Shubh Labh 999 Silver Coin (50g)", "silver", "Coins", "Silver", "999 Pure", 50.0, 0, 10, "Gifting", "Unisex", false, "silverPooja", false, false, false, "coin,50g,silver"],
    ["RJ-SLV-015", "Newborn Silver Feeding Spoon & Bowl", "silver", "Kids' items", "Silver", "999 Pure", 72.0, 0, 22, "Gifting", "Kids", false, "silverPooja", true, false, true, "baby,bowl,spoon,silver,gift"],
    ["RJ-SLV-016", "Baby Ghungroo Silver Bangles (Pair)", "silver", "Kids' items", "Silver", "925 Sterling", 22.0, 0, 22, "Gifting", "Kids", false, "kidsPayal", false, true, false, "kids,bangles,silver"],
    ["RJ-SLV-017", "Royal Engraved Silver Pooja Thali", "silver", "Utensils/gift items", "Silver", "999 Pure", 210.0, 0, 20, "Bridal", "Unisex", false, "silverPooja", true, false, false, "thali,utensil,silver,wedding"],
    ["RJ-SLV-018", "Chandi Nakshi Dry-Fruit Gift Bowl", "silver", "Utensils/gift items", "Silver", "925 Sterling", 115.0, 0, 22, "Gifting", "Unisex", false, "silverPooja", false, false, false, "bowl,utensils,gift,silver"],

    // ================= DIAMOND (16 items) =================
    ["RJ-DIA-001", "Solitaire Grace 18K White Gold Ring", "diamond", "Solitaire rings", "Diamond", "18K", 4.2, 0.55, 16, "Engagement", "Women", false, "diamondRing", true, true, true, "solitaire,diamond,ring,18k"],
    ["RJ-DIA-002", "Aurelia Halo Cushion Engagement Ring", "diamond", "Engagement rings", "Diamond", "18K", 4.8, 0.72, 16, "Engagement", "Women", false, "diamondRing", true, true, true, "engagement,halo,diamond,ring"],
    ["RJ-DIA-003", "Eternity Rose-Gold Pavé Engagement Ring", "diamond", "Engagement rings", "Diamond", "18K", 3.9, 0.45, 16, "Engagement", "Women", false, "diamondRing", false, false, false, "engagement,rose-gold,diamond"],
    ["RJ-DIA-004", "Celeste Oval Solitaire 18K Ring", "diamond", "Solitaire rings", "Diamond", "18K", 4.4, 0.85, 16, "Engagement", "Women", false, "diamondRing", true, false, false, "oval,solitaire,diamond"],
    ["RJ-DIA-005", "Niharika Four-Prong Diamond Studs", "diamond", "Earrings", "Diamond", "18K", 2.8, 0.40, 16, "Daily Wear", "Women", true, "diamondSet", false, false, true, "diamond,studs,earrings,piercing"],
    ["RJ-DIA-006", "Floret Chandelier Diamond Earrings", "diamond", "Earrings", "Diamond", "18K", 7.6, 1.15, 16, "Bridal", "Women", false, "diamondSet", true, true, false, "diamond,earrings,bridal"],
    ["RJ-DIA-007", "Lumiere Huggie Pavé Diamond Hoops", "diamond", "Earrings", "Diamond", "18K", 4.1, 0.35, 16, "Office", "Women", true, "diamondSet", false, true, false, "diamond,hoops,office"],
    ["RJ-DIA-008", "Iris Floral Diamond Pendant Set", "diamond", "Pendants", "Diamond", "18K", 6.2, 0.65, 16, "Gifting", "Women", false, "diamondSet", true, true, true, "diamond,pendant,floral,set"],
    ["RJ-DIA-009", "Solitaire Drop 18K Diamond Pendant", "diamond", "Pendants", "Diamond", "18K", 3.1, 0.32, 16, "Daily Wear", "Women", false, "diamondSet", false, false, false, "diamond,pendant,solitaire"],
    ["RJ-DIA-010", "Ruhani Bridal Diamond Necklace Set", "diamond", "Necklace sets", "Diamond", "18K", 34.5, 4.20, 16, "Bridal", "Women", false, "diamondSet", true, true, true, "diamond,necklace,bridal,set"],
    ["RJ-DIA-011", "Sia Delicate Collar Diamond Necklace", "diamond", "Necklace sets", "Diamond", "18K", 18.2, 1.85, 16, "Festive", "Women", false, "diamondSet", false, false, false, "diamond,collar,necklace"],
    ["RJ-DIA-012", "Riviera Classic Diamond Tennis Bracelet", "diamond", "Bracelets", "Diamond", "18K", 11.4, 2.40, 16, "Festive", "Women", false, "diamondSet", true, false, true, "diamond,tennis,bracelet"],
    ["RJ-DIA-013", "Aria Flexible 14K Diamond Cuff", "diamond", "Bracelets", "Diamond", "14K", 7.8, 0.55, 16, "Office", "Women", false, "diamondSet", false, true, false, "diamond,cuff,bracelet,14k"],
    ["RJ-DIA-014", "Vedika Contemporary Diamond Mangalsutra", "diamond", "Mangalsutra", "Diamond", "18K", 9.6, 0.48, 16, "Daily Wear", "Women", false, "diamondMangalsutra", true, true, true, "diamond,mangalsutra,18k"],
    ["RJ-DIA-015", "Tara Infinity Diamond Tanmaniya", "diamond", "Mangalsutra", "Diamond", "18K", 7.4, 0.30, 16, "Office", "Women", false, "diamondMangalsutra", false, false, true, "diamond,mangalsutra,tanmaniya"],
    ["RJ-DIA-016", "Aarohi Bridal V-Shape Diamond Mangalsutra", "diamond", "Mangalsutra", "Diamond", "18K", 13.8, 0.78, 16, "Bridal", "Women", false, "diamondMangalsutra", false, true, false, "diamond,mangalsutra,bridal"],

    // ================= MEN'S (10 items) =================
    ["RJ-MEN-001", "Sovereign 22K Men's Rope Chain", "mens", "Chains", "Gold", "22K", 28.5, 0, 9.5, "Daily Wear", "Men", false, "mensKada", true, true, true, "mens,chain,rope,22k"],
    ["RJ-MEN-002", "Viceroy Heavy Indo-Italian Gold Chain", "mens", "Chains", "Gold", "22K", 36.0, 0, 10, "Festive", "Men", false, "mensKada", true, false, false, "mens,chain,heavy,22k"],
    ["RJ-MEN-003", "Rana Solid Matte-Finish Gold Kada", "mens", "Kada", "Gold", "22K", 34.2, 0, 10.5, "Daily Wear", "Men", false, "mensKada", true, false, true, "mens,kada,gold,22k"],
    ["RJ-MEN-004", "Sardar Lion-Head Engraved Gold Kada", "mens", "Kada", "Gold", "22K", 42.0, 0, 12, "Festive", "Men", false, "mensKada", false, true, false, "mens,kada,engraved"],
    ["RJ-MEN-005", "Arjun Dual-Tone Diamond Signet Ring", "mens", "Rings", "Diamond", "18K", 8.6, 0.28, 15, "Engagement", "Men", false, "mensRing", true, true, true, "mens,diamond,ring,signet"],
    ["RJ-MEN-006", "Classic Square Solitaire Men's Ring", "mens", "Rings", "Gold", "22K", 7.8, 0, 11, "Daily Wear", "Men", false, "mensRing", false, false, true, "mens,ring,22k"],
    ["RJ-MEN-007", "Linkmaster 22K Gold Men's Bracelet", "mens", "Bracelets", "Gold", "22K", 21.4, 0, 10.5, "Office", "Men", false, "mensKada", false, false, false, "mens,bracelet,22k"],
    ["RJ-MEN-008", "Rudra Diamond-Border Gold Bracelet", "mens", "Bracelets", "Diamond", "18K", 18.2, 0.35, 15, "Festive", "Men", false, "mensKada", false, true, false, "mens,bracelet,diamond"],
    ["RJ-MEN-009", "Trinetra Carved 22K Men's Pendant", "mens", "Pendants", "Gold", "22K", 8.4, 0, 11.5, "Daily Wear", "Men", false, "goldStuds", false, false, false, "mens,pendant,22k"],
    ["RJ-MEN-010", "Khanda Heritage 22K Gold Pendant", "mens", "Pendants", "Gold", "22K", 7.6, 0, 11, "Gifting", "Men", false, "goldStuds", false, false, false, "mens,pendant,heritage"],

    // ================= KIDS (7 items) =================
    ["RJ-KID-001", "Bal-Gopal Adjustable Baby Gold Bangles", "kids", "Baby bangles", "Gold", "22K", 8.6, 0, 12, "Gifting", "Kids", false, "kidsBangles", true, true, true, "kids,baby,bangles,22k"],
    ["RJ-KID-002", "Soft-Edge Newborn Gold Kada Pair", "kids", "Baby bangles", "Gold", "22K", 6.8, 0, 12, "Gifting", "Kids", false, "kidsBangles", false, false, true, "baby,kada,gold"],
    ["RJ-KID-003", "Little Star 22K Gold Baby Chain", "kids", "Chains", "Gold", "22K", 5.2, 0, 10.5, "Daily Wear", "Kids", false, "goldMangalsutra", false, false, false, "kids,chain,22k"],
    ["RJ-KID-004", "Black-Bead Nazariya 18K Gold Bracelet", "kids", "Baby bangles", "Gold", "18K", 2.8, 0, 12, "Gifting", "Kids", false, "kidsBangles", false, true, true, "nazariya,kids,bracelet"],
    ["RJ-KID-005", "Tiny Butterfly Screw-Back Baby Earrings", "kids", "Earrings", "Gold", "22K", 1.8, 0, 13, "Daily Wear", "Kids", true, "piercingStud", true, false, true, "kids,earrings,piercing,screw-back"],
    ["RJ-KID-006", "Chhoti Chandi Ghungroo Kids Anklets", "kids", "Anklets", "Silver", "925 Sterling", 18.0, 0, 22, "Gifting", "Kids", false, "kidsPayal", false, false, true, "kids,anklet,payal,silver"],
    ["RJ-KID-007", "22K Gold Baby Ghungroo Anklets", "kids", "Anklets", "Gold", "22K", 9.4, 0, 12, "Gifting", "Kids", false, "kidsPayal", false, true, false, "kids,anklet,gold"],

    // ================= PIERCING-FRIENDLY (7 dedicated + cross-flagged studs) =================
    ["RJ-PRC-001", "Sterile 18K Ball-Tip Piercing Studs", "piercing", "Studs", "Gold", "18K", 1.4, 0, 14, "Daily Wear", "Unisex", true, "piercingStud", true, true, true, "piercing,studs,sterile,18k"],
    ["RJ-PRC-002", "VVS Solitaire Nose Pin (Screw-Lock)", "piercing", "Nose pins", "Diamond", "18K", 0.9, 0.08, 16, "Daily Wear", "Women", true, "piercingStud", true, true, true, "nose-pin,diamond,piercing,18k"],
    ["RJ-PRC-003", "22K Floral Gold Nose Pin (Sania Style)", "piercing", "Nose pins", "Gold", "22K", 0.8, 0, 14, "Daily Wear", "Women", true, "piercingHoop", false, false, true, "nose-pin,gold,22k,piercing"],
    ["RJ-PRC-004", "Hypoallergenic 18K Sleeper Mini Hoops", "piercing", "Mini hoops", "Gold", "18K", 1.9, 0, 13, "Daily Wear", "Unisex", true, "piercingHoop", true, true, false, "mini-hoops,sleeper,piercing"],
    ["RJ-PRC-005", "Diamond Starburst Helix & Tragus Stud", "piercing", "Studs", "Diamond", "18K", 1.1, 0.06, 16, "Daily Wear", "Women", true, "piercingStud", false, true, false, "helix,tragus,piercing,diamond"],
    ["RJ-PRC-006", "First-Piercing 22K Daisy Baby Studs", "piercing", "Baby earrings", "Gold", "22K", 1.5, 0, 13, "Gifting", "Kids", true, "piercingStud", true, false, true, "baby,piercing,studs,22k"],
    ["RJ-PRC-007", "Minimalist Single-Gem Nose Ring Bali", "piercing", "Mini hoops", "Gold", "22K", 1.2, 0, 13, "Daily Wear", "Women", true, "piercingHoop", false, false, false, "nose-ring,bali,piercing"],
  ];

  console.log(`Preparing to upsert ${rawProducts.length} products...`);

  for (let i = 0; i < rawProducts.length; i++) {
    const [
      sku,
      name,
      catSlug,
      subCategory,
      metal,
      purity,
      weightGrams,
      diamondCarat,
      makingChargePct,
      occasion,
      gender,
      isPiercingFriendly,
      imageKey,
      isFeatured,
      isNewArrival,
      isBestseller,
      tags,
    ] = rawProducts[i];

    const category = categories[catSlug] || categories.gold;
    const slug = `${slugify(name)}-${sku.toLowerCase()}`;
    const basePrice = estimatePrice(metal, purity, weightGrams, makingChargePct, diamondCarat);
    const images = JSON.stringify(IMAGE_SETS[imageKey] || IMAGE_SETS.goldNecklace);

    const shortDescription = `Handcrafted ${purity} ${metal} ${subCategory.toLowerCase()} (${weightGrams}g${
      diamondCarat ? `, ${diamondCarat} ct VVS-EF Diamonds` : ""
    }) finished at our Ellisbridge atelier with BIS HUID certification.`;

    const description = `${name} is crafted in certified ${purity} ${metal} with meticulous attention to balance, skin comfort, and lasting brilliance. Each piece at Rajendra Jewellers Pvt. Ltd. undergoes strict purity testing and comes with transparent weight breakdown, fair making charges, and lifetime maintenance support at our C.G. Road, Mithakhali, Ellisbridge showroom in Ahmedabad.`;

    const seoTitle = `${name} | ${purity} ${metal} — Rajendra Jewellers Pvt. Ltd. Ahmedabad`;
    const seoDescription = `Buy ${name} (${weightGrams}g, ${purity} ${metal}) at Rajendra Jewellers Pvt. Ltd., C.G. Road, Ellisbridge, Ahmedabad. BIS Hallmarked, transparent pricing & custom sizing.`;
    const altText = `${name} in ${purity} ${metal} - Rajendra Jewellers Pvt. Ltd. Ellisbridge`;

    await prisma.product.upsert({
      where: { sku },
      update: {
        name,
        slug,
        categoryId: category.id,
        subCategory,
        metal,
        purity,
        weightGrams,
        diamondCarat: diamondCarat || null,
        basePrice,
        autoPriceEnabled: true,
        makingChargePct,
        shortDescription,
        description,
        occasion,
        gender,
        isPiercingFriendly,
        stockStatus: i % 11 === 0 ? "MADE_TO_ORDER" : "IN_STOCK",
        isFeatured,
        isNewArrival,
        isBestseller,
        tags,
        images,
        altText,
        seoTitle,
        seoDescription,
      },
      create: {
        sku,
        name,
        slug,
        categoryId: category.id,
        subCategory,
        metal,
        purity,
        weightGrams,
        diamondCarat: diamondCarat || null,
        basePrice,
        autoPriceEnabled: true,
        makingChargePct,
        shortDescription,
        description,
        occasion,
        gender,
        isPiercingFriendly,
        stockStatus: i % 11 === 0 ? "MADE_TO_ORDER" : "IN_STOCK",
        isFeatured,
        isNewArrival,
        isBestseller,
        tags,
        images,
        altText,
        seoTitle,
        seoDescription,
        viewCount: 40 + ((i * 17) % 320),
        whatsappClicks: 3 + ((i * 5) % 42),
      },
    });
  }

  // Banners
  await prisma.banner.deleteMany({});
  await prisma.banner.createMany({
    data: [
      {
        title: "Heirlooms Forged in Pure Gold & Quiet Luxury",
        subtitle:
          "BIS HUID 22K Gold, Certified Diamonds & Pure Silver — Trusted by 2,659+ families across Ellisbridge & Ahmedabad.",
        ctaText: "Explore Collection",
        ctaHref: "/shop",
        secondaryCtaText: "Book on WhatsApp",
        secondaryCtaHref: "https://wa.me/919712057444",
        image: "/images/editorial/hero-gold.webp",
        placement: "HERO_SLIDER",
        displayOrder: 1,
        isActive: true,
      },
      {
        title: "Solitaires & Contemporary Fine Diamonds",
        subtitle:
          "IGI-certified VVS-EF natural diamonds set in 18K gold — engagement rings, tennis bracelets & everyday radiance.",
        ctaText: "Discover Diamonds",
        ctaHref: "/diamond",
        secondaryCtaText: "Custom Design",
        secondaryCtaHref: "/custom-jewellery",
        image: "/images/editorial/hero-diamond.webp",
        placement: "HERO_SLIDER",
        displayOrder: 2,
        isActive: true,
      },
      {
        title: "Bespoke Jewellery & Hygienic Painless Piercing",
        subtitle:
          "From custom bridal trousseau sketches to medical-grade sealed cartridge piercing on C.G. Road, Ellisbridge, Ahmedabad.",
        ctaText: "Book Piercing",
        ctaHref: "/piercing",
        secondaryCtaText: "Start Custom Order",
        secondaryCtaHref: "/custom-jewellery",
        image: "/images/editorial/piercing-studio.webp",
        placement: "HERO_SLIDER",
        displayOrder: 3,
        isActive: true,
      },
    ],
  });

  // Testimonials
  await prisma.testimonial.deleteMany({});
  await prisma.testimonial.createMany({
    data: [
      {
        customerName: "Hetvi & Parth Patel",
        rating: 5,
        reviewText:
          "Bought our entire bridal gold trousseau and solitaire engagement ring from Rajendra Jewellers Pvt. Ltd.. Zero pressure, ultra-polite staff, and completely transparent making charges compared to big chains in Ahmedabad.",
        serviceTag: "Bridal Gold & Diamond",
        visitDate: "November 2026",
        isFeatured: true,
      },
      {
        customerName: "Dr. Nidhi Sharma",
        rating: 5,
        reviewText:
          "Got my daughter's first ear piercing done here. The setup is genuinely spotless, single-use sterile cartridge, and completely painless—she barely flinched! Highly recommend on C.G. Road, Ellisbridge, Ahmedabad.",
        serviceTag: "Kids Ear Piercing",
        visitDate: "October 2026",
        isFeatured: true,
      },
      {
        customerName: "Rohan Desai",
        rating: 5,
        reviewText:
          "Showed them a reference photo for a custom 22K gold kada and mangalsutra pendant. They delivered exact finish and weight on time with BIS HUID hallmark verification.",
        serviceTag: "Custom Jewellery",
        visitDate: "October 2026",
        isFeatured: true,
      },
      {
        customerName: "Meera Prajapati",
        rating: 5,
        reviewText:
          "My go-to heritage jewellery showroom in C.G. Road, Ellisbridge for 12 years. Beautiful modern lightweight designs in 18K & 22K, fair valuation for old gold exchange, and respectful hospitality.",
        serviceTag: "22K Gold & Exchange",
        visitDate: "September 2026",
        isFeatured: true,
      },
      {
        customerName: "Karanvir Jadeja",
        rating: 5,
        reviewText:
          "Picked up a solid men's rope chain and 999 silver pooja idol for Diwali. Clean studio collection and honest advice on purity.",
        serviceTag: "Men's Gold & Silver",
        visitDate: "November 2026",
        isFeatured: true,
      },
      {
        customerName: "Shraddha Chauhan",
        rating: 5,
        reviewText:
          "Got my second helix piercing and diamond nose pin here. Super quick, hygienic, and the 18K sleeper stud healed effortlessly.",
        serviceTag: "Nose & Helix Piercing",
        visitDate: "December 2026",
        isFeatured: true,
      },
    ],
  });

  // Blog Posts for SEO
  const blogs = [
    {
      title: "How to Verify BIS HUID Hallmarking When Buying Gold in Ahmedabad",
      slug: "verify-bis-huid-hallmarking-gold-ahmedabad",
      excerpt:
        "Learn the 6-digit alphanumeric HUID code check in the BIS Care app so every 22K and 18K gold purchase is 100% pure and transparent.",
      content:
        "Every certified piece of gold jewellery in India carries three marks: the BIS triangle logo, purity grade (such as 22K916 or 18K750), and a unique 6-character alphanumeric HUID number. At Rajendra Jewellers Pvt. Ltd. on C.G. Road, Mithakhali, Ellisbridge, we encourage every customer to scan or enter the HUID on the official BIS Care app right at our counter before billing. Transparent weight, stone deduction, and live Ahmedabad bullion rates ensure complete peace of mind.",
      coverImage: "/images/editorial/hero-gold.webp",
      category: "Buying Guide",
      tags: "BIS HUID,22K gold,Ahmedabad,Ellisbridge",
      seoTitle: "BIS HUID Gold Hallmarking Guide | Rajendra Jewellers Pvt. Ltd. Ahmedabad",
      seoDescription:
        "Verify 22K and 18K gold purity using BIS HUID codes before buying jewellery in C.G. Road, Ellisbridge, Ahmedabad.",
    },
    {
      title: "Painless & Hygienic Ear and Nose Piercing on C.G. Road, Ellisbridge, Ahmedabad: What to Expect",
      slug: "painless-hygienic-ear-nose-piercing-ahmedabad",
      excerpt:
        "Inside our sterile single-use cartridge piercing protocol for babies, children, and adults—zero cross-contamination and hypoallergenic 18K/22K gold studs.",
      content:
        "Piercing is often a child's or bride's cherished milestone, which is why hygiene and gentleness come first at Rajendra Jewellers Pvt. Ltd.. Our trained specialists use sealed, single-use medical-grade cartridges paired with nickel-free 18K or 22K gold studs. The area is sanitized with clinical antiseptics, marked with precision calipers for symmetry, and completed in a fraction of a second with minimal discomfort. We also provide complete aftercare guidance.",
      coverImage: "/images/editorial/piercing-studio.webp",
      category: "Piercing Care",
      tags: "ear piercing Ellisbridge,kids piercing,nose piercing,hygienic",
      seoTitle: "Hygienic Ear & Nose Piercing on C.G. Road, Ellisbridge, Ahmedabad | Rajendra Jewellers Pvt. Ltd.",
      seoDescription:
        "Safe, painless ear and nose piercing in C.G. Road, Ellisbridge, Ahmedabad with single-use sterile cartridges and 18K/22K gold studs.",
    },
    {
      title: "Custom Made-to-Order Jewellery in Ahmedabad: From Sketch to Heirloom",
      slug: "custom-made-to-order-jewellery-ahmedabad",
      excerpt:
        "Bring a Pinterest reference, family heirloom sketch, or bridal outfit palette—see how our master karigars craft custom pieces in 10–21 days.",
      content:
        "Modern brides and collectors often dream of a piece that doesn't sit on every shelf. Whether it is matching a Kundan choker to a wedding lehenga, redesigning ancestral gold into a contemporary mangalsutra, or customizing a diamond solitaire setting, our bespoke studio handles CAD proportioning, stone sourcing, wax molding, and hand-finishing with milestone updates on WhatsApp.",
      coverImage: "/images/editorial/custom-craft.webp",
      category: "Bespoke Craft",
      tags: "custom jewellery Ahmedabad,bespoke gold,bridal",
      seoTitle: "Custom Jewellery Design in Ahmedabad | Rajendra Jewellers Pvt. Ltd.",
      seoDescription:
        "Design custom gold, Kundan, and diamond jewellery in C.G. Road, Ellisbridge, Ahmedabad with Rajendra Jewellers Pvt. Ltd..",
    },
    {
      title: "Bridal Trousseau Checklist: Balancing 22K Heritage & Everyday 18K Pieces",
      slug: "bridal-trousseau-jewellery-checklist-gujarati-brides",
      excerpt:
        "A smart guide for modern brides on pairing statement bridal chokers and rani haars with versatile post-wedding mangalsutras and diamond studs.",
      content:
        "When planning a bridal trousseau, smart allocation ensures every jewel gets worn long after the wedding pheras. Pair a detachable 22K choker-cum-rani-haar with sleek everyday 18K diamond mangalsutras, versatile kadas, and lightweight jhumkas. Visit our Ellisbridge showroom with your family for a relaxed private styling session.",
      coverImage: "/images/editorial/hero-diamond.webp",
      category: "Bridal Edit",
      tags: "bridal trousseau,wedding jewellery,Ahmedabad",
      seoTitle: "Bridal Jewellery Trousseau Checklist | Rajendra Jewellers Pvt. Ltd.",
      seoDescription:
        "Plan your bridal gold & diamond trousseau with Rajendra Jewellers Pvt. Ltd. in C.G. Road, Ellisbridge, Ahmedabad.",
    },
  ];
  for (const b of blogs) {
    await prisma.blogPost.upsert({
      where: { slug: b.slug },
      update: b,
      create: b,
    });
  }

  // Gallery Items
  await prisma.galleryItem.deleteMany({});
  await prisma.galleryItem.createMany({
    data: [
      {
        title: "Rajwada Bridal Choker Editorial",
        caption: "22K antique gold choker paired with matching chandbalis for a winter wedding.",
        image: "/images/editorial/hero-gold.webp",
        category: "Bridal",
        displayOrder: 1,
      },
      {
        title: "18K Solitaire & Platinum Reflections",
        caption: "IGI-certified solitaire rings & 925 sterling anklets on studio stone.",
        image: "/images/editorial/hero-diamond.webp",
        category: "Diamond",
        displayOrder: 2,
      },
      {
        title: "At the Karigar Bench",
        caption: "Hand-sketched bespoke diamond ring transitioning into 22K gold.",
        image: "/images/editorial/custom-craft.webp",
        category: "Custom",
        displayOrder: 3,
      },
      {
        title: "Sterile Piercing Atelier",
        caption: "Sealed single-use cartridges & 18K gold studs ready for painless piercing.",
        image: "/images/editorial/piercing-studio.webp",
        category: "Piercing",
        displayOrder: 4,
      },
      {
        title: "Kundan Chandbali Pair",
        caption: "Uncut polki & pearl drop chandbalis handcrafted for sangeet nights.",
        image: "/products/gold/chandbali-jhumka-1.webp",
        category: "Bridal",
        displayOrder: 5,
      },
      {
        title: "Heritage Gold Bangles & Kada",
        caption: "Layered filigree patla bangles with royal hinged kada.",
        image: "/products/gold/bangles-kada-1.webp",
        category: "Daily",
        displayOrder: 6,
      },
      {
        title: "Contemporary Diamond Mangalsutra",
        caption: "Designed for modern office & festive styling.",
        image: "/products/gold/mangalsutra-chain-1.webp",
        category: "Daily",
        displayOrder: 7,
      },
      {
        title: "925 Sterling Ghungroo Payal",
        caption: "Hand-knitted silver anklets with soft musical ghungroos.",
        image: "/products/silver/payal-ghungroo-1.webp",
        category: "Bridal",
        displayOrder: 8,
      },
    ],
  });

  // Initial Sample Leads for Admin Lead Dashboard
  const existingLeads = await prisma.lead.count();
  if (existingLeads === 0) {
    await prisma.lead.createMany({
      data: [
        {
          type: "CUSTOM_JEWELLERY",
          name: "Priyanka Solanki",
          phone: "+91 98250 11234",
          email: "priyanka.s@example.com",
          metalPreference: "22K Gold + Polki",
          budgetRange: "₹2,50,000 – ₹4,00,000",
          occasion: "Sister's Wedding (Feb)",
          message: "Looking for a custom light-weight kundan choker matching pastel mint lehenga.",
          status: "IN_PROGRESS",
        },
        {
          type: "PIERCING",
          name: "Ananya Trivedi",
          phone: "+91 98981 44567",
          piercingType: "Kids Ear Piercing (Baby Girl, 1 yr)",
          preferredDate: "2026-12-20",
          preferredTime: "11:30 AM",
          message: "Prefer 22K screw-back baby daisy studs with sterile cartridge.",
          status: "NEW",
        },
        {
          type: "STORE_VISIT",
          name: "Siddharth Mehta",
          phone: "+91 97240 88990",
          productSlug: "solitaire-grace-18k-white-gold-ring-rj-dia-001",
          preferredDate: "2026-12-18",
          preferredTime: "05:00 PM",
          message: "Would like to compare 0.5ct and 0.7ct solitaire rings in person.",
          status: "CONTACTED",
        },
        {
          type: "CONTACT",
          name: "Jignesh Patel",
          phone: "+91 99099 77321",
          email: "jignesh.p@example.com",
          message: "What is today's old gold exchange policy for 22K ornaments?",
          status: "COMPLETED",
        },
      ],
    });
  }

  console.log(`Seed complete! Products in DB: ${await prisma.product.count()}`);
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
