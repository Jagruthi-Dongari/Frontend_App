import { useState, useEffect } from "react";
import axios from "axios";
import "./Content.css";

const API_URL = "https://backend-app-z2t4.onrender.com";

function Content() {

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_URL}/store`);

      console.log(res.data);

      if (Array.isArray(res.data)) {
        setProducts(res.data);
      } else {
        setProducts([]);
      }

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <div className="row">

        {products.length === 0 && <h3>Loading products...</h3>}

        {products.map((product) => (
          <div className="box" key={product._id}>
            <img
              src={`${API_URL}${product.imageUrl}`}
              alt={product.name}
              width="300"
            />

            <h3>{product.name}</h3>
            <p>{product.desc}</p>
            <h4>₹{product.price}</h4>

            <button>Add to Cart</button>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Content;