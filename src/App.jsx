import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Men from "./Men";
import Women from "./Women";
import Kids from "./Kids";

function App() {
  const navigate = useNavigate();

  const shoes = [
    { id: 1, name: "Nike Air", price: 3000, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff" },
    { id: 2, name: "Adidas Run", price: 2500, img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb" },
    { id: 3, name: "Puma Casual", price: 2000, img: "https://th.bing.com/th/id/OIP.mhH9EXBhl5jSsyE1wf9OrwHaHa" },
    { id: 4, name: "Heels Classic", price: 3500, img: "https://th.bing.com/th/id/OIP.2ZGzSz53giy6RYClX096AgHaEK" }
  ];

  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));

    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // CART
  const addToCart = (shoe) => {
    if (!user) {
      alert("Please login first ❗");
      setShowLogin(true);
      return;
    }
    setCart([...cart, shoe]);
  };

  // SIGNUP
  const handleSignup = () => {
    if (!form.username || !form.email || !form.password) {
      alert("All fields are required");
      return;
    }

    if (form.username.length > 8) {
      alert("Username max 8 characters");
      return;
    }

    if (!form.email.includes("@")) {
      alert("Invalid email");
      return;
    }

    if (!/^\d{8}$/.test(form.password)) {
      alert("Password must be exactly 8 digits");
      return;
    }

    localStorage.setItem("signupUser", JSON.stringify(form));
    alert("Signup Success");

    setShowSignup(false);

    // optional reset
    setForm({ username: "", email: "", password: "" });
  };
  // LOGIN
  const handleLogin = () => {
    const saved = JSON.parse(localStorage.getItem("signupUser"));

    if (!form.email || !form.password) {
      alert("Fill all fields");
      return;
    }

    if (
      saved &&
      saved.email === form.email &&
      saved.password === form.password
    ) {
      localStorage.setItem("user", JSON.stringify(saved));
      setUser(saved);
      setShowLogin(false);
      alert("Login Success");

      setForm({ username: "", email: "", password: "" });
    } else {
      alert("Invalid credentials");
    }
  };
  return (
    <div>

      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              {/* NAVBAR */}
              <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow">
                <div className="container-fluid">

                  <h3 className="text-danger fw-bold">SHOE BOX</h3>

                  <ul className="navbar-nav ms-4 me-auto">
                    <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
                    <li className="nav-item"><a className="nav-link" href="#collection">Shop</a></li>
                    <li className="nav-item"><a className="nav-link" href="#categories">Categories</a></li>
                    <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
                  </ul>

                  <div className="d-flex align-items-center">

                    {/* LOGIN / SIGNUP */}
                    {user ? (
                      <>
                        <span className="me-2">
                          <i className="fa fa-user me-1"></i>
                          {user.username}
                        </span>

                        <button
                          className="btn btn-danger btn-sm me-2"
                          onClick={() => {
                            localStorage.removeItem("user");
                            setUser(null);
                          }}
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn btn-outline-primary me-2"
                          onClick={() => setShowLogin(true)}
                        >
                          Sign In
                        </button>

                        <button
                          className="btn btn-outline-success me-2"
                          onClick={() => setShowSignup(true)}
                        >
                          Sign Up
                        </button>
                      </>
                    )}

                    <span className="fw-bold ms-2">
                      <i className="fa fa-shopping-cart me-1"></i>
                      {cart.length}
                    </span>

                  </div>
                </div>
              </nav>

              {/* CAROUSEL */}
              <div className="carousel slide">
                <img
        src="https://wallpapercave.com/wp/msvzTqw.jpg"
        className="d-block w-100"
        style={{ height: "350px", objectFit: "cover" }}
      />
              </div>

              {/* COLLECTION */}
              <section id="collection" className="container mt-4">
                <h2 className="text-danger text-center">New Collection</h2>

                <div className="row mt-3">
                  {shoes.map((shoe) => (
                    <div className="col-md-3 mb-4" key={shoe.id}>
                      <div className="card h-100 text-center shadow">

                        {/* IMAGE FIX */}
                        <img
                          src={shoe.img}
                          className="card-img-top"
                          style={{
                            height: "220px",
                            objectFit: "cover"
                          }}
                        />

                        {/* BODY FIX */}
                        <div className="card-body d-flex flex-column">
                          <h5 className="mb-2">{shoe.name}</h5>
                          <p className="fw-bold text-success">₹{shoe.price}</p>

                          {/* PUSH BUTTON TO BOTTOM */}
                          <button
                            className="btn btn-danger w-100 mt-auto"
                            onClick={() => addToCart(shoe)}
                          >
                            Add To Cart
                          </button>

                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* CATEGORIES */}
              <section id="categories" className="container mt-5">
                <h2 className="text-center text-danger">Categories</h2>

                <div className="row mt-3">

                  {[
                    {
                      img: "https://www.walkaroo.in/cdn/shop/files/Mens.jpg?v=1748605198&width=1080", // MEN (Nike shoe)
                      path: "/men"
                    },
                    {
                      img: "https://www.walkaroo.in/cdn/shop/files/Ladies_8050c8aa-c7ff-47fc-ab4f-3e549ac3fd51.jpg?v=1748605198&width=1080", // WOMEN (Adidas shoe)
                      path: "/women"
                    },
                    {
                      img: "https://www.walkaroo.in/cdn/shop/files/Kids_dfe5c0f2-f8cf-4ee4-9787-65154e5237ca.jpg?v=1748607302&width=1080", // KIDS / casual shoe
                      path: "/kids"
                    }
                  ].map((item, i) => (
                    <div className="col-md-4" key={i}>
                      <img
                        src={item.img}
                        className="img-fluid w-100 shadow"
                        style={{
                          height: "300px",
                          objectFit: "cover",
                          cursor: "pointer",
                          borderRadius: "10px"
                        }}
                        onClick={() => navigate(item.path)}
                      />
                    </div>
                  ))}

                </div>
              </section>

              {/* CONTACT */}

              <section id="contact" className="container text-center mt-5">
                <h2 className="text-danger">Contact</h2>

                <div className="row mt-3">
                  <div className="col-md-6">
                    <h5><i class="fa-solid fa-phone"></i> Phone</h5>
                    <p>+91 9023456565</p>
                  </div>

                  <div className="col-md-6">
                    <h5><i class="fa-brands fa-whatsapp"></i> WhatsApp</h5>
                    <p>+91 9023456565</p>
                  </div>
                </div>

                <iframe
                  src="https://www.google.com/maps?q=Punjab,India&output=embed"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                ></iframe>
              </section>
              {/* LOGIN MODAL */}
              {showLogin && (
                <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
                  <div className="modal-dialog">
                    <div className="modal-content p-3">
                      <h4>Login</h4>

                      <input
                        name="email"
                        className="form-control mb-2"
                        placeholder="Enter Email"
                        onChange={handleChange}
                      />

                      <input
                        name="password"
                        type="password"
                        className="form-control mb-2"
                        placeholder="Enter Password"
                        onChange={handleChange}
                      />

                      <button className="btn btn-primary w-100" onClick={handleLogin}>
                        Login
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {/* SIGNUP MODAL */}
              {showSignup && (
                <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
                  <div className="modal-dialog">
                    <div className="modal-content p-3">
                      <h4>Signup</h4>

                      <input
                        name="username"
                        className="form-control mb-2"
                        placeholder="Enter Username"
                        onChange={handleChange}
                      />

                      <input
                        name="email"
                        className="form-control mb-2"
                        placeholder="Enter Email"
                        onChange={handleChange}
                      />

                      <input
                        name="password"
                        className="form-control mb-2"
                        placeholder="Enter Password"
                        onChange={handleChange}
                      />

                      <button className="btn btn-success w-100" onClick={handleSignup}>
                        Signup
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          }
        />

        {/* ROUTES */}
        <Route path="/men" element={<Men cart={cart} setCart={setCart} user={user} />} />
<Route path="/women" element={<Women cart={cart} setCart={setCart} user={user} />} />
<Route path="/kids" element={<Kids cart={cart} setCart={setCart} user={user} />} />

      </Routes>

    </div>
  );
}

export default App;