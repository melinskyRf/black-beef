const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🍔</span>
            <span className="font-display text-2xl text-primary">
              BLACK BEEF
            </span>
          </div>

          <nav className="flex items-center gap-8">
            <a
              href="#cardapio"
              className="font-heading text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
            >
              Cardápio
            </a>
            <a
              href="#combos"
              className="font-heading text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
            >
              Combos
            </a>
            <a
              href="#contato"
              className="font-heading text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
            >
              Contato
            </a>
          </nav>

          <p className="text-muted-foreground text-sm">
            © {currentYear} Black Beef. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
