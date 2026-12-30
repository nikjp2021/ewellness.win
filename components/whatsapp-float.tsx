'use client';

import WhatsAppIcon from './whatsapp-icon';

export default function WhatsappFloat() {
  // WhatsApp Business phone number for eWellness.win
  const phone = '14259958861';
  const message = encodeURIComponent(
    'Hi, I\'d like to learn more about eWellness.win and how it can help my wellness practice grow.'
  );
  const waLink = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-500/30 transition-all hover:scale-110 hover:bg-[#1DA851] lg:bottom-10 lg:right-10 lg:h-16 lg:w-16"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon className="h-7 w-7 lg:h-8 lg:w-8" />
    </a>
  );
}
