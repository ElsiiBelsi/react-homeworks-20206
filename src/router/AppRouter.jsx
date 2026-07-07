import { Routes, Route } from "react-router-dom";
import routesConfig from "../config/routesConfig";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const AppRouter = () => {
  return (
    <>
      <Navbar />

      <Routes>
        {routesConfig.map((route) => {
          const Page = route.component;
          const Guard = route.guard;

          return (
            <Route
              key={route.path}
              path={route.path}
              element={
                Guard ? (
                  <Guard>
                    <Page />
                  </Guard>
                ) : (
                  <Page />
                )
              }
            />
          );
        })}
      </Routes>

      <Footer />
    </>
  );
};

export default AppRouter;