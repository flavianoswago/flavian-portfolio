export const contactInfo = { name: "Flavian Oswago", email: "flavianoswago36@gmail.com", phone: "0112810217", country: "Kenya", mapLocation: "Homa Bay Town, Kenya", whatsapp: "+254112810217" };
// Add confirmed URLs only. Display names are not profile URLs.
const whatsappDigits = contactInfo.whatsapp.replace(/\D/g, "");
export const whatsappUrl = "https://wa.me/" + whatsappDigits;
export const socialLinks = [
  { id: "instagram", label: "Instagram", handle: "Flo Khalistik", url: "" },
  { id: "telegram", label: "Telegram", handle: "Flo Khalistik", url: "" },
  { id: "tiktok", label: "TikTok", handle: "Flo Khalistik", url: "" },
  { id: "facebook", label: "Facebook", handle: "Khalistic Flavian", url: "" },
  { id: "linkedin", label: "LinkedIn", handle: "", url: "" },
  { id: "github", label: "GitHub", handle: "", url: "" },
  { id: "whatsapp", label: "WhatsApp", handle: contactInfo.whatsapp, url: whatsappUrl },
];



export const studioInfo = {
  name: "F.O. Digital Studio",
  tagline: "Turning Ideas Into Digital Solutions.",
  description: "F.O. Digital Studio is a digital solutions studio that helps individuals, businesses and organisations turn ideas into practical digital products through web development, software solutions, dashboards and digital skills training.",
};
