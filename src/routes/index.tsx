import { createFileRoute } from '@tanstack/react-router'
import { Header } from "../components/Header";
export const Route = createFileRoute('/')({
  component: App,
})

import { ProductCard } from "../components/ProductCard";

function App() {
  return (
    <main className="min-h-screen bg-[linear-gradient(154.48deg,#2A5AF7_4.61%,#AB2298_78.86%)] p-8">
      <div className="container mx-auto">
        <Header />
        <div className="mt-8 mb-12">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
            {[
              {
                id: 1,
                title: "NIKE AIR FORCE 1 '07 (white/black)",
                price: "$89.99",
                description: "I lost left shoe, don't need this one anymore. Please buy it.",
                image: "/images/Picture.png",
                cardColor: "bg-[#BFBFBF]",
                buttonColor: "bg-[#9CA3AF]",
              },
              {
                id: 2,
                title: "NIKE AIR FORCE 1 '07 (white/black)",
                price: "$89.99",
                description: "I lost left shoe, don't need this one anymore. Please buy it.",
                image: "/images/Picture.png",
                cardColor: "bg-[#60A5FA]",
                buttonColor: "bg-[#FFD600]",
              },
              {
                id: 3,
                title: "NIKE AIR FORCE 1 '07 (white/black)",
                price: "$89.99",
                description: "I lost left shoe, don't need this one anymore. Please buy it.",
                image: "/images/Picture.png",
                cardColor: "bg-[#D8B4FE]",
                buttonColor: "bg-[#34D399]",
              },
              {
                id: 4,
                title: "NIKE AIR FORCE 1 '07 (white/black)",
                price: "$89.99",
                description: "I lost left shoe, don't need this one anymore. Please buy it.",
                image: "/images/Picture.png",
                cardColor: "bg-[#F9A8D4]",
                buttonColor: "bg-[#FFD600]",
              },
              {
                id: 5,
                title: "NIKE AIR FORCE 1 '07 (white/black)",
                price: "$89.99",
                description: "I lost left shoe, don't need this one anymore. Please buy it.",
                image: "/images/Picture.png",
                cardColor: "bg-[#BFBFBF]",
                buttonColor: "bg-[#34D399]",
              },
              {
                id: 6,
                title: "NIKE AIR FORCE 1 '07 (white/black)",
                price: "$89.99",
                description: "I lost left shoe, don't need this one anymore. Please buy it.",
                image: "/images/Picture.png",
                cardColor: "bg-[#86EFAC]",
                buttonColor: "bg-[#FFD600]",
              },
            ].map((product) => (
              <ProductCard
                key={product.id}
                image={product.image}
                title={product.title}
                price={product.price}
                description={product.description}
                cardColor={product.cardColor}
                buttonColor={product.buttonColor}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
