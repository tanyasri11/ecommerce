import React,{createContext, useState,useEffect} from "react";
import all_product from '../assets/all_product'

const data_product = all_product
  .filter(item => item.category === "women")
  .slice(0, 4)

const new_collections = all_product
  .filter(item => item.id > 4 && item.id <= 13)

export const ShopContext=createContext(null);



const getDefaultCart = () => {
  let savedCart = localStorage.getItem("cart");

  if (savedCart) {
    return JSON.parse(savedCart);
  }

  let cart = {};
  all_product.forEach((item) => {
    cart[item.id] = 0;
  });

  return cart;
};



const ShopContextProvider=({children})=>{

  const [cartItems,setCartItems]=useState(getDefaultCart())

  useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cartItems));
}, [cartItems]);

  
  

  // const addToCart=(itemId)=>{
  //   setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
    
  // }

  const addToCart = (itemId) => {
  setCartItems((prev) => ({
    ...prev,
    [itemId]: (prev[itemId] || 0) + 1
  }));
};


  const removeFromCart=(itemId)=>{
    setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
  }

  const getTotalCartAmount=()=>{
    let totalAmount=0;
    for(const item in cartItems){
      if(cartItems[item]>0){
        let itemInfo=all_product.find((product)=>product.id === Number(item))
        totalAmount += itemInfo.new_price*cartItems[item];
      }

      
    }

    return totalAmount;
  }

  const getTotalCartItems=()=>{
    let totalItems=0;
    for(const item in cartItems){
      if(cartItems[item]>0){
        totalItems+=cartItems[item];
      }

      
    }

   return totalItems;
  }

  const contextValue={getTotalCartItems,getTotalCartAmount,all_product,cartItems,addToCart,removeFromCart,data_product,new_collections};

  return (
    <ShopContext.Provider value={contextValue}>
      {children}
    </ShopContext.Provider>
  )
}

export default ShopContextProvider;