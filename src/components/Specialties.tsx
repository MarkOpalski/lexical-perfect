import { motion } from "framer-motion";

const specialties = [
  {
    title: "Website Design & Development",
    description: "Responsive, fast-loading sites built to convert prospects into clients.",
  },
  {
    title: "Client Portal Systems",
    description: "Secure, reliable portals your clients can actually use without calling for help.",
  },
  {
    title: "Brand Identity",
    description: "Visual systems that communicate competence before you say a word.",
  },
  {
    title: "Infrastructure Maintenance",
    description: "Ongoing care so small problems never become client-facing failures.",
  },
  {
    title: "Legal Practice UX",
    description: "Interfaces designed around how attorneys actually work — not how tech companies think they should.",
  },
];

const Specialties = () => {
  return (
    <section className="py-24 md:py-36">
      <div className="container">
        <div className="grid grid-cols-12 gap-4 mb-16">
          <div className="col-span-12 md:col-span-3">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground">
              What we do
            </p>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-5">
            <h2 className="font-display text-4xl md:text-5xl font-light leading-tight text-foreground">
              The systems behind
              <br />
              <em className="italic">your practice.</em>
            </h2>
          </div>
        </div>

        {specialties.map((item, index) => (
          <motion.div
            key={index}
            className="grid grid-cols-12 gap-4 py-8 border-t border-border group"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="col-span-1 hidden md:block">
              <span className="font-display text-sm text-muted-foreground italic">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="col-span-12 md:col-span-5">
              <h3 className="font-display text-2xl font-light text-foreground group-hover:text-primary transition-colors duration-300">
                {item.title}
              </h3>
            </div>
            <div className="col-span-12 md:col-span-4 md:col-start-8 flex items-center">
              <p className="font-body text-sm text-muted-foreground leading-relaxed mt-2 md:mt-0">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Specialties;
