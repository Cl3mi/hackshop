import './style.scss';
import './style2.scss';
import { useState, useEffect, useRef } from 'react';
import { ProductDetail } from '../ProductDetail';
import { backendUrl } from '../../backendurl'

export function ProductGrid() {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [products, setProducts] = useState([]);
    const [sortBy, setSortBy] = useState('name'); // Default sort by name
    const [sortOrder, setSortOrder] = useState('ASC'); // Default sort order ascending
    const [visibleInput, setVisibleInput] = useState(null); // Product ID for which input is visible
    const [selectedQuantity, setSelectedQuantity] = useState({}); // State to handle quantity per product
    const [notification, setNotification] = useState({ message: '', type: '' }); // State for notifications
    const detailRef = useRef(null);

    useEffect(() => {
        fetch(`${backendUrl}/api/products?sortBy=${sortBy}&sortOrder=${sortOrder}`)
            .then(response => response.json())
            .then(data => setProducts(data.products))
            .catch(error => console.error('Error fetching products:', error));
    }, [sortBy, sortOrder]);

    const handleProductClick = (product) => {
        setSelectedProduct(product);
    };

    const handleClose = () => {
        setSelectedProduct(null);
    };

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                handleClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (detailRef.current && !detailRef.current.contains(event.target)) {
                handleClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSortByChange = (e) => {
        setSortBy(e.target.value);
    };

    const handleSortOrderChange = (e) => {
        setSortOrder(e.target.value);
    };

    const handleAddToCart = (product) => {
        if (visibleInput === product.product_id) {
            // Second click: Add to cart
            const quantity = selectedQuantity[product.product_id] || 1; // Default to 1 if not set

            if (isNaN(quantity) || quantity <= 0) {
                setNotification({ message: "Invalid quantity.", type: 'failed' });
                return;
            }

            fetch(`${backendUrl}/api/cart/add`, {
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
                        setNotification({ message: 'Product added to cart!', type: 'success' });
                        setSelectedQuantity({ ...selectedQuantity, [product.product_id]: 1 }); // Reset quantity to 1 for that product
                        setVisibleInput(null); // Hide input after adding to cart
                    } else {
                        setNotification({ message: 'Failed to add product to cart.', type: 'failed' });
                    }
                })
                .catch(error => {
                    console.error('Error adding product to cart:', error);
                    setNotification({ message: 'Failed to add product to cart.', type: 'failed' });
                });
        } else {
            // First click: Show input field
            setVisibleInput(product.product_id);
        }
    };

    const handleQuantityChange = (productId, value) => {
        setSelectedQuantity({ ...selectedQuantity, [productId]: parseInt(value, 10) });
    };

    // Automatically remove success notification after 5 seconds
    useEffect(() => {
        if (notification.type === 'success' || notification.type === 'failed') {
            const timer = setTimeout(() => {
                setNotification({ message: '', type: '' });
            }, 5000); // Notification duration

            return () => clearTimeout(timer);
        }
    }, [notification.type]);

    return (
        <>
            <div className='productgrid'>
                <h1>Products</h1>
                <div className='productgrid__sorting'>
                    <div className="button-container-3">
                        <span className="mas">Sort by:</span>
                        <select value={sortBy} onChange={handleSortByChange}>
                            <option value="name">Name</option>
                            <option value="price">Price</option>
                        </select>
                    </div>
                    <div className="button-container-3">
                        <span className="mas">Sort by:</span>
                        <select value={sortOrder} onChange={handleSortOrderChange}>
                            <option value="ASC">Ascending</option>
                            <option value="DESC">Descending</option>
                        </select>
                    </div>
                </div>
                <div className='favorites__products'>
                    {products.map((product, index) => (
                        <div className="card" key={index} onClick={() => handleProductClick(product)}>
                            <div className="card-img">
                                <img className="card-img-img" src={product.image} alt={product.name} />
                            </div>
                            <div className="card-infos">
                                <div className="card-title">{product.name}</div>
                                <div className="card-subtitle">{product.description}</div>
                                <hr className="card-divider" />
                                <div className="card-footer">
                                    <div className="card-price"><span>€</span> {product.price}</div>
                                    <div className="quantity-cart-container">
                                        {visibleInput === product.product_id && (
                                            <input
                                                type="number"
                                                min="1"
                                                value={selectedQuantity[product.product_id] || 1}
                                                onChange={(e) => handleQuantityChange(product.product_id, e.target.value)}
                                                className="quantity-input"
                                                onClick={(e) => e.stopPropagation()} // Prevent triggering product click
                                            />
                                        )}
                                        <button className="card-btn" onClick={(e) => {
                                            e.stopPropagation(); // Prevent triggering product click
                                            handleAddToCart(product);
                                        }}>
                                            <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                                                <path d="m397.78 316h-205.13a15 15 0 0 1 -14.65-11.67l-34.54-150.48a15 15 0 0 1 14.62-18.36h274.27a15 15 0 0 1 14.65 18.36l-34.6 150.48a15 15 0 0 1 -14.62 11.67zm-193.19-30h181.25l27.67-120.48h-236.6z"></path>
                                                <path d="m222 450a57.48 57.48 0 1 1 57.48-57.48 57.54 57.54 0 0 1 -57.48 57.48zm0-84.95a27.48 27.48 0 1 0 27.48 27.47 27.5 27.5 0 0 0 -27.48-27.47z"></path>
                                                <path d="m368.42 450a57.48 57.48 0 1 1 57.48-57.48 57.54 57.54 0 0 1 -57.48 57.48zm0-84.95a27.48 27.48 0 1 0 27.48 27.47 27.5 27.5 0 0 0 -27.48-27.47z"></path>
                                                <path d="m158.08 165.49a15 15 0 0 1 -14.23-10.26l-25.71-77.23h-47.44a15 15 0 1 1 0-30h58.3a15 15 0 0 1 14.23 10.26l29.13 87.49a15 15 0 0 1 -14.23 19.74z"></path>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {selectedProduct && (
                    <div className="product-detail-overlay">
                        <div className="product-detail" ref={detailRef}>
                            <ProductDetail product={selectedProduct} onClose={handleClose} />
                        </div>
                    </div>
                )}
                {notification.message && (
                    <div className={`notification ${notification.type}`}>
                        {notification.message}
                        <div className="notification-status-bar"></div>
                    </div>
                )}
            </div>
        </>
    );
}
