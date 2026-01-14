
import React from 'react';
import { 
  Wrench, 
  Droplets, 
  Flame, 
  Search, 
  ShieldCheck, 
  Clock, 
  Zap, 
  Trash2,
  Construction
} from 'lucide-react';
import { Service, Testimonial } from './types';

export const BUSINESS_INFO = {
  name: "Ideal Rooter & Plumbing LLC",
  slogan: "ALL SEWER, DRAIN CLEANING AND YOUR PLUMBING NEEDS",
  phones: ["(650) 757-1253", "(415) 722-4916"],
  location: "Daly City, CA",
  serviceAreas: [
    "San Francisco", "Daly City", "South San Francisco", 
    "San Bruno", "Millbrae", "Burlingame", "San Mateo", 
    "Foster City", "Redwood City"
  ],
  hours: "6am - 10pm daily",
  promo: "$50 Off Heater Installation (New customers only)",
  license: "Licensed, Insured and Bonded #917977"
};

export const SERVICES: Service[] = [
  {
    title: "Emergency Service",
    description: "24/7 dispatch for all urgent plumbing crises.",
    icon: "Clock"
  },
  {
    title: "Sewer Cleaning",
    description: "Professional clearing of main lines and side sewers.",
    icon: "Droplets"
  },
  {
    title: "Water Heaters",
    description: "Installation, repair, and maintenance for gas and electric units.",
    icon: "Flame"
  },
  {
    title: "Faucets & Toilets",
    description: "Expert leak repair and modern hardware upgrades.",
    icon: "Wrench"
  },
  {
    title: "Video Inspection",
    description: "State-of-the-art camera tech to locate underground issues.",
    icon: "Search"
  },
  {
    title: "Gas Lines",
    description: "Safe repair and installation of residential gas piping.",
    icon: "Zap"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rene V.",
    location: "San Francisco, CA",
    rating: 5,
    text: "It took them 10 minutes to fix my kitchen sink triturator... one that hadn't work for couple of years... smooth transaction is all that I can say.. Thanks!"
  },
  {
    name: "David R.",
    location: "San Francisco, CA",
    rating: 5,
    text: "I called Ideal after waiting all day for a plumber who never showed up. The woman who answered the phone was friendly and helpful. Efrain showed up early. He was professional and quoted me a price that was even less than the phone quote!"
  }
];

export const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case "Clock": return <Clock className="w-8 h-8" />;
    case "Droplets": return <Droplets className="w-8 h-8" />;
    case "Flame": return <Flame className="w-8 h-8" />;
    case "Wrench": return <Wrench className="w-8 h-8" />;
    case "Search": return <Search className="w-8 h-8" />;
    case "Zap": return <Zap className="w-8 h-8" />;
    default: return <Construction className="w-8 h-8" />;
  }
};
