import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setLoading,
  setProducts,
  setError,
} from "../redux/feature/productsSlice";
import { addToCart } from "../redux/feature/cartSlice";
import { getAllCategories, getAllProducts } from "../api/productService";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  FaShoppingCart,
  FaStar,
  FaFilter,
  FaTimes,
  FaCheck,
  FaTag,
  FaFire,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import {
  addToWishList,
  removeFromWishList,
} from "../redux/feature/wishlistSlice";
import { getProductRating } from "../utils/ratingUtils";
import { shuffleArray } from "../utils/arrayUtils";
import { formatINR } from "../utils/currency";
import { getPrimaryProductImage } from "../utils/imageUtils";
import toast from "react-hot-toast";

const Product = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const hasAppliedPriceParamsRef = useRef(false);

  const initialSearch = searchParams.get("search") || "";
  const initialCategory = searchParams.get("category") || "all";
  const initialSubcategory = searchParams.get("subcategory") || "all";
  const initialSort = searchParams.get("sort") || "newest";
  const initialColors = (searchParams.get("colors") || "")
    .split(",")
    .filter(Boolean);
  const initialSizes = (searchParams.get("sizes") || "")
    .split(",")
    .filter(Boolean);
  const initialMinPrice = Number(searchParams.get("minPrice"));
  const initialMaxPrice = Number(searchParams.get("maxPrice"));
  const initialPage = Math.max(1, Number(searchParams.get("page")) || 1);

  const products = useSelector((state) => state.products.products);
  const loading = useSelector((state) => state.products.loading);
  const error = useSelector((state) => state.products.error);
  const wishListItems = useSelector((state) => state.wishList.items);

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] =
    useState(initialSubcategory);
  const [sortBy, setSortBy] = useState(initialSort);
  const [priceBounds, setPriceBounds] = useState({ min: 0, max: 8000 });
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(8000);
  const [selectedColors, setSelectedColors] = useState(initialColors);
  const [selectedSizes, setSelectedSizes] = useState(initialSizes);
  const [openCat, setOpenCat] = useState(true);
  const [openSubcat, setOpenSubcat] = useState(true);
  const [openPrice, setOpenPrice] = useState(true);
  const [openColor, setOpenColor] = useState(true);
  const [openSize, setOpenSize] = useState(true);
  const [page, setPage] = useState(initialPage);
  const pageSize = 12;

  const fetchProducts = async () => {
    try {
      dispatch(setLoading(true));
      const data = await getAllProducts({ limit: 160, sortBy: "newest" });
      // Shuffle products once when loaded to randomize display order
      const shuffledData = shuffleArray(data || []);
      dispatch(setProducts(shuffledData));
    } catch (err) {
      console.error("Error:", err);
      dispatch(setError(err?.message || "Failed to load products"));
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Update price bounds whenever products change so sliders stay in realistic ranges
  useEffect(() => {
    if (!products || products.length === 0) return;
    const prices = products.map((p) => Number(p.price) || 0);
    const min = 0; // Always start from 0
    const max = Math.max(...prices);
    setPriceBounds({ min, max });
    if (!hasAppliedPriceParamsRef.current) {
      const nextMin = Number.isFinite(initialMinPrice)
        ? Math.min(Math.max(initialMinPrice, min), max)
        : min;
      const nextMax = Number.isFinite(initialMaxPrice)
        ? Math.max(Math.min(initialMaxPrice, max), nextMin)
        : max;
      setMinPrice(nextMin);
      setMaxPrice(nextMax);
      hasAppliedPriceParamsRef.current = true;
      return;
    }

    setMinPrice((prev) => Math.min(Math.max(prev, min), max));
    setMaxPrice((prev) => Math.max(Math.min(prev, max), min));
  }, [products]);

  //add to cart function
  const handleAddToCart = (product) => {
    dispatch(
      addToCart({
        id: product._id || product.id,
        title: product.name,
        price: product.price,
        image: getPrimaryProductImage(product, {
          placeholder: "/api/placeholder?h=400&w=300",
        }),
      }),
    );
    toast.success("Added to cart");
  };

  //add to wishlist function
  const handleWishListToggle = (product) => {
    const isInWishlist = wishListItems.find(
      (item) => item.id === (product._id || product.id),
    );

    if (isInWishlist) {
      dispatch(removeFromWishList(product._id || product.id));
      toast("Removed from wishlist");
    } else {
      dispatch(
        addToWishList({
          id: product._id || product.id,
          title: product.name,
          price: product.price,
          image: getPrimaryProductImage(product, {
            placeholder: "/api/placeholder?h=400&w=300",
          }),
        }),
      );
      toast.success("Saved to wishlist");
    }
  };

  const isInWishlist = (productId) => {
    return wishListItems.some((item) => item.id === productId);
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const uniqueOptions = useMemo(() => {
    const colorsMap = new Map();
    const sizesMap = new Map();
    const categoriesMap = new Map();
    const subcategoriesMap = new Map();

    products.forEach((p) => {
      if (p.category) {
        categoriesMap.set(p.category, (categoriesMap.get(p.category) || 0) + 1);
      }
      if (p.subcategory) {
        // Filter subcategories based on selected category
        if (selectedCategory === "all" || p.category === selectedCategory) {
          subcategoriesMap.set(
            p.subcategory,
            (subcategoriesMap.get(p.subcategory) || 0) + 1,
          );
        }
      }
      (p.colors || []).forEach((c) =>
        colorsMap.set(c, (colorsMap.get(c) || 0) + 1),
      );
      (p.sizes || []).forEach((s) =>
        sizesMap.set(s, (sizesMap.get(s) || 0) + 1),
      );
    });

    // Keep only main colors and core apparel sizes
    const allowedColors = new Set([
      "black",
      "white",
      "red",
      "blue",
      "green",
      "yellow",
      "grey",
      "gray",
    ]);
    const allowedSizes = new Set(["XS", "S", "M", "L", "XL", "XXL"]);

    return {
      colors: Array.from(colorsMap.entries()).filter(([c]) =>
        allowedColors.has(String(c).toLowerCase()),
      ),
      sizes: Array.from(sizesMap.entries()).filter(([s]) =>
        allowedSizes.has(String(s).toUpperCase()),
      ),
      categories: Array.from(categoriesMap.entries()),
      subcategories: Array.from(subcategoriesMap.entries()),
    };
  }, [products, selectedCategory]);

  const toggleSelection = (value, selectedList, setter) => {
    if (selectedList.includes(value)) {
      setter(selectedList.filter((v) => v !== value));
    } else {
      setter([...selectedList, value]);
    }
  };

  const filteredProducts = products.filter((product) => {
    if (!product) return false;
    const price = Number(product.price) || 0;
    const matchesSearch =
      `${product.name} ${product.brand || ""} ${product.description || ""}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSubcategory =
      selectedSubcategory === "all" ||
      product.subcategory === selectedSubcategory;
    const minP = Math.min(minPrice, maxPrice);
    const maxP = Math.max(minPrice, maxPrice);
    const matchesPrice = minP <= price && price <= maxP;
    const matchesColors =
      selectedColors.length === 0 ||
      selectedColors.some((color) => (product.colors || []).includes(color));
    const matchesSizes =
      selectedSizes.length === 0 ||
      selectedSizes.some((size) => (product.sizes || []).includes(size));

    return (
      matchesSearch &&
      matchesCategory &&
      matchesSubcategory &&
      matchesPrice &&
      matchesColors &&
      matchesSizes
    );
  });

  const sortedProduct = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      const priceA = Number(a.price) || 0;
      const priceB = Number(b.price) || 0;
      const ratingA = Number(a.rating) || 0;
      const ratingB = Number(b.rating) || 0;

      switch (sortBy) {
        case "price-low":
          return priceA - priceB;
        case "price-high":
          return priceB - priceA;
        case "rating":
          return ratingB - ratingA;
        case "name":
          return a.name.localeCompare(b.name);
        case "discount":
          return (b.discount || 0) - (a.discount || 0);
        case "newest":
        default:
          // For newest/default, maintain the already shuffled order from initial load
          return 0;
      }
    });
  }, [filteredProducts, sortBy]);

  useEffect(() => {
    setPage(1);
  }, [
    searchQuery,
    selectedCategory,
    selectedSubcategory,
    minPrice,
    maxPrice,
    selectedColors,
    selectedSizes,
    sortBy,
  ]);

  useEffect(() => {
    const params = new URLSearchParams();

    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    if (selectedSubcategory !== "all") {
      params.set("subcategory", selectedSubcategory);
    }
    if (sortBy !== "newest") params.set("sort", sortBy);
    if (selectedColors.length > 0)
      params.set("colors", selectedColors.join(","));
    if (selectedSizes.length > 0) params.set("sizes", selectedSizes.join(","));
    if (Math.round(minPrice) !== Math.round(priceBounds.min)) {
      params.set("minPrice", String(Math.round(minPrice)));
    }
    if (Math.round(maxPrice) !== Math.round(priceBounds.max)) {
      params.set("maxPrice", String(Math.round(maxPrice)));
    }
    if (page > 1) params.set("page", String(page));

    setSearchParams(params, { replace: true });
  }, [
    searchQuery,
    selectedCategory,
    selectedSubcategory,
    sortBy,
    selectedColors,
    selectedSizes,
    minPrice,
    maxPrice,
    page,
    priceBounds.min,
    priceBounds.max,
    setSearchParams,
  ]);

  const totalPages = Math.max(1, Math.ceil(sortedProduct.length / pageSize));
  const paginatedProducts = sortedProduct.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedSubcategory("all");
    setSortBy("newest");
    setMinPrice(priceBounds.min);
    setMaxPrice(priceBounds.max);
    setSelectedColors([]);
    setSelectedSizes([]);
  };

  const handlePageChange = (nextPage) => {
    if (nextPage === page) return;
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold">
              <FaFire className="text-indigo-500" /> Fresh drops for you
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Discover styles you’ll love
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl">
              Filter by price, color, size, and category to quickly find the
              right fit. All prices are shown in INR.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-2 bg-gray-100 text-gray-800 rounded-lg text-sm font-semibold">
                Free shipping on top picks
              </span>
              <span className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-semibold">
                Exclusive deals this week
              </span>
            </div>
          </div>
          <div className="relative h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl bg-linear-to-br from-indigo-500 via-blue-500 to-cyan-400">
            <img
              src="/assets/hero/shop-hero.jpg"
              alt="Collection"
              className="w-full h-full object-cover opacity-100"
            />
            <div className="absolute inset-0 bg-linear-to-tr from-black/40 via-transparent to-white/10" />
            <div className="absolute bottom-4 left-4 right-4 text-white drop-shadow space-y-2">
              <p className="text-sm uppercase tracking-wide">Curated Picks</p>
              <p className="text-2xl font-bold">New arrivals every week</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid lg:grid-cols-[260px_1fr] gap-6">
        <aside className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100 space-y-6 lg:sticky lg:top-4 lg:h-fit">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold text-gray-900">
              <FaFilter className="text-indigo-600" /> Filters
            </div>
            <button
              onClick={clearAllFilters}
              className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              <FaTimes /> Clear
            </button>
          </div>

          {/* Category */}
          <div className="space-y-3">
            <button
              onClick={() => setOpenCat(!openCat)}
              className="w-full flex items-center justify-between"
            >
              <h4 className="text-sm font-bold text-gray-900">
                Product Categories
              </h4>
              {openCat ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            {openCat && (
              <div className="space-y-2 text-sm text-gray-800">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === "all"}
                    onChange={() => {
                      setSelectedCategory("all");
                      setSelectedSubcategory("all");
                    }}
                    className="accent-indigo-600"
                  />
                  <span className="flex-1">All</span>
                  <span className="text-xs text-gray-500">
                    {products.length}
                  </span>
                </label>
                {uniqueOptions.categories.map(([cat, count]) => (
                  <label
                    key={cat}
                    className="flex items-center gap-2 cursor-pointer capitalize"
                  >
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat}
                      onChange={() => {
                        setSelectedCategory(cat);
                        setSelectedSubcategory("all");
                      }}
                      className="accent-indigo-600"
                    />
                    <span className="flex-1">{cat}</span>
                    <span className="text-xs text-gray-500">{count}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Subcategory */}
          {selectedCategory !== "all" &&
            uniqueOptions.subcategories.length > 0 && (
              <div className="space-y-3">
                <button
                  onClick={() => setOpenSubcat(!openSubcat)}
                  className="w-full flex items-center justify-between"
                >
                  <h4 className="text-sm font-bold text-gray-900">
                    Subcategories
                  </h4>
                  {openSubcat ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {openSubcat && (
                  <div className="space-y-2 text-sm text-gray-800">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="subcategory"
                        checked={selectedSubcategory === "all"}
                        onChange={() => setSelectedSubcategory("all")}
                        className="accent-indigo-600"
                      />
                      <span className="flex-1">All</span>
                    </label>
                    {uniqueOptions.subcategories.map(([subcat, count]) => (
                      <label
                        key={subcat}
                        className="flex items-center gap-2 cursor-pointer capitalize"
                      >
                        <input
                          type="radio"
                          name="subcategory"
                          checked={selectedSubcategory === subcat}
                          onChange={() => setSelectedSubcategory(subcat)}
                          className="accent-indigo-600"
                        />
                        <span className="flex-1">{subcat}</span>
                        <span className="text-xs text-gray-500">{count}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}

          {/* Price */}
          <div className="space-y-3">
            <button
              onClick={() => setOpenPrice(!openPrice)}
              className="w-full flex items-center justify-between"
            >
              <h4 className="text-sm font-bold text-gray-900">
                Filter by Price
              </h4>
              {openPrice ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            {openPrice && (
              <div className="space-y-3">
                <p className="text-xs text-gray-500">
                  Price: {formatINR(Math.min(minPrice, maxPrice))} -{" "}
                  {formatINR(Math.max(minPrice, maxPrice))}
                </p>
                <div className="relative h-10">
                  <div className="absolute top-3 left-0 right-0 h-2 rounded-full bg-gray-200" />
                  <div
                    className="absolute top-3 h-2 rounded-full bg-indigo-500"
                    style={{
                      left: `${((Math.min(minPrice, maxPrice) - priceBounds.min) / Math.max(1, priceBounds.max - priceBounds.min)) * 100}%`,
                      width: `${((Math.max(minPrice, maxPrice) - Math.min(minPrice, maxPrice)) / Math.max(1, priceBounds.max - priceBounds.min)) * 100}%`,
                    }}
                  />
                  <input
                    type="range"
                    min={priceBounds.min}
                    max={priceBounds.max}
                    value={minPrice}
                    onChange={(e) =>
                      setMinPrice(Math.min(Number(e.target.value), maxPrice))
                    }
                    className="absolute top-2 left-0 right-0 w-full h-6 appearance-none bg-transparent pointer-events-auto accent-indigo-600"
                  />
                  <input
                    type="range"
                    min={priceBounds.min}
                    max={priceBounds.max}
                    value={maxPrice}
                    onChange={(e) =>
                      setMaxPrice(Math.max(Number(e.target.value), minPrice))
                    }
                    className="absolute top-2 left-0 right-0 w-full h-6 appearance-none bg-transparent pointer-events-auto accent-indigo-600"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    className="w-24 px-2 py-2 border border-gray-200 rounded"
                    value={minPrice}
                    min={priceBounds.min}
                    max={maxPrice}
                    onChange={(e) =>
                      setMinPrice(
                        Math.min(Number(e.target.value || 0), maxPrice),
                      )
                    }
                  />
                  <span className="text-gray-400">-</span>
                  <input
                    type="number"
                    className="w-24 px-2 py-2 border border-gray-200 rounded"
                    value={maxPrice}
                    min={minPrice}
                    max={priceBounds.max}
                    onChange={(e) =>
                      setMaxPrice(
                        Math.max(Number(e.target.value || 0), minPrice),
                      )
                    }
                  />
                </div>
              </div>
            )}
          </div>

          {/* Colors */}
          {uniqueOptions.colors.length > 0 && (
            <div className="space-y-3">
              <button
                onClick={() => setOpenColor(!openColor)}
                className="w-full flex items-center justify-between"
              >
                <h4 className="text-sm font-bold text-gray-900">
                  Filter by Color
                </h4>
                {openColor ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {openColor && (
                <div className="space-y-2 text-sm text-gray-800">
                  {uniqueOptions.colors.map(([color, count]) => (
                    <label
                      key={color}
                      className="flex items-center gap-2 cursor-pointer capitalize"
                    >
                      <input
                        type="checkbox"
                        checked={selectedColors.includes(color)}
                        onChange={() =>
                          toggleSelection(
                            color,
                            selectedColors,
                            setSelectedColors,
                          )
                        }
                        className="accent-indigo-600"
                      />
                      <span className="flex-1">{color}</span>
                      <span className="text-xs text-gray-500">{count}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Sizes */}
          {uniqueOptions.sizes.length > 0 && (
            <div className="space-y-3">
              <button
                onClick={() => setOpenSize(!openSize)}
                className="w-full flex items-center justify-between"
              >
                <h4 className="text-sm font-bold text-gray-900">
                  Filter by Size
                </h4>
                {openSize ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {openSize && (
                <div className="space-y-2 text-sm text-gray-800">
                  {uniqueOptions.sizes.map(([size, count]) => (
                    <label
                      key={size}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedSizes.includes(size)}
                        onChange={() =>
                          toggleSelection(size, selectedSizes, setSelectedSizes)
                        }
                        className="accent-indigo-600"
                      />
                      <span className="flex-1">{size}</span>
                      <span className="text-xs text-gray-500">{count}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          )}
        </aside>

        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 justify-between">
            <div className="text-sm text-gray-700">
              Showing{" "}
              <span className="font-semibold text-gray-900">
                {paginatedProducts.length}
              </span>{" "}
              of {sortedProduct.length} results • Page {page} of {totalPages}
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl overflow-hidden shadow-sm animate-pulse"
                >
                  <div className="bg-gray-200 h-64"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
              <p className="text-red-600 font-medium">
                Error:{" "}
                {typeof error === "string"
                  ? error
                  : error?.message || "Failed to load products"}
              </p>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && sortedProduct.length === 0 && (
            <div className="bg-white rounded-2xl shadow-sm p-10 text-center text-gray-600">
              <p className="text-lg font-semibold text-gray-900 mb-2">
                No products match these filters
              </p>
              <p className="text-sm text-gray-500">
                Try relaxing price, rating, or tag filters.
              </p>
            </div>
          )}

          {/* Products Grid */}
          {!loading && !error && sortedProduct.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedProducts.map((product) => {
                const primaryImage = getPrimaryProductImage(product, {
                  placeholder: "/api/placeholder?h=400&w=300",
                });

                return (
                  <div
                    key={product._id || product.id}
                    className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100"
                    onClick={() =>
                      handleProductClick(product._id || product.id)
                    }
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden bg-gray-50 h-64">
                      <img
                        src={primaryImage}
                        alt={product.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src =
                            "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27300%27 height=%27400%27%3E%3Crect fill=%27%23e5e7eb%27 width=%27300%27 height=%27400%27/%3E%3Ctext x=%2750%25%27 y=%2750%25%27 dominant-baseline=%27middle%27 text-anchor=%27middle%27 font-family=%27Arial%27 font-size=%2718%27 fill=%279ca3af%27%3ENo Image%3C/text%3E%3C/svg%3E";
                        }}
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleWishListToggle(product);
                        }}
                        className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
                      >
                        {isInWishlist(product._id || product.id) ? (
                          <FaHeart className="text-red-500" size={18} />
                        ) : (
                          <FaRegHeart className="text-gray-600" size={18} />
                        )}
                      </button>
                      {/* Removed discount badge as requested */}
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-2.5">
                      <h3 className="font-bold text-gray-900 text-base line-clamp-2 h-12 group-hover:text-indigo-600 transition">
                        {product.name}
                      </h3>

                      <p className="text-gray-600 text-sm line-clamp-2 h-10 leading-relaxed">
                        {product.description ||
                          "High quality product for your lifestyle"}
                      </p>

                      <div className="flex items-center gap-2 py-0.5">
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              className={`text-sm ${i < Math.round(getProductRating(product.rating, product._id || product.id)) ? "text-yellow-400" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-semibold text-gray-700">
                          {getProductRating(
                            product.rating,
                            product._id || product.id,
                          ).toFixed(1)}
                        </span>
                        <span className="text-xs text-gray-500">
                          ({product.reviews?.length || 0})
                        </span>
                      </div>

                      <div className="flex items-baseline gap-2 pt-1">
                        <span className="text-2xl font-bold text-indigo-600">
                          {formatINR(product.price)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            {formatINR(product.originalPrice)}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                        className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
                      >
                        <FaShoppingCart /> Add to Cart
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
          {!loading && !error && totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              <button
                onClick={() => handlePageChange(Math.max(1, page - 1))}
                disabled={page === 1}
                className={`px-3 py-2 rounded-lg border text-sm font-semibold ${page === 1 ? "text-gray-400 border-gray-200" : "text-gray-900 border-gray-300 hover:bg-gray-100"}`}
              >
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (num) => (
                  <button
                    key={num}
                    onClick={() => handlePageChange(num)}
                    className={`px-3 py-2 rounded-lg border text-sm font-semibold ${
                      num === page
                        ? "bg-gray-900 text-white border-gray-900"
                        : "text-gray-900 border-gray-300 hover:bg-gray-100"
                    }`}
                  >
                    {num}
                  </button>
                ),
              )}
              <button
                onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className={`px-3 py-2 rounded-lg border text-sm font-semibold ${page === totalPages ? "text-gray-400 border-gray-200" : "text-gray-900 border-gray-300 hover:bg-gray-100"}`}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Product;
