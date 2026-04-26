// Professional Fashion Products Dataset - 15 Items
// Men: 5, Women: 5, Kids: 5

export const productsData = [
  // ============= MEN'S PRODUCTS (5) =============

  {
    sku: "MEN-TSH-001",
    name: "Premium Cotton Crew Neck T-Shirt",
    slug: "premium-cotton-crew-neck-tshirt",
    brand: "UrbanBasics",
    category: "men",
    subcategory: "topwear",
    subSubcategory: "tshirts",
    productType: "casual-tshirt",

    price: 599,
    originalPrice: 999,
    discount: 40,

    description:
      "Classic crew neck t-shirt made from 100% premium cotton. Perfect for everyday casual wear. Pre-shrunk fabric ensures long-lasting fit and comfort. Available in multiple colors.",
    shortDescription: "Comfortable 100% cotton crew neck tee",

    specifications: {
      fabric: "100% Pure Cotton",
      fit: "Regular Fit",
      pattern: "Solid Color",
      sleeve: "Half Sleeve",
      neck: "Crew Neck",
      weight: "180g",
      occasion: "Casual",
    },

    sizeChart: "men-standard",
    sizes: [
      { size: "S", chest: "36-38", length: "27" },
      { size: "M", chest: "38-40", length: "28" },
      { size: "L", chest: "40-42", length: "29" },
      { size: "XL", chest: "42-44", length: "30" },
    ],

    colors: ["Black", "White", "Navy", "Gray", "Maroon"],
    careInstructions:
      "Machine wash cold water, gentle cycle. Tumble dry low. Do not bleach.",
    material: "100% Cotton",
    stock: 50,
    rating: 4.5,
    reviewCount: 128,

    images: [
      {
        url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        alt: "Front View Black",
      },
      {
        url: "https://images.unsplash.com/photo-1597131635996-74b5b8b2b2d5?w=800",
        alt: "Front View White",
      },
    ],

    tags: ["casual", "cotton", "everyday", "comfortable"],
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    isActive: true,

    metaTitle: "Premium Cotton Crew Neck T-Shirt - UrbanBasics",
    metaDescription:
      "100% cotton comfortable t-shirt perfect for everyday wear",
  },

  {
    sku: "MEN-SHT-001",
    name: "Classic White Oxford Shirt",
    slug: "classic-white-oxford-shirt",
    brand: "FormalStyle",
    category: "men",
    subcategory: "topwear",
    subSubcategory: "shirts",
    productType: "formal-shirt",

    price: 1299,
    originalPrice: 1999,
    discount: 35,

    description:
      "Premium cotton Oxford shirt with button-down collar. Perfect for office wear and business casual occasions. Wrinkle-resistant fabric for all-day comfort.",
    shortDescription: "Premium Oxford shirt for formal wear",

    specifications: {
      fabric: "100% Premium Cotton",
      fit: "Slim Fit",
      pattern: "Solid",
      sleeve: "Full Sleeve",
      neck: "Button Down Collar",
      weight: "230g",
      occasion: "Formal",
    },

    sizeChart: "men-standard",
    sizes: [
      { size: "S", chest: "36-38", length: "28" },
      { size: "M", chest: "38-40", length: "29" },
      { size: "L", chest: "40-42", length: "30" },
      { size: "XL", chest: "42-44", length: "31" },
    ],

    colors: ["White", "Light Blue", "Light Pink"],
    careInstructions: "Machine wash cold, hang dry. Iron on medium heat.",
    material: "100% Cotton",
    stock: 35,
    rating: 4.6,
    reviewCount: 95,

    images: [
      {
        url: "https://images.unsplash.com/photo-1578285898519-904145c28e7b?w=800",
        alt: "White Oxford Shirt Front",
      },
      {
        url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800",
        alt: "Formal Wear Detail",
      },
    ],

    tags: ["formal", "office", "business", "oxford"],
    isNew: false,
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
  },

  {
    sku: "MEN-JNS-001",
    name: "Dark Blue Denim Jeans",
    slug: "dark-blue-denim-jeans",
    brand: "DenimCo",
    category: "men",
    subcategory: "bottomwear",
    subSubcategory: "jeans",
    productType: "casual-jeans",

    price: 1899,
    originalPrice: 2999,
    discount: 37,

    description:
      "Premium stretch denim jeans with classic 5-pocket design. Made from 98% cotton and 2% elastane for perfect fit and comfort. Regular fit suitable for all body types.",
    shortDescription: "Premium stretch denim with regular fit",

    specifications: {
      fabric: "98% Cotton, 2% Elastane",
      fit: "Regular Fit",
      pattern: "Solid Wash",
      sleeve: "Full Length",
      weight: "500g",
      occasion: "Casual",
    },

    sizeChart: "men-jeans",
    sizes: [
      { size: "28", waist: "28", length: "32" },
      { size: "30", waist: "30", length: "32" },
      { size: "32", waist: "32", length: "32" },
      { size: "34", waist: "34", length: "32" },
      { size: "36", waist: "36", length: "32" },
    ],

    colors: ["Dark Blue", "Black", "Light Blue"],
    careInstructions: "Machine wash cold, turn inside out. Tumble dry low.",
    material: "Denim",
    stock: 60,
    rating: 4.7,
    reviewCount: 256,

    images: [
      {
        url: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=800",
        alt: "Dark Blue Jeans Front",
      },
      {
        url: "https://images.unsplash.com/photo-1542308503-0b8ad3b1a3ee?w=800",
        alt: "Jeans Detail",
      },
    ],

    tags: ["denim", "casual", "stretch", "everyday"],
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
  },

  {
    sku: "MEN-HOD-001",
    name: "Navy Blue Fleece Hoodie",
    slug: "navy-blue-fleece-hoodie",
    brand: "CozyWear",
    category: "men",
    subcategory: "topwear",
    subSubcategory: "hoodies",
    productType: "casual-hoodie",

    price: 1999,
    originalPrice: 2999,
    discount: 33,

    description:
      "Comfortable fleece hoodie with full-length zipper and kangaroo pockets. Perfect for casual wear and light outdoor activities. Available in multiple colors.",
    shortDescription: "Warm fleece hoodie with zipper",

    specifications: {
      fabric: "Cotton Blend Fleece",
      fit: "Regular Fit",
      pattern: "Solid Color",
      sleeve: "Full Sleeve",
      pocket: "Kangaroo Pockets",
      weight: "650g",
      occasion: "Casual",
    },

    sizeChart: "men-standard",
    sizes: [
      { size: "M", chest: "38-40", length: "28" },
      { size: "L", chest: "40-42", length: "29" },
      { size: "XL", chest: "42-44", length: "30" },
      { size: "XXL", chest: "44-46", length: "31" },
    ],

    colors: ["Navy", "Black", "Gray", "Charcoal"],
    careInstructions: "Machine wash cold, gentle cycle. Tumble dry low.",
    material: "Cotton Blend Fleece",
    stock: 45,
    rating: 4.5,
    reviewCount: 167,

    images: [
      {
        url: "https://images.unsplash.com/photo-1556821552-5c63f6f8bfd2?w=800",
        alt: "Navy Hoodie Front",
      },
      {
        url: "https://images.unsplash.com/photo-1556821552-5c63f6f8bfd2?w=800",
        alt: "Hoodie Detail",
      },
    ],

    tags: ["casual", "hoodie", "warm", "comfortable"],
    isNew: false,
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
  },

  {
    sku: "MEN-CHN-001",
    name: "Gray Chino Trousers",
    slug: "gray-chino-trousers",
    brand: "SmartWear",
    category: "men",
    subcategory: "bottomwear",
    subSubcategory: "trousers",
    productType: "casual-trousers",

    price: 1399,
    originalPrice: 2199,
    discount: 36,

    description:
      "Versatile chino trousers with straight leg fit. Perfect for casual and smart casual occasions. Made from comfortable cotton twill fabric.",
    shortDescription: "Versatile chino trousers for everyday",

    specifications: {
      fabric: "Cotton Twill",
      fit: "Straight Fit",
      pattern: "Solid Color",
      length: "Full Length",
      pocket: "Front & Back Pockets",
      weight: "420g",
      occasion: "Smart Casual",
    },

    sizeChart: "men-jeans",
    sizes: [
      { size: "30", waist: "30", length: "32" },
      { size: "32", waist: "32", length: "32" },
      { size: "34", waist: "34", length: "32" },
      { size: "36", waist: "36", length: "32" },
    ],

    colors: ["Gray", "Khaki", "Navy", "Beige"],
    careInstructions: "Machine wash warm. Iron on medium heat.",
    material: "Cotton Twill",
    stock: 40,
    rating: 4.4,
    reviewCount: 98,

    images: [
      {
        url: "https://images.unsplash.com/photo-1473127895723-93b045f84b5a?w=800",
        alt: "Gray Chino Front",
      },
      {
        url: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=800",
        alt: "Trousers Detail",
      },
    ],

    tags: ["chino", "trousers", "casual", "versatile"],
    isNew: false,
    isFeatured: false,
    isBestSeller: false,
    isActive: true,
  },

  // ============= WOMEN'S PRODUCTS (5) =============

  {
    sku: "WMN-TOP-001",
    name: "White Cotton Casual Top",
    slug: "white-cotton-casual-top",
    brand: "ElegantStyle",
    category: "women",
    subcategory: "topwear",
    subSubcategory: "tops",
    productType: "casual-top",

    price: 699,
    originalPrice: 1099,
    discount: 36,

    description:
      "Classic white cotton top perfect for everyday wear. Comfortable fit with breathable fabric. Easy to style with any outfit for casual or semi-formal occasions.",
    shortDescription: "Classic white cotton casual top",

    specifications: {
      fabric: "100% Cotton",
      fit: "Regular Fit",
      pattern: "Solid",
      sleeve: "Half Sleeve",
      neck: "Round Neck",
      weight: "160g",
      occasion: "Casual",
    },

    sizeChart: "women-standard",
    sizes: [
      { size: "XS", chest: "32-34", length: "25" },
      { size: "S", chest: "34-36", length: "26" },
      { size: "M", chest: "36-38", length: "27" },
      { size: "L", chest: "38-40", length: "28" },
      { size: "XL", chest: "40-42", length: "29" },
    ],

    colors: ["White", "Off-White", "Cream"],
    careInstructions: "Machine wash cold. Tumble dry low.",
    material: "100% Cotton",
    stock: 55,
    rating: 4.4,
    reviewCount: 142,

    images: [
      {
        url: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=800",
        alt: "White Top Front",
      },
      {
        url: "https://images.unsplash.com/photo-1503489377149-f97bc436ab60?w=800",
        alt: "Top Detail",
      },
    ],

    tags: ["casual", "top", "cotton", "everyday"],
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
  },

  {
    sku: "WMN-DRS-001",
    name: "Floral Summer Maxi Dress",
    slug: "floral-summer-maxi-dress",
    brand: "SummerBreeze",
    category: "women",
    subcategory: "dresses",
    subSubcategory: "maxi",
    productType: "casual-dress",

    price: 1799,
    originalPrice: 2999,
    discount: 40,

    description:
      "Lightweight floral maxi dress perfect for summer outings and beach days. Flowing silhouette with comfortable fit. Made from breathable rayon fabric.",
    shortDescription: "Floral maxi dress for summer",

    specifications: {
      fabric: "Rayon",
      fit: "Loose Fit",
      pattern: "Floral Print",
      sleeve: "Half Sleeve",
      length: "Maxi",
      weight: "320g",
      occasion: "Casual",
    },

    sizeChart: "women-standard",
    sizes: [
      { size: "XS", chest: "32-34", length: "55" },
      { size: "S", chest: "34-36", length: "56" },
      { size: "M", chest: "36-38", length: "57" },
      { size: "L", chest: "38-40", length: "58" },
      { size: "XL", chest: "40-42", length: "59" },
    ],

    colors: ["Blue Floral", "Pink Floral", "Green Floral"],
    careInstructions: "Hand wash cold water. Hang dry. Do not bleach.",
    material: "Rayon",
    stock: 30,
    rating: 4.8,
    reviewCount: 215,

    images: [
      {
        url: "https://images.unsplash.com/photo-1573496359142-b8d87734a775?w=800",
        alt: "Floral Maxi Dress Front",
      },
      {
        url: "https://images.unsplash.com/photo-1595777707802-221d4d3e4b6a?w=800",
        alt: "Dress Detail",
      },
    ],

    tags: ["summer", "floral", "maxi", "casual"],
    isNew: true,
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
  },

  {
    sku: "WMN-JNS-001",
    name: "Blue Skinny Fit Jeans",
    slug: "blue-skinny-fit-jeans",
    brand: "DenimStyle",
    category: "women",
    subcategory: "bottomwear",
    subSubcategory: "jeans",
    productType: "casual-jeans",

    price: 1599,
    originalPrice: 2499,
    discount: 36,

    description:
      "Trendy skinny fit jeans in classic blue wash. Comfortable stretch denim for perfect fit. Ideal for casual and semi-formal wear.",
    shortDescription: "Trendy skinny jeans in blue",

    specifications: {
      fabric: "Stretch Denim",
      fit: "Skinny Fit",
      pattern: "Solid Wash",
      length: "Full Length",
      weight: "450g",
      occasion: "Casual",
    },

    sizeChart: "women-jeans",
    sizes: [
      { size: "26", waist: "26", length: "32" },
      { size: "28", waist: "28", length: "32" },
      { size: "30", waist: "30", length: "32" },
      { size: "32", waist: "32", length: "32" },
    ],

    colors: ["Blue", "Black", "Light Blue"],
    careInstructions: "Machine wash cold, turn inside out. Tumble dry low.",
    material: "Stretch Denim",
    stock: 65,
    rating: 4.5,
    reviewCount: 289,

    images: [
      {
        url: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=800",
        alt: "Blue Jeans Front",
      },
      {
        url: "https://images.unsplash.com/photo-1542308503-0b8ad3b1a3ee?w=800",
        alt: "Jeans Detail",
      },
    ],

    tags: ["skinny", "denim", "casual", "trendy"],
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
  },

  {
    sku: "WMN-JCK-001",
    name: "Denim Jacket Classic Blue",
    slug: "denim-jacket-classic-blue",
    brand: "JacketCo",
    category: "women",
    subcategory: "topwear",
    subSubcategory: "jackets",
    productType: "casual-jacket",

    price: 1699,
    originalPrice: 2599,
    discount: 35,

    description:
      "Classic denim jacket in timeless blue. Perfect layering piece for any season. Versatile style that works with jeans, dresses, or skirts.",
    shortDescription: "Classic blue denim jacket",

    specifications: {
      fabric: "100% Denim",
      fit: "Regular Fit",
      pattern: "Solid",
      sleeve: "Full Sleeve",
      pocket: "Front & Back Pockets",
      weight: "520g",
      occasion: "Casual",
    },

    sizeChart: "women-standard",
    sizes: [
      { size: "XS", chest: "32-34", length: "23" },
      { size: "S", chest: "34-36", length: "24" },
      { size: "M", chest: "36-38", length: "25" },
      { size: "L", chest: "38-40", length: "26" },
    ],

    colors: ["Blue", "Black", "Light Blue"],
    careInstructions: "Machine wash cold, gentle cycle. Air dry.",
    material: "Denim",
    stock: 40,
    rating: 4.6,
    reviewCount: 178,

    images: [
      {
        url: "https://images.unsplash.com/photo-1582889948705-9b70cd67db9b?w=800",
        alt: "Denim Jacket Front",
      },
      {
        url: "https://images.unsplash.com/photo-1592779033100-9f60a05a9d82?w=800",
        alt: "Jacket Detail",
      },
    ],

    tags: ["denim", "jacket", "casual", "versatile"],
    isNew: false,
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
  },

  {
    sku: "WMN-TSH-001",
    name: "Basic Cotton T-Shirt",
    slug: "basic-cotton-tshirt",
    brand: "BasicWear",
    category: "women",
    subcategory: "topwear",
    subSubcategory: "tshirts",
    productType: "casual-tshirt",

    price: 499,
    originalPrice: 799,
    discount: 38,

    description:
      "Simple and comfortable basic cotton t-shirt. Perfect for everyday wear. Available in multiple colors to match any outfit.",
    shortDescription: "Basic cotton t-shirt for everyday",

    specifications: {
      fabric: "100% Cotton",
      fit: "Regular Fit",
      pattern: "Solid Color",
      sleeve: "Half Sleeve",
      neck: "Round Neck",
      weight: "160g",
      occasion: "Casual",
    },

    sizeChart: "women-standard",
    sizes: [
      { size: "XS", chest: "32-34", length: "25" },
      { size: "S", chest: "34-36", length: "26" },
      { size: "M", chest: "36-38", length: "27" },
      { size: "L", chest: "38-40", length: "28" },
      { size: "XL", chest: "40-42", length: "29" },
    ],

    colors: ["White", "Black", "Pink", "Gray", "Navy"],
    careInstructions: "Machine wash warm. Tumble dry low.",
    material: "100% Cotton",
    stock: 100,
    rating: 4.3,
    reviewCount: 412,

    images: [
      {
        url: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=800",
        alt: "White T-Shirt",
      },
      {
        url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        alt: "Black T-Shirt",
      },
    ],

    tags: ["casual", "basic", "everyday", "tshirt"],
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
  },

  // ============= KIDS' PRODUCTS (5) =============

  {
    sku: "KID-BOY-TSH-001",
    name: "Boys Colorful Cotton T-Shirt",
    slug: "boys-colorful-cotton-tshirt",
    brand: "KidsBrand",
    category: "kids",
    subcategory: "boys",
    subSubcategory: "tshirts",
    productType: "casual-tshirt",

    price: 349,
    originalPrice: 599,
    discount: 42,

    description:
      "Comfortable cotton t-shirt designed for active kids. Colorful prints that kids love. Soft fabric perfect for everyday wear and play.",
    shortDescription: "Fun colorful t-shirt for boys",

    specifications: {
      fabric: "100% Cotton",
      fit: "Regular Fit",
      pattern: "Colorful Print",
      sleeve: "Half Sleeve",
      neck: "Round Neck",
      weight: "140g",
      occasion: "Casual",
    },

    sizeChart: "kids-standard",
    sizes: [
      { size: "2-3Y", age: "2-3 years", width: "18-20" },
      { size: "4-5Y", age: "4-5 years", width: "20-22" },
      { size: "6-7Y", age: "6-7 years", width: "22-24" },
      { size: "8-9Y", age: "8-9 years", width: "24-26" },
    ],

    colors: ["Multi Color", "Blue", "Green", "Red"],
    careInstructions: "Machine wash cold. Tumble dry low.",
    material: "100% Cotton",
    stock: 80,
    rating: 4.6,
    reviewCount: 134,

    images: [
      {
        url: "https://images.unsplash.com/photo-1519238263413-b37db76c2108?w=800",
        alt: "Kids T-Shirt Front",
      },
      {
        url: "https://images.unsplash.com/photo-1545619581-2f3e6e0c4ae7?w=800",
        alt: "Kids Colorful Tee",
      },
    ],

    tags: ["kids", "boys", "colorful", "casual"],
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
  },

  {
    sku: "KID-GRL-DRS-001",
    name: "Girls Floral Summer Dress",
    slug: "girls-floral-summer-dress",
    brand: "KidsBrand",
    category: "kids",
    subcategory: "girls",
    subSubcategory: "dresses",
    productType: "casual-dress",

    price: 799,
    originalPrice: 1299,
    discount: 38,

    description:
      "Pretty floral dress perfect for summer outings. Comfortable fit for active girls. Breathable fabric keeps them cool and comfortable.",
    shortDescription: "Pretty floral dress for girls",

    specifications: {
      fabric: "Cotton Blend",
      fit: "Regular Fit",
      pattern: "Floral Print",
      sleeve: "Half Sleeve",
      length: "Knee Length",
      weight: "200g",
      occasion: "Casual",
    },

    sizeChart: "kids-standard",
    sizes: [
      { size: "2-3Y", age: "2-3 years", width: "18-20" },
      { size: "4-5Y", age: "4-5 years", width: "20-22" },
      { size: "6-7Y", age: "6-7 years", width: "22-24" },
      { size: "8-9Y", age: "8-9 years", width: "24-26" },
      { size: "10-12Y", age: "10-12 years", width: "26-28" },
    ],

    colors: ["Pink Floral", "Blue Floral", "Purple Floral"],
    careInstructions: "Machine wash cold. Tumble dry low.",
    material: "Cotton Blend",
    stock: 45,
    rating: 4.7,
    reviewCount: 89,

    images: [
      {
        url: "https://images.unsplash.com/photo-1586256555078-0ca15cdcd0f8?w=800",
        alt: "Girls Floral Dress",
      },
      {
        url: "https://images.unsplash.com/photo-1610153988148-aca66f51a6f9?w=800",
        alt: "Dress Detail",
      },
    ],

    tags: ["kids", "girls", "dress", "summer"],
    isNew: true,
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
  },

  {
    sku: "KID-BOY-JNS-001",
    name: "Boys Blue Denim Jeans",
    slug: "boys-blue-denim-jeans",
    brand: "KidsBrand",
    category: "kids",
    subcategory: "boys",
    subSubcategory: "jeans",
    productType: "casual-jeans",

    price: 749,
    originalPrice: 1199,
    discount: 37,

    description:
      "Durable denim jeans for active boys. Comfortable fit with flexible fabric. Perfect for everyday play and casual outings.",
    shortDescription: "Durable blue jeans for boys",

    specifications: {
      fabric: "Denim",
      fit: "Regular Fit",
      pattern: "Solid Blue",
      length: "Full Length",
      pocket: "Front & Back Pockets",
      weight: "350g",
      occasion: "Casual",
    },

    sizeChart: "kids-standard",
    sizes: [
      { size: "2-3Y", age: "2-3 years", waist: "18" },
      { size: "4-5Y", age: "4-5 years", waist: "20" },
      { size: "6-7Y", age: "6-7 years", waist: "22" },
      { size: "8-9Y", age: "8-9 years", waist: "24" },
      { size: "10-12Y", age: "10-12 years", waist: "26" },
    ],

    colors: ["Blue", "Black"],
    careInstructions: "Machine wash cold, turn inside out. Tumble dry low.",
    material: "Denim",
    stock: 55,
    rating: 4.5,
    reviewCount: 76,

    images: [
      {
        url: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=800",
        alt: "Boys Jeans Front",
      },
      {
        url: "https://images.unsplash.com/photo-1519038081563-430f63602796?w=800",
        alt: "Kids Denim",
      },
    ],

    tags: ["kids", "boys", "jeans", "durable"],
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
  },

  {
    sku: "KID-GRL-TOP-001",
    name: "Girls Casual T-Shirt",
    slug: "girls-casual-tshirt",
    brand: "KidsBrand",
    category: "kids",
    subcategory: "girls",
    subSubcategory: "tops",
    productType: "casual-tshirt",

    price: 399,
    originalPrice: 699,
    discount: 43,

    description:
      "Soft and comfortable t-shirt for girls. Available in multiple colors. Perfect for everyday wear and active play.",
    shortDescription: "Soft casual t-shirt for girls",

    specifications: {
      fabric: "100% Cotton",
      fit: "Regular Fit",
      pattern: "Solid Color",
      sleeve: "Half Sleeve",
      neck: "Round Neck",
      weight: "140g",
      occasion: "Casual",
    },

    sizeChart: "kids-standard",
    sizes: [
      { size: "2-3Y", age: "2-3 years", width: "18-20" },
      { size: "4-5Y", age: "4-5 years", width: "20-22" },
      { size: "6-7Y", age: "6-7 years", width: "22-24" },
      { size: "8-9Y", age: "8-9 years", width: "24-26" },
    ],

    colors: ["Pink", "Purple", "Blue", "White"],
    careInstructions: "Machine wash cold. Tumble dry low.",
    material: "100% Cotton",
    stock: 90,
    rating: 4.4,
    reviewCount: 156,

    images: [
      {
        url: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=800",
        alt: "Girls T-Shirt",
      },
      {
        url: "https://images.unsplash.com/photo-1519238263413-b37db76c2108?w=800",
        alt: "Kids Casual Tee",
      },
    ],

    tags: ["kids", "girls", "casual", "tshirt"],
    isNew: false,
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
  },

  {
    sku: "KID-BOY-JCK-001",
    name: "Boys Winter Jacket",
    slug: "boys-winter-jacket",
    brand: "KidsBrand",
    category: "kids",
    subcategory: "boys",
    subSubcategory: "jackets",
    productType: "winter-jacket",

    price: 1199,
    originalPrice: 1899,
    discount: 37,

    description:
      "Warm and cozy winter jacket for boys. Water-resistant outer layer. Perfect for cold weather and outdoor activities.",
    shortDescription: "Warm winter jacket for boys",

    specifications: {
      fabric: "Polyester with Cotton Lining",
      fit: "Regular Fit",
      pattern: "Solid Color",
      sleeve: "Full Sleeve",
      hood: "Adjustable Hood",
      weight: "450g",
      occasion: "Winter",
    },

    sizeChart: "kids-standard",
    sizes: [
      { size: "4-5Y", age: "4-5 years", width: "20-22" },
      { size: "6-7Y", age: "6-7 years", width: "22-24" },
      { size: "8-9Y", age: "8-9 years", width: "24-26" },
      { size: "10-12Y", age: "10-12 years", width: "26-28" },
    ],

    colors: ["Black", "Navy", "Gray"],
    careInstructions: "Machine wash cold, gentle cycle. Hang dry.",
    material: "Polyester",
    stock: 30,
    rating: 4.6,
    reviewCount: 94,

    images: [
      {
        url: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=800",
        alt: "Boys Winter Jacket",
      },
      {
        url: "https://images.unsplash.com/photo-1539533057440-7814baea1122?w=800",
        alt: "Jacket Detail",
      },
    ],

    tags: ["kids", "boys", "jacket", "winter"],
    isNew: false,
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
  },
];

export default productsData;
