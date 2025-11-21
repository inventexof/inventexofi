import { Button } from "./ui/button";
import { CategoryCard } from "./CategoryCard";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface ProductosPageProps {
  onBack: () => void;
  onCategoryClick: (category: string) => void;
}

export function ProductosPage({ onBack, onCategoryClick }: ProductosPageProps) {
  const categories = [
    {
      image: "https://images.unsplash.com/photo-1761682719790-4e0b38ed5beb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWJyaWMlMjByb2xscyUyMHN0b3JlfGVufDF8fHx8MTc2MzM0MzAwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Telas",
      productCount: 156,
    },
    {
      image: "https://images.unsplash.com/photo-1649182370439-6225967ce676?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHRocmVhZCUyMGNvbGxlY3Rpb258ZW58MXx8fHwxNzYzMzQzMDAzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Hilos",
      productCount: 89,
    },
    {
      image: "https://images.unsplash.com/photo-1637000798872-bdd11db92382?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBuZWVkbGVzJTIwa2l0fGVufDF8fHx8MTc2MzM0MzAwNHww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Agujas",
      productCount: 45,
    },
    {
      image: "https://images.unsplash.com/photo-1760624294514-ca40aafe3d96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6aXBwZXIlMjBjb2xsZWN0aW9ufGVufDF8fHx8MTc2MzM0MzAwNHww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Cierres",
      productCount: 72,
    },
    {
      image: "https://images.unsplash.com/photo-1759310232983-b6912ed350cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBhY2Nlc3Nvcmllc3xlbnwxfHx8fDE3NjMzNDMwMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Accesorios",
      productCount: 134,
    },
    {
      image: "https://images.unsplash.com/photo-1750144548945-13524338dabc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWNvcmF0aXZlJTIwdHJpbSUyMHJpYmJvbnxlbnwxfHx8fDE3NjMzNDMwMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Pasamanería",
      productCount: 98,
    },
    {
      image: "https://images.unsplash.com/photo-1685904704446-244689229c38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBraXQlMjBib3h8ZW58MXx8fHwxNzYzMzQzMDA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Kits de Costura",
      productCount: 28,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-6 rounded-xl hover:bg-slate-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Inicio
          </Button>
          
          <div className="mb-8">
            <h1 className="text-slate-900 mb-4">Categorías de Productos</h1>
            <p className="text-slate-600 max-w-2xl">
              Explora nuestras categorías y encuentra exactamente lo que necesitas para tus proyectos textiles
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-2 text-slate-600">
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filtros:</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Select defaultValue="all">
                <SelectTrigger className="w-[160px] rounded-xl">
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los tipos</SelectItem>
                  <SelectItem value="natural">Naturales</SelectItem>
                  <SelectItem value="synthetic">Sintéticos</SelectItem>
                  <SelectItem value="mixed">Mixtos</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-[160px] rounded-xl">
                  <SelectValue placeholder="Color" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los colores</SelectItem>
                  <SelectItem value="white">Blanco</SelectItem>
                  <SelectItem value="black">Negro</SelectItem>
                  <SelectItem value="colored">Colores</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-[160px] rounded-xl">
                  <SelectValue placeholder="Precio" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los precios</SelectItem>
                  <SelectItem value="low">Menor a $50</SelectItem>
                  <SelectItem value="medium">$50 - $100</SelectItem>
                  <SelectItem value="high">Más de $100</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <CategoryCard 
              key={index} 
              {...category} 
              onClick={() => onCategoryClick(category.name)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
