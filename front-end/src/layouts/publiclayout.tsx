import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";

export default function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pt-[100px] sm:pt-[100px]">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
