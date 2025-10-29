import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const App = ({ children }) => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  return <>{children}</>;
};

export default App;
