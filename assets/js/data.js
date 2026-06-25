// ReviewShield AI - Mock Database Store

const PRODUCTS_DB = {
  "amazon.com/sony-wh1000xm5": {
    id: "sony-headphones",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    brand: "Sony",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    url: "https://www.amazon.in/Sony-WH-1000XM5-Cancelling-Coaxing-Cancellation/dp/B0B3C425JH",
    rating: 4.6,
    totalReviews: 8420,
    trustScore: 88,
    reviewsBreakdown: {
      fakePercent: 12,
      realPercent: 88,
      verifiedPurchases: 91,
      suspiciousAccounts: 4
    },
    sentiment: {
      positive: 78,
      neutral: 14,
      negative: 8
    },
    prices: [
      { site: "Amazon", price: "₹29,990", rating: 4.6, url: "#", badge: "Direct Seller" },
      { site: "Flipkart", price: "₹31,500", rating: 4.4, url: "#", badge: "" },
      { site: "Croma", price: "₹29,999", rating: 4.5, url: "#", badge: "" },
      { site: "Reliance Digital", price: "₹29,990", rating: 4.5, url: "#", badge: "" }
    ],
    aiRecommendation: {
      status: "Highly Recommended",
      type: "success", // success, warning, danger
      reason: "This product exhibits a strong profile of genuine reviews with only 12% suspected anomalies. The pricing is highly competitive on Amazon and Croma. User sentiment consistently praises noise cancellation capabilities, battery longevity, and comfort. Buy with confidence."
    }
  },
  "flipkart.com/iphone15pro": {
    id: "iphone15pro",
    name: "Apple iPhone 15 Pro (Natural Titanium, 128 GB)",
    brand: "Apple",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    url: "https://www.flipkart.com/apple-iphone-15-pro-natural-titanium-128-gb/p/itm4ed42de34d1a4",
    rating: 4.7,
    totalReviews: 12450,
    trustScore: 94,
    reviewsBreakdown: {
      fakePercent: 6,
      realPercent: 94,
      verifiedPurchases: 96,
      suspiciousAccounts: 2
    },
    sentiment: {
      positive: 85,
      neutral: 10,
      negative: 5
    },
    prices: [
      { site: "Amazon", price: "₹1,27,990", rating: 4.6, url: "#", badge: "" },
      { site: "Flipkart", price: "₹1,26,900", rating: 4.7, url: "#", badge: "Best Price" },
      { site: "Croma", price: "₹1,27,900", rating: 4.6, url: "#", badge: "" },
      { site: "Reliance Digital", price: "₹1,27,990", rating: 4.6, url: "#", badge: "" }
    ],
    aiRecommendation: {
      status: "Highly Recommended",
      type: "success",
      reason: "Extremely clean review footprint (only 6% flagged reviews, mostly from non-verified profiles). Sentiment is positive across major tech forums and e-commerce platforms. Flipkart currently offers the lowest price with active bank discounts."
    }
  },
  "myntra.com/nike-airmax": {
    id: "nike-sneakers",
    name: "Nike Air Max 270 Men's Running Shoes & Sneakers",
    brand: "Nike",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    url: "https://www.myntra.com/nike-air-max",
    rating: 4.1,
    totalReviews: 2310,
    trustScore: 54,
    reviewsBreakdown: {
      fakePercent: 46,
      realPercent: 54,
      verifiedPurchases: 48,
      suspiciousAccounts: 28
    },
    sentiment: {
      positive: 52,
      neutral: 25,
      negative: 23
    },
    prices: [
      { site: "Amazon", price: "₹12,495", rating: 4.2, url: "#", badge: "" },
      { site: "Flipkart", price: "₹11,999", rating: 3.9, url: "#", badge: "" },
      { site: "Croma", price: "N/A", rating: 0, url: "#", badge: "Out of Stock" },
      { site: "Reliance Digital", price: "N/A", rating: 0, url: "#", badge: "Out of Stock" }
    ],
    aiRecommendation: {
      status: "Proceed With Caution",
      type: "warning",
      reason: "Warning: High volume of suspicious reviews detected (46%). Analysis indicates a pattern of incentivized reviews and generic one-word descriptions (e.g., 'Nice', 'Good product') from unregistered buyer accounts. Many negative comments mention size inconsistency and rapid wear. Buy from official stores only."
    }
  },
  "amazon.com/fitbit-charge6": {
    id: "fitbit-tracker",
    name: "Fitbit Charge 6 Fitness Tracker with GPS & Heart Rate",
    brand: "Fitbit",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    url: "https://www.amazon.in/Fitbit-Charge-Fitness-Tracker-Android/dp/B0CHWRDT1D",
    rating: 4.2,
    totalReviews: 4120,
    trustScore: 72,
    reviewsBreakdown: {
      fakePercent: 28,
      realPercent: 72,
      verifiedPurchases: 82,
      suspiciousAccounts: 11
    },
    sentiment: {
      positive: 64,
      neutral: 18,
      negative: 18
    },
    prices: [
      { site: "Amazon", price: "₹14,999", rating: 4.2, url: "#", badge: "Direct Seller" },
      { site: "Flipkart", price: "₹15,499", rating: 4.0, url: "#", badge: "" },
      { site: "Croma", price: "₹14,999", rating: 4.1, url: "#", badge: "" },
      { site: "Reliance Digital", price: "₹14,999", rating: 4.1, url: "#", badge: "" }
    ],
    aiRecommendation: {
      status: "Recommended with Reservation",
      type: "warning",
      reason: "Fair trust profile. Review analysis shows minor bot activity (28% suspicious reviews), typical of smart wearables. Sentiment remains generally positive regarding workout tracking accuracy, but a sub-segment of reviews highlights complaints about app syncing latency."
    }
  },
  "flipkart.com/boat-airdopes": {
    id: "boat-earbuds",
    name: "boAt Airdopes 131 Wireless Bluetooth Earbuds",
    brand: "boAt",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    url: "https://www.flipkart.com/boat-airdopes-131-active-black/p/itm1ee6e06b99818",
    rating: 3.8,
    totalReviews: 31250,
    trustScore: 35,
    reviewsBreakdown: {
      fakePercent: 65,
      realPercent: 35,
      verifiedPurchases: 40,
      suspiciousAccounts: 45
    },
    sentiment: {
      positive: 42,
      neutral: 20,
      negative: 38
    },
    prices: [
      { site: "Amazon", price: "₹999", rating: 3.7, url: "#", badge: "" },
      { site: "Flipkart", price: "₹899", rating: 3.8, url: "#", badge: "Best Price" },
      { site: "Croma", price: "₹999", rating: 3.8, url: "#", badge: "" },
      { site: "Reliance Digital", price: "₹999", rating: 3.7, url: "#", badge: "" }
    ],
    aiRecommendation: {
      status: "Not Recommended",
      type: "danger",
      reason: "CRITICAL: Severe fake review patterns detected (65%). We identified massive review repetition, bot-like review clusters posted within short spans of time, and duplicate user profiles. A high concentration of real verified purchases report charging failure and poor audio quality after 2 months. Not recommended."
    }
  }
};

