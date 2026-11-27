import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import { BrowserRouter as Router, Navigate, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "./App.css";
import Orders from "./pages/Orders";
import Users from "./pages/User";
import Contacts from "./pages/Contacts";
import Products from "./pages/Products";



function App() {
 

  return (
<>
<Router>
  <Routes>
    <Route path="/" element={<Navigate to="/Login" replace />} />
    <Route path="/Dashboard" element={<Dashboard/>}/>
    <Route path="/Login" element={<Login/>}/>
    <Route path="/orders" element={<Orders/>}/>
    <Route path="/users" element={<Users/>}/>
    <Route path="/contacts" element={<Contacts/>}/>
    <Route path="/products" element={<Products/>}/>
   
  </Routes>
</Router>

<ToastContainer/>
</>
  );
}

export default App;
