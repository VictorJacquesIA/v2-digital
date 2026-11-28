export const WHATSAPP_NUMBER = "5554999507960";
export const WHATSAPP_DISPLAY = "(54) 99950-7960";
export const INSTAGRAM_HANDLE = "@v2digital_mkt";
export const INSTAGRAM_URL = "https://www.instagram.com/v2digital_mkt/";
/** Endereço oficial do site (sem www): usado em canonical, sitemap e dados estruturados. */
export const SITE_ORIGEM = "https://v2digital.com.br";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
