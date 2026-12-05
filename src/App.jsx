

import Header from './Header'
import "./Header.css";
import Card from './Card';
import "./App.css";
function App() {
 

  return (
    <>
    <Header /> 
    <div className='div'>
    <Card restaurantName="Biryani by Kilo"
     img="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/9/1/6bd4daf4-a3a1-49a1-9861-04d3486c3241_222657.JPG"  
     h="Biryani, Hyderabadi, North Indian, 
Alpha 2" /> 
    <Card restaurantName="Burger king" img="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/11/5/1224bdc5-2a51-4c88-9f60-6d0ec15fe9d9_42146.JPG"
    h="Burgers, american beta ji" />
    <Card  restaurantName="KFC" img="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_1600,h_640,c_fill/RX_THUMBNAIL/IMAGES/VENDOR/2026/11/17/f766b93a-dce3-4eff-ab59-11edacc616cf_584332.JPG"
    h="Burgers,Fast Food
 " />
     <Card  restaurantName="Burger king" img="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/11/5/1224bdc5-2a51-4c88-9f60-6d0ec15fe9d9_42146.JPG"
    h="Burgers, american beta ji" />
    <Card  restaurantName="Bakingo" img="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/12/2/2c52db6f-e14e-4d0c-a245-877f5eaf7b37_426714.JPG"
    h="Bakery
 "/>
    <Card   restaurantName="subway" img="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_1600,h_640,c_fill/RX_THUMBNAIL/IMAGES/VENDOR/2025/6/12/2bd3c02d-9e1f-41ef-a363-fdc6e318dcae_628113.jpg"
    h="sandwich,Salads
 
 "/>
    </div>
    </>
  )
}


export default App;
