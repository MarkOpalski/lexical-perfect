import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-end pb-20 md:pb-32 pt-24 md:pt-32 overflow-hidden">
      {/* Editorial grid lines */}
      <div className="editorial-grid-line left-[8.33%] hidden md:block" />
      <div className="editorial-grid-line left-[33.33%] hidden md:block" />
      <div className="editorial-grid-line right-[8.33%] hidden md:block" />

      <div className="container relative z-10">
        <div className="grid grid-cols-12 gap-4">
          <motion.div
            className="col-span-12 md:col-span-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6">
              NYC &middot; NJ &middot; CT
            </p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight text-foreground">
              Design
              <br />
              infrastructure
              <br />
              for firms focused
              <br />
              on <em className="font-light italic text-primary">practicing law.</em>
            </h1>
          </motion.div>

          <motion.div
            className="col-span-12 md:col-span-3 md:col-start-10 flex flex-col justify-end mt-12 md:mt-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-8">
              We build the systems that keep the digital side of your practice running — so you never think about it.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 font-body text-sm tracking-[0.15em] uppercase text-foreground border-b border-foreground pb-2 hover:text-primary hover:border-primary transition-colors duration-300 w-fit"
            >
              Get your reliability roadmap
              <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 editorial-rule"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
        />
      </div>

      {/* Issue number - editorial detail */}
      <motion.div
        className="absolute top-8 right-8 font-body text-xs tracking-[0.3em] uppercase text-muted-foreground hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        Est. 2024
      </motion.div>
    </section>
  );
};

export default Hero;
