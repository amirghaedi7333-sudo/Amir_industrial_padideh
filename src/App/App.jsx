import react from "react";
import Nav from "./../Navbar/Nav";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Feeding from "./../Pages/Feeding";
import Ballmill from "./../Pages/Ballmill";
import Spiral from "./../Pages/Spiral";
import Tecineer from "./../Pages/Tecineer";
import Filtering from "./../Pages/Filtering";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<h1>Factory Dashboard</h1>} />
          <Route path="/feeding" element={<Feeding />} />
          <Route path="/ballmill" element={<Ballmill />} />
          <Route path="/spiral" element={<Spiral />} />
          <Route path="/tecineer" element={<Tecineer />} />
          <Route path="/filtering" element={<Filtering />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;
