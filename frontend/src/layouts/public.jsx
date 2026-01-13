import CartDrawer from "../components/CartDrawer";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import WhatsAppButton from "../components/WhatsAppButton";

export default function PublicLayout() {
  return (
    <>
      <Header />

      <CartDrawer />

      <main className="min-h-screen bg-white">
        <Outlet />
      </main>

      <WhatsAppButton />

      <Footer />
    </>
  );
}
