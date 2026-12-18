// Real client channels only (veon/client.json → company.contacts, socials with status confirmed).
export const PHONE_TEXT = "097 492 10 12";
export const TEL = "tel:+380974921012";
export const VIBER = "viber://chat/?number=%2B380974921012";
export const TELEGRAM = "https://t.me/activeclimateservice";
export const HOURS = "Працюємо з 9:00 до 19:30";
export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/activeclimate/" },
  { name: "Facebook", href: "https://www.facebook.com/acticlimate/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCeJWDUV-uBkMBOHBbj5JLzA" },
] as const;
export const NAV = [
  { href: "#pidbir", label: "Підбір" },
  { href: "#katalog", label: "Каталог" },
  { href: "#montazh", label: "Монтаж і сервіс" },
  { href: "#umovy", label: "Оплата й доставка" },
  { href: "#kontakty", label: "Контакти" },
] as const;
export const AREAS = [
  { value: "20", label: "20", side: 53.5 },
  { value: "25", label: "25", side: 59.8 },
  { value: "35", label: "35", side: 70.7 },
  { value: "50", label: "50", side: 84.5 },
  { value: "70", label: "70+", side: 100 },
] as const;
export const NOTE = "Розділ у розробці";
