// =========================================================================
// DR. STEVE TRAVEL - SITE DATA
// Edit this file to easily add links, trip/deal highlights, and reviews.
// =========================================================================

const SITE_CONFIG = {
  // 1. Get your free Access Key at https://web3forms.com/ (takes 10 seconds)
  web3formsKey: "1ddd62ed-fc81-4ec6-a24d-bcfb7e84d374",

// 2. Social & Contact Details
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61553890945707",
    instagram: "https://www.instagram.com/dr.steve.travel/",
    instagramHandle: "@dr.steve.travel",
    tiktok: "https://www.tiktok.com/@drstevetravel",
    tiktokHandle: "@drstevetravel",
    linkedin: "", // Add your LinkedIn Company Page URL here once created!
    email: "steve@drstevetravel.com"
  },

// 3. About Me / Agency Bio
  about: {
    badge: "Need Travel Help? \u00A0\u00A0Call the Doctor!",
    headline: "Why \"Dr. Steve\"? A Ph.D. in Education—and an \"Honorary Doctorate\" in Travel.",
    image: "images/steve-paris.jpg",
    imageAlt: "Dr. Steve in Paris with the Eiffel Tower in the background",
    paragraphs: [
      "Yes, the \"Dr.\" is real — I actually have a Ph.D. in education from the University of Michigan. Over the years, I've also earned what I like to call an \"honorary\" doctorate in my love of travel: researching routes, comparing prices, and mastering the logistics so every trip runs smoothly.",
      "I specialize in Disney, Cruises, Universal, All-Inclusives, Tours, Luxury Travel, and More! - and my concierge services are completely <b>FREE</b>. No more waiting on the phone with Disney, the cruise line, or the hotel - I'll do that for you!  I'll also help you choose which credit cards to use to maximize your savings and travel points."
    ],
    highlights: [
      "100% complimentary planning — concierge services are completely FREE",
      "Credit card & points strategies to maximize your rewards and savings",
      "Specializing in Disney, Ocean & River Cruises, Universal, All-Inclusives, Tours, and Luxury Travel",
      "Personalized planning, continuous price-checking, and responsive problem-solving"
    ]
  },
  // 4. Quick Links & Vendor Mini-Sites (Your built-in Linktree)
  links: [
    {
      title: "Request a Custom Trip Quote",
      subtitle: "Costs you NOTHING EXTRA—plus get credit card points tips!",
      url: "#quote",
      icon: "✈️",
      highlight: true
    },
    {
      title: "Disney Destinations Mini-Site",
      subtitle: "Walt Disney World, Disneyland, Disney Cruise Line & Aulani",
      url: "https://www.disneytravelcenter.com/ms87e63898/",
      icon: "🏰",
      highlight: false
    },
    {
      title: "Universal Parks & Resorts",
      subtitle: "Universal Orlando, Epic Universe & Universal Studios Hollywood",
      url: "#quote",
      icon: "🎢",
      highlight: false
    },
    {
      title: "Celebrity & Ocean/River Cruises",
      subtitle: "Alaska, Mediterranean, Caribbean & luxury sailings",
      url: "https://www.celebritycruises.com/",
      icon: "🚢",
      highlight: false
    },
    {
      title: "All-Inclusives, Tours & Luxury Travel",
      subtitle: "Curated resorts, guided tours & custom multi-city trips",
      url: "#quote",
      icon: "🌴",
      highlight: false
    },
    {
      title: "Follow on Facebook",
      subtitle: "Latest deals, travel tips & client reviews",
      url: "https://www.facebook.com/profile.php?id=61553890945707",
      icon: "📘",
      highlight: false
    },
    {
      title: "Watch on TikTok (@drstevetravel)",
      subtitle: "Quick travel hacks, points tips & destination clips",
      url: "https://www.tiktok.com/@drstevetravel",
      icon: "🎵",
      highlight: false
    },
    {
      title: "Follow on Instagram (@dr.steve.travel)",
      subtitle: "Daily travel inspiration, photos & trip recaps",
      url: "https://www.instagram.com/dr.steve.travel/",
      icon: "📸",
      highlight: false
    }
  ],

  // 5. Trip Highlights & Featured Deals
  highlights: [
    {
      title: "Cruising Around the World",
      tag: "Featured Sailings",
      description: "From the Caribbean, to Amalfi & Greek Isles, and Alaskan glacier cruises — complete with port & excursion assistance.",
      image: "images/cruise.jpg?auto=format&fit=crop&w=800&q=80",
      linkText: "Inquire About Cruise Deals →",
      linkUrl: "#quote"
    },
    {
      title: "Disney & Universal Vacations",
      tag: "Theme Park Magic",
      description: "Resort packages, park strategies, dining tips, special parties and events, and how best to avoid the crowds.",
      image: "images/disney.jpg?auto=format&fit=crop&w=800&q=80",
      linkText: "Request Theme Park Pricing →",
      linkUrl: "#quote"
    },
    {
      title: "All-Inclusives, Tours & Luxury Escapes",
      tag: "Tailored Travel",
      description: "Hand-picked resorts, guided tours, and luxury getaways planned down to every transfer and reservation.",
      image: "images/italy.jpg?auto=format&fit=crop&w=800&q=80",
      linkText: "Start Planning →",
      linkUrl: "#quote"
    }
  ],

  // 6. Approved Client Reviews (Imported from your Facebook Recommendations!)
  reviews: [
    {
      name: "Todd Wolfe",
      trip: "25th Anniversary Mediterranean Cruise",
      rating: 5,
      quote: "We just returned from the trip of a lifetime—an unforgettable 25th anniversary cruise—and it was all thanks to Dr. Steve Travel. He didn't just plan a vacation. He crafted an experience that was thoughtful, flawless, and beyond anything we could've pulled off ourselves. Our itinerary was a dream: Rome, Venice, Sicily, the Amalfi Coast, Portofino, Montenegro, Dubrovnik, Split, and La Spezia. Every port had something magical."
    },
    {
      name: "Michele Meagher Huston",
      trip: "Alaskan Cruise",
      rating: 5,
      quote: "Dr. Steve did a great job helping to plan our Alaskan cruise. He had great suggestions for excursions that my family really enjoyed. He also sent us detailed information about how those excursions would work when we arrived in Port. That was very helpful when we didn't have Internet at one of the ports due to some problems with the cell tower. Thanks for all the help Dr. Steve!"
    },
    {
      name: "Karen Markovitz",
      trip: "Sedona Tours & Hotel Getaway",
      rating: 5,
      quote: "Steve was very helpful in planning some tours while we were in Sedona. Both trips were very enjoyable and informative. Steve also was a big help in getting us hotel reservations when I realized I had the wrong days. The hotel he found was fabulous!"
    },
    {
      name: "Jen Green",
      trip: "Family Vacation",
      rating: 5,
      quote: "Dr. Steve took amazing care of our family. He was detail oriented, great at problem solving (we can be high maintenance) and got us fantastic deals."
    }
  ]
};