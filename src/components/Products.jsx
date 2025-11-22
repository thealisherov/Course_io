import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  filterByCategory,
  filterBySearch,
} from "../Redux/Slices/FetchSlice";
import { FiShoppingCart } from "react-icons/fi";
import { addToCartAsync } from "../Redux/Slices/cartSlice";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import { useNavigate } from "react-router-dom";
const Products = () => {
  const dispatch = useDispatch();
  const { filtered, search, category } = useSelector((state) => state.products);
  const { cartItems } = useSelector((state) => state.cart);
  const categories = ["all", "beauty", "furniture", "fragrances", "groceries"];
const navigate = useNavigate();
  const [alert, setAlert] = React.useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showAlert = (msg, severity) => {
    setAlert({
      open: true,
      message: msg,
      severity: severity,
    });

    setTimeout(() => {
      setAlert({ open: false, message: "", severity: "success" });
    }, 3000);
  };

  const handleAdd = (item) => {
    const exist = cartItems.find((p) => p.title === item.title);

    if (exist) {
      showAlert("This product is already added to cart", "error");
    } else {
      dispatch(addToCartAsync(item));
      showAlert("Product successfully added to cart", "success");
    }
  };

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="container mx-auto px-4 py-6">
      {/* TOP BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
        {/* SEARCH INPUT */}
        <input
          type="search"
          placeholder="Search products..."
          className="w-full md:max-w-[500px] px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          onChange={(e) => dispatch(filterBySearch(e.target.value))}
          value={search}
        />

        {/* CATEGORY BUTTONS */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = cat === category;

            return (
              <button
                key={cat}
                onClick={() => dispatch(filterByCategory(cat))}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 
                  ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md scale-105"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="mb-5" />

      {/* PRODUCT GRID */}
      <div
        className="grid gap-5 
          grid-cols-1 
          sm:grid-cols-2 
          md:grid-cols-3 
          lg:grid-cols-4 
          xl:grid-cols-5"
      >
        {filtered.length > 0 ? (
          filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* IMAGE */}
              <div className="w-full h-48 overflow-hidden rounded-lg mb-3">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>

              {/* TITLE */}
              <h2 className="font-semibold text-lg line-clamp-1 mb-1">
                {item.title}
              </h2>

              {/* CATEGORY */}
              <p className="text-sm text-gray-500 capitalize mb-2">
                {item.category}
              </p>

              {/* PRICE */}
              <p className="text-xl font-bold text-green-600 mb-4">
                ${item.price}
              </p>

              {/* BUTTON */}
              <div className="w-full flex justify-evenly items-center">
                <button
                  onClick={() => handleAdd(item)}
                  className="mt-auto  p-2.5 cursor-pointer bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  <FiShoppingCart />
                </button>

                <button 
                onClick={()=>navigate(`/product/${item.id}`)}
                className="mt-auto  cursor-pointer bg-blue-600 text-white p-1 rounded-lg hover:bg-blue-700 transition  ">
                  view
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-600">No products found</p>
        )}
      </div>
      <Snackbar
        open={alert.open}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={alert.severity} variant="filled">
          {alert.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Products;
