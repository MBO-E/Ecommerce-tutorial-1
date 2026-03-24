import { useState } from "react";
import { formatMoney } from "../../utils/money";
import { DeliveryOptions } from "./DeliveryOptions";
import dayjs from "dayjs";
import axios from "axios";

export function ProductDetails({
  cartItem,
  selectedDeliveryOption,
  loadCart,
  deliveryOptions,
  deleteCartItem,
}) {
  const [quantityInput, setQuantityInput] = useState({
    show: false,
    value: "",
  });

  const showQuantityInput = () => {
    setQuantityInput({ value: cartItem.quantity, show: true });
  };
  const updateCartItem = async () => {
    if (Number(quantityInput.value) >= 1) {
      await axios.put(`/api/cart-items/${cartItem.productId}`, {
        quantity: Number(quantityInput.value),
      });
      await loadCart();
      setQuantityInput({ value: "", show: false });
    }
  };
  return (
    <div className="cart-item-container">
      <div className="delivery-date">
        Delivery date:
        {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format(
          " dddd, MMMM D",
        )}
      </div>

      <div className="cart-item-details-grid">
        <img className="product-image" src={cartItem.product.image} />

        <div className="cart-item-details">
          <div className="product-name">{cartItem.product.name}</div>
          <div className="product-price">
            {formatMoney(cartItem.product.priceCents)}
          </div>
          <div className="product-quantity">
            <span>
              Quantity:
              <span
                className="quantity-label"
                style={{
                  display: quantityInput.show ? "none" : "inline",
                }}
              >
                {cartItem.quantity}
              </span>
              <input
                style={{
                  display: quantityInput.show ? "inline" : "none",
                }}
                type="number"
                className="quantity-input"
                name="quantity-input"
                value={quantityInput.value}
                onChange={(e) => {
                  setQuantityInput({ ...quantityInput, value: e.target.value });
                }}
                onBlur={updateCartItem}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    updateCartItem();
                  }
                }}
                autoFocus
              />
            </span>
            <span
              className="update-quantity-link link-primary"
              onClick={showQuantityInput}
            >
              Update
            </span>
            <span
              className="delete-quantity-link link-primary"
              onClick={deleteCartItem}
            >
              Delete
            </span>
          </div>
        </div>
        <DeliveryOptions
          deliveryOptions={deliveryOptions}
          cartItem={cartItem}
          loadCart={loadCart}
        />
      </div>
    </div>
  );
}
