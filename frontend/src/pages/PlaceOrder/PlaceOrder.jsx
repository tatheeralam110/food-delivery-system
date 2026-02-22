//import React, { useContext } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
//import { useState } from 'react'
import { useContext, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';


const PlaceOrder = () => {

  const {getTotalCartAmount,token,food_list,cartItems,url} = useContext(StoreContext)

  const [data,setData] = useState({
    firstName:"",
    lastName:"",
    email:"",
    street:"" ,
    city:"",
    state:"",
    zipCode:"",
    country:"",
    phone:""
  })

  const onChangeHandler = (event)=>{
    const name = event.target.name;
    const value = event.target.value;
    setData({...data,[name]:value})
    
  }

  const placeOrder = async(event)=>{
    event.preventDefault();
    let orderItems = [];

    food_list.map((item)=>{
      if((cartItems?.[item._id.toString()] || 0) > 0){   // <-- added optional chaining and default 0
    let itemInfo = {...item};              // <-- spread to avoid mutating original object
        itemInfo["quantity"] = cartItems[item._id.toString()];
        orderItems.push(itemInfo);
      }
    })
    let orderData = {
      address:data,
      items:orderItems,
      amount: Number(getTotalCartAmount())+40,
    }

    // <<< REPLACE HERE >>>
  // Updated axios POST call
try {
  let response = await axios.post(
    url + "/api/orders/place",
    orderData,
    { headers: { token } }   // token is required for authMiddleware
  );

  if (response.data.success) {
    // ✅ Save address to localStorage before redirect
      localStorage.setItem("orderAddress", JSON.stringify(data));
     localStorage.setItem("orderItems", JSON.stringify(orderItems));
 localStorage.setItem("orderAmount", getTotalCartAmount() + 40);
 
    const { session_url } = response.data;
    window.location.replace(session_url);
  } else {
    console.log(response.data);
    alert("Order failed. Please try again.");
  }
} catch (error) {
  console.error(error.response?.data || error.message);
  alert("Order failed: " + (error.response?.data?.message || error.message));
}


    /*let response = await axios.post(url+"/api/orders/place",orderData,{headers:{token}})
    if (response.data.success){
      const {session_url} = response.data;
      window.location.replace(session_url);
  }
  else{
    alert("Order failed. Please try again.")
  }
  }*/
    
  }
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/cart'); // 
    }
    else if (getTotalCartAmount() === 0) {
      navigate('/cart')
    
    }
  }, [token])
  return (
    <form onSubmit={placeOrder} className='place-order'>
      <div className="place-order-left">
    <p className="title">Delivery Information</p>
    <div className="multi-fields">
      <input required  name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First Name'/>
      <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last name'/>
    </div>
    <input required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email address' />
    <input required name='street'onChange={onChangeHandler} value={data.street}  type="text" placeholder='Street'/>
    <div className="multi-fields">
      <input required name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder='City' />
      <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State'/>
    </div>
    <div className="multi-fields">
      <input required name='zipCode'onChange={onChangeHandler} value={data.zipCode} type="text" placeholder='Zip code'/>
      <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country'/>
    </div>
    <input required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Phone' />
      </div>
      <div className="place-order-right">
      <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>₹{getTotalCartAmount()}</p>
            </div>
            <hr/>
            <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>₹{getTotalCartAmount()===0?0:40}</p>
            </div>
            <hr/>
            <div className="cart-total-details">
            <b>Total</b>
            <b>₹{getTotalCartAmount()===0?0:getTotalCartAmount()+40}</b>
            </div>  
         </div>
         <button type='submit'>PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
