import './style.scss';
import './style2.scss';
import { useState, useEffect, useRef } from 'react';
import { ProductDetail } from '../ProductDetail';
import { useAuth } from '../Header/User/AuthContext'
import { backendUrl } from '../../backendurl';

export function ProductGrid() {
    const { user } = useAuth(); // Access the logged-in user from the context
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [products, setProducts] = useState([]);
    const [sortBy, setSortBy] = useState('price'); // Default sort by name
    const [sortOrder, setSortOrder] = useState('ASC'); // Default sort order ascending
    const [visibleInput, setVisibleInput] = useState(null); // Product ID for which input is visible
    const [selectedQuantity, setSelectedQuantity] = useState({}); // State to handle quantity per product
    const [notification, setNotification] = useState({ message: '', type: '' }); // State for notifications
    const detailRef = useRef(null);

    // Function to generate a new unique cart ID using UUID
    const generateNewCartId = () => {
        // Generate a random UUID (version 4) for cart ID
        return 'cart-' + Math.random().toString(36).substr(2, 9); // or use a library like uuid
    };

    // In your useEffect to check if a cartId exists or needs to be generated
    useEffect(() => {
        let cartId = localStorage.getItem('cartId');

        if (!cartId) {
            // If no cart ID is found, generate a new one
            cartId = generateNewCartId();
            localStorage.setItem('cartId', cartId); // Store it in localStorage
        }

        // Optionally, send the cartId to the server to initialize or associate it with the user
    }, []);


    useEffect(() => {
        const ensureCartId = async () => {
            // First, check if cartId already exists in localStorage
            let cartId = localStorage.getItem('cartId');

            if (!cartId && user) {
                try {
                    // Use the /api/cart/create route to get or create a cart
                    const response = await fetch(`${backendUrl}/api/cart/create`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            token: user.token // Use the user token from AuthContext
                        })
                    });

                    const data = await response.json();

                    if (data.cartId) {
                        localStorage.setItem('cartId', data.cartId);
                        cartId = data.cartId;
                    }
                } catch (error) {
                    console.error('Error creating cart:', error);
                }
            }
        };

        if (user) {
            ensureCartId();
        }
    }, [user]);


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
            const quantity = selectedQuantity[product.product_id] || 1;

            if (isNaN(quantity) || quantity <= 0) {
                setNotification({ message: "Invalid quantity.", type: 'failed' });
                return;
            }

            const cartId = localStorage.getItem('cartId');
            const token = localStorage.getItem('token'); // Get token from AuthContext
            console.log(token);

            if (!cartId) {
                setNotification({ message: 'Cart ID is missing.', type: 'failed' });
                return;
            }

            if (!token) {
                setNotification({ message: 'Authentication token is missing.', type: 'failed' });
                return;
            }

            // Send the request with cartId, productId, quantity, and token
            fetch(`${backendUrl}/api/cart/add`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}` // Include token in the Authorization header
                },
                body: JSON.stringify({
                    token: token,
                    cartId: cartId,
                    productId: product.product_id,
                    quantity: quantity
                }),
            })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        setNotification({ message: 'Product added to cart!', type: 'success' });
                        setSelectedQuantity({ ...selectedQuantity, [product.product_id]: 1 });
                        setVisibleInput(null);
                    } else {
                        setNotification({ message: 'Failed to add product to cart.', type: 'failed' });
                    }
                })
                .catch(error => {
                    console.error('Error adding product to cart:', error);
                    setNotification({ message: 'Failed to add product to cart.', type: 'failed' });
                });
        } else {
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
