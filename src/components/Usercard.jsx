import React, { useContext } from "react";
import {
  Star,
  ShoppingCart,
  Heart,
  Tag,
} from "lucide-react";
import { MyShop } from "../Context/Mywebsite";


const Usercard = ({ product }) => {

    let{setCartItems}=useContext(MyShop)
  return (
    <div className="w-full max-w-sm bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 group">

      {/* Product Image */}
      <div className="relative h-64 bg-gray-100 flex items-center justify-center p-6">

        {/* Category Badge */}
        <div className="absolute top-4 left-4 flex items-center gap-1 bg-black text-white text-xs px-3 py-1.5 rounded-full capitalize">
          <Tag size={13} />
          {product.category}
        </div>

        {/* Wishlist */}
        <button
          className="absolute top-4 right-4 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 hover:text-red-500 transition"
        >
          <Heart size={18} />
        </button>

        {/* Image */}
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Content */}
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
        <div className="mt-4">
          <span className="text-2xl font-bold text-gray-900">
            ${product.price}
          </span>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mt-3 line-clamp-3 leading-5">
          {product.description}
        </p>

        {/* Add To Cart */}
        <button
          onClick={()=>{setCartItems((prev)=>[...prev,product])}}
          className="w-full mt-5 bg-black text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold hover:bg-gray-800 active:scale-[0.98] transition"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>

      </div>
    </div>
  );
};

export default Usercard;