import React from "react";

function Kids({ cart, setCart, user }) {

  const kidsShoes = [
    {
      id: 1,
      name: "Kids Nike Air",
      price: 1800,
      img: "https://images.unsplash.com/photo-1600185365483-26c2a5f3f0f3"
    },
    {
      id: 2,
      name: "Kids Adidas Run",
      price: 1500,
      img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a"
    },
    {
      id: 3,
      name: "Kids Casual Shoes",
      price: 1200,
      img: "https://images.unsplash.com/photo-1600180758890-6b1c3f0f3f7a"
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

            <li className="nav-item"><a className="nav-link" href="/">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="/#collection">Shop</a></li>
            <li className="nav-item"><a className="nav-link" href="/#categories">Categories</a></li>
            <li className="nav-item"><a className="nav-link" href="/#contact">Contact</a></li>

          </ul>

          {/* CART COUNT */}
          <span className="fw-bold text-danger">
            <i className="fa fa-shopping-cart me-1"></i> {cart.length}
          </span>

        </div>
      </nav>

      {/* CONTENT */}
      <div className="container mt-4">

        <h2 className="text-center text-primary mb-4">
          Kids Collection
        </h2>

        <div className="row">
          {kidsShoes.map((shoe) => (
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
                    className="btn btn-primary w-100"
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

export default Kids;