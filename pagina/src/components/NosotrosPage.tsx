import { Button } from "./ui/button";
import { ArrowLeft, Target, Eye, Heart, Users } from "lucide-react";
import lucasImage from "figma:asset/a29fad971f47ae31f2289aa3aaa6b374b2af1a4a.png";
import litzyImage from "figma:asset/f24c354e0f91a48d21954039ccc8d86c72ad42b1.png";
import ivanImage from "figma:asset/13f00c4ba35048bb46532376f9aa2a7e2f029b97.png";
import paolaImage from "figma:asset/b8fad7d9c2e853c1d9699730791c94ca0bea0ca1.png";

interface NosotrosPageProps {
  onBack: () => void;
  onNavigateToCatalogo: () => void;
  onNavigateToContacto?: () => void;
}

export function NosotrosPage({ onBack, onNavigateToCatalogo, onNavigateToContacto }: NosotrosPageProps) {
  const values = [
    {
      icon: Heart,
      title: "Compromiso",
      description: "Dedicados a ofrecer productos de calidad y servicio excepcional a nuestros clientes.",
    },
    {
      icon: Users,
      title: "Confianza",
      description: "Construimos relaciones duraderas basadas en la transparencia y honestidad.",
    },
    {
      icon: Target,
      title: "Innovación",
      description: "Constantemente buscamos nuevas formas de mejorar y adaptarnos a las necesidades del mercado.",
    },
    {
      icon: Target,
      title: "Calidad",
      description: "Seleccionamos cuidadosamente cada producto para garantizar la mejor experiencia.",
    },
  ];

  const benefits = [
    {
      icon: Target,
      title: "Catálogo Amplio",
      description: "Más de 500 productos textiles disponibles en nuestro inventario.",
    },
    {
      icon: Target,
      title: "Precios Accesibles",
      description: "Ofrecemos las mejores tarifas del mercado sin comprometer la calidad.",
    },
    {
      icon: Users,
      title: "Confianza",
      description: "Años de experiencia respaldando la satisfacción de nuestros clientes.",
    },
    {
      icon: Target,
      title: "Innovación",
      description: "Incorporamos las últimas tendencias y materiales sostenibles.",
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
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-white mb-6">Sobre Nosotros</h1>
          <p className="text-blue-100 max-w-3xl mx-auto text-lg">
            InvenTex es tu tienda de confianza para insumos textiles, comprometida con ofrecer variedad, calidad y un servicio excepcional para impulsar tus proyectos creativos y profesionales.
          </p>
        </div>
      </section>

      {/* Misión, Visión, Objetivos */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Misión */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-slate-900 mb-4">Misión</h3>
              <p className="text-slate-600">
                Facilitar el acceso a insumos textiles de alta calidad, ofreciendo una experiencia de compra moderna, organizada y eficiente que satisfaga las necesidades de creadores, diseñadores y empresas del sector textil.
              </p>
            </div>

            {/* Visión */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-slate-900 mb-4">Visión</h3>
              <p className="text-slate-600">
                Ser la tienda virtual líder en distribución de insumos textiles en la región, reconocida por nuestra innovación, variedad de productos y compromiso con la satisfacción de nuestros clientes.
              </p>
            </div>

            {/* Objetivos */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-slate-900 mb-4">Objetivos</h3>
              <p className="text-slate-600">
                Expandir nuestro catálogo continuamente, mejorar nuestros tiempos de entrega, mantener precios competitivos y fomentar una comunidad de creadores textiles apasionados.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-slate-900 mb-4">Nuestros Valores</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Los principios que guían cada una de nuestras acciones y decisiones
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="bg-slate-50 rounded-2xl p-6 text-center hover:bg-blue-50 transition-colors">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-slate-900 mb-2">{value.title}</h3>
                  <p className="text-slate-600 text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Nuestro Equipo */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-slate-900 mb-4">Nuestro Equipo</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Conoce a las personas que hacen posible InvenTex
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Lucas - CEO */}
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
              <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                <img
                  src={lucasImage}
                  alt="Lucas Ismael Landivar Netz"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 text-center">
                <h3 className="text-slate-900 mb-2">Lucas Ismael Landivar Netz</h3>
                <p className="text-blue-600 mb-4">CEO de InvenTex</p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Líder visionario con pasión por la innovación en el sector textil. Fundador de InvenTex, dedicado a transformar la manera en que los profesionales acceden a insumos de calidad.
                </p>
              </div>
            </div>

            {/* Litzy - Directora de Ventas */}
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
              <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                <img
                  src={litzyImage}
                  alt="Litzy Choque Ocampo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 text-center">
                <h3 className="text-slate-900 mb-2">Litzy Choque Ocampo</h3>
                <p className="text-blue-600 mb-4">Directora del Área de Ventas</p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Experta en gestión comercial con años de experiencia en el sector textil. Comprometida con ofrecer la mejor atención y soluciones personalizadas a cada cliente.
                </p>
              </div>
            </div>

            {/* Ivan - Director de Informática */}
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
              <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                <img
                  src={ivanImage}
                  alt="Ivan Toshiaky Justiniano Ibañez"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 text-center">
                <h3 className="text-slate-900 mb-2">Ivan Toshiaky Justiniano Ibañez</h3>
                <p className="text-blue-600 mb-4">Director del Área de Informática</p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Especialista en tecnología y sistemas, encargado de la infraestructura digital de InvenTex. Lidera la innovación tecnológica para optimizar procesos y mejorar la experiencia del cliente.
                </p>
              </div>
            </div>

            {/* Paola - Directora de Marketing */}
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
              <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                <img
                  src={paolaImage}
                  alt="Paola Arauz Vallejos"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 text-center">
                <h3 className="text-slate-900 mb-2">Paola Arauz Vallejos</h3>
                <p className="text-blue-600 mb-4">Directora del Área de Marketing y Publicidad</p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Experta en estrategias de marketing digital y branding. Responsable de posicionar a InvenTex como referente del sector textil a través de campañas creativas y efectivas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-12 text-white shadow-xl">
            <h2 className="text-white mb-6">¿Listo para comenzar tu proyecto?</h2>
            <p className="text-blue-100 mb-8 text-lg">
              Explora nuestro catálogo y descubre todos los insumos que tenemos para ti
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl px-8 py-6" onClick={onNavigateToCatalogo}>
                Ver Catálogo
              </Button>
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white/10 rounded-xl px-8 py-6" onClick={onNavigateToContacto}>
                Contáctanos
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}