import React, { useState } from "react";
import "./cart-drawer.css";

function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onClearCart,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const deliveryFee = subtotal > 0 ? 29 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
      setOrderPlaced(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-drawer-header">
          <div>
            <span className="cart-tag">QUICK PLATE BAG</span>
            <h3>Your Order</h3>
          </div>
          <button className="cart-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="cart-drawer-body">
          {orderPlaced ? (
            <div className="cart-success-box">
              <div className="success-check">✓</div>
              <h4>Order Confirmed!</h4>
              <p>Your kitchen is firing up your meal right now.</p>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="cart-empty-box">
              <span className="empty-plate">🍽️</span>
              <h4>Your plate is empty</h4>
              <p>
                Explore our kitchens and click <strong>+ Add</strong> on any
                dish to start your order.
              </p>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <div className="cart-item-info">
                    <h4>{item.item}</h4>
                    <span className="cart-item-kitchen">{item.kitchenName}</span>
                    <span className="cart-item-price">
                      ₹{item.price * item.qty}
                    </span>
                  </div>

                  <div className="cart-qty-controls">
                    <button onClick={() => onUpdateQty(item.id, -1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => onUpdateQty(item.id, 1)}>+</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && !orderPlaced && (
          <div className="cart-drawer-footer">
            <div className="bill-row">
              <span>Item Total</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="bill-row">
              <span>Fast Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="bill-row total">
              <span>To Pay</span>
              <span>₹{grandTotal}</span>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>
              Place Order &bull; ₹{grandTotal}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
