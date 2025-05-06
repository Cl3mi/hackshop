// src/utils/addToCart.js.js

/**
 * Function to handle adding a product to the cart.
 * @param {Object} product - The product to add to the cart.
 * @param {number} quantity - The quantity of the product.
 * @param {Function} onClose - Callback function to close the detail view.
 */
import { backendUrl } from "../backendurl";
export const handleAddToCart = async (product, quantity, onClose) => {
    const token = localStorage.getItem('token');

    try {
        const response = await fetch(`${backendUrl}/api/cart/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                product_id: product.product_id,
                quantity: quantity,
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Failed to add to cart:', errorData);
            alert(`Error: ${errorData.message || 'Unable to add to cart'}`);
            return;
        }

        const data = await response.json();
        console.log('Added to cart:', data);
        onClose();
    } catch (error) {
        console.error('Error in handleAddToCart:', error);
        alert('Something went wrong.');
    }
};

