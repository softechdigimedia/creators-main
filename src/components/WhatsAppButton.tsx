
import React from 'react';

const WhatsAppButton: React.FC = () => {
  // Replace with your WhatsApp business number.
  // Format: country code + number, without + or spaces.
  const phoneNumber = '919876543210';

  const message =
    "Hi Crea8ors! I'm interested in your services. I'd like to discuss a project.";

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Crea8ors on WhatsApp"
      title="Chat with us on WhatsApp"
      className="
        fixed
        bottom-6
        right-5
        sm:bottom-8
        sm:right-8
        z-[60]
        group
        flex
        items-center
        justify-center
        gap-3
        cursor-pointer
      "
    >
      {/* Pulse Effect */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />

      {/* Button */}
      <span
        className="
          relative
          flex items-center justify-center
          w-14 h-14
          sm:w-16 sm:h-16
          rounded-full
          bg-[#25D366]
          text-white
          shadow-[0_5px_25px_rgba(37,211,102,0.4)]
          transition-all duration-300
          group-hover:scale-110
          group-hover:shadow-[0_8px_30px_rgba(37,211,102,0.55)]
          group-active:scale-95
        "
      >
        <svg
          viewBox="0 0 32 32"
          className="w-8 h-8 sm:w-9 sm:h-9 fill-current"
          aria-hidden="true"
        >
          <path d="M16.01 3C8.84 3 3.01 8.82 3 15.99c0 2.29.6 4.52 1.75 6.49L3 29l6.69-1.72a13 13 0 0 0 6.31 1.61h.01c7.17 0 13-5.83 13-13S23.18 3 16.01 3zm0 23.72h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-3.97 1.04 1.06-3.87-.25-.4a10.7 10.7 0 1 1 9.01 4.95zm5.87-8.02c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.22.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.59-.96-.86-1.6-1.92-1.79-2.24-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.75-1-2.39-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.69s1.16 3.12 1.32 3.34c.16.22 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.54.27-.75.27-1.4.19-1.54-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </span>

      {/* Desktop Label */}
      <span
        className="
          hidden sm:block
          absolute right-[76px]
          whitespace-nowrap
          rounded-lg
          bg-[#1A1A1D]
          px-4 py-2.5
          text-xs font-bold
          tracking-wide
          text-white
          shadow-lg
          opacity-0
          translate-x-2
          group-hover:opacity-100
          group-hover:translate-x-0
          transition-all duration-300
          pointer-events-none
        "
      >
        Chat with us
      </span>
    </a>
  );
};

export default WhatsAppButton;
