import { MenuItem, Testimonial, GalleryItem, FeatureItem } from './types';

export const WHY_CHOOSE_US: FeatureItem[] = [
  {
    id: 'stadium',
    iconName: 'stadium',
    title: 'Spectacular Stadium View',
    description: 'The only cafe in Gwalior offering a breathtaking, unobstructed, front-row seat to the historic cricket stadium. Perfect for match days and breezy sunsets.'
  },
  {
    id: 'balcony',
    iconName: 'balcony',
    title: 'Luxury Rooftop Balcony',
    description: 'An expansive outdoor sky deck with plush seating, warm hanging festoon lights, and a cool, tranquil breeze high above the bustling city.'
  },
  {
    id: 'food',
    iconName: 'food',
    title: 'Gourmet Culinary Craft',
    description: 'An exceptional menu crafted by artisan chefs, blending contemporary global flavors with the comforting classics you know and love.'
  },
  {
    id: 'pricing',
    iconName: 'pricing',
    title: 'Accessible Luxury',
    description: 'A premium, high-end experience without the intimidating price tag. Perfect food, great portion sizes, and fair pricing for everyone.'
  }
];

export const POPULAR_MENU: MenuItem[] = [
  {
    id: 'pizza-1',
    name: 'Truffle Mushroom & Olive Flatbread',
    description: 'Wood-fired thin crust topped with wild earthy mushrooms, black olives, mozzarella, and a generous drizzle of luxury white truffle oil.',
    category: 'pizza',
    price: '₹349',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    tag: 'Chef Signature',
    isPopular: true
  },
  {
    id: 'burger-1',
    name: 'The Skybox Double-Smoked Burger',
    description: 'Double flame-grilled house patties, sharp cheddar, smoked hickory BBQ glaze, crispy onion rings, and our signature secret sauce in a soft brioche.',
    category: 'burger',
    price: '₹249',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    tag: 'Bestseller',
    isPopular: true
  },
  {
    id: 'pasta-1',
    name: 'Tuscan Cream Garlic Pasta',
    description: 'Al dente penne folded into a rich, velvety parmesan garlic sauce with sun-dried tomatoes, fresh basil, and a touch of red chili flakes.',
    category: 'pasta',
    price: '₹299',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    tag: 'Must Try',
    isPopular: true
  },
  {
    id: 'coffee-1',
    name: 'Hazelnut Velvet Latte',
    description: 'Double shot of locally roasted Arabica beans, steamed velvet microfoam, and sweet toasted hazelnut infusion, finished with dark cocoa dusting.',
    category: 'coffee',
    price: '₹179',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
    tag: 'House Blend',
    isPopular: true
  },
  {
    id: 'mocktail-1',
    name: 'Oceanic Blue Lagoon Mojito',
    description: 'A deeply refreshing elixir of blue curaçao, fresh lime juice, crushed garden mint, sparkling sprite, and a touch of organic sugar cane.',
    category: 'mocktails',
    price: '₹199',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80',
    tag: 'Crowd Favorite',
    isPopular: true
  },
  {
    id: 'chinese-1',
    name: 'Szechuan Wok-Tossed Hakka Noodles',
    description: 'Finely julienned crisp spring vegetables and premium noodles wok-fired in intense Szechuan peppercorn oil and light dark soy.',
    category: 'chinese',
    price: '₹229',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
    tag: 'Spicy',
    isPopular: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    title: 'Elegant Rooftop Balcony Layout',
    category: 'ambience'
  },
  {
    id: 'g-2',
    url: 'https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&w=800&q=80',
    title: 'The Unrivaled Stadium Lights at Night',
    category: 'view'
  },
  {
    id: 'g-3',
    url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    title: 'Live Kitchen Crafting Premium Pizza',
    category: 'food'
  },
  {
    id: 'g-4',
    url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80',
    title: 'Twilight Over the Stadium View Balcony',
    category: 'view'
  },
  {
    id: 'g-5',
    url: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80',
    title: 'Couples Cozy Corner with Fairy Lights',
    category: 'ambience'
  },
  {
    id: 'g-6',
    url: 'https://images.unsplash.com/photo-1531058020387-3be344559be6?auto=format&fit=crop&w=800&q=80',
    title: 'Birthday & Anniversary Celebrations',
    category: 'celebration'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'r-1',
    name: 'Aishwarya Sharma',
    rating: 5,
    comment: 'Absolutely love this place! The stadium view is unbeatable, especially during sunset. The Hazelnut Latte is divine and the staff is incredibly polite. Highly recommend for birthdays or cozy family dinners!',
    date: '3 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    source: 'Google Review'
  },
  {
    id: 'r-2',
    name: 'Rohan Malhotra',
    rating: 5,
    comment: 'Skybox Cafe has become our weekend hangout spot. Sitting on the balcony with their signature pizzas and watching the cricket stadium is a therapeutic experience. Extremely pocket-friendly for a premium location.',
    date: '1 month ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    source: 'Google Review'
  },
  {
    id: 'r-3',
    name: 'Ananya Gupta',
    rating: 5,
    comment: 'Hosted my anniversary party here. The staff went out of their way to decorate our table, and the panoramic views impressed all my guests. The pasta and mocktails are outstanding. Easiest WhatsApp booking ever!',
    date: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
    source: 'Google Review'
  }
];

export const CONTACT_INFO = {
  address: '4th Floor Rooftop, Stadium View Commercial Complex, Near Captain Roop Singh Stadium, Gwalior, MP, India',
  phone: '+91 98765 43210',
  whatsappPlaceholder: '919876543210', // Easy to change, format without symbols
  email: 'hello@skyboxcafe.com',
  hours: {
    weekdays: '11:00 AM - 11:00 PM',
    weekends: '11:00 AM - Midnight',
    note: 'Open all days of the week'
  },
  coordinates: {
    lat: 26.2183,
    lng: 78.1828
  }
};
