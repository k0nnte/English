import { Link } from "react-router";
import './welcome.css';




export function Welcome() {
  return (
    <div  className="wrapepr_start">
         <Link to="/" className="start_button">Start</Link>
    </div>
   
  )
}

