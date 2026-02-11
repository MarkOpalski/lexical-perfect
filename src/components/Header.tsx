import { motion } from "framer-motion";
import logo from "@/assets/Lexical.svg";

const Header = () => {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 py-6 bg-background/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <div className="container flex items-center justify-between">
        <a href="#">
          <img src={logo} alt="Lexical" className="h-8" />
        </a>
        <a
          href="#contact"
          className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300"
        >
          Get in touch
        </a>
      </div>
    </motion.header>
  );
};

export default Header;
