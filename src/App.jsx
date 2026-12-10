import { Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Restaurant from "./pages/Restaurant.jsx";
import Cart from "./pages/Cart.jsx";
import Login from "./pages/Login.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main className="container page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurant/:id" element={<Restaurant />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="*"
            element={
              <div className="state-box">
                <h2>Page not found</h2>
                <p>The page you are looking for does not exist.</p>
                <Link to="/" className="btn btn-primary">
                  Back to restaurants
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
    </>
  );
}
