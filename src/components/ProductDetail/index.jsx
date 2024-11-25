import { useState, useEffect } from 'react';
import './style.scss';
import AddToCart from '../Buttons/AddToCart';
import Quantity from '../Buttons/Quantity';
import { handleAddToCart } from '../../utils/addToCart';

export function ProductDetail({ product, onClose }) {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (product && product.product_id) {
            fetch(`http://localhost:3000/api/products/${product.product_id}/reviews`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.json();
                })
                .then(data => {
                    setReviews(data.reviews);
                    setLoading(false);
                })
                .catch(error => {
                    console.error('Error fetching reviews:', error);
                    setError(error);
                    setLoading(false);
                });
        }
    }, [product]);

    const renderStars = (rating) => {
        const filledStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - Math.ceil(rating);

        return (
            <>
                {[...Array(filledStars)].map((_, i) => (
                    <span key={`filled-${i}`} className="star filled">★</span>
                ))}
                {hasHalfStar && <span className="star half-filled">★</span>}
                {[...Array(emptyStars)].map((_, i) => (
                    <span key={`empty-${i}`} className="star empty">★</span>
                ))}
            </>
        );
    };

    if (!product) return null;

    return (
        <div className="product__detail">
            <h1>Product Detail</h1>
            <button className="product__detail__close" onClick={onClose} aria-label="Close">
                <span id="close1" className="close"></span>
                <span id="close2" className="close"></span>
            </button>

            <div className="product__detail__container">
                <div className="product__detail__image">
                    <img src={`../../public/${product.image}`} alt={product.name} />
                </div>
                <div className="product__detail__info">
                    <h2 className="product__detail__info">{product.name}</h2>
                        <p className="product__detail__info_description">{product.description}</p>
                        <p className="product__detail__info_price">€{product.price}</p>
                        <div className="product__detail_options">
                            <Quantity value={quantity} onChange={(newQuantity) => setQuantity(newQuantity)} />
                            <AddToCart onClick={() => handleAddToCart(product, quantity, onClose)} />
                        </div>
                </div>
            </div>
            <div className='product__detail__reviews'>
                <h3>Reviews</h3>
                {loading && <p>Loading reviews...</p>}
                {error && <p>Error loading reviews: {error.message}</p>}
                <div className='product__detail__reviews'>
                    {reviews.length > 0 ? (
                        reviews.map((review, index) => (
                            <div key={index} className='product__detail__review'>
                                <p className='product__detail__review_user'>{review.username}</p>
                                <p>{renderStars(review.rating)}</p>                            
                                <p>{review.review}</p>
                            </div>
                        ))
                    ) : (
                        <p>No reviews yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
