import jsPDF from "jspdf";
import { useState, useEffect } from "react";

function App() {
  const [showBill, setShowBill] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [address, setAddress] = useState("");
  const [cart, setCart] = useState([]);

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Mango",
      price: 100,
      image: "https://images.unsplash.com/photo-1553279768-865429fa0078",
    },
    {
      id: 2,
      name: "Banana",
      price: 40,
      image:
        "https://cdn.pixabay.com/photo/2016/09/03/20/48/bananas-1642706_1280.jpg",
    },
    {
      id: 3,
      name: "Apple",
      price: 120,
      image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
    },
    {
      id: 4,
      name: "Tomato",
      price: 30,
      image: "https://5.imimg.com/data5/ANDROID/Default/2025/8/533669988/YA/KH/UL/234258773/prod-20250805-094702518808342273134829-jpg-500x500.jpg",
    },
  ]);

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Fruits & Vegetables Store Invoice", 20, 20);

    doc.setFontSize(12);
    doc.text(`Delivery Address: ${address}`, 20, 35);

    let y = 50;

    cart.forEach((item, index) => {
      doc.text(
        `${index + 1}. ${item.name} - ${item.quantity} kg x ₹${item.price}`,
        20,
        y,
      );
      y += 10;
    });

    doc.text("-------------------------------------", 20, y);
    y += 10;

    doc.setFontSize(14);
    doc.text(`Total Amount: ₹${totalAmount}`, 20, y);

    <button
      onClick={downloadPDF}
      style={{
        marginTop: "15px",
        padding: "8px 15px",
        background: "green",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
      }}
    >
      Download PDF
    </button>;

    doc.save("Invoice.pdf");
  };

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? "#121212" : "#ffffff";
    document.body.style.color = darkMode ? "#ffffff" : "#000000";
  }, [darkMode]);

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, qty) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: Number(qty) } : item,
      ),
    );
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const placeOrder = () => {
    if (!address) {
      alert("Please enter delivery address");
      return;
    }

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    setShowBill(true);
  };

  // ADMIN FUNCTIONS
  const updatePrice = (id, price) => {
    setProducts(
      products.map((p) => (p.id === id ? { ...p, price: Number(price) } : p)),
    );
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price) return;

    const newItem = {
      id: Date.now(),
      name: newProduct.name,
      price: Number(newProduct.price),
      image:
        newProduct.image || "https://source.unsplash.com/200x200/?vegetable",
    };

    setProducts([...products, newItem]);
    setNewProduct({ name: "", price: "", image: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🥦 Fruits & Vegetables Store</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <button
        style={{ marginLeft: "10px" }}
        onClick={() => {
          const pass = prompt("Enter Admin Password");
          if (pass === "1234") {
            setIsAdmin(!isAdmin);
          } else {
            alert("Wrong Password");
          }
        }}
      >
        {isAdmin ? "Admin ON" : "Admin OFF"}
      </button>

      <h2>Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, 200px)",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              borderRadius: "10px",
              textAlign: "center",
              background: darkMode ? "#1e1e1e" : "#f9f9f9",
              color: darkMode ? "#fff" : "#000",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              width="100%"
              height="150px"
              style={{ objectFit: "cover", borderRadius: "8px" }}
            />

            <h3>{product.name}</h3>

            {isAdmin ? (
              <input
                type="number"
                value={product.price}
                onChange={(e) => updatePrice(product.id, e.target.value)}
              />
            ) : (
              <p>₹{product.price} / kg</p>
            )}

            <button onClick={() => addToCart(product)}>Add to Cart</button>

            {isAdmin && (
              <button
                style={{
                  marginTop: "5px",
                  background: "red",
                  color: "white",
                }}
                onClick={() => deleteProduct(product.id)}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {isAdmin && (
        <div style={{ marginTop: "30px" }}>
          <h3>Add New Product</h3>
          <input
            placeholder="Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
          />
          <input
            placeholder="Price"
            type="number"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />
          <input
            placeholder="Image URL"
            value={newProduct.image}
            onChange={(e) =>
              setNewProduct({ ...newProduct, image: e.target.value })
            }
          />
          <button onClick={addProduct}>Add Product</button>
        </div>
      )}

      <h2>Cart</h2>

      {cart.map((item) => (
        <div key={item.id}>
          {item.name} -
          <input
            type="number"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.id, e.target.value)}
            style={{ width: "50px", margin: "0 5px" }}
          />
          kg - ₹{item.price * item.quantity}
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      <h3>Total: ₹{totalAmount}</h3>

      <input
        placeholder="Enter Delivery Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        style={{ width: "300px" }}
      />

      <br />
      <br />

      <button onClick={placeOrder}>Place Order</button>
      {showBill && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            border: "2px solid gray",
            borderRadius: "10px",
            background: darkMode ? "#1e1e1e" : "#f5f5f5",
          }}
        >
          <h2>Invoice</h2>
          <p>
            <strong>Delivery Address:</strong> {address}
          </p>
          <hr />

          {cart.map((item, index) => (
            <p key={item.id}>
              {index + 1}. {item.name} - {item.quantity} kg × ₹{item.price}
            </p>
          ))}

          <hr />
          <h3>Total Amount: ₹{totalAmount}</h3>
        </div>
      )}
    </div>
  );
}

export default App;
