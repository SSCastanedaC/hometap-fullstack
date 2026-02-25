import React from "react";

const Header: React.FC = () => {
  return (
    <header className="mb-12 text-center">
      <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight mb-2">
        Hometap <span className="text-blue-600">Property Search</span>
      </h1>
      <p className="text-slate-600 text-lg max-w-2xl">
        Compare property valuations and details from multiple providers in one place.
      </p>
    </header>
  );
};

export default Header;