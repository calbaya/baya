import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ResponsiveToast = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Check on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <ToastContainer
      position={isMobile ? "top-center" : "top-right"}
      autoClose={isMobile ? 3000 : 4000}
      hideProgressBar={false}
      newestOnTop={true}
      closeOnClick
      draggable
      pauseOnHover
      theme="dark"
      toastStyle={{
        background: "#0B0B1A",
        color: "#EEBF04",
        border: "1px solid #222",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
        fontFamily: "Poppins, sans-serif",
        fontWeight: "500",
        padding: "14px 18px",
        width: isMobile ? "90%" : "360px", // wider on desktop
        margin: "0 auto",
      }}
      progressStyle={{
        background: "#EEBF04",
      }}
    />
  );
};

export default ResponsiveToast;
