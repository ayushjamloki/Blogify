import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Login from "./components/Login.jsx";
import BlogCard from "./components/BlogCard.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <BlogCard />
      <Footer />
    </>
  );
}
