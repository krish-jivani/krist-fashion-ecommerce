import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaStar,
  FaHeart,
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaHeadset,
} from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { getAllProducts } from "../api/productService";
import { addToCart } from "../redux/feature/cartSlice";
import {
  addToWishList,
  removeFromWishList,
} from "../redux/feature/wishlistSlice";
import { getProductRating } from "../utils/ratingUtils";
import { shuffleArray } from "../utils/arrayUtils";
import { formatINR } from "../utils/currency";
import { getPrimaryProductImage } from "../utils/imageUtils";
import toast from "react-hot-toast";

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const wishListItems = useSelector((s) => s.wishList?.items || []);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [banner, setBanner] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await getAllProducts({ limit: 20 });
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err?.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const heroSlides = useMemo(
    () => [
      {
        title: "Classic Exclusive",
        subtitle: "Women's Collection",
        offer: "Up to 40% Off",
        badge: "New Arrival",
        image: "/assets/hero/hero-woman.jpg",
        accent: "from-rose-50 to-red-50",
      },
      {
        title: "Street Essentials",
        subtitle: "Men's Trend Drop",
        offer: "Buy 2 Get 1",
        badge: "Limited",
        image: "/assets/hero/hero-men.jpg",
        accent: "from-blue-50 to-cyan-50",
      },
      {
        title: "Everyday Comfort",
        subtitle: "Basics & Tees",
        offer: "Flat 30% Off",
        badge: "Bestseller",
        image: "/assets/hero/hero-tees.jpg",
        accent: "from-amber-50 to-orange-50",
      },
    ],
    [],
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  useEffect(() => {
    // Hook point: replace this with admin-configurable banner fetch when available
    const adminBanner = null;
    const fallback = {
      title: "Summer Collection 2025",
      subtitle:
        "Discover our exclusive new arrivals with premium quality fabrics and latest designs",
      cta: "Explore Now",
      image: "/assets/hero/banner.jpg",
      stats: [
        { label: "New Styles", value: "500+" },
        { label: "Premium Quality", value: "100%" },
        { label: "Free Shipping", value: "Orders 1K+" },
      ],
    };
    setBanner(adminBanner || fallback);
  }, []);

  const handleAddToCart = (product) => {
    dispatch(
      addToCart({
        id: product._id || product.id,
        title: product.name,
        price: product.price,
        image: getPrimaryProductImage(product),
      }),
    );
    toast.success("Added to cart");
  };

  const isInWishlist = (productId) =>
    wishListItems.some((item) => item.id === productId);
  const handleWishListToggle = (product) => {
    const pid = product._id || product.id;
    if (isInWishlist(pid)) {
      dispatch(removeFromWishList(pid));
      toast("Removed from wishlist");
    } else {
      dispatch(
        addToWishList({
          id: pid,
          title: product.name,
          price: product.price,
          image: getPrimaryProductImage(product),
        }),
      );
      toast.success("Saved to wishlist");
    }
  };

  const categoryCards = useMemo(() => {
    const map = new Map();

    products.forEach((product) => {
      const key = (product.category || "Other").toString();
      const current = map.get(key) || {
        name: key,
        count: 0,
        image: getPrimaryProductImage(product),
      };

      current.count += 1;
      if (!current.image) {
        current.image = getPrimaryProductImage(product);
      }
      map.set(key, current);
    });

    return Array.from(map.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [products]);

  const bestSellers = useMemo(() => {
    const pool = shuffleArray(products);
    const byCategory = new Map();

    pool.forEach((product) => {
      const key = product.category || "other";
      if (!byCategory.has(key)) byCategory.set(key, []);
      byCategory.get(key).push(product);
    });

    const categories = Array.from(byCategory.keys());
    const results = [];
    let categoryIndex = 0;

    while (results.length < 8 && categories.length > 0) {
      const categoryKey = categories[categoryIndex % categories.length];
      const bucket = byCategory.get(categoryKey) || [];

      if (bucket.length > 0) {
        results.push(bucket.shift());
      }

      if (bucket.length === 0) {
        byCategory.delete(categoryKey);
        categories.splice(categoryIndex % categories.length, 1);
        if (categories.length === 0) break;
      } else {
        categoryIndex += 1;
      }
    }

    return results;
  }, [products]);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Slider */}
      <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
        <div className="absolute inset-0 bg-gray-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wide">
                {heroSlides[currentSlide].badge}
              </span>
              <div className="space-y-3">
                <p className="text-sm sm:text-base text-gray-500 font-semibold uppercase tracking-widest">
                  Classic Exclusive
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  {heroSlides[currentSlide].subtitle}
                </h1>
                <p className="text-lg sm:text-xl text-gray-600 font-medium">
                  {heroSlides[currentSlide].offer}
                </p>
              </div>
              <p className="text-gray-600 text-base sm:text-lg max-w-xl">
                Fresh drops, clean silhouettes, and effortless fits you can
                rotate all week. Crafted with premium fabrics and thoughtful
                details.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={() => navigate("/product")}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gray-900 text-white rounded-lg font-semibold shadow hover:shadow-lg transition"
                >
                  Shop Now <FaArrowRight size={16} />
                </button>
                <button
                  onClick={() => navigate("/product")}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border border-gray-300 text-gray-900 rounded-lg font-semibold hover:border-gray-400 transition"
                >
                  View Collection
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4">
                {[
                  { label: "Bestsellers", value: "150+" },
                  { label: "New In", value: "45" },
                  { label: "Happy Customers", value: "25k" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-white rounded-lg border border-gray-100 p-4 text-center shadow-sm"
                  >
                    <p className="text-xl font-bold text-gray-900">
                      {item.value}
                    </p>
                    <p className="text-xs uppercase tracking-wide text-gray-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                className={`absolute inset-0 rounded-3xl blur-3xl opacity-60 bg-linear-to-br ${heroSlides[currentSlide].accent}`}
              />
              <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="relative aspect-square">
                  <img
                    src={heroSlides[currentSlide].image}
                    alt={heroSlides[currentSlide].subtitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute left-4 top-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-gray-900 shadow-sm">
                    {heroSlides[currentSlide].offer}
                  </div>
                </div>
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      aria-label="Previous slide"
                      onClick={() =>
                        setCurrentSlide(
                          (prev) =>
                            (prev - 1 + heroSlides.length) % heroSlides.length,
                        )
                      }
                      className="h-10 w-10 rounded-full bg-white shadow hover:shadow-md flex items-center justify-center text-gray-800 border border-gray-100"
                    >
                      <FaChevronLeft size={16} />
                    </button>
                    <button
                      aria-label="Next slide"
                      onClick={() =>
                        setCurrentSlide(
                          (prev) => (prev + 1) % heroSlides.length,
                        )
                      }
                      className="h-10 w-10 rounded-full bg-white shadow hover:shadow-md flex items-center justify-center text-gray-800 border border-gray-100"
                    >
                      <FaChevronRight size={16} />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    {heroSlides.map((_, index) => (
                      <span
                        key={index}
                        className={`h-2 rounded-full transition-all ${
                          index === currentSlide
                            ? "w-6 bg-gray-900"
                            : "w-2 bg-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Categories */}

      {/* Why Shop With Us */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Why Shop With Us
              </h2>
              <p className="text-gray-500">
                Premium service, secure checkout, and hassle-free returns.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Fast Delivery",
                text: "Get your order in 2-4 business days.",
                icon: <FaTruck size={22} />,
              },
              {
                title: "Secure Payments",
                text: "Protected checkout with trusted partners.",
                icon: <FaShieldAlt size={22} />,
              },
              {
                title: "Easy Returns",
                text: "7-day return and exchange policy.",
                icon: <FaUndo size={22} />,
              },
              {
                title: "24/7 Support",
                text: "We’re here whenever you need us.",
                icon: <FaHeadset size={22} />,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-gray-50 rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="h-11 w-11 rounded-xl bg-white text-gray-900 flex items-center justify-center shadow mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Seller Section */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Our Bestseller
              </h2>
              <p className="text-gray-500">
                Most-loved pieces picked by shoppers.
              </p>
            </div>
            <button
              onClick={() => navigate("/product")}
              className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-gray-900 border border-gray-200 px-4 py-2 rounded-lg hover:border-gray-300"
            >
              See All <FaArrowRight size={14} />
            </button>
          </div>
          {loading && (
            <p className="text-center text-gray-600 py-6">Loading...</p>
          )}
          {error && <p className="text-center text-red-600 py-6">{error}</p>}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.map((product) => (
              <div
                key={product._id}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col"
              >
                <div
                  className="relative aspect-4/5 bg-gray-100 overflow-hidden cursor-pointer"
                  onClick={() => navigate(`/product/${product._id}`)}
                >
                  <img
                    src={getPrimaryProductImage(product)}
                    alt={product.name}
                    className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleWishListToggle(product);
                    }}
                    className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:scale-110 transition"
                    aria-label="Wishlist"
                  >
                    {isInWishlist(product._id || product.id) ? (
                      <FaHeart className="text-red-500" size={16} />
                    ) : (
                      <FaRegHeart className="text-gray-700" size={16} />
                    )}
                  </button>
                  {/* Removed 'Bestseller' badge as requested */}
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3
                    className="font-semibold text-gray-900 text-sm sm:text-base line-clamp-1 cursor-pointer"
                    onClick={() => navigate(`/product/${product._id}`)}
                  >
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                    {product.description}
                  </p>
                  <div className="mt-auto space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">
                        {formatINR(product.price)}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-yellow-500">
                        <FaStar size={12} />{" "}
                        {getProductRating(
                          product.rating,
                          product._id || product.id,
                        ).toFixed(1)}
                      </span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-gray-900 text-white py-2 rounded-lg font-semibold hover:bg-black transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Banner (admin-configurable) */}
      {banner && (
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gray-900 text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,#fff,transparent_45%)]" />
              <div className="lg:col-span-3 relative">
                <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                  <div className="space-y-3 max-w-xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">
                      Featured Banner
                    </p>
                    <h3 className="text-3xl sm:text-4xl font-bold">
                      {banner.title}
                    </h3>
                    <p className="text-gray-200 text-sm sm:text-base">
                      {banner.subtitle}
                    </p>
                    <button
                      onClick={() => navigate("/product")}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-lg font-semibold shadow hover:shadow-lg transition"
                    >
                      {banner.cta} <FaArrowRight size={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                    {banner.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="text-center bg-white/10 rounded-2xl px-3 py-4"
                      >
                        <p className="text-2xl font-bold">{stat.value}</p>
                        <p className="text-xs uppercase tracking-wide text-gray-300">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-2 relative">
                <div className="relative rounded-3xl overflow-hidden shadow-xl">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-gray-900 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-white">
                    Limited Time
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Reviews CTA */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-gray-100 p-8 sm:p-10 shadow-sm text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Be the first to share your review
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Help other shoppers discover great products by leaving your first
              product review.
            </p>
            <button
              onClick={() => navigate("/product")}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-black transition"
            >
              Browse Products <FaArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
