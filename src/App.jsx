import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Factory,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  PackageCheck,
  Phone,
  Ruler,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import { company } from "./data/company";
import { products } from "./data/products";
import { createWhatsAppUrl } from "./utils/whatsapp";
import akoValvesImage from "./assets/img-valvulas-ako.png";
import akoVideo1 from "./assets/video-1-ako.mp4";
import akoVideo2 from "./assets/video-2-ako.mp4";
import akoVideo3 from "./assets/video-3-ako.mp4";
import akoVideo4 from "./assets/video-4-ako.mp4";

const productTypes = products.map((product) => product.name);

const openWhatsApp = (message) => {
  const whatsappUrl = createWhatsAppUrl(company.whatsapp, message);
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
};

const quoteProduct = (productName) => {
  openWhatsApp(
    `Hola, necesito informacion y una cotizacion para el producto: ${productName}.`,
  );
};

const trustSignals = [
  {
    value: "AKO",
    label: "Distribuidor oficial en Chile",
  },
  {
    value: "3",
    label: "Lineas fuertes: pinch, guillotina y mariposa",
  },
  {
    value: "CL",
    label: "Soporte tecnico para plantas industriales",
  },
];

const capabilities = [
  {
    icon: Ruler,
    title: "Seleccion de valvula",
    copy: "Apoyo para definir tipo de valvula segun fluido, concentracion, presion, temperatura y servicio.",
  },
  {
    icon: Settings2,
    title: "Configuracion y accionamiento",
    copy: "Revision de cuerpo, elastomero, compuerta, disco, actuador manual, neumatico o electrico.",
  },
  {
    icon: PackageCheck,
    title: "Cotizacion tecnica",
    copy: "Levantamiento de medidas, aplicacion y condiciones de operacion para responder a compras e ingenieria.",
  },
];

const industries = [
  "Mineria",
  "Alimentos y bebidas",
  "Celulosa y papel",
  "Tratamiento de aguas",
  "Energia",
  "Quimica y procesos",
];

const materials = [
  "Pinch valves",
  "Guillotina",
  "Mariposa",
  "Cuerpo wafer",
  "Cuerpo lug",
  "Mangas elastomericas",
  "Actuador neumatico",
  "Actuador electrico",
];

const partnerBrands = [
  { name: "AKO", logo: "/brands/ako.png" },
  { name: "GEFA", logo: "/brands/gefa.svg" },
  { name: "KIESELMANN", logo: "/brands/kieselmann.png" },
  { name: "HANDTMANN", logo: "/brands/handtmann.png" },
  { name: "BS Vertriebsbüro", logo: "/brands/bs.png" },
  { name: "SCHLEY", logo: "/brands/schley.png" },
  { name: "MIYAWAKI", logo: "/brands/miyawaki.png" },
  { name: "CSA", logo: "/brands/csa.png" },
];

const akoVideos = [
  {
    title: "AKO Mecanica",
    copy: "Vista tecnica de valvulas AKO Pinch Valves para procesos industriales.",
    src: `${akoVideo1}#t=0.1`,
  },
  {
    title: "AKO De Accionamiento Neumatico",
    copy: "Demostracion de funcionamiento y configuraciones para control de flujo.",
    src: `${akoVideo2}#t=0.1`,
  },
  {
    title: "AKO De Accionamiento Neumatico",
    copy: "Referencia visual para seleccion y cotizacion de valvulas tipo pinch.",
    src: `${akoVideo3}#t=0.1`,
  },
  {
    title: "AKO VMC",
    copy: "Valvulas pinch AKO serie VMC en operacion.",
    src: `${akoVideo4}#t=0.1`,
  },
];

const SectionHeading = ({ eyebrow, title, children }) => (
  <div className="relative mx-auto max-w-3xl text-center">
    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-700">
      {eyebrow}
    </p>
    <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">
      {title}
    </h2>
    {children ? (
      <p className="mt-4 text-base leading-7 text-slate-600">{children}</p>
    ) : null}
  </div>
);

