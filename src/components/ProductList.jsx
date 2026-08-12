function ProductList({ products, addToCart, updatePrice }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <div key={product.id} className="card">
          <img src={product.image} alt={product.name} className="product-img" />

          <h3>{product.name}</h3>

          <label>Price (₹/kg):</label>
          <input
            type="number"
            value={product.price}
            onChange={(e) =>
              updatePrice(product.id, e.target.value)
            }
            className="price-input"
          />

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
