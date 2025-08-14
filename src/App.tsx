import React from "react";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Location from "./pages/Location";
import Support from "./pages/Support";
import AboutUs from "./pages/About";

const App: React.FC = () => {
  return (
    <>
      <Nav />
      <div id="home"><Home /></div>
      <div id="contact"><Contact /></div>
      <div id="support"><Support /></div>
      <div id="location"><Location /></div>
      <div id="aboutus"><AboutUs /></div>
    </>
  );
};

export default App;
