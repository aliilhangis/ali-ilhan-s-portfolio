const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-primary/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-2">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Ali İlhan. Tüm hakları saklıdır.
          </p>
          <p className="text-sm text-muted-foreground">
            Teknoloji ile inovasyon arasındaki köprü
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
