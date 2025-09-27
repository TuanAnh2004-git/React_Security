import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import UserList from "./pages/UserList";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import CategoryList from "./pages/CategoryList";
import ProductList from "./pages/ProductList";

function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/categories" element={<CategoryList />} />
        <Route path="/product" element={<ProductList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
