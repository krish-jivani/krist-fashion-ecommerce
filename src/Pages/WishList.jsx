import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  clearWishList,
  removeFromWishList,
} from "../redux/feature/wishlistSlice";
import { addToCart } from "../redux/feature/cartSlice";
import { FaHeart, FaShoppingCart, FaTrash } from "react-icons/fa";
import { formatINR } from "../utils/currency";
import toast from "react-hot-toast";
import PageSpinner from "../component/PageSpinner.jsx";
import { resolveImageUrl } from "../utils/imageUtils";

const WishList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading: authLoading } = useSelector((state) => state.auth || {});
  const wishlistItems = useSelector((state) => state.wishList.items);
  const [isPageReady, setIsPageReady] = useState(false);

  useEffect(() => {
    setIsPageReady(true);
  }, []);

  if (!isPageReady || authLoading) {
    return <PageSpinner label="Loading wishlist..." />;
  }

  const handleRemove = (id) => {
    dispatch(removeFromWishList(id));
    toast("Removed from wishlist");
  };

  const handleAddToCart = (product) => {
    dispatch(
      addToCart({
        id: product.id || product._id,
        title: product.title || product.name,
        price: product.price,
        image: resolveImageUrl(
          product.image ||
            product?.images?.[0]?.url ||
            (typeof product?.images?.[0] === "string"
              ? product.images[0]
              : null),
          {
            placeholder: "/api/placeholder?h=300&w=300",
          },
        ),
      }),
    );
    toast.success("Added to cart");
  };

  const handleClearWishList = () => {
    if (window.confirm("Are you sure you want to clear your wishlist?")) {
      dispatch(clearWishList());
      toast("Wishlist cleared");
    }
  };

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <FaHeart className="text-red-500" />
            My Wishlist
          </h1>
          <p className="text-gray-600 mt-1">
            {wishlistItems.length}{" "}
            {wishlistItems.length === 1 ? "item" : "items"}
          </p>
        </div>
        {wishlistItems.length > 0 && (
          <button
            onClick={handleClearWishList}
            className="w-full sm:w-auto bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            Clear WishList
          </button>
        )}
      </div>
      {wishlistItems.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-lg">
          <FaHeart className="text-gray-300 text-6xl mx-auto mb-4" />
          <p className="text-xl text-gray-600 mb-2">Your wishlist is empty</p>
          <p className="text-gray-500 text-sm mb-6">
            Add items to your wishlist to save them for later
          </p>
          <button
            onClick={() => navigate("/product")}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {wishlistItems.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group"
              >
                <div className="relative bg-linear-to-br from-gray-50 to-gray-100 p-4 flex items-center justify-center h-48 overflow-hidden">
                  <img
                    src={resolveImageUrl(product.image, {
                      placeholder: "/api/placeholder?h=300&w=300",
                    })}
                    alt={product.title}
                    className="max-w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 h-14 text-sm">
                    {product.title}
                  </h3>
                  <p className="text-2xl font-bold text-indigo-600 mb-4">
                    {formatINR(product.price)}
                  </p>
                  <div className="flex flex-wrap sm:flex-nowrap gap-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-linear-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg font-medium text-sm hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center justify-center gap-2"
                      title="Add to cart"
                    >
                      <FaShoppingCart size={16} />
                      <span className="hidden sm:inline">Add</span>
                    </button>
                    <button
                      onClick={() => handleProductClick(product.id)}
                      className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-medium text-sm hover:bg-gray-200 transition-all"
                      title="View details"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleRemove(product.id)}
                      className="bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition-all"
                      title="Remove from wishlist"
                    >
                      <FaTrash size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6 border-t">
            <button
              onClick={handleClearWishList}
              className="bg-red-100 text-red-600 px-6 py-3 rounded-lg hover:bg-red-200 transition-colors font-medium"
            >
              Clear All
            </button>
            <button
              onClick={() => navigate("/product")}
              className="bg-linear-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium"
            >
              Continue Shopping
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default WishList;
