import {Link} from "react-router";
import{  FaHome,FaInfoCircle,FaPercent,FaQuestionCircle,FaUser,FaSearch} from "react-icons/fa";
function Header()
    {

return (

<header className="header">
<div className="logo">
    <img src=""></img>
    <h3>Food Corner</h3>
    
</div>


  <ul className="nav">
        <li> <Link to="/"> <FaHome />  Home</Link></li>
        <li> <Link to="/about"> <FaInfoCircle />About</Link></li>
        <li> <Link to="/offers"> <FaPercent />Offers</Link></li>
        <li> <Link to="/help"> <FaQuestionCircle />Help</Link></li>
        <li> <Link to="/login"> <FaUser />Sign in</Link></li>
           <li> <Link to="/Search"> <FaSearch />Search</Link></li>

      </ul>


</header>

  )  }
  




 
 export default Header;   