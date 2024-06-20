import { Delete } from "../../components/Buttons/Delete";
// import { Wishlist } from "../../components/Buttons/Wishlist";
// import { Footer } from "../../components/Footer";
import { HeaderHandler } from "../../components/Header";
import "./style.scss";
import { DummyProducts } from "../../DummyProducts";

// make cart import query
// make cart product count
// make cart sum

export function Cart() {
  return (
    // todo: add fancy animations
    <>
      <HeaderHandler />
      <div className="home-container">
        <div className="head">
          <h2 className="products">Cart (4)</h2>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="80px"
            height="80px"
            fill="#fff"
            viewBox="0 0 16 16"
          >
            <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5zM3.14 5l.5 2H5V5H3.14zM6 5v2h2V5H6zm3 0v2h2V5H9zm3 0v2h1.36l.5-2H12zm1.11 3H12v2h.61l.5-2zM11 8H9v2h2V8zM8 8H6v2h2V8zM5 8H3.89l.5 2H5V8zm0 5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0zm9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0z" />
          </svg>
        </div>
        <div className="products__item">
          <div className="buylist">
            <div className="y">
              <span className="infoboxy">
                <h3> Bestellwert: </h3>
                <h3> Lieferung: </h3>
                <h3> MWSt.: </h3>
                <h1> Gesamtsumme: </h1>
                <h3> 1 000,00€ </h3>
              </span>
            </div>
          </div>
          <div className="cartlist">
            {DummyProducts.map((product) => (
              <div className="x" key={product.id}>
                {/* todo: add preview image for product */}
                {/* todo: improve layout */}
                {/* todo: make whole site prettier */}
                <img src={product.image} />
                <span className="infobox">
                  <h3 className="products__item-name">{product.name}</h3>
                  <p className="products__item-description">
                    {product.description}
                  </p>
                  <h4 className="products__item-price">€{product.price}</h4>
                  <span className="options">
                    <input type="button" value={" remove "}></input>
                    <Delete />
                    {/* <input type="button" value={" move to Wishlist "}></input> */}
                    <label> Quantity:</label>
                    <input
                      type="number"
                      id="quantity"
                      name="quantity"
                      min="1"
                      max="100"
                      step="1"
                    />
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
