// src/utils/addToCart.js.js

/**
 * Function to handle adding a product to the cart.
 * @param {Object} product - The product to add to the cart.
 * @param {number} quantity - The quantity of the product.
 * @param {Function} onClose - Callback function to close the detail view.
 */
export const handleAddToCart = (product, quantity, onClose) => {
    fetch('http://localhost:3000/api/cart/add', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            productId: product.product_id,
            quantity: quantity
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Product added to cart!');
            onClose(); // Close the detail view after adding to cart
        } else {
            alert('Failed to add product to cart.');
        }
    })
    .catch(error => {
        console.error('Error adding product to cart:', error);
    });
};
