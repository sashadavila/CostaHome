import { Route, Routes } from "react-router";

import ScrollToTop from "../components/ScrollToTop/ScrollToTop";
import Navbar from "../components/Navbar/Navbar";
import ApartmentDetail from "../pages/ApartmentDetail/ApartmentDetail";
import Home from "../pages/Home/Home";
import NotFound from "../pages/NotFound/NotFound";
import TourismPage from "../pages/TourismPage/TourismPage";

function AppRouter() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/alojamientos/:slug"
          element={<ApartmentDetail />}
        />

        <Route
          path="/turismo"
          element={<TourismPage />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default AppRouter;