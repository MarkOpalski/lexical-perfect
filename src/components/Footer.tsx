import logo from "@/assets/Lexical.svg";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-3">
            <img src={logo} alt="Lexical" className="h-5" />
          </div>
          <div className="col-span-12 md:col-span-3 md:col-start-5 mt-6 md:mt-0">
            <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3">
              Service area
            </p>
            <p className="font-body text-sm text-foreground">
              NYC &middot; NJ &middot; CT
            </p>
          </div>
          <div className="col-span-12 md:col-span-3 md:col-start-10 mt-6 md:mt-0">
            <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3">
              Focus
            </p>
            <p className="font-body text-sm text-foreground">
              Design infrastructure for law firms
            </p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border">
          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} Lexical. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
