import { Youtube, Instagram, MessageCircle } from "lucide-react";

const Index = () => {
  const links = [
    {
      name: "YouTube Channel",
      url: "https://www.youtube.com/@Kawan_Bisnis",
      icon: Youtube,
      color: "youtube",
      gradient: false,
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/kawanbisnis__?igsh=YzljYTk1ODg3Zg==",
      icon: Instagram,
      color: "instagram",
      gradient: true,
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/6285251100522",
      icon: MessageCircle,
      color: "whatsapp",
      gradient: false,
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-bg py-12 px-4">
      <div className="container max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12 animate-in fade-in slide-in-from-top duration-700">
          <h1 className="text-5xl md:text-6xl font-bold mb-3 text-brand-blue">
            Kawan Bisnis
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-medium">
            PT. Kawan Bisnis Anak Bangsa
          </p>
          <p className="text-sm md:text-base text-muted-foreground mt-1">
            Creative Agency
          </p>
        </header>

        {/* Company Profile */}
        <section className="mb-10 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: "300ms" }}>
          <div className="bg-card/80 backdrop-blur-sm rounded-3xl p-8 shadow-card border border-border/50">
            <h2 className="text-2xl font-bold mb-4 text-brand-blue">
              Tentang Kami
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              PT. Kawan Bisnis Anak Bangsa adalah creative agency yang berdedikasi untuk membantu bisnis Anda berkembang melalui solusi kreatif dan inovatif.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Kami memiliki sumber daya manusia yang berkompeten dan terbaik dibidangnya.
            </p>
            
            <h3 className="text-lg font-semibold mb-3 text-foreground">Layanan Kami:</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-brand-blue mt-1">✓</span>
                <span>Pembuatan Website Profesional & Responsif</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-blue mt-1">✓</span>
                <span>Pembuatan Legalitas Perusahaan (PT, CV, UD)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-blue mt-1">✓</span>
                <span>Konten Kreatif & Digital Marketing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-blue mt-1">✓</span>
                <span>Branding & Identitas Visual</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-blue mt-1">✓</span>
                <span>Konsultasi Bisnis & Strategi Pemasaran</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Links Section */}
        <section className="space-y-5 mb-16">
          {links.map((link, index) => {
            const Icon = link.icon;
            const baseClasses =
              "group relative w-full flex items-center justify-center gap-3 px-8 py-5 rounded-2xl font-semibold text-lg text-white transition-all duration-300 hover:scale-105 hover:shadow-card-hover active:scale-95";

            const colorClasses = {
              youtube: "bg-youtube shadow-card",
              instagram: "bg-gradient-instagram shadow-card",
              whatsapp: "bg-whatsapp shadow-card",
            };

            return (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${baseClasses} ${colorClasses[link.color as keyof typeof colorClasses]} animate-in fade-in slide-in-from-bottom duration-700`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <Icon className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
                <span>{link.name}</span>
                <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </a>
            );
          })}
        </section>

        {/* Footer */}
        <footer className="text-center animate-in fade-in duration-1000" style={{ animationDelay: "600ms" }}>
          <p className="text-sm text-muted-foreground">
            © 2025 Kawan Bisnis. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
};

export default Index;
