import { useState } from "react";

function Men({ cart, setCart, user }) {

  const [products] = useState([
    {
      id: 1,
      name: "Nike Air Max",
      price: 3500,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
      id: 2,
      name: "Adidas Running",
      price: 2800,
      img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb"
    },
    {
      id: 3,
      name: "Puma Sport",
      price: 2200,
      img: "https://th.bing.com/th/id/OIP.mhH9EXBhl5jSsyE1wf9OrwHaHa"
    }
  ]);

  // ADD TO CART FUNCTION
  const addToCart = (item) => {
    if (!user) {
      alert("Please login first ❗");
      return;
    }
    setCart([...cart, item]);
  };

  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow sticky-top">
        <div className="container-fluid">

          <h3 className="text-danger fw-bold">SHOE BOX</h3>

          <ul className="navbar-nav ms-4 me-auto">

            <li className="nav-item">
              <a className="nav-link" href="/">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/#collection">Shop</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/#categories">Categories</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/#contact">Contact</a>
            </li>

          </ul>

          {/* CART DISPLAY */}
          <span className="fw-bold text-danger">
            <i className="fa fa-shopping-cart me-1"></i> {cart.length}
          </span>

        </div>
      </nav>

      {/* PAGE CONTENT */}
      <div className="container mt-4">

        <h2 className="text-center text-primary mb-4">
          👟 Men Collection
        </h2>

        <div className="row">
          {products.map((item) => (
            <div className="col-md-4 mb-3" key={item.id}>
              <div className="card shadow h-100 text-center">

                <img
                  src={item.img}
                  className="card-img-top"
                  style={{ height: "220px", objectFit: "cover" }}
                />

                <div className="card-body">
                  <h5>{item.name}</h5>
                  <p className="text-success fw-bold">₹{item.price}</p>

                  <button
                    className="btn btn-danger w-100"
                    onClick={() => addToCart(item)}
                  >
                    Add To Cart
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

export default Men;
