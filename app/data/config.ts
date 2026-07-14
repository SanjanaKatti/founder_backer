export const siteConfig = {
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919876543210",
  whatsappMessage:
    "Hi Founder Backer Capital, I'd like to connect about a potential investment opportunity.",
  emails: {
    founders: "hello@founderbacker.com",
    investors: "invest@founderbacker.com",
  },
};

export function getWhatsAppUrl(message?: string) {
  const text = encodeURIComponent(message ?? siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
