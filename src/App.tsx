import { useEffect } from "react";
import { Outlet } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";
import Header from "./sections/Header";
import Footer from "./sections/Footer";

function App() {
  useEffect(() => {
    AOS.init({ once: true, duration: 750, easing: "ease-out-cubic" });
  }, []);

  return (
    <div className="text-base">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;
