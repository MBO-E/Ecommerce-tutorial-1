import { Product } from "./Product";

export function OrderDetailsGrid({ order, loadCart }) {
  return (
    <div className="order-details-grid">
      {order.products.map((orderProduct) => {
        return <Product orderProduct={orderProduct} loadCart={loadCart} />;
      })}
    </div>
  );
}
