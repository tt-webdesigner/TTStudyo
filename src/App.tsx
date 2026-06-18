import { useState, useEffect, FormEvent } from "react";
import { Sparkles, Send, Check } from "lucide-react";

export default function App() {
  // Parallax subtle state
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactBusiness, setContactBusiness] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Dark mode state
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const toggleDarkMode = () => setIsDark(!isDark);

  // Mouse move event for subtle parallax depth
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const amount = 6; // Very subtle translation
      const x = (e.clientX / window.innerWidth - 0.5) * amount;
      const y = (e.clientY / window.innerHeight - 0.5) * amount;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    await fetch('https://formspree.io/f/mojzongj', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: contactName,
        business: contactBusiness,
        email: contactEmail,
        message: contactMessage,
      })
    });

    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-bg text-txt font-sans antialiased relative">
      
      {/* Centered Hanging Minimalist Spider */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 z-50 pointer-events-none select-none flex flex-col items-center w-10">
        {/* Thin Silk Thread */}
        <div className="w-[1px] bg-txt/40 tr-spider-line shrink-0" />
        {/* Spider SVG - perfectly attached to the thread */}
        <div className="tr-spider-body-wrap mt-[-1px] w-[22px] h-[18px] flex items-center justify-center shrink-0">
          <svg 
            width="22" 
            height="18" 
            viewBox="0 0 24 20" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg" 
            className="text-txt rotate-180"
          >
            {/* Left Legs */}
            <path d="M9,9 Q4,6 2,10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M9,10 Q3,9 1,14" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M10,11 Q4,12 3,17" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            
            {/* Right Legs */}
            <path d="M15,9 Q20,6 22,10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M15,10 Q21,9 23,14" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <path d="M14,11 Q20,12 21,17" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />

            {/* Body */}
            <ellipse cx="12" cy="11" rx="3.5" ry="4.5" fill="currentColor" />
            <circle cx="12" cy="6.5" r="2.2" fill="currentColor" />
            
            {/* Tiny Pedipalps */}
            <path d="M10.8,3.8 Q11,2 11.5,4" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
            <path d="M13.2,3.8 Q13,2 12.5,4" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      
      {/* Absolute Transparent Header */}
      <header className="absolute top-0 left-0 w-full z-40 bg-hbg backdrop-blur-xs border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo Brand Anchor */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-sans text-sm font-medium tracking-tight text-txt hover:opacity-70 transition-opacity"
          >
            TT Stüdyo
          </button>

          {/* Centered Navigation */}
          <nav className="flex items-center space-x-6 md:space-x-8 text-[11px] font-mono tracking-widest uppercase text-muted">
            <button
              id="nav-contact-btn"
              onClick={() => scrollToSection("contact-section")}
              className="hover:text-txt transition-colors cursor-pointer"
            >
              İLETİŞİM
            </button>
            <button
              onClick={toggleDarkMode}
              className="hover:text-txt hover:border-txt transition-colors cursor-pointer border border-border px-2.5 py-0.5 text-[10px] tracking-widest"
              style={{ borderRadius: "0px" }}
              aria-label="Karanlık Modu Değiştir"
            >
              {isDark ? "GÜNDÜZ" : "GECE"}
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section (Section 01 - Identical layout to original mockup with subtle hover & parallax) */}
      <section 
        id="hero-section" 
        className="h-screen w-full flex flex-col justify-center items-center px-6 text-center select-none relative"
      >
        <div 
          className="transition-transform duration-300 ease-out flex flex-col items-center justify-center space-y-6 relative"
          style={{
            transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`,
          }}
        >

          {/* Main Title display weight 300 */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light font-sans tracking-tight text-txt cursor-default transition-all duration-500 hover:opacity-60">
            TT Stüdyo
          </h1>
          
          {/* Slogan details */}
          <p className="text-base md:text-lg font-light text-txt tracking-normal cursor-default transition-all duration-500 hover:opacity-60">
            Bazı işletmeler için web tasarımı
          </p>

          {/* Contact Anchor */}
          <a 
            href="mailto:hello@ttstudyo.com"
            className="text-base md:text-lg font-light text-txt hover:opacity-60 transition-opacity block underline underline-offset-4"
          >
            hello@ttstudyo.com
          </a>

          {/* Services List */}
          <div className="mt-12 pt-8 border-t border-border/50 max-w-sm mx-auto">
            <ul className="space-y-3 text-sm font-light text-txt">
              <li className="flex items-center justify-center space-x-2.5">
                <span className="w-1.5 h-1.5 bg-txt shrink-0"></span>
                <span className="tracking-wide">Web Tasarım yayın</span>
              </li>
              <li className="flex items-center justify-center space-x-2.5">
                <span className="w-1.5 h-1.5 bg-txt shrink-0"></span>
                <span className="tracking-wide">İçerik yönetim sistemleri</span>
              </li>
              <li className="flex items-center justify-center space-x-2.5">
                <span className="w-1.5 h-1.5 bg-txt shrink-0"></span>
                <span className="tracking-wide">Arayüz tasarımı (UI)</span>
              </li>
              <li className="flex items-center justify-center space-x-2.5">
                <span className="w-1.5 h-1.5 bg-txt shrink-0"></span>
                <span className="tracking-wide">Kullanıcı deneyimi (UX)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Scroll helper */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 animate-bounce">
          <button 
            id="explore-down-arrow"
            onClick={() => scrollToSection("contact-section")}
            className="font-mono text-[9px] uppercase tracking-widest text-muted hover:text-txt transition-colors"
          >
            İletişim ↓
          </button>
        </div>
      </section>

      {/* Classic Pure Minimalist Contact section */}
      <section 
        id="contact-section" 
        className="py-32 border-t border-border bg-bg"
      >
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-16">
                    {/* Left instructions col */}
          <div className="md:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs text-muted tracking-widest uppercase">
                01 / İLETİŞİM
              </span>
              <h2 className="text-3xl font-sans font-light tracking-tight mt-3 text-txt">
                Birlikte Tasarlayalım.
              </h2>
            </div>
            
            <p className="text-xs text-muted leading-relaxed font-light">
              Eğer işletmeniz için karmaşadan uzak, dürüst ve estetik bir dijital 
              duruş arzuluyorsanız bizimle irtibata geçin. Görüşmelerimiz 30 dakika sürmekte olup ücretsizdir.
            </p>

            <div className="space-y-1 pt-4 text-xs font-mono text-muted tracking-tight">
              <p>Kültür Mahallesi,</p>
              <p>Beşiktaş, İstanbul</p>
              <p className="text-txt underline pt-2">hello@ttstudyo.com</p>
            </div>
          </div>

          {/* Right actual minimalist form col */}
          <form 
            onSubmit={handleContactSubmit}
            className="md:col-span-7 space-y-6"
          >
            {isSubmitted ? (
              <div className="border border-txt bg-txt text-bg p-8 text-center animate-fade-in flex flex-col items-center justify-center space-y-4">
                <Check className="h-8 w-8 text-bg" />
                <h3 className="text-sm font-mono uppercase tracking-widest">Başvurunuz Alındı</h3>
                <p className="text-xs font-light tracking-wide max-w-sm">
                  Teşekkür ederiz. Bilgileriniz stüdyo kayıtlarımıza sadeleştirilerek eklendi. Sizinle en kısa sürede temasa geçeceğiz.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block font-mono text-[10px] uppercase text-muted mb-2">
                    Adınız & Soyadınız *
                  </label>
                  <input
                    id="contact-form-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full bg-transparent text-txt font-light text-sm pb-1 border-b border-border focus:border-txt transition-all"
                    style={{ borderRadius: "0px" }}
                  />
                </div>

                {/* Business Name */}
                <div>
                  <label className="block font-mono text-[10px] uppercase text-muted mb-2">
                    İşletme Adınız
                  </label>
                  <input
                    id="contact-form-business"
                    type="text"
                    value={contactBusiness}
                    onChange={(e) => setContactBusiness(e.target.value)}
                    className="w-full bg-transparent text-txt font-light text-sm pb-1 border-b border-border focus:border-txt transition-all"
                    style={{ borderRadius: "0px" }}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block font-mono text-[10px] uppercase text-muted mb-2">
                    E-posta Adresiniz *
                  </label>
                  <input
                    id="contact-form-email"
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full bg-transparent text-txt font-light text-sm pb-1 border-b border-border focus:border-txt transition-all"
                    style={{ borderRadius: "0px" }}
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block font-mono text-[10px] uppercase text-muted mb-2">
                    İşletme vizyonunuzu ve neleri sadeleştirmek istediğinizi özetleyin
                  </label>
                  <textarea
                    id="contact-form-msg"
                    rows={3}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full bg-transparent text-txt font-light text-sm pb-1 border-b border-border focus:border-txt transition-all resize-none"
                    style={{ borderRadius: "0px" }}
                  />
                </div>

                <button
                  id="submit-contact-form-btn"
                  type="submit"
                  className="w-full border border-txt text-txt font-mono text-xs uppercase py-3 hover:bg-txt hover:text-bg transition-all"
                  style={{ borderRadius: "0px" }}
                >
                  İLETİŞİM FORMUNU GÖNDER
                </button>
              </div>
            )}
          </form>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bg border-t border-border py-12 text-center text-muted text-[10px] font-mono tracking-widest uppercase">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <span>KÜLTÜR MAHALLESİ, BEŞİKTAŞ / İSTANBUL</span>
          <span>© 2026 TT STÜDYO</span>
          <span>EST. 2026</span>
        </div>
      </footer>

    </div>
  );
}
