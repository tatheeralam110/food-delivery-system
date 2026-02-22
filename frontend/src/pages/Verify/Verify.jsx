import React, { useEffect, useContext } from 'react';
import './Verify.css';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

const Verify = () => {
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  const userId = searchParams.get("userId");

  const { url, token } = useContext(StoreContext);
  const navigate = useNavigate();

  const verifyPayment = async () => {
    if (success === "true") {
      try {
        // ✅ Get saved data from localStorage (set in PlaceOrder.jsx before Stripe redirect)
        const address = JSON.parse(localStorage.getItem("orderAddress")) || {};
        const items = JSON.parse(localStorage.getItem("orderItems")) || [];
        const amount = Number(localStorage.getItem("orderAmount")) || 0;

        // ✅ Send full order details to backend
        const response = await axios.post(`${url}/api/orders/verify`, {
          success,
          userId,
          items,
          amount,
          address,
        }, 
        {
  headers: { token }
});
        //{ headers: { token } });

        console.log("Verification response:", response.data);

        if (response.data.success) {
          // ✅ Clear localStorage after order is successfully saved
          localStorage.removeItem("orderAddress");
          localStorage.removeItem("orderItems");
          localStorage.removeItem("orderAmount");

          navigate("/myorders");
        } else {
          navigate("/");
        }
      } catch (error) {
        console.error("Error verifying payment:", error);
        navigate("/");
      }
    } else {
      navigate("/");
    }
  };

  useEffect(() => {
    verifyPayment();
  }, []);

  return (
    <div className="verify">
      <div className="spinner"></div>
    </div>
  );
};

export default Verify;
