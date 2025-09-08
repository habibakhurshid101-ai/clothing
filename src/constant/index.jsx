import { LockClosedIcon, TruckIcon, ArrowUturnLeftIcon, MapPinIcon } from '@heroicons/react/24/outline';

export const products = [
  {
    id: 1,
    category: "Work & Office",
    title: "Timeless Classic Collection",
    slug: "timeless-classic-collection",
    prices: {
      black: "$124.90",
      green: "$128.50",
      red: "$119.90",
      white: "$134.90",
    },
    images: {
      black: "/img-black-1.jpg",
      green: "/img-green-1.jpg",
      red: "/img-red-1.jpg",
      white: "/img-white-1.jpg",
    },
    sizes: ["XL", "L", "M", "S", "XS"],
    colors: ["black", "green", "red", "white"],
  },
  {
    id: 2,
    category: "Casual",
    title: "Bohemian Rhapsody Attire",
    slug: "bohemian-rhapsody-attire",
    prices: {
      black: "$145.50",
      green: "$149.90",
      red: "$139.90",
    },
    images: {
      black: "/img-black-2.jpg",
      green: "/img-green-2.jpg",
      red: "/img-red-2.jpg",
    },
    sizes: ["XL", "L", "M", "S", "XS"],
    colors: ["black", "green", "red"],
  },
  {
    id: 3,
    category: "Evening Dresses",
    title: "Midnight Gala Maxi Dress",
    slug: "midnight-gala-maxi-dress",
    prices: {
      black: "$124.90",
      green: "$129.90",
      red: "$119.90",
      white: "$134.90",
    },
    images: {
      black: "/img-black-3.jpg",
      green: "/img-green-3.jpg",
      red: "/img-red-3.jpg",
      white: "/img-white-3.jpg",
    },
    sizes: ["L", "M", "S", "XS"],
    colors: ["black", "green", "red", "white"],
  },
  {
    id: 4,
    category: "Casual",
    title: "Power Suit Ensemble",
    slug: "Power-Suit-Ensemble",
    prices: {
      black: "$125.50",
      green: "$130.90",
      red: "$120.90",
      white: "$135.90",
    },
    images: {
      black: "/img-black-4.jpg",
      green: "/img-green-4.jpg",
      red: "/img-red-4.jpg",
      white: "/img-white-4.jpg",
    },
    sizes: ["XL", "L", "M", "S", "XS"],
    colors: ["black", "green", "red", "white"],
  },
];


export const Newproduct = [
  {
    id: 1,
    category: "Work & Office",
    title: "Professional Pinstripe",
    slug: "profession-pinstripe",
    price: "$124.90",
    image: "/img-01.jpg",
  },
  {
    id: 2,
    category: "Activewear",
    title: "Relaxed Fit Joggers",
    slug: "relaxed-fit-joggers",
    price: "$145.50",
    image: "/img-02.jpg",
  },
  {
    id: 3,
    category: "Evening Dress",
    title: "Urban Chic Ensemble",
    slug: "urban-chic-ensemble",
    price: "$124.90",
    image: "/img-03.jpg",
  },
  {
    id: 4,
    category: "Activewear",
    title: "Weekend Wanderlust",
    slug: "weekend-wanderlust",
    price: "$125.50",
    image: "/img-04.jpg",
  },
];
export const features = [
  {
    title: 'Secure Payments',
    description: 'Shop with confidence knowing that your transactions are safeguarded.',
    icon: <LockClosedIcon className="h-8 w-8 mx-auto text-black" />,
  },
  {
    title: 'Free Shipping',
    description: 'Shopping with no extra charges - savor the liberty of complimentary shipping on every order.',
    icon: <TruckIcon className="h-8 w-8 mx-auto text-black" />,
  },
  {
    title: 'Easy Returns',
    description: 'With our hassle-free Easy Returns, changing your mind has never been more convenient.',
    icon: <ArrowUturnLeftIcon className="h-8 w-8 mx-auto text-black" />,
  },
  {
    title: 'Order Tracking',
    description: 'Stay in the loop with our Order Tracking feature - from checkout to your doorstep.',
    icon: <MapPinIcon className="h-8 w-8 mx-auto text-black" />,
  },
];
export const footerLinks = {
  Menu: [
    { name: "Home", link: "#" },
    { name: "Shop", link: "#" },
    { name: "About Us", link: "#" },
    { name: "Contact Us", link: "#" },
  ],
  Categories: [
    { name: "Casual", link: "#" },
    { name: "Work & Office", link: "#" },
    { name: "Activewear", link: "#" },
    { name: "Evening Dresses", link: "#" },
  ],
  Resources: [
    { name: "Contact Support", link: "#" },
    { name: "FAQ", link: "#" },
    { name: "Live Chat", link: "#" },
    { name: "Returns", link: "#" },
  ],
  "Social Media": [
    { name: "Facebook", link: "#" },
    { name: "Twitter", link: "#" },
    { name: "Instagram", link: "#" },
    { name: "Pinterest", link: "#" },
  ],
};