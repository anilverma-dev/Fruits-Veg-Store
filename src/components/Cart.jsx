function Cart({
  cart,
  increaseQty,
  decreaseQty,
  totalAmount,
  address,
  setAddress,
  placeOrder,
}) {
  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.length === 0 && <p>No items in cart</p>}

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <p>
            {item.name} - {item.quantity}kg
          </p>

          <button onClick={() => decreaseQty(item.id)}>-</button>
          <button onClick={() => increaseQty(item.id)}>+</button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h3 className="total">Total: Rs. {totalAmount}</h3>

          {/* ✅ DELIVERY ADDRESS FIELD */}
          <textarea
            placeholder="Enter Delivery Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <button onClick={placeOrder}>Place Order</button>
        </>
      )}
    </div>
  );
}

export default Cart;
