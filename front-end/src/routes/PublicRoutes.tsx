import { Route } from "react-router-dom";
import PublicLayout from "../layouts/publiclayout";
import { Home, } from "../pages/user";

const PublicRoutes = () => {
  return (
    <>
      {/* Public pages with layout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />

      </Route>
    </>
  );
};

export default PublicRoutes;
