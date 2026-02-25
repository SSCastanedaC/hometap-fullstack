import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="w-full h-16 flex justify-center items-center bg-blue-900 text-white text-center fixed bottom-0">
      <p>Developed by Sebastián Castañeda. {new Date().getFullYear()}</p>
    </footer>
  );
};

export default Footer;