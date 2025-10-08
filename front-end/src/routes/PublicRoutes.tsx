import { Route } from "react-router-dom";
import PublicLayout from "../layouts/publiclayout";
import { Home, Login, SignUp ,Wishlist,Cart,Checkout,MyAccount,ProductDetails,NotFound} from "../pages/user";

const PublicRoutes = () => {
  return (
    <>
      {/* Public pages with layout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/productdetails/:id" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/myaccount" element={<MyAccount />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </>
  );
};

export default PublicRoutes;
