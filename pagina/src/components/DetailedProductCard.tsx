import { Button } from "./ui/button";
import { useState } from "react";
import { ProductDetailModal } from "./ProductDetailModal";

interface DetailedProductCardProps {
  image: string;
  name: string;
  price: number;
  category: string;
  color: string;
  material: string;
  tipo: string;
  description: string;
}

export function DetailedProductCard({ image, name, price, category, color, material, tipo, description }: DetailedProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
        <div className="aspect-square overflow-hidden bg-slate-100">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="p-5">
          <div className="mb-2">
            <p className="text-xs text-blue-600 mb-1">{category}</p>
            <h3 className="text-slate-900 line-clamp-2">{name}</h3>
          </div>
          <p className="text-slate-600 text-sm mb-4 line-clamp-2">{description}</p>
          <p className="text-blue-600 mb-4">Bs {price.toFixed(2)}</p>
          <Button 
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
          >
            Ver Detalles
          </Button>
        </div>
      </div>

      <ProductDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={{ image, name, price, category, color, material, tipo, description }}
      />
    </>
  );
}