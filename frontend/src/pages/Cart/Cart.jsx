import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'


const Cart = () => {

const navigate = useNavigate();

  const { cartItems, food_list, removeFromCart,getTotalCartAmount,url } = useContext(StoreContext);
  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />

       {Object.keys(cartItems).map((itemId) => {
  const item = food_list.find((product) => product._id === itemId);

  if (!item || cartItems[itemId] <= 0) {
    return null; // skip invalid or empty items
  }

  return (
    <div key={itemId}>
      <div className='cart-items-title cart-items-item'>
        <img src={url + "/images/" + item.image} alt={item.name} />
        <p>{item.name}</p>
        <p>₹{item.price}</p>
        <p>{cartItems[itemId]}</p>
        <p>₹{item.price * cartItems[itemId]}</p>
        <p onClick={() => removeFromCart(itemId)} className='cross'>x</p>
      </div>
      <hr />
    </div>
  );
})}


      </div>
      <div className="cart-bottom">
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
         <button onClick={()=>navigate('/order')}>PROCEED TO CHECKOUT</button>
        </div>
        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, Enter it here</p>
            <div className="cart-promocode-input">
              <input type="text" placeholder='promo code'/>
              <button>SUBMIT</button>
            </div>
            </div>  

</div>
      </div>
    </div>
  )
}


export default Cart

