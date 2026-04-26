// Category Configuration
export const categoryConfig = {
  men: {
    label: "Men",
    subcategories: {
      topwear: {
        label: "Topwear",
        subSubcategories: {
          tshirts: "T-Shirts",
          shirts: "Shirts",
          hoodies: "Hoodies & Sweatshirts",
          jackets: "Jackets",
        },
      },
      bottomwear: {
        label: "Bottomwear",
        subSubcategories: {
          jeans: "Jeans",
          trousers: "Trousers",
          shorts: "Shorts",
        },
      },
      activewear: {
        label: "Activewear",
        subSubcategories: {
          trackpants: "Track Pants",
          gymwear: "Gym Wear",
          sportsjackets: "Sports Jackets",
        },
      },
    },
  },

  women: {
    label: "Women",
    subcategories: {
      topwear: {
        label: "Topwear",
        subSubcategories: {
          tops: "Tops",
          tshirts: "T-Shirts",
          hoodies: "Hoodies & Cardigans",
          jackets: "Jackets & Blazers",
        },
      },
      bottomwear: {
        label: "Bottomwear",
        subSubcategories: {
          jeans: "Jeans",
          trousers: "Trousers",
          skirts: "Skirts",
          shorts: "Shorts",
        },
      },
      dresses: {
        label: "Dresses",
        subSubcategories: {
          maxi: "Maxi Dresses",
          midi: "Midi Dresses",
          mini: "Mini Dresses",
          casual: "Casual Dresses",
        },
      },
      activewear: {
        label: "Activewear",
        subSubcategories: {
          leggings: "Leggings & Tights",
          sportsbra: "Sports Bras",
          tracksets: "Track Sets",
        },
      },
    },
  },

  kids: {
    label: "Kids",
    subcategories: {
      boys: {
        label: "Boys (2-14 years)",
        subSubcategories: {
          tshirts: "T-Shirts & Tops",
          shirts: "Shirts",
          jeans: "Jeans & Trousers",
          shorts: "Shorts",
          jackets: "Jackets & Hoodies",
        },
      },
      girls: {
        label: "Girls (2-14 years)",
        subSubcategories: {
          tops: "Tops & T-Shirts",
          dresses: "Dresses & Frocks",
          jeans: "Jeans & Jeggings",
          skirts: "Skirts",
          jackets: "Jackets & Cardigans",
        },
      },
      infants: {
        label: "Infants (0-2 years)",
        subSubcategories: {
          bodysuits: "Bodysuits & Rompers",
          sets: "Sets",
          winterwear: "Winterwear",
        },
      },
    },
  },
};

// Flatten categories for validation
export const getAllCategories = () => Object.keys(categoryConfig);

export const getAllSubcategories = (category) => {
  if (!categoryConfig[category]) return [];
  return Object.keys(categoryConfig[category].subcategories);
};

export const getAllSubSubcategories = (category, subcategory) => {
  if (!categoryConfig[category]?.subcategories[subcategory]) return [];
  return Object.keys(
    categoryConfig[category].subcategories[subcategory].subSubcategories
  );
};

// Get label for category/subcategory
export const getLabel = (category, subcategory, subSubcategory) => {
  if (
    subSubcategory &&
    categoryConfig[category]?.subcategories[subcategory]?.subSubcategories[
      subSubcategory
    ]
  ) {
    return categoryConfig[category].subcategories[subcategory].subSubcategories[
      subSubcategory
    ];
  }
  if (subcategory && categoryConfig[category]?.subcategories[subcategory]) {
    return categoryConfig[category].subcategories[subcategory].label;
  }
  if (category && categoryConfig[category]) {
    return categoryConfig[category].label;
  }
  return "";
};

// Size charts
export const sizeCharts = {
  "men-standard": {
    label: "Men Standard",
    sizes: [
      { size: "S", chest: "36-38", length: "27", weight: "M" },
      { size: "M", chest: "38-40", length: "28", weight: "M" },
      { size: "L", chest: "40-42", length: "29", weight: "L" },
      { size: "XL", chest: "42-44", length: "30", weight: "XL" },
      { size: "XXL", chest: "44-46", length: "31", weight: "XXL" },
    ],
  },
  "men-jeans": {
    label: "Men Jeans",
    sizes: [
      { size: "28", waist: "28", length: "32", weight: "S" },
      { size: "30", waist: "30", length: "32", weight: "M" },
      { size: "32", waist: "32", length: "32", weight: "M" },
      { size: "34", waist: "34", length: "32", weight: "L" },
      { size: "36", waist: "36", length: "32", weight: "XL" },
    ],
  },
  "women-standard": {
    label: "Women Standard",
    sizes: [
      { size: "XS", chest: "32-34", length: "25", weight: "XS" },
      { size: "S", chest: "34-36", length: "26", weight: "S" },
      { size: "M", chest: "36-38", length: "27", weight: "M" },
      { size: "L", chest: "38-40", length: "28", weight: "L" },
      { size: "XL", chest: "40-42", length: "29", weight: "XL" },
    ],
  },
  "women-jeans": {
    label: "Women Jeans",
    sizes: [
      { size: "26", waist: "26", length: "32", weight: "XS" },
      { size: "28", waist: "28", length: "32", weight: "S" },
      { size: "30", waist: "30", length: "32", weight: "M" },
      { size: "32", waist: "32", length: "32", weight: "L" },
    ],
  },
  "kids-standard": {
    label: "Kids Standard",
    sizes: [
      { size: "2-3Y", age: "2-3 years", weight: "XS" },
      { size: "4-5Y", age: "4-5 years", weight: "S" },
      { size: "6-7Y", age: "6-7 years", weight: "M" },
      { size: "8-9Y", age: "8-9 years", weight: "L" },
      { size: "10-12Y", age: "10-12 years", weight: "XL" },
    ],
  },
};

export default categoryConfig;
