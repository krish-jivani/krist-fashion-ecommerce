import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById, getProductsByCategory } from "../api/productService";
import {
  setError,
  setSelectedProduct,
  setRelatedProducts,
} from "../redux/feature/productsSlice";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/feature/cartSlice";
import {
  addToWishList,
  removeFromWishList,
} from "../redux/feature/wishlistSlice";
import { addProductReview } from "../api/productService";
import {
  FaStar,
  FaShoppingCart,
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaArrowLeft,
  FaCheck,
  FaTag,
  FaHeart,
} from "react-icons/fa";
import { getImagesByColor, getProductColors } from "../utils/productUtils";
import { getProductRating } from "../utils/ratingUtils";
import { formatINR } from "../utils/currency";
import { getPrimaryProductImage, resolveImageUrl } from "../utils/imageUtils";
import toast from "react-hot-toast";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector(
    (s) => s.auth || { isAuthenticated: false },
  );

  const selectedProduct = useSelector(
    (state) => state.products.selectedProduct,
  );

  const relatedProducts = useSelector(
    (state) => state.products.relatedProducts,
  );

  const cartItems = useSelector((state) => state.cart?.items || []);
  const loading = useSelector((state) => state.products.loading);
  const error = useSelector((state) => state.products.error);
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "/api";

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [mainImage, setMainImage] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const wishListItems = useSelector((s) => s.wishList?.items || []);
  const isWishlisted = useMemo(() => {
    const pid = selectedProduct?._id || selectedProduct?.id;
    if (!pid) return false;
    return wishListItems.some((item) => item.id === pid);
  }, [wishListItems, selectedProduct]);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");
  const [inCart, setInCart] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  const fetchProductDetails = async (id) => {
    try {
      const data = await getProductById(id);
      dispatch(setSelectedProduct(data));
    } catch (error) {
      dispatch(setError(error));
    }
  };

  const fetchRelatedProducts = async (categories) => {
    try {
      const data = await getProductsByCategory(categories);
      const filtered = data.filter((items) => (items._id || items.id) !== id);

      dispatch(setRelatedProducts(filtered));
    } catch (error) {
      dispatch(setError(error));
    }
  };

  useEffect(() => {
    fetchProductDetails(id);
  }, [id]);

  useEffect(() => {
    if (selectedProduct && selectedProduct.category) {
      fetchRelatedProducts(selectedProduct.category);
    }
  }, [selectedProduct]);

  useEffect(() => {
    if (!selectedProduct) return;

    // Handle both old format (strings) and new format (objects) for colors
    const colors = getProductColors(selectedProduct);
    const defaultColor = colors.length > 0 ? colors[0].name : "";
    const defaultSize = (selectedProduct.sizes || [])[0] || "";

    // Get images for the selected color
    const coloredImages = getImagesByColor(
      selectedProduct.images,
      defaultColor,
    );
    const defaultImage =
      coloredImages.length > 0
        ? coloredImages[0].url
        : (selectedProduct.images && selectedProduct.images[0]?.url) ||
          "/api/placeholder?h=500&w=500";

    // Add protocol if missing
    const imageUrl = defaultImage.startsWith("http")
      ? defaultImage
      : resolveImageUrl(defaultImage, {
          placeholder: "/api/placeholder?h=500&w=500",
          apiBaseUrl,
        });

    setSelectedColor(defaultColor);
    setSelectedSize(defaultSize);
    setMainImage(imageUrl);
    setQuantity(1);
  }, [selectedProduct]);

  useEffect(() => {
    if (!selectedProduct) {
      setInCart(false);
      return;
    }

    const cartItem = cartItems.find(
      (item) =>
        (item.id || item._id) === (selectedProduct._id || selectedProduct.id),
    );
    if (cartItem) {
      setInCart(true);
      setQuantity(cartItem.quantity || 1);
    } else {
      setInCart(false);
      setQuantity(1);
    }
  }, [cartItems, selectedProduct]);

  const galleryImages = useMemo(() => {
    if (!selectedProduct?.images || selectedProduct.images.length === 0) {
      return [];
    }

    const filteredImages = getImagesByColor(
      selectedProduct.images,
      selectedColor,
    );

    return filteredImages
      .map((img) => (typeof img === "string" ? img : img?.url))
      .filter(Boolean)
      .map((imageUrl) =>
        resolveImageUrl(imageUrl, {
          placeholder: "/api/placeholder?h=500&w=500",
          apiBaseUrl,
        }),
      );
  }, [selectedProduct, selectedColor, apiBaseUrl]);

  const handleImageSwipeStart = (event) => {
    if (!event.touches || event.touches.length === 0) return;
    setTouchStartX(event.touches[0].clientX);
  };

  const handleImageSwipeEnd = (event) => {
    if (
      touchStartX === null ||
      !event.changedTouches ||
      galleryImages.length < 2
    )
      return;

    const touchEndX = event.changedTouches[0].clientX;
    const delta = touchStartX - touchEndX;
    const threshold = 40;

    if (Math.abs(delta) < threshold) {
      setTouchStartX(null);
      return;
    }

    const currentIndex = Math.max(0, galleryImages.indexOf(mainImage));
    const nextIndex =
      delta > 0
        ? (currentIndex + 1) % galleryImages.length
        : (currentIndex - 1 + galleryImages.length) % galleryImages.length;

    setMainImage(galleryImages[nextIndex]);
    setTouchStartX(null);
  };

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: selectedProduct._id || selectedProduct.id,
        title: selectedProduct.name,
        price: selectedProduct.price,
        image: mainImage || "/api/placeholder?h=300&w=300",
        quantity: quantity,
        options: {
          color: selectedColor,
          size: selectedSize,
        },
      }),
    );
    toast.success("Added to cart");
    setInCart(true);
  };

  const handleBuyNow = () => {
    if (!selectedProduct) return;
    const buyNowItem = {
      id: selectedProduct._id || selectedProduct.id,
      title: selectedProduct.name,
      price: Number(selectedProduct.price || 0),
      image:
        mainImage ||
        (selectedProduct.images && selectedProduct.images[0]?.url) ||
        "/api/placeholder?h=300&w=300",
      quantity: Number(quantity || 1),
      totalPrice: Number(selectedProduct.price || 0) * Number(quantity || 1),
      options: {
        color: selectedColor,
        size: selectedSize,
      },
    };
    navigate("/checkout", { state: { buyNowItem } });
  };

  const handleIncrease = () => {
    if (!selectedProduct) return;
    dispatch(increaseQuantity(selectedProduct._id || selectedProduct.id));
  };

  const handleDecrease = () => {
    if (!selectedProduct) return;
    dispatch(decreaseQuantity(selectedProduct._id || selectedProduct.id));
  };

  const handleWishlist = () => {
    if (!selectedProduct) return;
    const productId = selectedProduct._id || selectedProduct.id;
    if (isWishlisted) {
      dispatch(removeFromWishList(productId));
      toast("Removed from wishlist");
    } else {
      dispatch(
        addToWishList({
          id: productId,
          title: selectedProduct.name,
          price: selectedProduct.price,
          image:
            (selectedProduct.images && selectedProduct.images[0]?.url) ||
            mainImage ||
            "/api/placeholder?h=300&w=300",
        }),
      );
      toast.success("Saved to wishlist");
    }
  };

  const handleAddReview = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (!reviewText.trim() || !selectedProduct) return;

    try {
      setReviewSubmitting(true);
      setReviewError("");
      setReviewSuccess("");

      const response = await addProductReview(
        selectedProduct._id || selectedProduct.id,
        {
          comment: reviewText.trim(),
          rating: reviewRating,
        },
      );

      if (response?.product) {
        dispatch(setSelectedProduct(response.product));
      } else {
        await fetchProductDetails(id);
      }

      setReviewText("");
      setReviewRating(5);
      setReviewSuccess("Review added successfully!");
      toast.success("Review added successfully");
    } catch (error) {
      setReviewError(
        typeof error === "string"
          ? error
          : error?.message || "Failed to submit review",
      );
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "Failed to submit review",
      );
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-xl shadow-lg">
          <p className="text-2xl font-bold text-red-600 mb-4">
            Error:{" "}
            {typeof error === "string"
              ? error
              : error?.message || "Failed to load product"}
          </p>
          <button
            onClick={() => navigate("/product")}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  if (!selectedProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-xl shadow-lg">
          <p className="text-2xl font-bold text-gray-600 mb-4">
            Product not found
          </p>
          <button
            onClick={() => navigate("/product")}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-8">
          <button onClick={() => navigate("/")} className="hover:text-gray-900">
            Home
          </button>
          <span>/</span>
          <button
            onClick={() => navigate("/product")}
            className="hover:text-gray-900"
          >
            Shop
          </button>
          <span>/</span>
          <span className="text-gray-900 font-medium">
            {selectedProduct?.category || "Product"}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left Side - Images */}
          <div className="lg:col-span-3">
            <div
              className="bg-gray-100 rounded-lg p-4 sm:p-8 mb-5 flex items-center justify-center h-72 sm:h-96 lg:h-130"
              onTouchStart={handleImageSwipeStart}
              onTouchEnd={handleImageSwipeEnd}
            >
              <img
                src={mainImage}
                alt={selectedProduct?.name}
                className="h-full object-contain"
                onError={(e) => {
                  e.target.src = "/api/placeholder?h=500&w=500";
                }}
              />
            </div>

            {/* Thumbnails */}
            {galleryImages.length > 0 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {galleryImages.map((fullUrl, idx) => {
                  return (
                    <button
                      key={idx}
                      onClick={() => setMainImage(fullUrl)}
                      className={`shrink-0 w-20 h-20 rounded-lg p-2 border-2 transition ${
                        mainImage === fullUrl
                          ? "border-indigo-600 bg-indigo-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      title={`View ${idx + 1}`}
                    >
                      <img
                        src={fullUrl}
                        alt={`View ${idx + 1}`}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.target.src = "/api/placeholder?h=100&w=100";
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Side - Product Info */}
          <div className="lg:col-span-2">
            {/* Badge */}
            {selectedProduct?.stock > 0 && (
              <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold mb-3">
                In Stock
              </span>
            )}

            {/* Brand & Title */}
            <h1 className="text-lg sm:text-2xl text-gray-500 font-medium mb-1">
              {selectedProduct?.brand}
            </h1>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {selectedProduct?.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`text-lg ${i < Math.round(getProductRating(selectedProduct?.rating, selectedProduct?._id)) ? "text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <span className="text-gray-600">
                ({selectedProduct?.reviews?.length || 0} Reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
              <p className="text-3xl sm:text-4xl font-bold text-indigo-600">
                {formatINR(selectedProduct?.price)}
              </p>
              {selectedProduct?.originalPrice && (
                <span className="text-xl sm:text-2xl text-gray-400 line-through">
                  {formatINR(selectedProduct.originalPrice)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-6 leading-relaxed">
              {selectedProduct?.description}
            </p>

            {/* Colors */}
            {selectedProduct?.colors && selectedProduct.colors.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-900 mb-3">
                  Color
                </p>
                <div className="flex gap-3 flex-wrap">
                  {getProductColors(selectedProduct).map((color) => {
                    const colorName =
                      typeof color === "object" ? color.name : color;
                    const colorHex =
                      typeof color === "object" ? color.hex : null;

                    return (
                      <button
                        key={colorName}
                        onClick={() => {
                          setSelectedColor(colorName);
                          // Update images for this color
                          const coloredImages = getImagesByColor(
                            selectedProduct.images,
                            colorName,
                          );
                          if (coloredImages.length > 0) {
                            const newImage = coloredImages[0].url;
                            const imageUrl = newImage.startsWith("http")
                              ? newImage
                              : resolveImageUrl(newImage, {
                                  placeholder: "/api/placeholder?h=500&w=500",
                                  apiBaseUrl,
                                });
                            setMainImage(imageUrl);
                          }
                        }}
                        className={`px-4 py-2 rounded-lg border-2 text-sm font-semibold transition flex items-center gap-2 ${
                          selectedColor === colorName
                            ? "bg-gray-900 text-white border-gray-900"
                            : "bg-white text-gray-900 border-gray-300 hover:border-gray-400"
                        }`}
                        title={colorName}
                      >
                        {colorHex && (
                          <span
                            className="w-4 h-4 rounded-full border border-gray-400"
                            style={{ backgroundColor: colorHex }}
                          />
                        )}
                        {colorName}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sizes */}
            {selectedProduct?.sizes && selectedProduct.sizes.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-900 mb-3">Size</p>
                <div className="flex gap-3 flex-wrap">
                  {selectedProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg border-2 text-sm font-semibold transition ${
                        selectedSize === size
                          ? "bg-gray-900 text-white border-gray-900"
                          : "bg-white text-gray-900 border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            {inCart ? (
              <div className="space-y-3 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={handleDecrease}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      −
                    </button>
                    <span className="px-4 py-2 text-gray-900 font-semibold min-w-8 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={handleIncrease}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                  <button
                    disabled
                    className="w-full sm:flex-1 bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold opacity-80 cursor-default flex items-center justify-center gap-2"
                  >
                    <FaShoppingCart /> In Cart
                  </button>
                  <button
                    onClick={handleWishlist}
                    className={`w-full sm:w-auto px-4 py-3 rounded-lg border-2 transition ${
                      isWishlisted
                        ? "bg-red-50 border-red-300 text-red-600"
                        : "border-gray-300 text-gray-600 hover:border-gray-400"
                    }`}
                  >
                    <FaHeart />
                  </button>
                </div>
                <button
                  onClick={() => navigate("/checkout")}
                  className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                >
                  <FaCheck /> Proceed to Checkout
                </button>
              </div>
            ) : (
              <div className="space-y-3 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <button
                    onClick={handleAddToCart}
                    className="w-full sm:flex-1 bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition flex items-center justify-center gap-2"
                  >
                    <FaShoppingCart /> Add to Cart
                  </button>
                  <button
                    onClick={handleWishlist}
                    className={`w-full sm:w-auto px-4 py-3 rounded-lg border-2 transition ${
                      isWishlisted
                        ? "bg-red-50 border-red-300 text-red-600"
                        : "border-gray-300 text-gray-600 hover:border-gray-400"
                    }`}
                  >
                    <FaHeart />
                  </button>
                </div>
                <button
                  onClick={handleBuyNow}
                  className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                >
                  <FaCheck /> Buy Now
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16">
          <div className="border-b border-gray-200 flex flex-wrap gap-4 sm:gap-8 mb-8">
            <button
              onClick={() => setActiveTab("description")}
              className={`pb-3 sm:pb-4 text-sm sm:text-base font-semibold transition border-b-2 ${
                activeTab === "description"
                  ? "text-gray-900 border-gray-900"
                  : "text-gray-600 border-transparent hover:text-gray-900"
              }`}
            >
              Descriptions
            </button>
            <button
              onClick={() => setActiveTab("additional")}
              className={`pb-3 sm:pb-4 text-sm sm:text-base font-semibold transition border-b-2 ${
                activeTab === "additional"
                  ? "text-gray-900 border-gray-900"
                  : "text-gray-600 border-transparent hover:text-gray-900"
              }`}
            >
              Additional Information
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`pb-3 sm:pb-4 text-sm sm:text-base font-semibold transition border-b-2 ${
                activeTab === "reviews"
                  ? "text-gray-900 border-gray-900"
                  : "text-gray-600 border-transparent hover:text-gray-900"
              }`}
            >
              Reviews
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "description" && (
            <div className="prose prose-sm max-w-none">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Product Information
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                {selectedProduct?.description}
              </p>
              <p className="text-gray-600 text-sm">
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
                The point of using Lorem ipsum is that it has a more-or-less
                normal distribution of letters, as opposed to using 'Content
                here, content here', making it look like readable English. Many
                desktop publishing packages and web page editors now use Lorem
                ipsum as their default model text, and a search for 'Lorem
                ipsum' will uncover many web sites still in their infancy.
              </p>
            </div>
          )}

          {activeTab === "additional" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Brand</p>
                  <p className="text-gray-600">
                    {selectedProduct?.brand || "Not specified"}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Material</p>
                  <p className="text-gray-600">
                    {selectedProduct?.material || "Not specified"}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Care</p>
                  <p className="text-gray-600">
                    {selectedProduct?.care || "Machine wash cold"}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Category</p>
                  <p className="text-gray-600 capitalize">
                    {selectedProduct?.category}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-8">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">
                  Write a Review
                </h4>
                {reviewError && (
                  <p className="mb-4 text-sm text-red-600">{reviewError}</p>
                )}
                {reviewSuccess && (
                  <p className="mb-4 text-sm text-green-600">{reviewSuccess}</p>
                )}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Rating
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setReviewRating(star)}
                          className="text-2xl transition hover:scale-110"
                        >
                          <FaStar
                            className={
                              star <= reviewRating
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Your Review
                    </label>
                    <textarea
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder="Share your thoughts about this product..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-none"
                      rows="4"
                    />
                  </div>
                  <button
                    onClick={handleAddReview}
                    disabled={!reviewText.trim() || reviewSubmitting}
                    className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {reviewSubmitting ? "Submitting..." : "Submit Review"}
                  </button>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">
                  {selectedProduct?.reviews &&
                  selectedProduct.reviews.length > 0
                    ? `${selectedProduct.reviews.length} Review(s)`
                    : "No reviews yet. Be the first to review this product!"}
                </h4>
                <div className="space-y-4">
                  {selectedProduct?.reviews &&
                    selectedProduct.reviews.map((review, idx) => (
                      <div key={idx} className="border-b pb-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <FaStar
                                key={i}
                                className={
                                  i < (review.rating || 0)
                                    ? "text-yellow-400"
                                    : "text-gray-300"
                                }
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-500">
                            {review.createdAt}
                          </span>
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts && relatedProducts.length > 0 && (
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-8">
              Related Products
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map((product) => (
                <div
                  key={product._id || product.id}
                  onClick={() =>
                    navigate(`/product/${product._id || product.id}`)
                  }
                  className="cursor-pointer group bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                >
                  <div className="relative bg-gray-100 p-6 flex items-center justify-center h-64 overflow-hidden">
                    {product.isFeatured && (
                      <div className="absolute top-3 right-3 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
                        Featured
                      </div>
                    )}
                    <img
                      src={getPrimaryProductImage(product, {
                        placeholder: "/api/placeholder?h=300&w=250",
                        apiBaseUrl,
                      })}
                      alt={product.name}
                      className="h-full object-contain group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = "/api/placeholder?h=300&w=250";
                      }}
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <h4 className="font-bold text-gray-900 text-base line-clamp-2 h-12 group-hover:text-indigo-600 transition">
                      {product.name}
                    </h4>

                    <p className="text-gray-600 text-sm line-clamp-2 h-10 leading-relaxed">
                      {product.description ||
                        "High quality product for your lifestyle"}
                    </p>

                    <div className="flex items-center gap-2 py-1">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`text-sm ${i < Math.round(getProductRating(product.rating, product._id)) ? "text-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-semibold text-gray-700">
                        {getProductRating(product.rating, product._id).toFixed(
                          1,
                        )}
                      </span>
                      <span className="text-xs text-gray-500">
                        ({product.reviews?.length || 0})
                      </span>
                    </div>

                    <p className="text-2xl font-bold text-indigo-600">
                      {formatINR(product.price)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
