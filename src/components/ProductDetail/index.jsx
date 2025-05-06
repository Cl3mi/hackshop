import { useState, useEffect } from 'react';
import './style.scss';
import AddToCart from '../Buttons/AddToCart';
import Quantity from '../Buttons/Quantity';
import { handleAddToCart } from '../../utils/addToCart';
import { useAuth } from '../Header/User/AuthContext'; // Import the useAuth hook
import { backendUrl } from '../../../backendurl.jsx'

export function ProductDetail({ product, onClose }) {
    const { user } = useAuth(); // Get the user from AuthContext
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [reviewWrite, setReviewWrite] = useState(false);
    const [reviewText, setReviewText] = useState('');
    const [reviewRating, setReviewRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);

    useEffect(() => {
        if (product && product.product_id) {
            fetch(`${backendUrl}/api/products/${product.product_id}/reviews`, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `${localStorage.getItem('token')}`, // Add token to request headers
                }
            })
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
    }, [product, user]); // Add user as dependency to re-run if user changes

    useEffect(() => {
        // Force script execution after reviews are loaded/rendered
        const scriptTags = document.querySelectorAll('.product__detail__review_content script');
        scriptTags.forEach((script) => {
            const newScript = document.createElement('script');
            newScript.innerHTML = script.innerHTML; // Use innerHTML to get the script's code
            document.body.appendChild(newScript);  // Append the new script to the body or head
        });
    }, [reviews]); // Run when reviews are loaded/updated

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

    const renderSelectableStars = () => {
        return (
            <div className="star-selector">
                {[1, 2, 3, 4, 5].map((num) => (
                    <span
                        key={num}
                        className={`star ${num <= (hoverRating || reviewRating) ? 'filled' : 'empty'}`}
                        onClick={() => setReviewRating(num)}
                        onMouseEnter={() => setHoverRating(num)}
                        onMouseLeave={() => setHoverRating(0)}
                        style={{ cursor: 'pointer' }}
                    >
                        ★
                    </span>
                ))}
            </div>
        );
    };

    const handleSaveReview = () => {
        if (!reviewText || reviewRating === 0) {
            alert('Please provide a review and rating.');
            return;
        }

        const reviewData = {
            review: reviewText,
            rating: reviewRating,
        };

        const token = localStorage.getItem('token');  // Retrieve the token from localStorage

        fetch(`${backendUrl}/api/products/${product.product_id}/writereview`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,  // Attach token as Bearer token
            },
            body: JSON.stringify(reviewData),
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Error saving review');
                }
                return response.json();
            })
            .then(data => {
                setReviews((prevReviews) => [...prevReviews, data.review]);
                setReviewText('');
                setReviewRating(0);
                setReviewWrite(false);
            })
            .catch(error => {
                console.error('Error saving review:', error);
                setError(error);
            });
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

            <div className='product__detail__review_container'>
                <h3>Reviews</h3>
                <span className='product__detail__review__write'>
                    <a onClick={() => setReviewWrite(prev => !prev)}>Write Review</a>
                    {reviewWrite && (
                        <>
                            {renderSelectableStars()}
                            <textarea
                                placeholder="Tell us what you think"
                                value={reviewText}
                                onChange={(e) => setReviewText(e.target.value)}
                            />
                            <button onClick={handleSaveReview}>Save Review</button>
                        </>
                    )}
                </span>

                {loading && <p>Loading reviews...</p>}
                {error && <p>Error loading reviews: {error.message}</p>}

                <div className='product__detail__reviews'>
                    {reviews.length > 0 ? (
                        reviews.map((review, index) => (
                            <div key={index} className='product__detail__review'>
                                <p className='product__detail__review_user'>{review.username}</p>
                                <div
                                    className='product__detail__review_content'
                                    dangerouslySetInnerHTML={{
                                        __html: review.review
                                    }}
                                />
                                <p>{renderStars(review.rating)}</p>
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
