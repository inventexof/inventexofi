import { Button } from "./ui/button";
import { ArrowLeft, Facebook, Instagram, Send, Phone, Mail, MessageCircle } from "lucide-react";

interface ContactPageProps {
  onBack: () => void;
}

export function ContactPage({ onBack }: ContactPageProps) {
  const contactMethods = [
    {
      icon: Facebook,
      name: "Facebook",
      description: "Síguenos en Facebook",
      link: "https://www.facebook.com/share/1DxaqXf7vW/",
      color: "from-blue-600 to-blue-700",
      handle: "InvenTex",
    },
    {
      icon: Instagram,
      name: "Instagram",
      description: "Síguenos en Instagram",
      link: "https://www.instagram.com/inventex_of?igsh=MnE0NXJ6eGQ2NTZh",
      color: "from-pink-600 to-purple-600",
      handle: "@inventex_of",
    },
    {
      icon: MessageCircle,
      name: "WhatsApp",
      description: "Chatea con nosotros",
      link: "https://wa.me/59163490692?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20m%C3%A1s%20informaci%C3%B3n%20sobre%20los%20productos%20de%20InvenTex%20%F0%9F%A7%B5.",
      color: "from-green-600 to-green-700",
      handle: "+591 63490692",
    },
    {
      icon: Send,
      name: "Telegram Bot",
      description: "Usa nuestro asistente virtual",
      link: "https://t.me/TextiAI_bot",
      color: "from-blue-500 to-blue-600",
      handle: "@TextiAI_bot",
    },
    {
      icon: Phone,
      name: "Teléfono",
      description: "Llámanos directamente",
      link: "tel:+59163490692",
      color: "from-slate-600 to-slate-700",
      handle: "+591 63490692",
    },
    {
      icon: Mail,
      name: "Correo Electrónico",
      description: "Envíanos un email",
      link: "mailto:inventexoficial@gmail.com",
      color: "from-red-600 to-red-700",
      handle: "inventexoficial@gmail.com",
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
            Volver
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-white mb-6">Contáctanos</h1>
          <p className="text-blue-100 max-w-3xl mx-auto text-lg">
            Estamos aquí para ayudarte. Elige tu canal de comunicación preferido y nos pondremos en contacto contigo lo antes posible.
          </p>
        </div>
      </section>

      {/* Contact Methods Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <a
                  key={index}
                  href={method.link}
                  target={method.link.startsWith('http') ? '_blank' : '_self'}
                  rel={method.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="group"
                >
                  <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 h-full border border-slate-100 hover:border-transparent">
                    <div className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-slate-900 mb-2">{method.name}</h3>
                    <p className="text-slate-600 text-sm mb-4">{method.description}</p>
                    <p className="text-blue-600 group-hover:text-blue-700 transition-colors">
                      {method.handle}
                    </p>
                    <div className="mt-6">
                      <Button className={`w-full bg-gradient-to-r ${method.color} text-white rounded-xl group-hover:shadow-lg transition-all`}>
                        Contactar
                      </Button>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-3xl p-12 text-center">
            <h2 className="text-slate-900 mb-6">Horario de Atención</h2>
            <div className="space-y-3 text-slate-700 max-w-md mx-auto">
              <p className="flex items-center justify-between">
                <span>Lunes a Viernes:</span>
                <span>9:00 AM - 6:00 PM</span>
              </p>
              <p className="flex items-center justify-between">
                <span>Sábados:</span>
                <span>9:00 AM - 1:00 PM</span>
              </p>
              <p className="flex items-center justify-between">
                <span>Domingos:</span>
                <span>Cerrado</span>
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-200">
              <p className="text-slate-600">
                ¿Tienes alguna pregunta? No dudes en contactarnos por cualquiera de nuestros canales. Nuestro equipo estará encantado de ayudarte.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map or Location Section (Optional) */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-slate-900 mb-4">Ubicación</h2>
          <p className="text-slate-600 mb-8">
            Operamos de forma digital, ofreciendo envíos a todo el país
          </p>
          <div className="bg-blue-100 rounded-2xl p-12 text-blue-900">
            <p className="text-lg">📦 Envíos a toda Bolivia</p>
            <p className="text-sm mt-2 text-blue-700">Tiempos de entrega: 2-5 días hábiles según la ciudad</p>
          </div>
        </div>
      </section>
    </div>
  );
}
