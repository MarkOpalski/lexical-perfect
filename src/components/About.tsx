import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="py-24 md:py-36 bg-secondary text-secondary-foreground">
      <div className="container">
        <div className="grid grid-cols-12 gap-4">
          <motion.div
            className="col-span-12 md:col-span-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-xs tracking-[0.3em] uppercase text-secondary-foreground/50 mb-8 md:mb-0 md:sticky md:top-8">
              Our approach
            </p>
          </motion.div>

          <motion.div
            className="col-span-12 md:col-span-7 md:col-start-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-display text-4xl md:text-6xl font-light leading-tight mb-12">
              Practice infrastructure,
              <br />
              <em className="italic">not websites.</em>
            </h2>

            <div className="space-y-6 font-body text-base text-secondary-foreground/70 leading-relaxed max-w-xl">
              <p>
                Law firms shouldn't spend their time managing websites,
                troubleshooting portals, or worrying about whether prospects can
                reach them. That's operational overhead — not legal practice.
              </p>
              <p>
                Lexical builds the design infrastructure that keeps the digital
                side of your practice running smoothly. We handle the systems
                that connect you to clients: responsive websites, secure client
                portals, brand frameworks, and the ongoing maintenance that
                prevents small problems from becoming client-facing failures.
              </p>
              <p>
                Our approach is rooted in 20+ years of enterprise UX and
                human-computer interaction principles. We don't build generic
                legal websites. We design systems that respect how attorneys
                actually work.
              </p>
            </div>

            <div className="mt-16 pt-8 border-t border-secondary-foreground/10">
              <p className="font-body text-xs tracking-[0.3em] uppercase text-secondary-foreground/40 mb-6">
                Region
              </p>
              <p className="font-display text-2xl font-light text-secondary-foreground">
                New York City &middot; New Jersey &middot; Connecticut
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
