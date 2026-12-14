import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  DraftingCompass,
  ExternalLink,
  Globe2,
  Hammer,
  Headphones,
  Layers3,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Wand2
} from "lucide-react";
import InquiryForm from "./inquiry/InquiryForm";
import SiteHeader from "./components/SiteHeader";
import StylePalette from "./components/StylePalette";
import { company } from "./data/company";

const services = [
  {
    icon: DraftingCompass,
    title: "Banquet Hall Design & Planning",
    copy: "Concept planning, layout, theme creation, ceiling design, stage planning and guest flow optimization."
  },
  {
    icon: Hammer,
    title: "Construction & Interior Fit-out",
    copy: "Ceiling, wall, flooring, stage, lighting, furniture, materials procurement and site coordination."
  },
  {
    icon: Headphones,
    title: "Lighting, AV & Smart Systems",
    copy: "Integrated lighting, LED screens, sound, stage effects, controls and immersive scene systems."
  },
  {
    icon: Wand2,
    title: "Luxury Wedding Hall Design",
    copy: "High-end wedding spaces with customized themes, photo-worthy scenes and premium visual impact."
  },
  {
    icon: Building2,
    title: "Hotel Ballroom Renovation",
    copy: "Upgrade old ballrooms into profitable multi-function venues with stronger experience and visual value."
  },
  {
    icon: Layers3,
    title: "Operations Empowerment",
    copy: "Venue planning, equipment procurement, staff workflow training, marketing planning and short-video support."
  }
];

const styles = [
  {
    name: "Luxury Gold Hall",
    image: "/assets/luxury-gold-hall.jpg",
    tag: "Premium wedding venue"
  },
  {
    name: "Ocean Theme Hall",
    image: "/assets/ocean-theme-hall.png",
    tag: "Immersive ceremony scene"
  },
  {
    name: "Crystal White Hall",
    image: "/assets/crystal-white-hall.png",
    tag: "Elegant hotel ballroom"
  },
  {
    name: "Theater Banquet Hall",
    image: "/assets/red-theater-hall.png",
    tag: "High-impact event space"
  }
];

export default function HomePage() {


  return (
    <main>
      <SiteHeader />
      <h1 className="visually-hidden">
        Дизайн и обновление банкетных залов
      </h1>

      <section className="hero">
        <Image
          className="hero-video"
          src="/assets/hero-banquet-epc-premium.png"
          alt="Luxury banquet hall EPC design and construction style reference"
          fill
          sizes="100vw"
          priority
          loading="eager"
        />
        <div className="hero-shade"></div>
        <div className="hero-content">
          <p className="eyebrow">Идеи для вашего банкетного зала</p>
          <h2>Дизайн и обновление банкетных залов</h2>
          <p className="hero-copy">
            3D-дизайн, подбор материалов, LED-экраны, свет, мебель и сопровождение
            строительства для владельцев банкетных залов, ресторанов и отелей.
          </p>
          <div className="hero-points" aria-label="Core delivery strengths">
            <span>
              <CheckCircle2 size={17} />
              3D-дизайн зала
            </span>
            <span>
              <CheckCircle2 size={17} />
              Подбор материалов
            </span>
            <span>
              <CheckCircle2 size={17} />
              LED, свет и мебель
            </span>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href="/inquiry">
              Получить EPC-предложение
              <ArrowRight size={18} />
            </a>
            <a className="btn btn-secondary" href="/design-styles#palette">
              Выбрать стиль
              <ChevronRight size={18} />
            </a>
          </div>
        </div>
        <div className="hero-video-label" aria-hidden="true">
          <span>Комплексное сопровождение</span>
          <strong>Дизайн, поставки, свет, LED и строительство.</strong>
        </div>
        <div className="hero-scroll-cue" aria-hidden="true">
          <span></span>
          Explore
        </div>
      </section>

      <section className="section intro">
        <div>
          <p className="section-kicker">What DINGSHENG Delivers</p>
          <h2>From concept to opening, one project partner for high-value banquet spaces.</h2>
        </div>
        <p>
          {company.brandName} helps hotel owners, wedding venue operators and investors transform
          venue ideas into profitable event spaces. Our planning connects design, materials,
          construction, lighting, AV systems and operation support so the final venue is beautiful,
          buildable and commercially practical.
        </p>
      </section>

      <section id="services" className="section services-section">
        <div className="section-heading">
          <p className="section-kicker">Core Services</p>
          <h2>Design, procurement, construction and turnkey delivery.</h2>
        </div>
        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.title}>
                <Icon size={28} />
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <a href="#contact">
                  Discuss this service
                  <ChevronRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section id="styles" className="section dark-band">
        <div className="section-heading">
          <p className="section-kicker">Design Styles</p>
          <h2>Styles we can design for your venue.</h2>
        </div>
        <div className="style-grid">
          {styles.map((style) => (
            <article className="style-card" key={style.name}>
              <Image src={style.image} alt={style.name} fill sizes="(max-width: 760px) 100vw, 25vw" />
              <div>
                <span>{style.tag}</span>
                <h3>{style.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <StylePalette />

      <section id="contact" className="contact-section">
        <div className="contact-copy">
          <p className="section-kicker">Start Your Project</p>
          <h2>Request a free banquet hall design proposal.</h2>
          <p>
            Tell us your country, venue type, size, timeline and budget range. A project consultant
            will help you clarify the next design and quotation steps.
          </p>
          <div className="contact-lines">
            <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} />
              {company.whatsapp}
            </a>
            <a href={company.mailto}>
              <Mail size={18} />
              {company.email}
            </a>
          </div>
        </div>
        <InquiryForm />
      </section>

    </main>
  );
}
