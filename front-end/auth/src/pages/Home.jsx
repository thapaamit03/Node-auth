import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { handleSuccess } from "../utils";
import { ToastContainer } from "react-toastify";

function Home() {
  const [loggedInUser, setLoggedInUser] = useState("");
  const[products,setProducts]=useState('');
  const navigate = useNavigate();
  useEffect(() => {
    setLoggedInUser(localStorage.getItem("loggedInUser"));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    handleSuccess("User logedout");
    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const url = "http://localhost:3000/products/";
      
        const headers = {
          headers: {
            'Authorization':localStorage.getItem("token"),
          },
        };
        const response = await fetch(url, headers);
        const result = await response.json();
        console.log(result);
        setProducts(result)
      } catch (e) {
        console.log(e);
      }
    };
    fetchProducts();
  }, []);
  return (
    <div>
      <h1>{loggedInUser}</h1>
      <button onClick={handleLogout}>Logout</button>
      <div>
        {
         products && products?.map((product,i)=>(
            <ul key={i}>
              <span>{product.name} : {product.price}</span>
            </ul>
          ))
        }
      </div>
      <ToastContainer />
    </div>
  );
}

export default Home;