const DASHBOARD_STATS = {
  totalAnalyses: 248,
  avgTrustScore: 76,
  suspiciousProducts: 34,
  recommendationsAccepted: "89%"
};

const RECENT_ANALYSES = [
  { name: "Sony WH-1000XM5", date: "June 24, 2026", score: 88, status: "Highly Recommended", badgeType: "success" },
  { name: "boAt Airdopes 131", date: "June 23, 2026", score: 35, status: "Not Recommended", badgeType: "danger" },
  { name: "Nike Air Max 270", date: "June 22, 2026", score: 54, status: "Proceed with Caution", badgeType: "warning" },
  { name: "Apple iPhone 15 Pro", date: "June 21, 2026", score: 94, status: "Highly Recommended", badgeType: "success" },
  { name: "Fitbit Charge 6", date: "June 20, 2026", score: 72, status: "Recommended with Reservation", badgeType: "warning" }
];

// Helper to find key in database based on user URL string
function queryProductByUrl(urlString) {
  if (!urlString) return null;
  const cleaned = urlString.toLowerCase();
  
  if (cleaned.includes("sony") || cleaned.includes("headphones") || cleaned.includes("wh1000xm5")) {
    return PRODUCTS_DB["amazon.com/sony-wh1000xm5"];
  }
  if (cleaned.includes("iphone") || cleaned.includes("apple") || cleaned.includes("15pro")) {
    return PRODUCTS_DB["flipkart.com/iphone15pro"];
  }
  if (cleaned.includes("nike") || cleaned.includes("sneakers") || cleaned.includes("airmax")) {
    return PRODUCTS_DB["myntra.com/nike-airmax"];
  }
  if (cleaned.includes("fitbit") || cleaned.includes("tracker") || cleaned.includes("charge6")) {
    return PRODUCTS_DB["amazon.com/fitbit-charge6"];
  }
  if (cleaned.includes("boat") || cleaned.includes("earbuds") || cleaned.includes("airdopes")) {
    return PRODUCTS_DB["flipkart.com/boat-airdopes"];
  }
  
  // Default to a random product if not matched, to simulate real analyzing experience
  const keys = Object.keys(PRODUCTS_DB);
  const randomIndex = Math.floor(Math.random() * keys.length);
  return PRODUCTS_DB[keys[randomIndex]];
}
