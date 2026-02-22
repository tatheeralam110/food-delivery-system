import React, { useContext, useEffect, useState } from 'react';
import './MyOrders.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { assets } from '../../assets/assets';

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      // add timestamp param to prevent cached response
      const response = await axios.post(
        `${url}/api/orders/userorders?ts=${Date.now()}`,
        {},
        { headers: { token } }
      );
      setData(response.data.data);
      console.log("Fetched orders:", response.data.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const trackOrder = async (orderId) => {
    try {
      setLoading(true);
      // Optionally: Fetch the specific order again
      const response = await axios.post(
        `${url}/api/orders/userorders?refresh=${Date.now()}`,
        {},
        { headers: { token } }
      );
      setData(response.data.data);
      console.log("Refreshed order status:", response.data.data);
    } catch (error) {
      console.error("Error refreshing order:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className="my-orders">
      <h2>My Orders</h2>
      {loading && <p style={{ textAlign: 'center' }}>Refreshing...</p>}

      <div className="container">
        {data.map((order, index) => (
          <div key={index} className="my-orders-order">
            <img src={assets.parcel_icon} alt="order" />
            <p>
              {order.items.map((item, i) =>
                i === order.items.length - 1
                  ? `${item.name} x ${item.quantity}`
                  : `${item.name} x ${item.quantity}, `
              )}
            </p>
            <p>${order.amount}.00</p>
            <p>Items: {order.items.length}</p>
            <p>
              <span>&#x25cf;</span> <b>{order.status}</b>
            </p>
            <button onClick={() => trackOrder(order._id)}>Track Order</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;