export const JOB_CATEGORY_LABELS: Record<string, string> = {
  CATERING_AND_EVENTS: "Catering & Events",
  HOTEL_AND_RESTAURANT: "Hotel & Restaurant",
  MEDICAL_AND_PHARMACY: "Medical & Pharmacy",
  CONSTRUCTION_AND_LABOUR: "Construction & Labour",
  CLEANING_AND_HOUSEKEEPING: "Cleaning & Housekeeping",
  DELIVERY_AND_LOGISTICS: "Delivery & Logistics",
  RETAIL_AND_SALES: "Retail & Sales",
  SECURITY_AND_GUARD: "Security & Guard",
  DRIVING: "Driving",
  TEACHING_AND_TUTORING: "Teaching & Tutoring",
  DATA_ENTRY_AND_COMPUTER: "Data Entry & Computer",
  AGRICULTURE_WORK: "Agriculture",
  FACTORY_WORK: "Factory Work",
  TAILORING: "Tailoring",
  BEAUTY_AND_PARLOUR: "Beauty & Parlour",
  ELECTRICIAN_AND_PLUMBER: "Electrician & Plumber",
  MECHANIC: "Mechanic",
  PHOTOGRAPHY: "Photography",
  PART_TIME_STUDENT_JOBS: "Part-Time / Student",
  INTERNSHIP: "Internship",
  OTHER: "Other",
};

export const BUSINESS_CATEGORY_LABELS: Record<string, string> = {
  FOOD_AND_RESTAURANT: "Food & Restaurant",
  GROCERY_AND_SUPERMARKET: "Grocery & Supermarket",
  MEDICAL_AND_PHARMACY: "Medical & Pharmacy",
  HARDWARE_AND_CONSTRUCTION: "Hardware & Construction",
  CLOTHING_AND_FASHION: "Clothing & Fashion",
  ELECTRONICS: "Electronics",
  EDUCATION_AND_COACHING: "Education & Coaching",
  BEAUTY_AND_SALON: "Beauty & Salon",
  AUTOMOBILE: "Automobile",
  REAL_ESTATE: "Real Estate",
  AGRICULTURE: "Agriculture",
  TRANSPORT_AND_LOGISTICS: "Transport & Logistics",
  HOTEL_AND_LODGING: "Hotel & Lodging",
  GYM_AND_FITNESS: "Gym & Fitness",
  EVENTS_AND_ENTERTAINMENT: "Events & Entertainment",
  PRINTING_AND_STATIONERY: "Printing & Stationery",
  JEWELLERY: "Jewellery",
  FURNITURE: "Furniture",
  HOME_SERVICES: "Home Services",
  PROFESSIONAL_SERVICES: "Professional Services",
  OTHER: "Other",
};

export const PRODUCT_CATEGORY_LABELS: Record<string, string> = {
  GROCERY_AND_VEGETABLES: "Grocery & Vegetables",
  FRUITS: "Fruits",
  DAIRY_AND_EGGS: "Dairy & Eggs",
  MEAT_AND_FISH: "Meat & Fish",
  CLOTHING_AND_APPAREL: "Clothing & Apparel",
  ELECTRONICS_AND_GADGETS: "Electronics & Gadgets",
  FURNITURE: "Furniture",
  BOOKS_AND_STATIONERY: "Books & Stationery",
  MEDICINES: "Medicines",
  AGRICULTURAL_PRODUCTS: "Agricultural Products",
  SEEDS_AND_FERTILIZERS: "Seeds & Fertilizers",
  TOOLS_AND_HARDWARE: "Tools & Hardware",
  BEAUTY_PRODUCTS: "Beauty Products",
  TOYS_AND_KIDS: "Toys & Kids",
  SPORTS: "Sports",
  VEHICLES_PARTS: "Vehicle Parts",
  SECOND_HAND_GOODS: "Second-Hand Goods",
  OTHER: "Other",
};

export const SERVICE_CATEGORY_LABELS: Record<string, string> = {
  PLUMBING: "Plumbing",
  ELECTRICAL: "Electrical",
  CARPENTRY: "Carpentry",
  PAINTING: "Painting",
  CLEANING: "Cleaning",
  PEST_CONTROL: "Pest Control",
  AC_REPAIR: "AC Repair",
  APPLIANCE_REPAIR: "Appliance Repair",
  TUTORING: "Tutoring",
  PHOTOGRAPHY: "Photography",
  CATERING: "Catering",
  EVENT_DECORATION: "Event Decoration",
  DRIVING: "Driving",
  VEHICLE_REPAIR: "Vehicle Repair",
  BEAUTY_AND_SALON: "Beauty & Salon",
  HEALTH_AND_WELLNESS: "Health & Wellness",
  PET_CARE: "Pet Care",
  AGRICULTURE_SERVICES: "Agriculture Services",
  COMPUTER_REPAIR: "Computer Repair",
  LEGAL_SERVICES: "Legal Services",
  ACCOUNTING: "Accounting",
  COURIER: "Courier",
  OTHER: "Other",
};

export const PROPERTY_TYPE_LABELS: Record<string, string> = {
  HOUSE: "House", APARTMENT: "Apartment", PG_HOSTEL: "PG / Hostel",
  ROOM: "Room", SHOP: "Shop", OFFICE: "Office",
  WAREHOUSE: "Warehouse", LAND: "Land / Plot", FARM: "Farm",
};

export const LISTING_TYPE_LABELS: Record<string, string> = {
  RENT: "For Rent", SALE: "For Sale", LEASE: "For Lease", PG: "PG",
};

export const EVENT_TYPE_LABELS: Record<string, string> = {
  JOB_FAIR: "Job Fair", EXHIBITION: "Exhibition", CULTURAL: "Cultural",
  SPORTS: "Sports", RELIGIOUS: "Religious", BUSINESS_MEET: "Business Meet",
  TRAINING: "Training", AUCTION: "Auction", OTHER: "Other",
};

export const PAY_TYPE_LABELS: Record<string, string> = {
  PER_HOUR: "/ hour", PER_DAY: "/ day", PER_WEEK: "/ week",
  PER_MONTH: "/ month", PER_PROJECT: "/ project", NEGOTIABLE: "Negotiable",
};

export function label(map: Record<string, string>, key: string): string {
  return map[key] ?? key.replace(/_/g, " ");
}
