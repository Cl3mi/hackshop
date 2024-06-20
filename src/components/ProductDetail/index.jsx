import './style.scss'
import AddToCart from '../Buttons/AddToCart';

export function ProductDetail() {
    return (
        <>
            <div className="product__detail">
                <h1>Product Detail</h1>
                <span style="position: relative">
                    <span className='close'>
                        <span className='close' id='#close1'></span>
                        <span className='close' id='#close2'></span>
                    </span>
                </span>
                <div className="product__detail__container">
                    <div className="product__detail__image">
                        <img src="https://via.placeholder.com/300" alt="Product" />
                    </div>
                    <div className="product__detail__info">
                        <h2>Product Name</h2>
                        <span>
                            <p>Product Description</p>
                            <p>Product Price</p>
                            <AddToCart />
                        </span>
                    </div>
                </div>
            </div>
        </>
    )
}