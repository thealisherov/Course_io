import React, { useEffect } from "react";
import { fetchCart } from "../Redux/Slices/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { Trash2 } from "lucide-react";

const Cart = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const { cartItems } = useSelector((state) => state.cart);

  return (
    <div className="min-h-[80vh] container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Your Cart</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.isArray(cartItems) &&
          cartItems.map((product) => (
            <div
              key={product.id}
              className="bg-white border rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-4 flex flex-col"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-40 object-cover rounded-xl mb-4"
              />

              <h2 className="text-lg font-semibold text-gray-800">
                {product.title}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                {product.category}
              </p>

              <div className="flex justify-between items-center mt-5">
                <p className="text-xl font-bold text-green-600">
                  ${product.price}
                </p>

                <button className="p-2 hover:bg-red-100 rounded-full transition-colors">
                  <Trash2 className="text-red-500" size={20} />
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Cart;
