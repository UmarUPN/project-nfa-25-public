import Hero from "../../components/Hero";
import Product from "./product";
import Contact from "../../components/Form";
import OrderSteps from "../../components/OrderStep";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    document.title = "OutRent"; 
  }, []);
    return (
      <>
        <Hero />
        <Product />
        <OrderSteps />
        <Contact />
      </>
    );
}