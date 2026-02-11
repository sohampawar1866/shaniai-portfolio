const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          © 2025 <span className="text-primary">Soham Pawar</span>. All Rights Reserved.
        </p>
        <a
          href="https://shaniai.tech"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          Freelancing as <span className="font-display font-semibold">ShaniAI</span>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
