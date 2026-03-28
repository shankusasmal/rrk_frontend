import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Offers from "./pages/Offers";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MainLayout from './layouts/MainLayout'
import Product from "./pages/Product";
import Location from "./pages/Location";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Layout Wrapper */}
        <Route
          path="/"
          element={
            <Home />
          }
        />
        <Route
          path="/product"
          element={
            <MainLayout>
              <Product />
            </MainLayout>
          }
        />

        <Route
          path="/location"
          element={
            <MainLayout>
              <Location />
            </MainLayout>
          }
        />
        <Route
          path="/collection/:category"
          element={
            <MainLayout>
              <Collection />
            </MainLayout>
          }
        />

        <Route
          path="/offers"
          element={
            <MainLayout>
              <Offers />
            </MainLayout>
          }
        />

        <Route
          path="/about"
          element={
            <MainLayout>
              <About />
            </MainLayout>
          }
        />

        <Route
          path="/contact"
          element={
            <MainLayout>
              <Contact />
            </MainLayout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;