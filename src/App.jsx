
import Header from './Header';
import "./Header.css";
import "./App.css";

import { Routes, Route } from "react-router";
import { useState, useEffect } from "react";

function Home() {
  
  const [restaurant, setRestaurant] = useState([]);

  const API = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.49270&lng=77.53580&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        const res =
          data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;

        console.log(res);
        console.log(res[0].info);
        setRestaurant(res);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <>
      <Header />

        <h1 className='h1'>Top Resturant  chains in Noida 1</h1>
<div className="resturant-container">

{restaurant.map((resturant) => (
  <div className='resturant-card' key = {resturant.info.id}>
    {resturant.info?.cloudinaryImageId &&(
  <img
    src={`https://media-assets.swiggy.com/swiggy/image/upload/${resturant.info?.cloudinaryImageId}`}
    alt={resturant.info.name || "Restaurant"}
    
    
  />)}

  <h2>{resturant.info?.name}</h2>

  <p>⭐ {resturant.info?.avgRating}</p>
  <button className='btn'>View Menu</button>
</div>
))}
  
</div>
    

    
    </>
  );
}

function About() {
  return <><Header /><h1>About Restaurants</h1></>;
}

function Offers() {
  return <><Header /><h1>Our Offers</h1></>;
}

function Help() {
  return <><Header /><h1>Help and Support</h1></>;
}

function Login() {
  return <><Header /><h1>Sign In</h1></>;
}


function Search() {
  return <><Header /><h1>Search</h1></>;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/offers" element={<Offers />} />
      <Route path="/help" element={<Help />} />
      <Route path="/login" element={<Login />} />
       <Route path="/Search" element={<Search />} />
    </Routes>
  );
}

export default App;
