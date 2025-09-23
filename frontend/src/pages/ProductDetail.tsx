import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import {
  fetchProductById,
  clearCurrentProduct,
} from "../store/slices/productSlice";
import { addToCart } from "../store/slices/cartSlice";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { currentProduct, loading, error } = useSelector(
    (state: RootState) => state.products
  );
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, id]);

  const handleAddToCart = () => {
    console.log("Add to cart clicked. isAuthenticated:", isAuthenticated, "user:", user);
    
    if (!isAuthenticated) {
      toast.error("Please login to add items to cart");
      navigate("/login");
      return;
    }

    if (currentProduct) {
      dispatch(
        addToCart({
          id: currentProduct.id,
          name: currentProduct.name,
          price: currentProduct.price,
          image: currentProduct.images?.[0]?.secureUrl,
          quantity: 1,
        })
      );
      toast.success("Added to cart!");
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">Loading product...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Error loading product</h1>
          <p className="text-red-600 mb-4">{error}</p>
          <Link to="/products" className="btn btn-primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  if (!currentProduct && !loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <p className="text-gray-600 mb-4">
            The product you're looking for doesn't exist.
          </p>
          <Link to="/products" className="btn btn-primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/products"
        className="inline-flex items-center text-primary-600 hover:text-primary-500 mb-8"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          {currentProduct.images?.[0] ? (
            <img
              src={currentProduct.images[0].secureUrl}
              alt={currentProduct.name}
              className="w-full h-96 object-cover rounded-lg"
            />
          ) : (
            <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">
              No Image Available
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{currentProduct.name}</h1>
          <p className="text-gray-600 mb-6">{currentProduct.description}</p>

          <div className="mb-6">
            <span className="text-4xl font-bold text-primary-600">
              {currentProduct.price.toLocaleString()} RWF
            </span>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-2">
              SKU: {currentProduct.sku}
            </p>
            <p className="text-sm text-gray-500">
              Stock: {currentProduct.stock} available
            </p>
          </div>

          <div className="mb-8">
            <button
              onClick={handleAddToCart}
              disabled={currentProduct.stock === 0}
              className={`btn w-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed ${
                isAuthenticated ? "btn-primary" : "btn-secondary opacity-75"
              }`}
              title={
                !isAuthenticated
                  ? "Login required to add to cart"
                  : currentProduct.stock === 0
                  ? "Out of stock"
                  : ""
              }
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {currentProduct.stock === 0
                ? "Out of Stock"
                : isAuthenticated
                ? "Add to Cart"
                : "Login to Add"}
            </button>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Product Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Category:</span>
                <span>{currentProduct.category?.name || "N/A"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">SKU:</span>
                <span>{currentProduct.sku}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Stock:</span>
                <span>{currentProduct.stock} units</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
