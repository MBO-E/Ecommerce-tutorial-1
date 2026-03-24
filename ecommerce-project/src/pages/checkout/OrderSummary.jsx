import axios from "axios";
import { ProductDetails } from "./ProductDetails";

export function OrderSummery({ deliveryOptions, cart, loadCart }) {
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 &&
        cart.map((cartItem) => {
          const selectedDeliveryOption = deliveryOptions.find(
            (deliveryOption) => {
              return deliveryOption.id === cartItem.deliveryOptionId;
            },
          );

          const deleteCartItem = async () => {
            await axios.delete(`/api/cart-items/${cartItem.productId}`);
            await loadCart();
          };

          return (
            <ProductDetails
              key={cartItem.productId}
              deleteCartItem={deleteCartItem}
              selectedDeliveryOption={selectedDeliveryOption}
              deliveryOptions={deliveryOptions}
              loadCart={loadCart}
              cartItem={cartItem}
            />
          );
        })}
    </div>
  );
}
