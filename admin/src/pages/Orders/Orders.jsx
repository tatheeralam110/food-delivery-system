import React from 'react'
import './Orders.css'
import { useState } from 'react'
import { toast } from "react-toastify"
import { useEffect } from 'react'
import { assets } from '../../assets/assets'
import axios from 'axios'


const Orders = ({url}) => {

  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
     try {
    const response = await fetch(`${url}/api/orders/list`);
    const data = await response.json();   // <-- parse JSON

  if (data.success) {
    setOrders(data.data);
    console.log("All orders:", data.data);
  }
  else{
    toast.error("Error fetching orders");
  }
  
    setOrders(data.data);   // 👈 use data.data
      console.log("API response:", data);   // 🔍 debug
   } catch (error) {
    console.error("Error fetching orders:", error);
    toast.error("Error fetching orders");
  }
  } 
  
  const statusHandler = async (event,orderId) => {
    const response = await axios.post(`${url}/api/orders/status`,{
      orderId,
      status:event.target.value
  })
  if (response.data.success){ 
    await fetchAllOrders();
  }
}
  

  useEffect(() => {
  fetchAllOrders();
}, []);


  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((order,index) => (
          <div key={index} className='order-item'>
            <img src={assets.parcel_icon} alt=""/>
        <div>
          <p className='order-item-food'>
            {order.items.map((item,index) =>{ 
              if(index===order.items.length-1){
                return item.name + " x " + item.quantity
              }
              else{
                return item.name + " x " + item.quantity + ", "
              }
            })}
          </p>
          <p className="order-item-name">{order.address.firstName+" "+order.address.lastName}</p>
            <div className="order-item-address">
              <p> {order.address.street+","}</p>
              <p> {order.address.city+","+order.address.state+","+order.address.country+"-"+order.address.zipCode} </p>
            
          </div>
          <p className='order-item-phone'>{order.address.phone}</p>
        </div>
      <p>Items: {order.items.length} </p>
      <p>Total: ${order.amount} </p>
      <select onChange={(event)=>statusHandler(event,order._id)} value={order.status}> 
        <option value="Food Processing">Food Processing</option>
        <option value="Out for Delivery">Out for Delivery</option>
        <option value="Delivered">Delivered</option>
      </select>
      </div>
     
         ))}
      </div>
    </div>
  )
}

export default Orders
