import { useState, useEffect } from 'react';
import { useLocation } from "react-router-dom";
import { HeaderHandler } from "../../components/Header";
import "../Cart/style.scss"; // Ensure the path is correct
import { backendUrl } from '../../backendurl';

export function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [voucherCode, setVoucherCode] = useState('');
  const [voucherError, setVoucherError] = useState('');
  const location = useLocation();
  const [voucherApplied, setVoucherApplied] = useState(location.state?.voucherApplied || null);
    const [totalAmount, setTotalAmount] = useState(0);
  const [discountedAmount, setDiscountedAmount] = useState(0);
  const [deliveryCost, setDeliveryCost] = useState(0);

  // Fetch cart items and voucher information
  useEffect(() => {
    const fetchCartItems = async () => {
      const cartId = localStorage.getItem('cartId');
      if (!cartId) {
        setError('Cart ID not found. Please start a new cart.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${backendUrl}/api/cart/${cartId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        if (data.success) {
          setCartItems(data.cartItems);
          const total = data.cartItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );
          setTotalAmount(total);

          // Set delivery cost based on total
          setDeliveryCost(total < 90 ? 10 : 0);
        } else {
          throw new Error('Failed to load cart items.');
        }
      } catch (err) {
        console.error('Error fetching cart items:', err);
        setError(err.message || 'Unexpected error occurred.');
      } finally {
        setLoading(false);
      }
    };

    fetchCartItems();
  }, []);

  // Update discounted amount when voucher or cart totals change
  useEffect(() => {
    let discountedTotal = totalAmount + deliveryCost;
  
    if (voucherApplied) {
      if (voucherApplied.type === 'percentage') {
        discountedTotal *= 1 - voucherApplied.value / 100;
      } else if (voucherApplied.type === 'fixed') {
        discountedTotal -= voucherApplied.value;
      }
    }
  
    setDiscountedAmount(discountedTotal);
  }, [voucherApplied, totalAmount, deliveryCost]);

  // Handle loading or error states
  if (loading) return <div>Loading your cart...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      <HeaderHandler />
      <div className="cart">
        <div className="cart__heading">
          <h2 className="cart__heading_length">Checkout</h2>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40px"
            height="40px"
            fill="#fff"
            viewBox="0 0 16 16"
          >
            <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5zM3.14 5l.5 2H5V5H3.14zM6 5v2h2V5H6zm3 0v2h2V5H9zm3 0v2h1.36l.5-2H12zm1.11 3H12v2h.61l.5-2zM11 8H9v2h2V8zM8 8H6v2h2V8zM5 8H3.89l.5 2H5V8zm0 5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0z" />
          </svg>
          <p>with a total of {cartItems.length} items</p>
        </div>
        <div className="cart__container">
          <div className="cart__items">
            {cartItems.map((product) => (
              <div className="cart__item" key={product.product_id}>
                <img
                  className="cart__item_img"
                  src={product.image}
                  alt={product.name}
                />
                <span className="cart__item_info">
                  <h3 className="cart__item_name">{product.name}</h3>
                  <p className="cart__item_description">
                    {product.description}
                  </p>
                  <h4 className="cart__item_price">
                    €{(product.price * product.quantity).toFixed(2)}
                  </h4>
                </span>
              </div>
            ))}
          </div>
          <div className="cart__summary">
            <p className="cart__summary_subtotal">
              Subtotal: €{totalAmount.toFixed(2)}
            </p>
            <p className="cart__summary_delivery">
              Delivery Cost: €{deliveryCost.toFixed(2)}
            </p>
            <div className="cart__summary_voucher">
              {voucherApplied ? (
                <p className="cart__summary_voucher_response-applied">
                  Voucher Applied: {voucherApplied.code} (
                  {voucherApplied.type === 'percentage'
                    ? `${voucherApplied.value}% off`
                    : `€${voucherApplied.value} off`}
                  )
                </p>
              ) : (
                <p>No voucher applied</p>
              )}
            </div>
            <p className="cart__summary_total">
              Total: €{discountedAmount.toFixed(2)}
            </p>
            <button className="cart__summary_checkout">Proceed to Payment</button>
          </div>
        </div>
      </div>
    </>
  );
}
