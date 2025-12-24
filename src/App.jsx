import React from "react";
import Header from "./components/Header";

const App = () => {
  return (
    <>
      <Header />
      {/* Example below header */}
      <section className="h-screen bg-gray-100 flex items-center justify-center">
        <h2 className="text-3xl">Page Content Goes Here</h2>
      </section>
    </>
  );
};

export default App;
