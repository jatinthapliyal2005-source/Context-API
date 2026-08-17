import { createContext, useState } from "react";

export let MyShop=createContext()
export const MyShopCotextProvider=({children})=>{

     let[isCartOpen,setIsCartOpen]=useState(true)
      let[cartItems,setCartItems]=useState([])
    return <MyShop.Provider value={{isCartOpen,setIsCartOpen,cartItems,setCartItems}}>{children}</MyShop.Provider>

}