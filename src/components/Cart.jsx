import React, { useContext } from "react";
import {
  ShoppingCart,
  PackageOpen,
  Tag,
  Star,
} from "lucide-react";
import { MyShop } from "../Context/Mywebsite";

const Cart = () => {
    let{cartItems}=useContext(MyShop)
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center gap-3">

          <div className="bg-black text-white p-3 rounded-xl">
            <ShoppingCart size={24} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              My Cart
            </h1>

            <p className="text-gray-500 mt-1">
              {cartItems.length} product
              {cartItems.length !== 1 ? "s" : ""} added
            </p>
          </div>

        </div>
      </div>

      {/* Empty Cart */}
      {cartItems.length === 0 ? (

        <div className="max-w-7xl mx-auto bg-white rounded-2xl p-12 text-center shadow-sm">

          <PackageOpen
            size={70}
            className="mx-auto text-gray-300"
          />

          <h2 className="text-2xl font-bold text-gray-800 mt-5">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-2">
            Add a product from the home page to see it here.
          </p>

        </div>

      ) : (

        /* Products */
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {cartItems.map((product) => (

            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >

              {/* Image */}
              <div className="relative h-60 bg-gray-100 flex items-center justify-center p-6">

                {/* Category */}
                <div className="absolute top-4 left-4 flex items-center gap-1 bg-black text-white text-xs px-3 py-1.5 rounded-full capitalize">
                  <Tag size={13} />
                  {product.category}
                </div>

                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />

              </div>

              {/* Details */}
              <div className="p-5">

                {/* Title */}
                <h2 className="text-lg font-bold text-gray-900 line-clamp-2 min-h-[56px]">
                  {product.title}
                </h2>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-3">

                  <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded-md text-sm font-semibold">

                    <Star
                      size={14}
                      fill="currentColor"
                    />

                    {product.rating.rate}

                  </div>

                  <span className="text-sm text-gray-500">
                    {product.rating.count} reviews
                  </span>

                </div>

                {/* Price */}
                <div className="mt-4 flex items-center justify-between">

                  <div>
                    <p className="text-xs text-gray-500">
                      Price
                    </p>

                    <p className="text-2xl font-bold text-gray-900">
                      ${product.price}
                    </p>
                  </div>

                  <div className="bg-gray-100 p-3 rounded-xl">
                    <ShoppingCart
                      size={20}
                      className="text-gray-700"
                    />
                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
};

export default Cart;