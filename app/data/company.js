const whatsappNumber = "8618211506520";
const whatsappMessage =
  "Здравствуйте! Я из Google рекламы. Хочу получить бесплатный расчёт по дизайну и реновации банкетного зала.";
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

export const company = {
  brandName: "DINGSHENG",
  logo: "/assets/dingsheng-logo.jpg",
  logoUrl: "https://venueredesign.com/assets/dingsheng-logo.jpg",
  legalName: "Guangdong Dingsheng Design Co., Ltd.",
  chineseName: "广东鼎胜设计有限公司",
  legacyName: "Dingsheng Banquet Space Design",
  website: "https://venueredesign.com",
  domain: "venueredesign.com",
  whatsapp: "+86 18211506520",
  whatsappNumber,
  whatsappMessage,
  whatsappHref: whatsappUrl,
  whatsappLeadHref: whatsappUrl,
  email: "347748243@qq.com",
  mailto: "mailto:347748243@qq.com",
  wechat: "18211506520",
  positioning: "Custom banquet hall design, materials and lighting concepts.",
  philosophy: "Spatial storytelling, value symbiosis"
};
