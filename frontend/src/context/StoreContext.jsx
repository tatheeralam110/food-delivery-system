import {  createContext, useEffect, useState } from "react";
export const StoreContext = createContext(null)
import axios from "axios";

const StoreContextProvider = (props) => {

    const [cartItems,setCartItems] = useState({});
    const url = "http://localhost:4000";
    const [token,setToken] = useState("");
    const [food_list,setFoodList] = useState([])

const addToCart = async (itemId) => {
  setCartItems((prev) => {
    const oldQty = prev?.[itemId] || 0;
    return { ...prev, [itemId]: oldQty + 1 };
  });

  if (token) {
    await axios.post(url + "/api/cart/add", { itemId }, { headers: { token } });
  }
};
const removeFromCart = async (itemId) => {
  setCartItems((prev) => {
    const oldQty = prev?.[itemId] || 0;
    // prevent going below 0
    if (oldQty <= 0) return prev;
    return { ...prev, [itemId]: oldQty - 1 };
  });

  if (token) {
    await axios.post(url + "/api/cart/remove", { itemId }, { headers: { token } });
  }
};

const getTotalCartAmount = () => {
  let totalAmount = 0;

  for (const itemId in cartItems) {
    const qty = cartItems[itemId] || 0;
    if (qty > 0) {
      const itemInfo = food_list.find((product) => product._id === itemId);
      if (itemInfo) {
        totalAmount += itemInfo.price * qty;
      }
    }
  }

  return totalAmount;
};

    const fetchFoodList = async () => {
        const response = await axios.get(url+"/api/food/list");
            setFoodList(response.data.data)
        
    }
    const loadCartData = async (token)  => {
        const response = await axios.post(url+"/api/cart/get",{},{headers:{token}})
        setCartItems(response.data.cartData);
    }
    // ⬇️ NEW: login helper
  const login = async (newToken) => {
    setToken(newToken);
    localStorage.setItem("token", newToken);
    await loadCartData(newToken);
  };

  // ⬇️ NEW: logout helper
  const logout = () => {
    setToken("");
    setCartItems({});
    localStorage.removeItem("token");
  };

    useEffect(()=>{
        async function loadData() {
            await fetchFoodList();
        if(localStorage.getItem("token"))  {
            setToken(localStorage.getItem("token"));
            await loadCartData(localStorage.getItem("token"));
        }
    }
    loadData();

    },[])

    const contextValue ={
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken,
        login,
        logout
    }
        return(
            <StoreContext.Provider value={contextValue}>
            {props.children}
            </StoreContext.Provider>
        )
    }
export default StoreContextProvider ;

