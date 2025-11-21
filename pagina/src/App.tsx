import { useState } from "react";
import { Button } from "./components/ui/button";
import { Menu, X, Package, Palette, Award, Truck, Facebook, Instagram, MessageCircle, Phone, Mail } from "lucide-react";
import { ProductosPage } from "./components/ProductosPage";
import { CatalogoPageNew } from "./components/CatalogoPageNew";
import { NosotrosPage } from "./components/NosotrosPage";
import { ContactPage } from "./components/ContactPage";
import logoImage from "figma:asset/caf791e3cb804904bc99662ef67f40a63981a454.png";

// Product Card Component
interface ProductCardProps {
  image: string;
  name: string;
  description: string;
}

function ProductCard({ image, name, description }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
      <div className="aspect-square overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-slate-900 mb-2">{name}</h3>
        <p className="text-slate-600 text-sm">{description}</p>
      </div>
    </div>
  );
}

// Benefit Card Component
interface BenefitCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

function BenefitCard({ icon: Icon, title, description }: BenefitCardProps) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all border border-slate-100">
      <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
        <Icon className="w-7 h-7 text-blue-600" />
      </div>
      <h3 className="text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 text-sm">{description}</p>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "productos" | "catalogo" | "nosotros" | "contacto">("home");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const products = [
    {
      image: "https://images.unsplash.com/photo-1750102293193-802af065736c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjB0aHJlYWQlMjBzcG9vbHN8ZW58MXx8fHwxNzYzMjU1NjQzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Hilos Premium",
      description: "Hilos de alta calidad en diversos colores y grosores para todo tipo de proyectos.",
    },
    {
      image: "https://images.unsplash.com/photo-1628565487762-bf17ac622f06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWJyaWMlMjBzd2F0Y2hlc3xlbnwxfHx8fDE3NjMyNTU2NDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Telas Variadas",
      description: "Amplia selección de telas de diferentes texturas, colores y composiciones.",
    },
    {
      image: "https://images.unsplash.com/photo-1762960137224-8b1eab363075?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXdpbmclMjBidXR0b25zJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NjMyNTU2NDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Botones y Accesorios",
      description: "Colección completa de botones, cierres y accesorios para acabados perfectos.",
    },
    {
      image: "https://images.unsplash.com/photo-1625038032200-648fbcd800d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwdG9vbHMlMjBzY2lzc29yc3xlbnwxfHx8fDE3NjMyNTU2NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      name: "Herramientas Profesionales",
      description: "Tijeras, agujas y herramientas especializadas para trabajo preciso.",
    },
  ];

  const benefits = [
    {
      icon: Package,
      title: "Organización",
      description: "Sistema de inventario organizado para encontrar lo que necesitas fácilmente.",
    },
    {
      icon: Palette,
      title: "Variedad",
      description: "Amplio catálogo de productos textiles para todos tus proyectos creativos.",
    },
    {
      icon: Award,
      title: "Calidad",
      description: "Productos seleccionados de las mejores marcas y proveedores del mercado.",
    },
    {
      icon: Truck,
      title: "Envíos",
      description: "Entrega rápida y segura a todo el país con seguimiento en tiempo real.",
    },
  ];

  // Show catalog page if selected
  if (currentPage === "catalogo") {
    return (
      <CatalogoPageNew 
        onBack={() => {
          setCurrentPage("home");
          setSelectedCategory(undefined);
        }} 
        selectedCategory={selectedCategory}
      />
    );
  }

  // Show productos page if selected
  if (currentPage === "productos") {
    return (
      <ProductosPage 
        onBack={() => setCurrentPage("home")} 
        onCategoryClick={(category) => {
          setSelectedCategory(category);
          setCurrentPage("catalogo");
        }}
      />
    );
  }

  // Show nosotros page if selected
  if (currentPage === "nosotros") {
    return <NosotrosPage onBack={() => setCurrentPage("home")} onNavigateToCatalogo={() => setCurrentPage("catalogo")} onNavigateToContacto={() => setCurrentPage("contacto")} />;
  }

  // Show contacto page if selected
  if (currentPage === "contacto") {
    return <ContactPage onBack={() => setCurrentPage("home")} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <img src={logoImage} alt="InvenTex Logo" className="w-10 h-10" />
              <span className="ml-3 text-slate-900">InvenTex</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => setCurrentPage("home")} className="text-blue-600 hover:text-blue-700 transition-colors">
                Home
              </button>
              <button onClick={() => setCurrentPage("productos")} className="text-slate-600 hover:text-blue-600 transition-colors">
                Productos
              </button>
              <button onClick={() => setCurrentPage("catalogo")} className="text-slate-600 hover:text-blue-600 transition-colors">
                Catálogo
              </button>
              <button onClick={() => setCurrentPage("nosotros")} className="text-slate-600 hover:text-blue-600 transition-colors">
                Nosotros
              </button>
              <button onClick={() => setCurrentPage("contacto")} className="text-slate-600 hover:text-blue-600 transition-colors">
                Contacto
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu className="w-6 h-6 text-slate-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div>
              <h1 className="text-slate-900 mb-6">
                Insumos textiles para proyectos creativos y profesionales
              </h1>
              <p className="text-slate-600 mb-8 max-w-xl">
                Organización, calidad y variedad en un solo lugar.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={() => setCurrentPage("catalogo")} className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 py-6 shadow-lg hover:shadow-xl transition-all">
                  Ver Catálogo
                </Button>
                <Button onClick={() => setCurrentPage("contacto")} variant="outline" className="rounded-xl px-8 py-6 border-slate-300 hover:bg-slate-50">
                  Contáctanos
                </Button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1701964621015-057c5bc5815f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwZmFicmljJTIwYmx1ZXxlbnwxfHx8fDE3NjMyNTU2NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Textile fabrics"
                  className="w-full h-auto"
                />
              </div>
              {/* Floating decoration */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-100 rounded-3xl -z-10"></div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-50 rounded-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview Section */}
      <section id="productos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-slate-900 mb-4">Nuestros Productos</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Descubre nuestra selección de insumos textiles de alta calidad para impulsar tu creatividad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button onClick={() => setCurrentPage("catalogo")} variant="outline" className="rounded-xl px-8 py-6 border-blue-200 hover:bg-blue-50 hover:border-blue-300">
              Ver Todos los Productos
            </Button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="nosotros" className="py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* About Image */}
            <div className="order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1695898341950-6b78780c1458?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWJyaWMlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NjMyNTU2NDR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Fabric workshop"
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* About Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-slate-900 mb-6">Sobre InvenTex</h2>
              <div className="space-y-4 text-slate-600">
                <p>
                  InvenTex es tu tienda virtual de insumos textiles, diseñada para ofrecer una experiencia moderna y organizada a creadores, diseñadores y empresas del sector textil.
                </p>
                <p>
                  Nos especializamos en proporcionar un inventario completo de productos de alta calidad, desde hilos y telas hasta herramientas profesionales y accesorios, todo en un solo lugar.
                </p>
                <p>
                  Nuestra misión es facilitar el acceso a materiales textiles de calidad, ofreciendo variedad, organización y un servicio excepcional que impulse tus proyectos creativos y profesionales.
                </p>
              </div>
              <div className="mt-8">
                <Button onClick={() => setCurrentPage("nosotros")} className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 py-6">
                  Conoce Más
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-slate-900 mb-4">¿Por Qué Elegirnos?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Beneficios que nos hacen tu mejor opción en insumos textiles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <BenefitCard key={index} {...benefit} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Footer Logo & Description */}
            <div className="md:col-span-1">
              <div className="flex items-center mb-4">
                <img src={logoImage} alt="InvenTex Logo" className="w-10 h-10" />
                <span className="ml-2 text-white">InvenTex</span>
              </div>
              <p className="text-slate-400 text-sm">
                Tu tienda virtual de insumos textiles de calidad.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-4">Enlaces Rápidos</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#home" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#productos" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                    Productos
                  </a>
                </li>
                <li>
                  <a href="#catalogo" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                    Catálogo
                  </a>
                </li>
                <li>
                  <a href="#nosotros" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">
                    Nosotros
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-4">Contacto</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:inventexoficial@gmail.com" className="hover:text-blue-400 transition-colors">inventexoficial@gmail.com</a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+59163490692" className="hover:text-blue-400 transition-colors">+591 63490692</a>
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <a href="https://wa.me/59163490692" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">WhatsApp</a>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="mb-4">Síguenos</h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.facebook.com/share/1DxaqXf7vW/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-colors"
                  title="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/inventex_of?igsh=MnE0NXJ6eGQ2NTZh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-pink-600 transition-colors"
                  title="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/59163490692?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20m%C3%A1s%20informaci%C3%B3n%20sobre%20los%20productos%20de%20InvenTex%20%F0%9F%A7%B5."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-green-600 transition-colors"
                  title="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            © 2025 InvenTex. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}