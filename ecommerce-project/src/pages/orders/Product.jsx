import axios from "axios";
import dayjs from "dayjs";
import { Fragment, useState } from "react";

export function Product({ orderProduct, loadCart }) {
  const [addedMessage, setAddedMessage] = useState(false);

  const addToCart = async () => {
    await axios.post("/api/cart-items", {
      productId: orderProduct.product.id,
      quantity: orderProduct.quantity,
    });
    await loadCart();
    setAddedMessage(true);

    setTimeout(() => {
      setAddedMessage(false);
    }, 2500);
  };
  return (
    <Fragment key={orderProduct.product.id}>
      <div className="product-image-container">
        <img src={orderProduct.product.image} />
      </div>

      <div className="product-details">
        <div className="product-name">{orderProduct.product.name}</div>
        <div className="product-delivery-date">
          Arriving on:
          {dayjs(orderProduct.estimatedDeliveryTimeMs).format("MMMM D")}
        </div>
        <div className="product-quantity">
          Quantity: {orderProduct.quantity}
        </div>
        <div
          className="added-to-cart"
          style={{ opacity: addedMessage ? 1 : 0 }}
        >
          <img src="images/icons/checkmark.png" width={20} />
          Added
        </div>
        <button className="buy-again-button button-primary">
          <img className="buy-again-icon" src="images/icons/buy-again.png" />
          <span className="buy-again-message" onClick={addToCart}>
            Add to Cart
          </span>
        </button>
      </div>

      <div className="product-actions">
        <a href="/tracking">
          <button className="track-package-button button-secondary">
            Track package
          </button>
        </a>
      </div>
    </Fragment>
  );
}
