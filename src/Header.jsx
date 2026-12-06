import {Link} from "react-router";
function Header()
    {

return (

<header className="header">
<div className="logo">
    <img src=""></img>
    <h3>Food Corner</h3>
    
</div>


  <ul className="nav">
        <li> <Link to="/">Home</Link></li>
        <li> <Link to="/about">About</Link></li>
        <li> <Link to="/offers">Offers</Link></li>
        <li> <Link to="/help">Help</Link></li>
        <li> <Link to="/login">Sign in</Link></li>
      </ul>


</header>

  )  }
  




 
 export default Header;   