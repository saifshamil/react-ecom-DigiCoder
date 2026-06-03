import { Link } from "react-router-dom"

const Navbar = () => {
  return (
   <ul className="flex justify-around text-green-500">
    <Link to={"/"}>Home</Link>
    <Link to={"/about"}>About</Link>
    <Link to={"/jobs"}>jobs</Link>
    <Link to={"/contact"}>Contact</Link>
   
   </ul>
  )
}

export default Navbar
