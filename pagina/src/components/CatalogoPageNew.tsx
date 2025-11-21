import { Button } from "./ui/button";
import { DetailedProductCard } from "./DetailedProductCard";
import { ArrowLeft, Search, SlidersHorizontal } from "lucide-react";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useState } from "react";

interface CatalogoPageNewProps {
  onBack: () => void;
  selectedCategory?: string;
}

interface Product {
  image: string;
  name: string;
  price: number;
  category: string;
  color: string;
  material: string;
  tipo: string;
  description: string;
}

export function CatalogoPageNew({ onBack, selectedCategory }: CatalogoPageNewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [colorFilter, setColorFilter] = useState("all");
  const [materialFilter, setMaterialFilter] = useState("all");
  const [tipoFilter, setTipoFilter] = useState("all");
  const [sortBy, setSortBy] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Complete products data with unique images
  const allProducts: Product[] = [
    // TELAS - 5 productos
    {
      image: "https://images.unsplash.com/photo-1645859515276-d725f85d73bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3R0b24lMjBmYWJyaWMlMjB0ZXh0dXJlfGVufDF8fHx8MTc2MzU0MzUwNnww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Tela de Algodón Premium",
      price: 320.00,
      category: "Telas",
      color: "multicolor",
      material: "cotton",
      tipo: "textured",
      description: "Tela de algodón 100% premium con textura suave y colores vibrantes. Ideal para ropa y accesorios.",
    },
    {
      image: "https://images.unsplash.com/photo-1589895868947-b51095d437f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5lbiUyMGZhYnJpYyUyMG5hdHVyYWx8ZW58MXx8fHwxNzYzNTg4OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Tela de Lino Natural",
      price: 380.00,
      category: "Telas",
      color: "blue",
      material: "linen",
      tipo: "plain",
      description: "Lino natural de alta calidad, transpirable y fresco. Perfecto para verano.",
    },
    {
      image: "https://images.unsplash.com/photo-1666112512232-f763ceeb5ec8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2x5ZXN0ZXIlMjBmYWJyaWMlMjB3aGl0ZXxlbnwxfHx8fDE3NjM1ODg5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Tela de Poliéster Lisa",
      price: 150.00,
      category: "Telas",
      color: "white",
      material: "polyester",
      tipo: "plain",
      description: "Poliéster resistente y de fácil cuidado. Ideal para cortinas y decoración.",
    },
    {
      image: "https://images.unsplash.com/photo-1679477084664-6e86877c401a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwZmFicmljJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjM1NDM1MDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Tela de Seda Estampada",
      price: 650.00,
      category: "Telas",
      color: "red",
      material: "silk",
      tipo: "printed",
      description: "Seda fina con estampados elegantes. Perfecta para ocasiones especiales.",
    },
    {
      image: "https://images.unsplash.com/photo-1759395162884-d6569eff6cdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaXhlZCUyMGZhYnJpYyUyMHRleHR1cmVkfGVufDF8fHx8MTc2MzU4ODk1Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Tela Mixta Texturizada",
      price: 280.00,
      category: "Telas",
      color: "black",
      material: "mixed",
      tipo: "textured",
      description: "Mezcla de algodón y poliéster con textura única. Versatil y duradero.",
    },

    // HILOS - 5 productos
    {
      image: "https://images.unsplash.com/photo-1758221311831-25a3ec89253d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHNld2luZyUyMHRocmVhZHxlbnwxfHx8fDE3NjM1ODg5NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Set de Hilos Multicolor (50 unidades)",
      price: 175.00,
      category: "Hilos",
      color: "multicolor",
      material: "polyester",
      tipo: "plain",
      description: "Pack de 50 carretes de hilo poliéster en colores variados. Ideal para todo tipo de costura.",
    },
    {
      image: "https://images.unsplash.com/photo-1690488177867-7019b3dd3373?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHRocmVhZCUyMHNwb29sc3xlbnwxfHx8fDE3NjM1ODg5NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Hilo de Algodón Blanco (10 unidades)",
      price: 85.00,
      category: "Hilos",
      color: "white",
      material: "cotton",
      tipo: "plain",
      description: "Hilo de algodón 100% color blanco. Perfecto para costura delicada.",
    },
    {
      image: "https://images.unsplash.com/photo-1645560374623-fc162182812e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWJyb2lkZXJ5JTIwdGhyZWFkJTIwYmxhY2t8ZW58MXx8fHwxNzYzNTg4OTUzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Hilo para Bordado Negro (12 unidades)",
      price: 95.00,
      category: "Hilos",
      color: "black",
      material: "polyester",
      tipo: "plain",
      description: "Hilo especial para bordado color negro. Resistente y brillante.",
    },
    {
      image: "https://images.unsplash.com/photo-1719462193176-9b1d513c8053?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwdGhyZWFkJTIwYmx1ZXxlbnwxfHx8fDE3NjM1ODg5NTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Hilo de Seda Premium Azul (5 unidades)",
      price: 220.00,
      category: "Hilos",
      color: "blue",
      material: "silk",
      tipo: "plain",
      description: "Hilo de seda natural color azul. Suavidad y brillo incomparables.",
    },
    {
      image: "https://images.unsplash.com/photo-1758221299358-63165fa1258f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjB0aHJlYWQlMjBzcG9vbHxlbnwxfHx8fDE3NjM1ODg5NTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Hilo Overlock Rojo (8 unidades)",
      price: 140.00,
      category: "Hilos",
      color: "red",
      material: "polyester",
      tipo: "plain",
      description: "Hilo especial para máquina overlock color rojo. Extra resistente.",
    },

    // AGUJAS - 5 productos
    {
      image: "https://images.unsplash.com/photo-1625479144604-ae69462778b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBuZWVkbGVzJTIwc2V0fGVufDF8fHx8MTc2MzU4ODk1NHww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Kit de Agujas Profesional Universal",
      price: 130.00,
      category: "Agujas",
      color: "multicolor",
      material: "metal",
      tipo: "plain",
      description: "Kit completo con agujas para máquina de coser de diferentes grosores. Pack de 20 unidades.",
    },
    {
      image: "https://images.unsplash.com/photo-1707858951058-ef91d6d3035a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kJTIwc2V3aW5nJTIwbmVlZGxlc3xlbnwxfHx8fDE3NjM1ODg5NTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Agujas para Costura a Mano",
      price: 45.00,
      category: "Agujas",
      color: "black",
      material: "metal",
      tipo: "plain",
      description: "Set de 30 agujas para costura manual en diferentes tamaños.",
    },
    {
      image: "https://images.unsplash.com/photo-1613555612473-90cf723dfb60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWJyb2lkZXJ5JTIwbmVlZGxlcyUyMGtpdHxlbnwxfHx8fDE3NjM1ODg5NTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Agujas para Bordado (Set de 12)",
      price: 68.00,
      category: "Agujas",
      color: "multicolor",
      material: "metal",
      tipo: "plain",
      description: "Agujas especiales para bordado con ojo grande. Incluye estuche.",
    },
    {
      image: "https://images.unsplash.com/photo-1711548244678-be7019032b59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwbmVlZGxlcyUyMHRoaWNrfGVufDF8fHx8MTc2MzU4ODk1NXww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Agujas para Cuero y Telas Gruesas",
      price: 95.00,
      category: "Agujas",
      color: "black",
      material: "metal",
      tipo: "plain",
      description: "Agujas reforzadas para trabajos con cuero y telas gruesas. Pack de 10.",
    },
    {
      image: "https://images.unsplash.com/photo-1623867821208-c4d8025f8194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdmVybG9jayUyMG5lZWRsZXN8ZW58MXx8fHwxNzYzNTg4OTU2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Agujas para Máquina Overlock",
      price: 110.00,
      category: "Agujas",
      color: "multicolor",
      material: "metal",
      tipo: "plain",
      description: "Set de agujas especiales para máquinas overlock. 15 unidades.",
    },

    // CIERRES - 5 productos
    {
      image: "https://images.unsplash.com/photo-1727517016634-6fdfc18525c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHppcHBlciUyMGJsYWNrfGVufDF8fHx8MTc2MzU4ODk1Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Cierres Metálicos Negro (Pack de 10)",
      price: 108.00,
      category: "Cierres",
      color: "black",
      material: "metal",
      tipo: "plain",
      description: "Cierres metálicos color negro de 20cm. Alta durabilidad.",
    },
    {
      image: "https://images.unsplash.com/photo-1762151796842-74bea162c6c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnZpc2libGUlMjB6aXBwZXIlMjB3aGl0ZXxlbnwxfHx8fDE3NjM1ODg5NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Cierres Invisibles Blanco (Pack de 12)",
      price: 95.00,
      category: "Cierres",
      color: "white",
      material: "polyester",
      tipo: "plain",
      description: "Cierres invisibles color blanco de 25cm. Ideales para vestidos.",
    },
    {
      image: "https://images.unsplash.com/photo-1669053871927-3df53c13194d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFzdGljJTIwemlwcGVycyUyMGNvbG9yZnVsfGVufDF8fHx8MTc2MzU4ODk1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Cierres Plásticos Multicolor (Pack de 20)",
      price: 85.00,
      category: "Cierres",
      color: "multicolor",
      material: "polyester",
      tipo: "plain",
      description: "Cierres plásticos en colores variados de 15cm. Pack económico.",
    },
    {
      image: "https://images.unsplash.com/photo-1730637207122-c634d22d1f9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWF2eSUyMGR1dHklMjB6aXBwZXJ8ZW58MXx8fHwxNzYzNTg4OTU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Cierres Reforzados para Bolsos (Pack de 8)",
      price: 145.00,
      category: "Cierres",
      color: "black",
      material: "metal",
      tipo: "plain",
      description: "Cierres extra resistentes para carteras y bolsos. 30cm de longitud.",
    },
    {
      image: "https://images.unsplash.com/photo-1639654655884-bd8c764886a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxueWxvbiUyMHppcHBlciUyMGJsdWV8ZW58MXx8fHwxNzYzNTg4OTU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Cierres de Nylon Azul (Pack de 15)",
      price: 90.00,
      category: "Cierres",
      color: "blue",
      material: "polyester",
      tipo: "plain",
      description: "Cierres de nylon color azul de 18cm. Suaves y duraderos.",
    },

    // ACCESORIOS - 6 productos
    {
      image: "https://images.unsplash.com/photo-1566753627172-6b4ab24343c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGJ1dHRvbnMlMjBjb2xsZWN0aW9ufGVufDF8fHx8MTc2MzU4ODk1OHww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Botones Decorativos Multicolor (50 unidades)",
      price: 90.00,
      category: "Accesorios",
      color: "multicolor",
      material: "polyester",
      tipo: "plain",
      description: "Pack de 50 botones decorativos en diferentes colores y diseños.",
    },
    {
      image: "https://images.unsplash.com/photo-1639155221196-ec8a864b5381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMGJ1dHRvbnMlMjBibGFja3xlbnwxfHx8fDE3NjM1ODg5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Botones Metálicos Negro (30 unidades)",
      price: 125.00,
      category: "Accesorios",
      color: "black",
      material: "metal",
      tipo: "plain",
      description: "Botones metálicos elegantes color negro. Para chaquetas y abrigos.",
    },
    {
      image: "https://images.unsplash.com/photo-1583949050385-d48f016c5e6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGFzdGljJTIwYmFuZCUyMHNld2luZ3xlbnwxfHx8fDE3NjM1ODg5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Elásticos para Costura (Rollo 10m)",
      price: 55.00,
      category: "Accesorios",
      color: "white",
      material: "polyester",
      tipo: "plain",
      description: "Rollo de elástico blanco de 1cm de ancho. 10 metros.",
    },
    {
      image: "https://images.unsplash.com/photo-1566753627172-6b4ab24343c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBwaW5zJTIwY29sb3JmdWx8ZW58MXx8fHwxNzYzNTQ0NzU1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Alfileres con Cabeza (100 unidades)",
      price: 40.00,
      category: "Accesorios",
      color: "multicolor",
      material: "metal",
      tipo: "plain",
      description: "Alfileres con cabeza de colores. Pack de 100 unidades en estuche.",
    },
    {
      image: "https://images.unsplash.com/photo-1663888673842-e9d7a6473aa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHRoaW1ibGUlMjBzZXdpbmd8ZW58MXx8fHwxNzYzNTg4OTU5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Dedales de Metal (Set de 3)",
      price: 35.00,
      category: "Accesorios",
      color: "multicolor",
      material: "metal",
      tipo: "plain",
      description: "Set de 3 dedales metálicos en diferentes tamaños.",
    },
    {
      image: "https://images.unsplash.com/photo-1753164597431-ed8ea914b6de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWFzdXJpbmclMjB0YXBlJTIwdGFpbG9yfGVufDF8fHx8MTc2MzU4ODk2MHww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Cinta Métrica Profesional",
      price: 28.00,
      category: "Accesorios",
      color: "multicolor",
      material: "polyester",
      tipo: "plain",
      description: "Cinta métrica de 150cm con sistema métrico y pulgadas.",
    },

    // PASAMANERÍA - 5 productos
    {
      image: "https://images.unsplash.com/photo-1535551393484-1a1907f51759?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWNvcmF0aXZlJTIwcmliYm9uJTIwbXVsdGljb2xvcnxlbnwxfHx8fDE3NjM1ODg5NjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Cintas Decorativas Multicolor (Rollo 5m)",
      price: 57.00,
      category: "Pasamanería",
      color: "multicolor",
      material: "polyester",
      tipo: "plain",
      description: "Rollo de 5 metros de cinta decorativa satinada multicolor.",
    },
    {
      image: "https://images.unsplash.com/photo-1731504799594-d396af7e9920?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGxhY2UlMjBmYWJyaWN8ZW58MXx8fHwxNzYzNTg4OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Encaje Blanco (Rollo 10m)",
      price: 135.00,
      category: "Pasamanería",
      color: "white",
      material: "cotton",
      tipo: "textured",
      description: "Encaje delicado color blanco de 3cm de ancho. 10 metros.",
    },
    {
      image: "https://images.unsplash.com/photo-1642965468433-9763eb3590fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGJpYXMlMjB0YXBlfGVufDF8fHx8MTc2MzU4ODk2MXww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Bies de Algodón Negro (Rollo 10m)",
      price: 98.00,
      category: "Pasamanería",
      color: "black",
      material: "cotton",
      tipo: "plain",
      description: "Bies de algodón color negro para acabados perfectos. 10 metros.",
    },
    {
      image: "https://images.unsplash.com/photo-1702628909006-a2562c3a0d7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwZGVjb3JhdGl2ZSUyMHRyaW18ZW58MXx8fHwxNzYzNTg4OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Ribetes Decorativos Azul (Pack 3 rollos)",
      price: 110.00,
      category: "Pasamanería",
      color: "blue",
      material: "polyester",
      tipo: "textured",
      description: "Pack de 3 rollos de ribetes decorativos color azul. 2m cada uno.",
    },
    {
      image: "https://images.unsplash.com/photo-1639081655801-2b1b54a84256?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBicmFpZGVkJTIwY29yZHxlbnwxfHx8fDE3NjM1ODg5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Cordones Trenzados Rojo (Rollo 8m)",
      price: 75.00,
      category: "Pasamanería",
      color: "red",
      material: "polyester",
      tipo: "textured",
      description: "Cordones trenzados color rojo de 0.5cm. Ideal para decoración.",
    },

    // KITS - 5 productos
    {
      image: "https://images.unsplash.com/photo-1760630856713-ca747c098b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzZXdpbmclMjBraXR8ZW58MXx8fHwxNzYzNTg4OTYyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Kit Completo de Costura Profesional",
      price: 625.00,
      category: "Kits",
      color: "multicolor",
      material: "mixed",
      tipo: "plain",
      description: "Kit completo con tijeras, agujas, hilos, alfileres y accesorios en maletín.",
    },
    {
      image: "https://images.unsplash.com/photo-1625479142928-c2f2914318f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWdpbm5lciUyMHNld2luZyUyMHRvb2xzfGVufDF8fHx8MTc2MzU4ODk2Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Kit para Principiantes",
      price: 280.00,
      category: "Kits",
      color: "multicolor",
      material: "mixed",
      tipo: "plain",
      description: "Kit básico con herramientas esenciales para empezar a coser.",
    },
    {
      image: "https://images.unsplash.com/photo-1611737221277-d57b6353f511?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWJyb2lkZXJ5JTIwaG9vcCUyMGtpdHxlbnwxfHx8fDE3NjM1ODg5NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Kit de Bordado Completo",
      price: 385.00,
      category: "Kits",
      color: "multicolor",
      material: "mixed",
      tipo: "plain",
      description: "Kit de bordado con aros, hilos DMC, agujas y tela aida.",
    },
    {
      image: "https://images.unsplash.com/photo-1761653457980-21b9f7fd3a04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWclMjBtYWtpbmclMjBzdXBwbGllc3xlbnwxfHx8fDE3NjM1ODg5NjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Kit para Hacer Bolsos",
      price: 450.00,
      category: "Kits",
      color: "black",
      material: "mixed",
      tipo: "plain",
      description: "Kit con materiales y patrones para crear bolsos profesionales.",
    },
    {
      image: "https://images.unsplash.com/photo-1592199279376-d48388291e22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXRjaHdvcmslMjBxdWlsdGluZyUyMGtpdHxlbnwxfHx8fDE3NjM1ODg5NjN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Kit DIY para Patchwork",
      price: 320.00,
      category: "Kits",
      color: "multicolor",
      material: "cotton",
      tipo: "printed",
      description: "Kit completo para patchwork con retazos, reglas y base de corte.",
    },
  ];

  // Apply filters
  let filteredProducts = allProducts;

  // Filter by selected category
  if (selectedCategory) {
    filteredProducts = filteredProducts.filter((p) => p.category === selectedCategory);
  }

  // Filter by search term
  if (searchTerm) {
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Filter by color
  if (colorFilter !== "all") {
    filteredProducts = filteredProducts.filter((p) => p.color === colorFilter);
  }

  // Filter by material
  if (materialFilter !== "all") {
    filteredProducts = filteredProducts.filter((p) => p.material === materialFilter);
  }

  // Filter by tipo
  if (tipoFilter !== "all") {
    filteredProducts = filteredProducts.filter((p) => p.tipo === tipoFilter);
  }

  // Apply sorting
  if (sortBy === "price-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === "name") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.name.localeCompare(b.name));
  }

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
            Volver
          </Button>
          
          <div className="mb-8">
            <h1 className="text-slate-900 mb-4">
              {selectedCategory ? `Catálogo - ${selectedCategory}` : "Catálogo de Productos"}
            </h1>
            <p className="text-slate-600 max-w-2xl">
              {filteredProducts.length} productos disponibles
            </p>
          </div>

          {/* Search bar */}
          <div className="mb-6">
            <div className="max-w-xl relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Buscar productos por nombre, material, color..."
                className="pl-12 pr-4 py-6 rounded-xl border-slate-200 focus:border-blue-400"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex items-center gap-2 text-slate-600">
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filtros:</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Select value={colorFilter} onValueChange={(value) => { setColorFilter(value); setCurrentPage(1); }}>
                <SelectTrigger className="w-[160px] rounded-xl">
                  <SelectValue placeholder="Color" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="white">Blanco</SelectItem>
                  <SelectItem value="black">Negro</SelectItem>
                  <SelectItem value="blue">Azul</SelectItem>
                  <SelectItem value="red">Rojo</SelectItem>
                  <SelectItem value="multicolor">Multicolor</SelectItem>
                </SelectContent>
              </Select>

              <Select value={materialFilter} onValueChange={(value) => { setMaterialFilter(value); setCurrentPage(1); }}>
                <SelectTrigger className="w-[160px] rounded-xl">
                  <SelectValue placeholder="Material" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="cotton">Algodón</SelectItem>
                  <SelectItem value="polyester">Poliéster</SelectItem>
                  <SelectItem value="linen">Lino</SelectItem>
                  <SelectItem value="silk">Seda</SelectItem>
                  <SelectItem value="mixed">Mixto</SelectItem>
                  <SelectItem value="metal">Metal</SelectItem>
                </SelectContent>
              </Select>

              <Select value={tipoFilter} onValueChange={(value) => { setTipoFilter(value); setCurrentPage(1); }}>
                <SelectTrigger className="w-[160px] rounded-xl">
                  <SelectValue placeholder="Tipo de tela" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="plain">Lisa</SelectItem>
                  <SelectItem value="printed">Estampada</SelectItem>
                  <SelectItem value="textured">Texturizada</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={(value) => { setSortBy(value); setCurrentPage(1); }}>
                <SelectTrigger className="w-[160px] rounded-xl">
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Relevancia</SelectItem>
                  <SelectItem value="price-low">Precio: Menor a Mayor</SelectItem>
                  <SelectItem value="price-high">Precio: Mayor a Menor</SelectItem>
                  <SelectItem value="name">Nombre A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {paginatedProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginatedProducts.map((product, index) => (
                <DetailedProductCard key={index} {...product} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex justify-center gap-2">
                <Button 
                  variant="outline" 
                  className="rounded-xl"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Anterior
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button 
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    className={`rounded-xl ${currentPage === page ? 'bg-blue-600 text-white' : ''}`}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </Button>
                ))}
                <Button 
                  variant="outline" 
                  className="rounded-xl"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Siguiente
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">No se encontraron productos con los filtros seleccionados.</p>
            <Button 
              onClick={() => {
                setSearchTerm("");
                setColorFilter("all");
                setMaterialFilter("all");
                setTipoFilter("all");
                setSortBy("all");
                setCurrentPage(1);
              }}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
            >
              Limpiar Filtros
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
