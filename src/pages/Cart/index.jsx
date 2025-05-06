import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import Remove from "../../components/Buttons/Remove";
import Quantity from "../../components/Buttons/Quantity";
import { HeaderHandler } from "../../components/Header";
import "./style.scss";
import { backendUrl } from '../../backendurl';

export function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [voucherCode, setVoucherCode] = useState('');
  const [voucherError, setVoucherError] = useState('');
  const [discount, setDiscount] = useState(0);
  const [voucherApplied, setVoucherApplied] = useState(null); // To track applied voucher code and discount type

  // Fetch cart items from API on component mount
  useEffect(() => {
    const fetchCartItems = async () => {
      const cartId = localStorage.getItem('cartId');

      if (!cartId) {
        console.error("No cart ID found in localStorage.");
        setError("No cart ID found.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${backendUrl}/api/cart/${cartId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const contentType = response.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          throw new Error("Expected JSON but received non-JSON response.");
        }

        const data = await response.json();
        if (data.success) {
          setCartItems(data.cartItems); // Make sure this aligns with your backend response
        } else {
          throw new Error('Failed to load cart items from API');
        }
      } catch (error) {
        console.error('Error fetching cart items:', error);
        setError('Error fetching cart items. Please check the console for details.');
      } finally {
        setLoading(false);
      }
    };

    fetchCartItems();
  }, []);


  const calculateTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const calculateDeliveryCost = (totalPrice, itemCount) => {
    if (itemCount === 0 || totalPrice == null || totalPrice === 0) {
      return 0;
    }
    return totalPrice < 90 ? 10 : 0;
  };

  const handleVoucherSubmit = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/cart/validate-voucher`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ voucherCode }),
      });

      const data = await response.json();
      if (data.success) {
        setDiscount(data.discount);
        setVoucherApplied({
          code: voucherCode,
          type: data.discountType,
          value: data.discount,
        });
        setVoucherError('');
      } else {
        setVoucherError('Invalid voucher code.');
        setVoucherApplied(null);
        setDiscount(0);
      }
    } catch (error) {
      console.error('Error validating voucher:', error);
      setVoucherError('Error validating voucher. Please try again.');
    }
  };

  const handleQuantityChange = (index, newQuantity) => {
    if (isNaN(newQuantity) || newQuantity <= 0) return;

    const updatedItems = [...cartItems];
    updatedItems[index].quantity = newQuantity;

    setCartItems(updatedItems);

    fetch(`${backendUrl}/api/cart/update`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        cartItemId: updatedItems[index].cart_item_id,  // Use the correct cartItemId
        quantity: newQuantity,
      }),
    })
      .then(response => response.json())
      .then(data => {
        if (!data.success) {
          console.error('Failed to update quantity');
        }
      })
      .catch(error => {
        console.error('Error updating quantity:', error);
      });
  };


  const handleRemove = (index) => {
    if (index < 0 || index >= cartItems.length) return;

    const cartItemId = cartItems[index].cart_item_id; // Use cart_item_id

    fetch(`${backendUrl}/api/cart/remove`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ cartItemId }),
    })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          setCartItems(prevItems => prevItems.filter((_, i) => i !== index));
        } else {
          console.error('Failed to remove item from cart');
        }
      })
      .catch(error => {
        console.error('Error removing item from cart:', error);
      });
  };



  const totalPrice = calculateTotalPrice();
  const deliveryCost = calculateDeliveryCost(totalPrice, cartItems.length);
  const totalAmount = totalPrice + deliveryCost;

  // Recalculate discounted total if a discount is applied
  const discountedAmount = voucherApplied
    ? Math.max(0, voucherApplied.type === 'percentage'
      ? totalAmount * (1 - voucherApplied.value / 100)
      : totalAmount - voucherApplied.value)
    : totalAmount;

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <HeaderHandler />
      <div className="cart">
        <div className="cart__heading">
          <h2 className="cart__heading_length">Cart Items: {cartItems.length}</h2>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40px"
            height="40px"
            fill="#fff"
            viewBox="0 0 16 16"
          >
            <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5zM3.14 5l.5 2H5V5H3.14zM6 5v2h2V5H6zm3 0v2h2V5H9zm3 0v2h1.36l.5-2H12zm1.11 3H12v2h.61l.5-2zM11 8H9v2h2V8zM8 8H6v2h2V8zM5 8H3.89l.5 2H5V8zm0 5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0z" />
          </svg>
        </div>
        <div className="cart__container">
          <div className="cart__items">
            {cartItems.map((product, index) => (
              <div className="cart__item" key={product.product_id}>
                <img className="cart__item_img" src={product.image} alt={product.name} />
                <span className="cart__item_info">
                  <h3 className="cart__item_name">{product.name}</h3>
                  <p className="cart__item_description">
                    {product.description}
                  </p>
                  <h4 className="cart__item_price">
                    €{(product.price * product.quantity).toFixed(2)}
                  </h4>
                  <span className="cart__item_options">
                    <Quantity
                      value={product.quantity}
                      onChange={(newQuantity) => handleQuantityChange(index, newQuantity)}
                    />
                    <Remove onClick={() => handleRemove(index)} />
                  </span>
                </span>
              </div>
            ))}
          </div>
          <div className="cart__summary">
            <p className="cart__summary_subtotal">Subtotal: €{totalAmount.toFixed(2)}</p>
            <p className="cart__summary_delivery">
              Delivery Cost: €{deliveryCost}
            </p>
            <div className="cart__summary_voucher">
              <span className='cart__summary_voucher_apply'>
                <input
                  type="text"
                  placeholder="Enter voucher"
                  value={voucherCode}
                  onChange={(e) => setVoucherCode(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleVoucherSubmit();
                    }
                  }}
                />
                <button onClick={handleVoucherSubmit}>Apply</button>
              </span>
              <span className='cart__summary_voucher_response'>
                {voucherError && <p className="cart__summary_voucher_response-error">{voucherError}</p>}
                {voucherApplied && (
                  <p className="cart__summary_voucher_response-applied">
                    Voucher Applied: {voucherApplied.code} ({voucherApplied.type === 'percentage' ? `${voucherApplied.value}% off` : `€${voucherApplied.value} off`})
                  </p>
                )}
              </span>
            </div>
            <p className="cart__summary_total">
              Total: €{discountedAmount.toFixed(2)}
            </p>
            <Link to="/checkout" state={{ voucherApplied }}>
              <button className='cart__summary_checkout'>
                Proceed to checkout
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
