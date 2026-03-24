import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import { OrderSummery } from "./OrderSummary";
import { PaymentSummary } from "./PaymentSummary";
import "./CheckoutPage.css";
export function CheckoutPage({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    const fetchPaymentData = async () => {
      await axios.get("/api/payment-summary").then((response) => {
        setPaymentSummary(response.data);
      });
    };
    fetchPaymentData();
  }, [cart]);

  useEffect(() => {
    const fetchDeliveryData = async () => {
      await axios
        .get("/api/delivery-options?expand=estimatedDeliveryTime")
        .then((response) => {
          setDeliveryOptions(response.data);
        });
    };
    fetchDeliveryData();
  }, []);

  return (
    <>
      <title>Checkout</title>

      <Header cart={cart} />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummery
            cart={cart}
            deliveryOptions={deliveryOptions}
            loadCart={loadCart}
          />
          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        </div>
      </div>
    </>
  );
}
