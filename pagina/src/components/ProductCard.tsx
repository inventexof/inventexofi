import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";

interface ProductCardProps {
  image: string;
  name: string;
  description: string;
}

export function ProductCard({ image, name, description }: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="aspect-square overflow-hidden bg-slate-50">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-slate-900 mb-2">{name}</h3>
        <p className="text-slate-600 mb-4">{description}</p>
        <Button variant="outline" className="w-full rounded-xl border-blue-200 hover:bg-blue-50 hover:border-blue-300">
          Ver Detalles
        </Button>
      </div>
    </div>
  );
}
