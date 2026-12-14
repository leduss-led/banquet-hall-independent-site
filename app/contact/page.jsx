import { Building2, ExternalLink, Mail, MapPin, MessageCircle, Navigation } from "lucide-react";
import SiteHeader from "../components/SiteHeader";
import InquiryForm from "../inquiry/InquiryForm";
import { company } from "../data/company";

export const metadata = {
  title: "Contact DINGSHENG | Banquet Hall Project Consultation",
  description:
    "Contact DINGSHENG for banquet hall design, construction, hotel ballroom renovation and project delivery support."
};

export default function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <section className="contact-page">
        <div className="contact-page-copy">
          <p className="eyebrow">Project Consultation</p>
          <h1>Tell us about your banquet hall project.</h1>
          <p>
            Share your country, venue size, project type, budget range and timeline. We will help
            you clarify design direction, scope and next quotation steps.
          </p>
          <div className="contact-info-stack">
            <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} />
              WhatsApp: {company.whatsapp}
            </a>
            <a href={company.mailto}>
              <Mail size={18} />
              {company.email}
            </a>
            <span>
              <MessageCircle size={18} />
              WeChat: {company.wechat}
            </span>
          </div>
        </div>
        <div className="contact-page-form">
          <InquiryForm />
        </div>
      </section>

    </main>
  );
}
