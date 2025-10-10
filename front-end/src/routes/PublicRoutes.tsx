import { Route } from "react-router-dom";
import PublicLayout from "../layouts/publiclayout";
import { Home, Login, SignUp ,Wishlist,Cart,Checkout,MyAccount,ProductDetails,NotFound} from "../pages/user";
import { AllProducts, AddProduct } from "../pages/admin";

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

      {/* Admin pages without layout */}
      <Route path="/admin/products" element={<AllProducts />} />
      <Route path="/admin/addproduct" element={<AddProduct />} />

    </>
  );
};

export default PublicRoutes;
