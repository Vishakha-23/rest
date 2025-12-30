
export const RESTAURANT_INFO = {
  name: "Savor & Sage",
  tagline: "A Culinary Journey of Earth & Elegance",
  address: "123 Culinary Avenue, Food District, FD 90210",
  phone: "(555) 123-4567",
  email: "reservations@savorsage.com",
  hours: [
    { day: "Mon-Thu", time: "11:00 AM - 10:00 PM" },
    { day: "Fri-Sat", time: "11:00 AM - 11:00 PM" },
    { day: "Sun", time: "10:00 AM - 9:00 PM" }
  ],
  socials: {
    facebook: "#",
    instagram: "#",
    twitter: "#",
    tiktok: "#"
  }
};

export const MENU_CATEGORIES = ["Appetizers", "Main Course", "Desserts", "Beverages", "Specials"];

export const MENU_ITEMS = [
  {
    id: 1,
    name: "Truffle Arancini",
    description: "Crispy risotto balls infused with black truffle, served with garlic aioli.",
    price: 14,
    category: "Appetizers",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=800",
    dietary: ["Vegetarian"]
  },
  {
    id: 2,
    name: "Pan-Seared Scallops",
    description: "Jumbo scallops with cauliflower purée and crispy pancetta.",
    price: 22,
    category: "Appetizers",
    image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&q=80&w=800",
    dietary: ["Gluten-Free"]
  },
  {
    id: 3,
    name: "Herb-Crusted Lamb Rack",
    description: "Served with fondant potatoes, seasonal greens, and red wine jus.",
    price: 38,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1544510808-91bcbee1df55?auto=format&fit=crop&q=80&w=800",
    dietary: ["Gluten-Free"]
  },
  {
    id: 4,
    name: "Wild Mushroom Risotto",
    description: "Arborio rice, porcini mushrooms, parmesan crisp, and truffle oil.",
    price: 26,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800",
    dietary: ["Vegetarian", "Gluten-Free"]
  },
  {
    id: 5,
    name: "Dark Chocolate Fondant",
    description: "Warm molten center, served with Madagascar vanilla bean ice cream.",
    price: 12,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1617305855683-d2d7732e77b4?auto=format&fit=crop&q=80&w=800",
    dietary: ["Vegetarian"]
  },
  {
    id: 6,
    name: "Lemon Basil Tart",
    description: "Zesty lemon curd with a hint of basil in a buttery pastry shell.",
    price: 10,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800",
    dietary: ["Vegetarian"]
  },
  {
    id: 7,
    name: "Artisan Kombucha",
    description: "House-fermented kombucha with seasonal fruits.",
    price: 6,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1556742526-795a8eac090e?auto=format&fit=crop&q=80&w=800",
    dietary: ["Vegan", "Gluten-Free"]
  },
  {
    id: 8,
    name: "Signature Old Fashioned",
    description: "Bourbon, smoked maple syrup, angostura bitters, orange peel.",
    price: 16,
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
    dietary: ["Vegan", "Gluten-Free"]
  },
  {
    id: 9,
    name: "Chef's Tasting Menu",
    description: "A 5-course journey through our seasonal favorites with wine pairing.",
    price: 95,
    category: "Specials",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800",
    dietary: []
  }
];

export const REVIEWS = [
  {
    id: 1,
    name: "Emily Thompson",
    rating: 5,
    text: "The ambiance is unmatched, and the truffle arancini are to die for! A perfect spot for our anniversary.",
    source: "Google"
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 5,
    text: "Exquisite flavors and presentation. The staff was incredibly attentive. Highly recommend the lamb rack.",
    source: "Yelp"
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    rating: 4,
    text: "Lovely atmosphere. The desserts were the highlight of the evening. Will definitely return.",
    source: "Google"
  }
];

export const TEAM = [
  {
    name: "Adrian Sage",
    role: "Executive Chef",
    bio: "With over 20 years of experience in Michelin-starred kitchens, Chef Adrian brings a philosophy of sustainable luxury to every plate.",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Elena Ross",
    role: "Sous Chef",
    bio: "Elena's passion for pastry and precision makes her an invaluable asset to the Savor & Sage family.",
    image: "https://images.unsplash.com/photo-1581299894007-3a156402f13e?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Marcus Thorne",
    role: "Sommelier",
    bio: "Marcus curates our extensive wine list, ensuring the perfect pairing for every meal.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
  }
];

export const GALLERY_IMAGES = [
  { id: 1, src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800", category: "Interior" },
  { id: 2, src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800", category: "Food" },
  { id: 3, src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800", category: "Food" },
  { id: 4, src: "https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?auto=format&fit=crop&q=80&w=800", category: "Interior" },
  { id: 5, src: "https://images.unsplash.com/photo-1466978913421-dad938667254?auto=format&fit=crop&q=80&w=800", category: "Food" },
  { id: 6, src: "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?auto=format&fit=crop&q=80&w=800", category: "Events" }
];
