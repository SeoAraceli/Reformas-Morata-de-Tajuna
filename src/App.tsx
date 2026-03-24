import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Hammer, 
  PaintRoller, 
  Ruler, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  MessageCircle,
  Star,
  ChevronDown,
  Send,
  Menu,
  X
} from 'lucide-react';

export default function App() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    const object = Object.fromEntries(formData);
    object.access_key = '2ea846be-9eb7-46f7-884e-430c4d1a0347';
    object.subject = 'Nuevo contacto desde Landing Page - Reformas Morata de Tajuña';
    object.from_name = 'Web Reformas Morata de Tajuña';
    const json = JSON.stringify(object);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: json
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setFormStatus('success');
        (e.target as HTMLFormElement).reset();
        // Ocultar el mensaje de éxito después de 5 segundos
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-amber-200 selection:text-amber-900">
      {/* Header / Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-amber-600 text-white rounded-lg flex items-center justify-center group-hover:bg-amber-700 transition-colors">
              <Hammer className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl text-slate-900 hidden sm:block">Reformas Morata</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <a href="#servicios" className="hover:text-amber-600 transition-colors">Servicios</a>
            <a href="#proyectos" className="hover:text-amber-600 transition-colors">Proyectos</a>
            <a href="#opiniones" className="hover:text-amber-600 transition-colors">Opiniones</a>
            <a href="#contacto" className="hover:text-amber-600 transition-colors">Contacto</a>
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a href="#contacto" className="hidden sm:flex bg-amber-600 hover:bg-amber-500 text-white px-6 py-2.5 rounded-lg font-bold transition-all duration-300 items-center gap-2 shadow-[0_0_15px_rgba(217,119,6,0.3)] hover:shadow-[0_0_25px_rgba(217,119,6,0.5)] hover:-translate-y-0.5">
              Presupuesto Gratis
            </a>
            <button 
              className="md:hidden text-slate-900 p-2" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menú principal"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 p-4 flex flex-col gap-2 shadow-xl absolute w-full max-h-[calc(100vh-80px)] overflow-y-auto">
            <a href="#servicios" className="font-medium text-slate-700 p-3 hover:bg-slate-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>Servicios</a>
            <a href="#proyectos" className="font-medium text-slate-700 p-3 hover:bg-slate-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>Proyectos</a>
            <a href="#opiniones" className="font-medium text-slate-700 p-3 hover:bg-slate-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>Opiniones</a>
            <a href="#contacto" className="font-medium text-slate-700 p-3 hover:bg-slate-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>Contacto</a>
            <a href="#contacto" className="bg-amber-600 hover:bg-amber-700 text-white text-center px-4 py-4 rounded-xl font-bold mt-2 shadow-md" onClick={() => setIsMenuOpen(false)}>
              Solicitar Presupuesto Gratis
            </a>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center pt-24 pb-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://www.6mejores.com/wp-content/uploads/2026/03/empresa-de-reformas-home-page.jpg" 
              alt="Reforma integral de cocina y salón moderno" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-transparent"></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 font-medium text-sm mb-6 backdrop-blur-sm">
                <Star className="w-4 h-4 fill-current" /> Empresa líder en reformas
              </div>
              <h1 className="text-white font-bold text-5xl md:text-7xl hover:text-slate-200 transition-colors mb-6 leading-tight tracking-tight">
                Empresa de Reformas en Morata de Tajuña
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
                Transformamos tu vivienda o local comercial con la mejor relación calidad-precio. Somos tu <strong className="font-semibold text-white">empresa de reformas integrales en Morata de Tajuña</strong> de confianza. Solicita tu presupuesto gratis y sin compromiso.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contacto" className="w-full sm:w-auto bg-amber-600 hover:bg-amber-500 text-white font-semibold py-4 px-8 rounded-lg shadow-[0_0_20px_rgba(217,119,6,0.4)] hover:shadow-[0_0_30px_rgba(217,119,6,0.6)] transition-all duration-300 text-lg flex items-center justify-center gap-2">
                  Solicitar Presupuesto Gratuito <Hammer className="w-5 h-5" />
                </a>
                <a href="tel:+34640839282" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md font-semibold py-4 px-8 rounded-lg transition-all duration-300 text-lg flex items-center justify-center gap-2">
                  Asesoramiento Inmediato <Phone className="w-5 h-5" />
                </a>
              </div>
              
              <div className="mt-12 grid grid-cols-3 gap-2 sm:gap-6 border-t border-white/10 pt-8 max-w-2xl">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-white mb-1">20+</p>
                  <p className="text-xs sm:text-sm text-slate-400">Años experiencia</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-white mb-1">100%</p>
                  <p className="text-xs sm:text-sm text-slate-400">Calidad garantizada</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-white mb-1 flex items-center gap-1">5 <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" /></p>
                  <p className="text-xs sm:text-sm text-slate-400">Valoración clientes</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                ¿Por qué elegir nuestra empresa de reformas en Morata de Tajuña?
              </h2>
              <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Con más de <strong className="text-slate-900 font-semibold">20 años de experiencia</strong> en el sector, nos hemos consolidado como la empresa de referencia para cualquier tipo de obra, rehabilitación o renovación en el sureste de Madrid. Entendemos que tu hogar o negocio es tu espacio más valioso, por eso tratamos cada proyecto con el máximo respeto y dedicación.
                </p>
                <p>
                  Nuestro equipo de albañiles y profesionales altamente cualificados se encarga de todo el proceso, desde el diseño inicial hasta los últimos acabados. Ofrecemos un servicio integral de reformas donde la <strong className="text-slate-900 font-semibold">calidad de los materiales</strong> y la puntualidad están <strong className="text-slate-900 font-semibold">garantizadas</strong> por contrato.
                </p>
                <ul className="space-y-4 mt-8">
                  {[
                    'Materiales de primera calidad garantizados',
                    'Cumplimiento estricto de plazos de entrega',
                    'Presupuesto cerrado sin sorpresas de última hora',
                    'Asesoramiento personalizado en cada fase'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                      <span className="text-slate-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <img 
                  src="https://www.6mejores.com/wp-content/uploads/2026/02/reformas-integrales-garantia-de-por-vida.jpg" 
                  alt="Equipo profesional de reformas" 
                  className="rounded-2xl shadow-2xl w-full h-auto aspect-[4/3] object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="600"
                />
                <div className="absolute -bottom-4 -left-2 sm:-bottom-6 sm:-left-6 bg-amber-500 text-white p-4 sm:p-6 rounded-xl shadow-xl">
                  <p className="text-3xl sm:text-4xl font-bold mb-1">20+</p>
                  <p className="text-xs sm:text-sm font-medium uppercase tracking-wider">Años de<br/>Experiencia</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicios" className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Nuestros Servicios de Reformas y Construcción
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Soluciones integrales para transformar cualquier espacio en Morata de Tajuña con la máxima profesionalidad y atención al detalle.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: PaintRoller, title: 'Reformas Integrales', desc: 'Renovación completa de viviendas y locales comerciales llave en mano.', img: 'https://www.6mejores.com/wp-content/uploads/2026/02/empresa-de-reformas-reformas-integrales.jpg' },
                { icon: Hammer, title: 'Baños y Cocinas', desc: 'Actualización de espacios clave con diseños modernos y funcionales.', img: 'https://www.6mejores.com/wp-content/uploads/2026/02/reforma-cocina.jpg' },
                { icon: Ruler, title: 'Locales Comerciales', desc: 'Adaptación y reforma de negocios para atraer más clientes.', img: 'https://www.6mejores.com/wp-content/uploads/2026/02/reforma-integrales-locales-comerciales.jpg' },
                { icon: ShieldCheck, title: 'Albañilería General', desc: 'Trabajos de albañilería con acabados perfectos y duraderos.', img: 'https://www.6mejores.com/wp-content/uploads/2026/02/empresa-de-reformas-albalineria.jpg' },
                { icon: Clock, title: 'Rehabilitación de Fachadas', desc: 'Restauración de fachadas y edificios antiguos con técnicas modernas.', img: 'https://www.6mejores.com/wp-content/uploads/2026/02/rehabilacion-fachadas-empresa-de-reformas.jpg' },
                { icon: CheckCircle2, title: 'Carpintería y Suelos', desc: 'Instalación de tarimas, parquets y carpintería a medida.', img: 'https://www.6mejores.com/wp-content/uploads/2026/02/reformas-carpinteria-y-suelos.jpg' }
              ].map((service, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group overflow-hidden flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      referrerPolicy="no-referrer" 
                      loading="lazy"
                      decoding="async"
                      width="400"
                      height="300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-80"></div>
                    <div className="absolute bottom-4 left-4 w-12 h-12 bg-amber-500 text-white rounded-xl flex items-center justify-center shadow-lg">
                      <service.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                    <p className="text-slate-600 leading-relaxed flex-1">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Proyectos Realizados (Antes y Después) */}
        <section id="proyectos" className="py-24 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Nuestros Proyectos: Antes y Después
              </h2>
              <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full mb-6"></div>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Una imagen vale más que mil palabras. Descubre la calidad de nuestros acabados y cómo transformamos por completo los espacios con nuestras <strong className="font-semibold text-slate-900">reformas integrales en Morata de Tajuña</strong>.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              {/* Proyecto 1 */}
              <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 bg-white">
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img 
                    src="https://www.6mejores.com/wp-content/uploads/2026/02/reforma-cocina-antes-y-despues.jpg" 
                    alt="Reforma de cocina antes y después en Morata de Tajuña" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-700 font-medium text-xs mb-4">
                    <PaintRoller className="w-3 h-3" /> Cocinas
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">Reforma Integral de Cocina</h3>
                  <p className="text-slate-600 leading-relaxed">Modernización completa con optimización de espacios, nueva iluminación, mobiliario a medida y materiales de alta durabilidad.</p>
                </div>
              </div>

              {/* Proyecto 2 */}
              <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 bg-white">
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img 
                    src="https://www.6mejores.com/wp-content/uploads/2026/02/reforma-salon-antes-y-despues-2.jpg" 
                    alt="Reforma de salón antes y después en Morata de Tajuña" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-700 font-medium text-xs mb-4">
                    <Hammer className="w-3 h-3" /> Salones
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">Transformación de Salón</h3>
                  <p className="text-slate-600 leading-relaxed">Apertura de espacios para mayor luminosidad, alisado de paredes, instalación de suelo laminado y diseño minimalista y acogedor.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner Section */}
        <section className="py-20 bg-amber-600 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              ¿Listo para dar el paso y transformar tu hogar?
            </h2>
            <p className="text-xl text-amber-100 mb-10 max-w-2xl mx-auto">
              No dejes tu proyecto en manos equivocadas. Cuéntanos tu idea y te prepararemos un <strong className="text-white">presupuesto detallado, 100% gratuito y sin ningún compromiso</strong>.
            </p>
            <a href="#contacto" className="inline-flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 sm:py-5 sm:px-10 rounded-xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300 text-lg sm:text-xl w-full sm:w-auto">
              Quiero mi Presupuesto Gratis Ahora <Send className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
            <p className="mt-6 text-amber-200 text-sm flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Respuesta en menos de 24 horas
            </p>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="opiniones" className="py-24 bg-slate-900 text-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Lo que dicen nuestros clientes
              </h2>
              <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: 'Carlos Martínez', text: 'Contratamos a Reformas Morata de Tajuña para la reforma integral de nuestra casa y el resultado fue espectacular. Cumplieron plazos y el presupuesto al céntimo.' },
                { name: 'Laura Gómez', text: 'Grandes profesionales. Me reformaron el baño en tiempo récord y con unos acabados de primera calidad. Totalmente recomendables.' },
                { name: 'Antonio Ruiz', text: 'Buscaba una empresa seria para renovar mi local comercial y acerté de pleno. Su experiencia se nota en cada detalle. Muy satisfecho con el trabajo.' }
              ].map((review, i) => (
                <div key={i} className="bg-slate-800 p-8 rounded-2xl relative">
                  <div className="flex text-amber-400 mb-4">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-slate-300 mb-6 italic">"{review.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-xl font-bold text-slate-400">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{review.name}</p>
                      <p className="text-sm text-slate-400">Cliente Verificado</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Local SEO Section */}
        <section className="py-24 bg-slate-50 overflow-hidden">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 font-medium text-sm mb-6">
                  <MapPin className="w-4 h-4" /> Cobertura Total
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                  Tu empresa de reformas cerca de ti en Morata de Tajuña
                </h2>
                <div className="w-20 h-1 bg-amber-500 mb-8 rounded-full"></div>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Como especialistas locales, ofrecemos una cobertura total en todo el municipio y el sureste de Madrid. Nuestro equipo de albañiles se desplaza rápidamente para evaluar tu proyecto de <strong className="font-semibold text-slate-900">reformas en Morata de Tajuña</strong> sin compromiso, garantizando cercanía y disponibilidad inmediata.
                </p>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Realizamos obras, rehabilitaciones y reformas integrales en todas las zonas, urbanizaciones y áreas residenciales:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                  {[
                    'Centro Urbano',
                    'Casco Antiguo',
                    'Barrio de la Estación',
                    'Urbanización El Bosque',
                    'Isla de Taray',
                    'Las Veguillas',
                    'Valhondo',
                    'Polígono Industrial'
                  ].map((barrio, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-700 font-medium group">
                      <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center border border-slate-200 group-hover:border-amber-300 group-hover:bg-amber-50 transition-colors">
                        <MapPin className="w-4 h-4 text-amber-500" />
                      </div>
                      <span>{barrio}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="lg:w-1/2 relative w-full mt-10 lg:mt-0">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                  <img 
                    src="https://www.6mejores.com/wp-content/uploads/2026/02/empresa-reformas-integrales-.jpg" 
                    alt="Reformas en barrios de Morata de Tajuña" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="600"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="font-bold text-2xl mb-1">Servicio Local</p>
                    <p className="text-slate-200 font-medium">Respuesta rápida en tu zona</p>
                  </div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 left-2 sm:-bottom-8 sm:-left-4 md:-left-8 bg-white p-4 sm:p-6 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 sm:gap-4 z-10 hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 sm:w-7 sm:h-7" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-base sm:text-lg">Desplazamiento</p>
                    <p className="text-amber-600 font-semibold text-sm sm:text-base">100% Gratuito</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Preguntas Frecuentes sobre Reformas en Morata de Tajuña
              </h2>
              <p className="text-lg text-slate-600">Resolvemos tus dudas sobre nuestros servicios de reformas integrales y albañilería.</p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: '¿Ofrecen presupuesto de reforma sin compromiso?',
                  a: 'Sí, en nuestra empresa de Reformas en Morata de Tajuña ofrecemos presupuestos totalmente gratuitos y sin ningún tipo de compromiso. Visitamos tu vivienda o local, evaluamos tus necesidades y te entregamos una propuesta detallada con precios cerrados.'
                },
                {
                  q: '¿Cuánto tiempo suele tardar una reforma integral en Morata de Tajuña?',
                  a: 'El tiempo varía según la magnitud del proyecto, pero una reforma integral estándar de un piso o casa suele durar entre 6 y 8 semanas. Nos comprometemos por contrato a cumplir los plazos de obra acordados.'
                },
                {
                  q: '¿Tengo que gestionar yo las licencias de obra en el Ayuntamiento?',
                  a: 'No te preocupes por el papeleo. Nuestro equipo se encarga de gestionar todas las licencias y permisos de obra necesarios con el Ayuntamiento de Morata de Tajuña para que la reforma cumpla con toda la normativa urbanística vigente.'
                },
                {
                  q: '¿Qué garantía ofrecen en sus trabajos?',
                  a: 'Ofrecemos una garantía por escrito en todos nuestros trabajos y materiales. Nuestra calidad garantizada te asegura tranquilidad total una vez finalizada la obra.'
                },
                {
                  q: '¿Trabajan solo en viviendas o también en locales comerciales?',
                  a: 'Realizamos proyectos tanto residenciales como comerciales. Tenemos amplia experiencia adaptando locales para nuevos negocios, oficinas y restaurantes, optimizando el espacio y la funcionalidad.'
                }
              ].map((faq, i) => (
                <details key={i} className="group bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                  <summary className="flex justify-between items-center font-semibold cursor-pointer list-none p-6 text-slate-800 hover:text-amber-600 transition-colors">
                    <span className="text-lg pr-4">{faq.q}</span>
                    <span className="transition group-open:rotate-180">
                      <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-amber-600" />
                    </span>
                  </summary>
                  <div className="text-slate-600 p-6 pt-0 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
              {/* Form */}
              <div className="p-6 sm:p-8 md:p-12 lg:w-1/2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium text-xs mb-4">
                  <CheckCircle2 className="w-4 h-4" /> Presupuesto 100% Gratuito
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Da el primer paso hacia tu reforma ideal</h2>
                <p className="text-slate-600 mb-8 leading-relaxed">Rellena este breve formulario y uno de nuestros expertos en <strong className="font-semibold text-slate-800">Reformas Morata de Tajuña</strong> te contactará en menos de 24 horas con una valoración gratuita.</p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Nombre completo</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all bg-slate-50 focus:bg-white"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Teléfono</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all bg-slate-50 focus:bg-white"
                      placeholder="Tu número de teléfono"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">¿En qué podemos ayudarte?</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={4} 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all bg-slate-50 focus:bg-white resize-none"
                      placeholder="Cuéntanos brevemente sobre tu proyecto..."
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 text-lg"
                  >
                    {formStatus === 'submitting' ? 'Procesando solicitud...' : 'Solicitar Presupuesto Sin Compromiso'} 
                    <Send className="w-5 h-5" />
                  </button>

                  {formStatus === 'success' && (
                    <div className="p-4 bg-green-50 text-green-700 rounded-lg border border-green-200 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" /> Mensaje enviado correctamente. Te llamaremos pronto.
                    </div>
                  )}
                  {formStatus === 'error' && (
                    <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
                      Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo o llámanos.
                    </div>
                  )}
                </form>
              </div>
              
              {/* Map & Info */}
              <div className="lg:w-1/2 bg-slate-100 relative min-h-[400px]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24355.77252210088!2d-3.4688195499999997!3d40.22851895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd423c1b82141c21%3A0x40340f3be4d3390!2s28530%20Morata%20de%20Taju%C3%B1a%2C%20Madrid!5e0!3m2!1ses!2ses!4v1710000000000!5m2!1ses!2ses" 
                  className="absolute inset-0 w-full h-full border-0" 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa de Morata de Tajuña"
                ></iframe>
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 bg-white/95 backdrop-blur p-4 sm:p-6 rounded-xl shadow-lg">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center gap-3 sm:gap-4 text-slate-700">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium">Llámanos directamente</p>
                        <a href="tel:+34640839282" className="text-base sm:text-lg font-bold text-slate-900 hover:text-amber-600 transition-colors">640 839 282</a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4 text-slate-700">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-slate-500 font-medium">Nuestra ubicación</p>
                        <p className="text-sm sm:text-base font-semibold text-slate-900">C. del Carmen, 28530 Morata de Tajuña, Madrid</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEO Conclusion */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Empresa Líder en Reformas Morata de Tajuña y Alrededores</h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Confía en verdaderos profesionales del sector de la construcción. Si estás pensando en renovar tu espacio, en <strong className="font-semibold text-slate-900">Reformas Morata de Tajuña</strong> te garantizamos resultados excepcionales, materiales de primera calidad y un trato cercano y personalizado.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Ya sea que necesites una reforma integral de tu vivienda, renovar tu cocina o baño, o acondicionar un local comercial, nuestro equipo de albañiles, fontaneros y electricistas está listo para ayudarte. Contáctanos hoy mismo y haz realidad el proyecto que tienes en mente con la mejor empresa de reformas del sureste de Madrid.
            </p>
          </div>
        </section>

        {/* Otras Delegaciones (Linkbuilding) */}
        <div className="flex flex-wrap gap-4 text-xs text-gray-400 justify-center mt-10 mb-8 px-4">
          <a href="https://reformasusera.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Usera</a>
          <a href="https://reformasvaldemoro.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Valdemoro</a>
          <a href="https://reformasbarajas.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Barajas</a>
          <a href="https://reformastorrejondeardoz.com.es/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Torrejón de Ardoz</a>
          <a href="https://reformasalcaladehenares.com.es/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Alcalá de Henares</a>
          <a href="https://reformasvallecas.reformas.org.es/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Vallecas</a>
          <a href="https://reformascoslada.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Coslada</a>
          <a href="https://reformasaranjuez.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Aranjuez</a>
          <a href="https://reformaspinto.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Pinto</a>
          <a href="https://reformasarroyomolinos.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Arroyomolinos</a>
          <a href="https://reformassevillalanueva.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Sevilla la Nueva</a>
          <a href="https://reformasnavalcarnero.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Navalcarnero</a>
          <a href="https://reformasciempozuelos.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Ciempozuelos</a>
          <a href="https://reformashumanes.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Humanes</a>
          <a href="https://reformassanmartindelavega.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas San Martín de la Vega</a>
          <a href="https://reformasgrinon.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Griñón</a>
          <a href="https://reformaselalamo.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas El Álamo</a>
          <a href="https://reformasmadrid.nom.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Madrid</a>
          <a href="https://reformastorrejondelacalzada.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Torrejón de la Calzada</a>
          <a href="https://reformas-san-martin.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas San Martín</a>
          <a href="https://reformasguadalajara.com.es" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors">Reformas Guadalajara</a>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-white font-bold text-xl mb-2">Reformas Morata de Tajuña</p>
            <p>© 2026 Reformas Morata de Tajuña. Todos los derechos reservados.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>640 839 282</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>C. del Carmen, 28530 Morata de Tajuña, Madrid</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/34640839282" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 z-50 flex items-center justify-center group"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 bg-white text-slate-800 px-4 py-2 rounded-xl font-bold text-sm shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-slate-100">
          ¡Pide tu presupuesto por WhatsApp!
        </span>
      </a>
    </div>
  );
}