function Header() {
  const heroMessage =
    "Hola, necesito orientacion y una cotizacion para valvulas industriales.";

  return (
    <header className="solid-header fixed inset-x-0 top-0 z-50 text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex min-w-0 items-center gap-2">
          <img
            src="/logo-fyr-icon.svg"
            alt="Logo FYR Industrial"
            className="h-14 w-auto shrink-0"
          />
          <span className="block truncate text-[11px] font-extrabold uppercase leading-none tracking-[0.2em] text-orange-500">
            Industrial
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
          <a href="#inicio" className="transition hover:text-orange-400">
            Inicio
          </a>
          <a href="#ako" className="transition hover:text-orange-400">
            Marcas
          </a>
          <a href="#servicios" className="transition hover:text-orange-400">
            Capacidades
          </a>
          <a href="#contacto" className="transition hover:text-orange-400">
            Contacto
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`mailto:${company.email}`}
            className="grid size-10 place-items-center border border-white/15 text-slate-200 transition hover:border-orange-400 hover:text-orange-400"
            aria-label={`Enviar correo a ${company.email}`}
          >
            <Mail size={18} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => openWhatsApp(heroMessage)}
            className="primary-button inline-flex min-h-10 items-center gap-2 px-4 text-sm font-semibold text-white transition"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Cotizar ahora
          </button>
        </div>

        <a
          href="#contacto"
          className="grid size-10 place-items-center border border-white/15 text-slate-100 md:hidden"
          aria-label="Abrir contacto"
        >
          <Menu size={20} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const heroMessage =
    "Hola, necesito una cotizacion tecnica para valvulas pinch, guillotina o mariposa.";

  return (
    <section
      id="inicio"
      className="hero-space relative isolate min-h-svh overflow-hidden bg-slate-950 pt-16 text-white"
    >
      <img
        src="/valves-hero.png"
        alt="Valvulas industriales pinch, guillotina y mariposa en taller de proceso"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,6,23,0.96)_0%,rgba(2,6,23,0.78)_42%,rgba(2,6,23,0.2)_72%,rgba(2,6,23,0.1)_100%)]" />
      <div className="spatial-grid absolute inset-0 -z-10 opacity-40" />
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-center px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-5xl">
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
            Expertos en control, sellado de fluidos y{" "}
            <span className="text-orange-500">manejo de solidos a granel.</span>
          </h1>
          {/* <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
            Seleccionamos y cotizamos valvulas industriales para control,
            aislacion y regulacion de flujo en plantas de proceso, mineria,
            agua, energia y servicios severos.
          </p> */}
          {/* <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openWhatsApp(heroMessage)}
              className="primary-button inline-flex min-h-12 items-center justify-center gap-2 px-6 text-base font-semibold text-white transition"
            >
              <MessageCircle size={20} aria-hidden="true" />
              Cotizar valvulas
            </button>
            <a
              href="#productos"
              className="solid-button inline-flex min-h-12 items-center justify-center gap-2 px-6 text-base font-semibold text-white transition"
            >
              Ver valvulas
              <ArrowRight size={19} aria-hidden="true" />
            </a>
          </div> */}
          {/* <dl className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {trustSignals.map((signal) => (
              <div key={signal.label} className="solid-stat px-4 py-3">
                <dt className="text-2xl font-semibold">{signal.value}</dt>
                <dd className="mt-1 text-sm leading-5 text-slate-300">
                  {signal.label}
                </dd>
              </div>
            ))}
          </dl> */}
          <div className="partner-strip mt-24 max-w-5xl p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-200">
              Marcas con las que trabajamos
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {partnerBrands.map((brand) => (
                <span
                  key={brand.name}
                  className={`partner-mark px-2 py-1.5 ${brand.logo ? "partner-mark--logo" : ""}`}
                >
                  {brand.logo ? (
                    <img src={brand.logo} alt={`Logo ${brand.name}`} />
                  ) : (
                    brand.name
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section
      id="productos"
      className="spatial-surface px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Valvulas principales"
        title="Tres familias de valvulas como foco principal"
      >
        Pinch, guillotina y mariposa son el centro de la oferta. Cada boton
        prepara una consulta directa por WhatsApp con el producto seleccionado.
      </SectionHeading>

      <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product, index) => (
          <article
            key={product.name}
            className="premium-card group flex min-h-[23rem] flex-col justify-between p-6 transition"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="index-mark grid size-12 place-items-center text-orange-400">
                  {index + 1}
                </span>
                <span className="solid-chip-light px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-orange-700">
                  {product.category}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-semibold text-slate-950">
                {product.name}
              </h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                {product.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="technical-chip px-2.5 py-1 text-xs font-medium text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => quoteProduct(product.name)}
              className="secondary-button mt-8 inline-flex min-h-11 items-center justify-center gap-2 px-4 text-sm font-semibold text-white transition"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Cotizar valvula
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

const brandSlides = [
  {
    logo: "/brands/ako.png",
    name: "AKO",
    badge: "Distribuidor oficial en Chile",
    title: "Valvulas AKO Pinch Valves para procesos industriales exigentes",
    desc: "Somos distribuidor oficial en Chile de valvulas AKO Pinch Valves, una solucion robusta para manejo de fluidos, pulpas, solidos en suspension y aplicaciones donde se requiere cierre confiable.",
    media: akoValvesImage,
    points: [
      "Control de flujo en servicios abrasivos",
      "Cierre elastomerico para procesos complejos",
      "Apoyo tecnico para seleccion y cotizacion",
      "Contacto directo por WhatsApp",
    ],
    video: { type: "local", src: `${akoVideo4}#t=0.1` },
    videoTitle: "AKO VMC",
    videoCopy: "Valvulas pinch AKO serie VMC en operacion.",
  },
  {
    logo: "/brands/gefa.svg",
    name: "GEFA",
    badge: "Marca representada",
    title: "GEFA Processtechnik: valvulas mariposa, bola y guillotina",
    desc: "Soluciones de primera linea en tecnologia de valvulas y filtracion para quimica, alimentos, tratamiento de aguas y energia.",
    points: [
      "Valvulas mariposa y de bola",
      "Valvulas guillotina",
      "Tecnologia de filtracion",
      "Automatizacion de valvulas",
    ],
    video: { type: "youtube", id: "Tnj6zUwFnU0" },
    videoTitle: "GEFA Processtechnik",
    videoCopy: "Presentacion oficial de GEFA Processtechnik en SOLIDS Dortmund.",
  },
  {
    logo: "/brands/kieselmann.png",
    name: "KIESELMANN",
    badge: "Marca representada",
    title: "Kieselmann: tecnologia higienica para procesos sanitarios",
    desc: "Valvulas, conexiones e ingenieria de plantas con diseno higienico y aseptico para alimentos, bebidas y farmacia.",
    points: [
      "Valvulas de asiento y mariposa",
      "Diseno higienico y aseptico",
      "Conexiones sanitarias",
      "Componentes para CIP/SIP",
    ],
    video: { type: "youtube", id: "aN0gCDOWQmw" },
    videoTitle: "KIESELMANN Imagefilm",
    videoCopy: "Video corporativo oficial de KIESELMANN GmbH.",
  },
  {
    logo: "/brands/handtmann.png",
    name: "HANDTMANN",
    badge: "Marca representada",
    title: "Handtmann Armaturenfabrik: valvulas para alimentos y bebidas",
    desc: "Griferia y valvulas de acero inoxidable para cerveceria, lacteos y procesos sanitarios, con la calidad del grupo Handtmann.",
    points: [
      "Valvulas sanitarias",
      "Componentes para cerveceria",
      "Acero inoxidable de alta calidad",
      "Tradicion alemana desde 1873",
    ],
    video: { type: "youtube", id: "rijOQD8T-zQ" },
    videoTitle: "Handtmann Armaturenfabrik Imagefilm",
    videoCopy: "Video corporativo oficial de Handtmann Armaturenfabrik.",
  },
  {
    logo: "/brands/bs.png",
    name: "BS Silokomponenten",
    badge: "Marca representada",
    title: "BS Silokomponenten: manejo de solidos a granel",
    desc: "Componentes para silos, descarga y transporte de solidos a granel: aireadores, valvulas de seguridad y accesorios para plantas.",
    points: [
      "Componentes para silos",
      "Ayudas de descarga",
      "Valvulas de seguridad para silos",
      "Accesorios para carga de camiones",
    ],
    video: null,
    videoTitle: "BS Silokomponenten",
    videoCopy: "Componentes para silos y manejo de solidos a granel.",
  },
  {
    logo: "/brands/schley.png",
    name: "SCHLEY",
    badge: "Marca representada",
    title: "Schley Armaturen: fabricante de valvulas desde 1913",
    desc: "Valvulas industriales para mineria, quimica, construccion naval e industria pesada, con mas de un siglo de experiencia.",
    points: [
      "Valvulas de compuerta y globo",
      "Servicios severos",
      "Industria y construccion naval",
      "Fabricacion alemana",
    ],
    video: null,
    videoTitle: "Schley Armaturen",
    videoCopy: "Fabricante aleman de valvulas industriales desde 1913.",
  },
  {
    logo: "/brands/miyawaki.png",
    name: "MIYAWAKI",
    badge: "Marca representada",
    title: "Miyawaki: trampas de vapor y control de condensado",
    desc: "Trampas de vapor, valvulas reductoras de presion y equipos para eficiencia energetica en sistemas de vapor.",
    points: [
      "Trampas de vapor",
      "Valvulas reductoras de presion",
      "Diagnostico de trampas",
      "Eficiencia energetica",
    ],
    video: { type: "youtube", id: "d02yT9Bpfsc" },
    videoTitle: "Miyawaki TB-SR",
    videoCopy: "Trampa de vapor Miyawaki TB-SR en operacion.",
  },
  {
    logo: "/brands/csa.png",
    name: "CSA",
    badge: "Marca representada",
    title: "CSA: valvulas de aire y control para redes de agua",
    desc: "Valvulas de aire, valvulas de control automaticas y proteccion contra golpe de ariete para redes de agua e industria.",
    points: [
      "Valvulas de aire",
      "Control automatico",
      "Prevencion de golpe de ariete",
      "Redes de agua y saneamiento",
    ],
    video: { type: "youtube", id: "My0PvE2BwqA" },
    videoTitle: "CSA SCF RFP D",
    videoCopy: "Valvula de aire anti golpe de ariete para aguas servidas.",
  },
];

const getBrandVideos = (brand) =>
  brand.name === "AKO"
    ? akoVideos.map((video) => ({ type: "local", ...video }))
    : brand.video
      ? [{ ...brand.video, title: brand.videoTitle, copy: brand.videoCopy }]
      : [];

function AkoValves() {
  const [activeBrandIndex, setActiveBrandIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const videoRefs = useRef({});

  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([key, video]) => {
      if (video && key !== `${activeBrandIndex}-${activeVideoIndex}`) {
        video.pause();
      }
    });
  }, [activeBrandIndex, activeVideoIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      const anyVideoPlaying = Object.values(videoRefs.current).some(
        (video) => video && !video.paused && !video.ended,
      );
      if (anyVideoPlaying) {
        return;
      }
      setActiveBrandIndex((current) => (current + 1) % brandSlides.length);
      setActiveVideoIndex(0);
    }, 10000);
    return () => clearInterval(timer);
  }, [activeBrandIndex]);

  const goToBrand = (index) => {
    setActiveBrandIndex((index + brandSlides.length) % brandSlides.length);
    setActiveVideoIndex(0);
  };
  const activeVideos = getBrandVideos(brandSlides[activeBrandIndex]);
  const showPreviousVideo = () => {
    setActiveVideoIndex((current) =>
      current === 0 ? activeVideos.length - 1 : current - 1,
    );
  };
  const showNextVideo = () => {
    setActiveVideoIndex((current) =>
      current === activeVideos.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <section id="ako" className="ako-section px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="brand-card p-5 sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-700">
              Marcas representadas
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToBrand(activeBrandIndex - 1)}
                className="carousel-control grid size-11 place-items-center"
                aria-label="Ver marca anterior"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goToBrand(activeBrandIndex + 1)}
                className="carousel-control grid size-11 place-items-center"
                aria-label="Ver marca siguiente"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <div
              className="brand-track"
              style={{ transform: `translateX(-${activeBrandIndex * 100}%)` }}
            >
              {brandSlides.map((brand, index) => {
                const videos = getBrandVideos(brand);
                const currentVideoIndex =
                  index === activeBrandIndex ? activeVideoIndex : 0;
                const caption = videos.length
                  ? videos[currentVideoIndex]
                  : { title: brand.videoTitle, copy: brand.videoCopy };
                return (
                  <article
                    key={brand.name}
                    className="brand-slide"
                    aria-hidden={index !== activeBrandIndex}
                  >
                    <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-stretch">
                      <div>
                        <p className="official-badge inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold uppercase tracking-[0.18em]">
                          <ShieldCheck size={17} aria-hidden="true" />
                          {brand.badge}
                        </p>
                        <h2 className="mt-5 text-3xl font-semibold text-slate-950 sm:text-4xl">
                          {brand.title}
                        </h2>
                        <p className="mt-5 text-base leading-7 text-slate-600">
                          {brand.desc}
                        </p>
                        <div className="ako-media mt-8 overflow-hidden">
                          {brand.media ? (
                            <img
                              src={brand.media}
                              alt={`Productos ${brand.name}`}
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <div className="grid h-full w-full place-items-center p-6">
                              <img
                                src={brand.logo}
                                alt={`Logo ${brand.name}`}
                                className="max-h-24 w-auto"
                              />
                            </div>
                          )}
                        </div>
                        <div className="mt-7 grid gap-3 sm:grid-cols-2">
                          {brand.points.map((item) => (
                            <div
                              key={item}
                              className="ako-point flex items-center gap-3 p-3"
                            >
                              <span className="size-2 bg-orange-600" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="ako-video-carousel flex flex-col p-4 sm:p-6">
                        <div className="mb-5 flex items-center justify-between gap-4">
                          <img
                            src={brand.logo}
                            alt={`Logo ${brand.name}`}
                            className="h-9 w-auto"
                          />
                          {videos.length > 1 ? (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={showPreviousVideo}
                                className="carousel-control grid size-9 place-items-center"
                                aria-label="Ver video anterior"
                              >
                                <ChevronLeft size={17} aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={showNextVideo}
                                className="carousel-control grid size-9 place-items-center"
                                aria-label="Ver video siguiente"
                              >
                                <ChevronRight size={17} aria-hidden="true" />
                              </button>
                            </div>
                          ) : null}
                        </div>

                        <div className="video-slider flex min-h-0 flex-1 flex-col overflow-hidden">
                          <div className="ako-video-shell min-h-0 flex-1 overflow-hidden">
                            {videos.length ? (
                              <div
                                className="video-slider-track"
                                style={{
                                  transform: `translateX(-${currentVideoIndex * 100}%)`,
                                }}
                              >
                                {videos.map((video, videoIndex) => (
                                  <div
                                    key={video.src || video.id}
                                    className="h-full min-w-full"
                                    aria-hidden={videoIndex !== currentVideoIndex}
                                  >
                                    {video.type === "local" ? (
                                      <video
                                        ref={(node) => {
                                          videoRefs.current[
                                            `${index}-${videoIndex}`
                                          ] = node;
                                        }}
                                        className="h-full w-full"
                                        controls={
                                          index === activeBrandIndex &&
                                          videoIndex === currentVideoIndex
                                        }
                                        playsInline
                                        preload="metadata"
                                      >
                                        <source
                                          src={video.src}
                                          type="video/mp4"
                                        />
                                        Tu navegador no puede reproducir este
                                        video.
                                      </video>
                                    ) : index === activeBrandIndex &&
                                      videoIndex === currentVideoIndex ? (
                                      <iframe
                                        className="h-full w-full"
                                        src={`https://www.youtube.com/embed/${video.id}`}
                                        title={video.title}
                                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                      />
                                    ) : null}
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="grid h-full w-full place-items-center bg-white p-8">
                                <img
                                  src={brand.logo}
                                  alt={`Logo ${brand.name}`}
                                  className="max-h-28 w-auto"
                                />
                              </div>
                            )}
                          </div>
                          <footer className="video-caption">
                            <h4 className="text-xl font-semibold text-slate-950">
                              {caption.title}
                            </h4>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                              {caption.copy}
                            </p>
                          </footer>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-center gap-2 sm:justify-start">
              {brandSlides.map((dotBrand, dotIndex) => (
                <button
                  key={dotBrand.name}
                  type="button"
                  onClick={() => goToBrand(dotIndex)}
                  className={`slider-dot ${dotIndex === activeBrandIndex ? "slider-dot-active" : ""}`}
                  aria-label={`Ir a la marca ${dotBrand.name}`}
                  aria-current={dotIndex === activeBrandIndex}
                />
              ))}
            </div>
            <p className="text-center text-sm font-medium text-slate-500 sm:text-right">
              Usa las flechas para recorrer nuestras marcas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section
      id="servicios"
      className="spatial-dark relative isolate overflow-hidden px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="spatial-grid absolute inset-0 -z-10 opacity-30" />
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-400">
            Capacidades tecnicas
          </p>
          <h2 className="mt-3 min-h-20 text-2xl font-semibold text-white sm:text-3xl">
            Informacion precisa para seleccionar la valvula correcta
          </h2>
          <p className="mt-4 min-h-14 text-base leading-7 text-slate-300">
            Ordenamos los datos clave del requerimiento para acelerar la
            evaluacion tecnica y reducir errores de especificacion.
          </p>
          <div className="mt-6 flex flex-1 flex-col gap-4">
            {capabilities.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="solid-panel-light flex flex-1 items-center gap-4 p-5"
                >
                  <span className="brand-mark grid size-10 shrink-0 place-items-center text-white">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-950">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {service.copy}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div id="sectores" className="flex flex-col">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-400">
            Alcance industrial
          </p>
          <h2 className="mt-3 min-h-20 text-2xl font-semibold text-white sm:text-3xl">
            Presencia preparada para plantas, procesos y equipos criticos
          </h2>
          <p className="mt-4 min-h-14 text-base leading-7 text-slate-300">
            La propuesta visual y comercial se orienta a compradores tecnicos:
            claridad, respuesta directa y foco en continuidad operacional.
          </p>
          <div className="mt-6 grid flex-1 gap-3">
            {industries.map((industry) => (
              <div
                key={industry}
                className="industry-row flex items-center gap-3 px-4 py-3"
              >
                <Factory size={18} aria-hidden="true" />
                <span>{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section
      id="sectores"
      className="corporate-section px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-4xl gap-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-700">
            Alcance industrial
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">
            Presencia preparada para plantas, procesos y equipos criticos
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600">
            La propuesta visual y comercial se orienta a compradores tecnicos:
            claridad, respuesta directa y foco en continuidad operacional.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {industries.map((industry) => (
              <div
                key={industry}
                className="industry-row flex items-center gap-3 px-4 py-3"
              >
                <Factory size={18} aria-hidden="true" />
                <span>{industry}</span>
              </div>
            ))}
          </div>
        </div>

        {/* <div className="technical-panel p-6">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-5">
            <span className="brand-mark grid size-11 place-items-center text-white">
              <Award size={20} aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-semibold text-slate-950">
                Especificacion y materiales
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Referencias frecuentes para levantar una cotizacion tecnica.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {materials.map((material) => (
              <span key={material} className="technical-chip px-3 py-2 text-sm">
                {material}
              </span>
            ))}
          </div>
          <div className="mt-7 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
            {[
              ["Tipo", "Pinch, guillotina, mariposa o reemplazo existente"],
              ["Condicion", "Fluido, presion, temperatura y frecuencia"],
              ["Conexion", "Diametro, brida, actuacion y norma requerida"],
            ].map(([title, copy]) => (
              <div key={title}>
                <p className="text-sm font-semibold text-slate-950">{title}</p>
                <p className="mt-1 text-sm leading-5 text-slate-600">{copy}</p>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}

function Cta() {
  const ctaMessage =
    "Hola, necesito coordinar una cotizacion para valvulas industriales.";

  return (
    <section className="corporate-section relative isolate overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-700">
            Respuesta comercial
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">
            Ten a mano una foto, medida o referencia de la valvula
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Abriremos WhatsApp con un mensaje inicial. Desde ahi puedes enviar
            imagenes, planos o datos adicionales de la aplicacion.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openWhatsApp(ctaMessage)}
          className="primary-button inline-flex min-h-12 shrink-0 items-center justify-center gap-2 px-6 text-base font-semibold text-white transition"
        >
          <MessageCircle size={20} aria-hidden="true" />
          Continuar por WhatsApp
        </button>
      </div>
    </section>
  );
}

function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      companyName: "",
      email: "",
      phone: "",
      productType: "",
      message: "",
      consent: false,
    },
  });

  const emailPattern = useMemo(() => /^\S+@\S+\.\S+$/, []);

  const onSubmit = (data) => {
    const message = `Hola, necesito una cotizacion.

Nombre: ${data.name}
Empresa: ${data.companyName || "No indicada"}
Correo: ${data.email}
Telefono: ${data.phone}
Valvula o producto: ${data.productType}

Consulta:
${data.message}`;

    const whatsappUrl = createWhatsAppUrl(company.whatsapp, message);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const fieldClass =
    "form-input mt-2 min-h-12 w-full px-4 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-4 focus:ring-orange-100";
  const errorClass = "mt-2 text-sm font-medium text-red-700";

  return (
    <section
      id="contacto"
      className="spatial-surface relative isolate overflow-hidden px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-700">
            Contacto
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">
            Solicita una cotizacion tecnica
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600">
            Completa los datos principales y continuaremos la conversacion por
            WhatsApp para revisar fotos, medidas o informacion adicional.
          </p>

          <div className="mt-8 grid gap-4 text-sm text-slate-200">
            <a
              href={`mailto:${company.email}`}
              className="solid-contact-row flex items-center gap-3 p-3 transition hover:text-orange-400"
            >
              <Mail size={19} aria-hidden="true" />
              {company.email}
            </a>
            <a
              href={`tel:${company.phone.replace(/\s/g, "")}`}
              className="solid-contact-row flex items-center gap-3 p-3 transition hover:text-orange-400"
            >
              <Phone size={19} aria-hidden="true" />
              {company.phone}
            </a>
            <p className="solid-contact-row flex items-center gap-3 p-3">
              <MapPin size={19} aria-hidden="true" />
              {company.address}
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="solid-form p-5 sm:p-8"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block text-sm font-semibold text-slate-800">
              Nombre
              <input
                className={fieldClass}
                type="text"
                autoComplete="name"
                placeholder="Juan Perez"
                aria-invalid={Boolean(errors.name)}
                {...register("name", { required: "El nombre es obligatorio." })}
              />
              {errors.name ? (
                <span className={errorClass}>{errors.name.message}</span>
              ) : null}
            </label>

            <label className="block text-sm font-semibold text-slate-800">
              Empresa
              <input
                className={fieldClass}
                type="text"
                autoComplete="organization"
                placeholder="Empresa Industrial SPA"
                {...register("companyName")}
              />
            </label>

            <label className="block text-sm font-semibold text-slate-800">
              Correo
              <input
                className={fieldClass}
                type="email"
                autoComplete="email"
                placeholder="contacto@empresa.cl"
                aria-invalid={Boolean(errors.email)}
                {...register("email", {
                  required: "El correo es obligatorio.",
                  pattern: {
                    value: emailPattern,
                    message: "Ingresa un correo valido.",
                  },
                })}
              />
              {errors.email ? (
                <span className={errorClass}>{errors.email.message}</span>
              ) : null}
            </label>

            <label className="block text-sm font-semibold text-slate-800">
              Telefono
              <input
                className={fieldClass}
                type="tel"
                autoComplete="tel"
                placeholder="+56 9 1234 5678"
                aria-invalid={Boolean(errors.phone)}
                {...register("phone", {
                  required: "El telefono es obligatorio.",
                })}
              />
              {errors.phone ? (
                <span className={errorClass}>{errors.phone.message}</span>
              ) : null}
            </label>
          </div>

          <label className="mt-5 block text-sm font-semibold text-slate-800">
            Tipo de valvula o producto
            <select
              className={fieldClass}
              aria-invalid={Boolean(errors.productType)}
              {...register("productType", {
                required: "Selecciona un tipo de producto.",
              })}
            >
              <option value="">Selecciona una opcion</option>
              {productTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
              <option value="Otra valvula o accesorio industrial">
                Otra valvula o accesorio industrial
              </option>
            </select>
            {errors.productType ? (
              <span className={errorClass}>{errors.productType.message}</span>
            ) : null}
          </label>

          <label className="mt-5 block text-sm font-semibold text-slate-800">
            Mensaje
            <textarea
              className={`${fieldClass} min-h-36 resize-y py-3`}
              placeholder="Necesito una valvula para una linea de proceso industrial."
              aria-invalid={Boolean(errors.message)}
              {...register("message", {
                required: "El mensaje es obligatorio.",
              })}
            />
            {errors.message ? (
              <span className={errorClass}>{errors.message.message}</span>
            ) : null}
          </label>

          <div className="quote-note mt-6 p-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-6 text-orange-950">
                Despues de abrir WhatsApp podras enviarnos fotografias, medidas
                o informacion adicional de la valvula o de la linea.
              </p>
              <span className="secondary-button inline-flex min-h-10 shrink-0 items-center justify-center gap-2 px-4 text-sm font-semibold text-white">
                <MessageCircle size={18} aria-hidden="true" />
                Continuar por WhatsApp
              </span>
            </div>
          </div>

          <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-slate-700">
            <input
              type="checkbox"
              className="mt-1 size-5 border-slate-300 text-orange-600 focus:ring-orange-500"
              aria-invalid={Boolean(errors.consent)}
              {...register("consent", {
                required: "Debes aceptar el consentimiento para continuar.",
              })}
            />
            <span>
              Acepto que mis datos se usen solo para preparar el mensaje de
              WhatsApp y continuar esta consulta comercial.
            </span>
          </label>
          {errors.consent ? (
            <p className={errorClass}>{errors.consent.message}</p>
          ) : null}

          <button
            type="submit"
            className="secondary-button mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 px-6 text-base font-semibold text-white transition"
          >
            Enviar consulta
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}

function FloatingWhatsApp() {
  const floatingMessage =
    "Hola, necesito hablar con un especialista sobre valvulas industriales.";

  return (
    <button
      type="button"
      onClick={() => openWhatsApp(floatingMessage)}
      className="floating-action fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center text-white transition hover:scale-105"
      aria-label="Abrir WhatsApp"
    >
      <MessageCircle size={27} aria-hidden="true" />
    </button>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b0e12] px-4 py-10 text-slate-400 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 border-t border-white/10 pt-8 text-sm md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3 text-white">
            <img
              src="/logo-fyr-icon.svg"
              alt="Logo FYR Industrial"
              className="h-14 w-auto shrink-0"
            />
            <div>
              <p className="font-semibold uppercase tracking-[0.18em] text-orange-500">
                Industrial
              </p>
              <p className="text-xs text-slate-400">{company.tagline}</p>
            </div>
          </div>
          <p className="mt-4 max-w-md leading-6">
            Proveedor industrial orientado a valvulas pinch, guillotina,
            mariposa, actuadores y accesorios para control de flujo.
          </p>
        </div>
        <div>
          <p className="font-semibold uppercase tracking-[0.18em] text-slate-200">
            Navegacion
          </p>
          <div className="mt-4 grid gap-2">
            <a href="#inicio" className="transition hover:text-orange-400">
              Inicio
            </a>
            <a href="#ako" className="transition hover:text-orange-400">
              Marcas
            </a>
            <a href="#contacto" className="transition hover:text-orange-400">
              Contacto
            </a>
          </div>
        </div>
        <div>
          <p className="font-semibold uppercase tracking-[0.18em] text-slate-200">
            Contacto
          </p>
          <div className="mt-4 grid gap-2">
            <a
              href={`mailto:${company.email}`}
              className="hover:text-orange-400"
            >
              {company.email}
            </a>
            <a
              href={`tel:${company.phone.replace(/\s/g, "")}`}
              className="hover:text-orange-400"
            >
              {company.phone}
            </a>
            <span>{company.address}</span>
            <span>{company.hours}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* <Products /> */}
        <AkoValves />
        <Services />
        {/* <Industries /> */}
        {/* <Cta /> */}
        <ContactForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
