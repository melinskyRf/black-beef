const Footer = () => {
  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍔</span>
            <span className="font-display text-xl text-primary text-glow-yellow">
              BLACK BEEF
            </span>
          </div>
          
          <p className="text-muted-foreground text-sm">
            © 2026 Black Beef. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="https://instagram.com/blackbeef"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
