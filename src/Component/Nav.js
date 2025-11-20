import { useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { ThemeContext } from "../Context/ThemeContext";
import { Button } from "bootstrap";
import light from '../icons/light_mode_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import dark from '../icons/contrast_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'

// #DB7093
// #DA70D6
// #9966CC

function Nav(){

  const {theme}= useContext(ThemeContext);
     console.log(theme);

     let myStyle = {};
     if(theme==='light'){
      myStyle = {
        background:'#DB7093'
      }
    }
      
      else if (theme==='dark'){
      myStyle = {
        background:'#9966CC'
      }
    }
    return(
        <>
        <header><nav className="navbar navbar-expand-sm 
        navbar-light"
        style={myStyle}
        // onClick={()=>(setTheme ('dark'))}
        >
  <div class="container-fluid">
    <ul class="navbar-nav">
      <li className="nav-item">
        < NavLink className="nav-link active" to="/home">HOME</ NavLink>
      </li>
     <li className="nav-item">
        < NavLink className="nav-link" to="/about">About</ NavLink>
      </li>
      <li className="nav-item">
        < NavLink className="nav-link" to="/contact">Contact</ NavLink>
      </li>
      <li className="nav-item">
        < NavLink className="nav-link " to="/register">Register</ NavLink>
      </li>
       <li className="nav-item">
        < NavLink className="nav-link " to="/login">Login</ NavLink>
      </li>
{/* {
  theme === 'light'
  ?(
    <img src={light}
    onClick={()=>setTheme ('dark')}
    alt="light"
    />
  ):
  (
    <img src={dark}
     onClick={()=>setTheme ('light')}
    alt="dark"
    />
  )
} */}

    
    </ul>
  </div>
</nav>
</header>
        <main><Outlet/></main>

        </>
    )
}
export default Nav;