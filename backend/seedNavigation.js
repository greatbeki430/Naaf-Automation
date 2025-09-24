const mongoose = require("mongoose");
const Navigation = require("./models/Navigation");

const navigationData = [
  // Header navigation
  { title: "Home", path: "/", type: "header", section: "main", order: 1 },
  {
    title: "Dashboard",
    path: "/dashboard",
    type: "header",
    section: "main",
    order: 2,
    requireAuth: true,
  },
  {
    title: "Workflows",
    path: "/workflows",
    type: "header",
    section: "main",
    order: 3,
    requireAuth: true,
  },
  {
    title: "Builder",
    path: "/builder",
    type: "header",
    section: "main",
    order: 4,
    requireAuth: true,
  },
  {
    title: "Pricing",
    path: "/pricing",
    type: "header",
    section: "main",
    order: 5,
  },
  {
    title: "Features",
    path: "#",
    type: "header",
    section: "features",
    order: 6,
    isDropdown: true,
    dropdownItems: [
      {
        title: "App Integrations",
        path: "/integrations",
        description: "Connect your favorite apps and services",
      },
      {
        title: "Templates",
        path: "/templates",
        description: "Pre-built automation templates",
      },
      {
        title: "API",
        path: "/api",
        description: "Developer API and documentation",
      },
      {
        title: "AI Assistant",
        path: "/ai",
        description: "AI-powered workflow suggestions",
      },
    ],
  },
  {
    title: "Resources",
    path: "#",
    type: "header",
    section: "resources",
    order: 7,
    isDropdown: true,
    dropdownItems: [
      {
        title: "Documentation",
        path: "/docs",
        description: "Guides and tutorials",
      },
      { title: "Blog", path: "/blog", description: "Latest news and articles" },
      {
        title: "Community",
        path: "/community",
        description: "Join our user community",
      },
      {
        title: "Webinars",
        path: "/webinars",
        description: "Live and recorded sessions",
      },
      {
        title: "Help Center",
        path: "/help",
        description: "Get support and help",
      },
    ],
  },

  // Footer navigation
  {
    title: "Features",
    path: "/features",
    type: "footer",
    section: "product",
    order: 1,
  },
  {
    title: "Pricing",
    path: "/pricing",
    type极速: "footer",
    section: "product",
    order: 2,
  },
  {
    title: "Integrations",
    path: "/integrations",
    type: "footer",
    section: "product",
    order: 3,
  },
  {
    title: "Updates",
    path: "/updates",
    type: "footer",
    section: "product",
    order极速: 4,
  },
  {
    title: "About",
    path: "/about",
    type: "footer",
    section: "company",
    order: 1,
  },
  {
    title: "Blog",
    path: "/blog",
    type: "footer",
    section: "company",
    order: 2,
  },
  {
    title: "Careers",
    path: "/careers",
    type: "footer",
    section: "company",
    order: 3,
  },
  {
    title: "Press",
    path: "/press",
    type: "footer",
    section: "company",
    order: 4,
  },
  {
    title: "Help Center",
    path: "/help",
    type: "footer",
    section: "support",
    order: 1,
  },
  {
    title: "Contact",
    path: "/contact",
    type: "footer",
    section: "support",
    order: 2,
  },
  {
    title: "Documentation",
    path: "/docs",
    type: "footer",
    section: "support",
    order: 3,
  },
  {
    title: "Status",
    path: "/status",
    type: "footer",
    section: "support",
    order: 4,
  },
  {
    title: "Privacy",
    path: "/privacy",
    type: "footer",
    section: "legal",
    order: 1,
  },
  {
    title: "Terms",
    path: "/terms",
    type: "footer",
    section: "legal",
    order: 2,
  },
  {
    title: "Security",
    path: "/security",
    type: "footer",
    section: "legal",
    order: 3,
  },
  {
    title: "Compliance",
    path: "/compliance",
    type: "footer",
    section: "legal",
    order: 4,
  },
];

const seedDatabase = async () => {
  try {
    // Replace with your MongoDB connection string
    await mongoose.connect("mongodb://localhost:27017/your-database-name", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("Connected to MongoDB");

    // Clear existing data
    await Navigation.deleteMany({});
    console.log("Cleared existing navigation data");

    // Insert new data
    await Navigation.insertMany(navigationData);
    console.log("Navigation data seeded successfully");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding navigation data:", error);
    process.exit(1);
  }
};

seedDatabase();
