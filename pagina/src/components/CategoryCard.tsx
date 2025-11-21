import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { ChevronRight } from "lucide-react";

interface CategoryCardProps {
  image: string;
  name: string;
  productCount: number;
  onClick: () => void;
}

export function CategoryCard({ image, name, productCount, onClick }: CategoryCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
      <div className="aspect-[4/3] overflow-hidden bg-slate-50">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-slate-900 mb-1">{name}</h3>
        <p className="text-slate-500 text-sm mb-4">{productCount} productos</p>
        <Button 
          onClick={onClick}
          variant="outline" 
          className="w-full rounded-xl border-blue-200 hover:bg-blue-50 hover:border-blue-300 group-hover:bg-blue-50"
        >
          Ver Categoría
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
