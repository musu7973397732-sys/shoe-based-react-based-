import React from "react";

function Women({ cart, setCart, user }) {

  const womenShoes = [
    {
      id: 1,
      name: "Elegant Heels",
      price: 3500,
      img: "https://heelseverywhere.com/wp-content/uploads/2025/04/classic_timeless_heel_selection.jpg"
    },
    {
      id: 2,
      name: "Casual Sneakers",
      price: 2400,
      img: "https://images.unsplash.com/photo-1528701800489-20be3c7c5c5e"
    },
    {
      id: 3,
      name: "Fashion Sandals",
      price: 1800,
      img: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33"
    }
  ];

  // ADD TO CART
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

          {/* CART */}
          <span className="fw-bold text-danger">
            <i className="fa fa-shopping-cart me-1"></i> {cart.length}
          </span>

        </div>
      </nav>

      {/* PAGE CONTENT */}
      <div className="container mt-4">

        <h2 className="text-center text-danger mb-4">
           Women Collection
        </h2>

        <div className="row">
          {womenShoes.map((shoe) => (
            <div className="col-md-4 mb-4" key={shoe.id}>
              <div className="card shadow h-100 text-center">

                <img
                  src={shoe.img}
                  className="card-img-top"
                  style={{ height: "220px", objectFit: "cover" }}
                  alt={shoe.name}
                />

                <div className="card-body">
                  <h5>{shoe.name}</h5>
                  <p className="text-success fw-bold">₹{shoe.price}</p>

                  <button
                    className="btn btn-danger w-100"
                    onClick={() => addToCart(shoe)}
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

export default Women;