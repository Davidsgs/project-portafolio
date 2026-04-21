export function WhatsAppButton() {
  return (
    <a 
      id="wa-btn" 
      href="https://wa.me/5491132838255" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-7 left-7 z-[150] w-[54px] h-[54px] rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all duration-200 hover:shadow-[0_4px_30px_rgba(37,211,102,0.65)] hover:scale-110 animate-[wa-bounce_0.6s_ease-in-out_hover]"
    >
      <svg width="26" height="26" viewBox="0 0 32 32" fill="white">
        <path d="M16 2.9C8.8 2.9 3 8.7 3 15.9c0 2.3.6 4.5 1.8 6.5L3 29l6.8-1.8c1.9 1 4 1.6 6.2 1.6 7.2 0 13-5.8 13-13S23.2 2.9 16 2.9zm6.5 18.4c-.3.8-1.5 1.5-2.1 1.6-.5.1-1.2.1-1.9-.1-.5-.1-1.1-.3-1.8-.7-3.2-1.4-5.3-4.6-5.4-4.8-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5.2.5.8 1.9.8 2.1 0 .1.1.3 0 .5-.1.2-.2.3-.3.4-.1.1-.3.3-.4.4-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2 1.2 1 2.1 1.3 2.5 1.5.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.8.9 2.1 1 .3.2.5.2.6.4.1.2.1.9-.2 1.7z"/>
      </svg>
      <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-[ring-pulse_2.2s_ease-out_infinite]" />
    </a>
  );
}
