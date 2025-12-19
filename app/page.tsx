import Image from "next/image";
import Hero from "./pageComponents/common/hero";
import Products from "./pageComponents/common/products";

export default function Home() {
  return (
    <main className="h-full w-full">
      <Hero />
      <Products />
    </main>
  );
}
