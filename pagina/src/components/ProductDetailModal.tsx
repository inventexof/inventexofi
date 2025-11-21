import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { X, Package, CheckCircle2, AlertCircle, Clock } from "lucide-react";

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    image: string;
    name: string;
    price: number;
    category: string;
    color: string;
    material: string;
    tipo: string;
    description: string;
  };
}

// Función para generar disponibilidad basada en el producto
function getAvailability(productName: string) {
  const hash = productName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const stock = (hash % 50) + 10; // Entre 10 y 60 unidades
  const status = stock > 30 ? 'high' : stock > 15 ? 'medium' : 'low';
  
  return { stock, status };
}

export function ProductDetailModal({ isOpen, onClose, product }: ProductDetailModalProps) {
  const availability = getAvailability(product.name);
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <DialogTitle className="text-slate-900 pr-8">{product.name}</DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-8 mt-6">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Price */}
            <div>
              <p className="text-slate-600 text-sm mb-2">Precio</p>
              <p className="text-blue-600">Bs {product.price.toFixed(2)}</p>
            </div>

            {/* Availability Section */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
              <div className="flex items-center justify-between mb-4">
                <p className="text-slate-900">Disponibilidad</p>
                {availability.status === 'high' && (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-sm">En Stock</span>
                  </div>
                )}
                {availability.status === 'medium' && (
                  <div className="flex items-center gap-2 text-yellow-600">
                    <Clock className="w-5 h-5" />
                    <span className="text-sm">Stock Limitado</span>
                  </div>
                )}
                {availability.status === 'low' && (
                  <div className="flex items-center gap-2 text-orange-600">
                    <AlertCircle className="w-5 h-5" />
                    <span className="text-sm">Pocas Unidades</span>
                  </div>
                )}
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Unidades disponibles:</span>
                  <span className={`${
                    availability.status === 'high' ? 'text-green-600' :
                    availability.status === 'medium' ? 'text-yellow-600' :
                    'text-orange-600'
                  }`}>
                    {availability.stock} unidades
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full ${
                      availability.status === 'high' ? 'bg-green-500' :
                      availability.status === 'medium' ? 'bg-yellow-500' :
                      'bg-orange-500'
                    }`}
                    style={{ width: `${Math.min((availability.stock / 60) * 100, 100)}%` }}
                  ></div>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
                  <Package className="w-4 h-4" />
                  <span>Tiempo estimado de entrega: 2-5 días hábiles</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-slate-600 text-sm mb-2">Descripción</p>
              <p className="text-slate-700">{product.description}</p>
            </div>

            {/* Specifications */}
            <div className="space-y-3">
              <p className="text-slate-600 text-sm">Especificaciones</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-slate-500 text-sm mb-1">Categoría</p>
                  <p className="text-slate-900">{product.category}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-slate-500 text-sm mb-1">Color</p>
                  <p className="text-slate-900 capitalize">{product.color}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-slate-500 text-sm mb-1">Material</p>
                  <p className="text-slate-900 capitalize">{product.material}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-slate-500 text-sm mb-1">Tipo</p>
                  <p className="text-slate-900 capitalize">{product.tipo}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <a 
                href={`https://wa.me/59163490692?text=Hola%2C%20me%20interesa%20el%20producto%3A%20${encodeURIComponent(product.name)}%20-%20Precio%3A%20Bs%20${product.price.toFixed(2)}%20%F0%9F%A7%B5`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl py-6">
                  <Package className="w-5 h-5 mr-2" />
                  Consultar por WhatsApp
                </Button>
              </a>
            </div>

            {/* Additional Info */}
            <div className="bg-blue-50 rounded-xl p-4 space-y-2">
              <p className="text-sm text-blue-900">✓ Envío disponible a todo el país</p>
              <p className="text-sm text-blue-900">✓ Productos de calidad garantizada</p>
              <p className="text-sm text-blue-900">✓ Atención personalizada</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}