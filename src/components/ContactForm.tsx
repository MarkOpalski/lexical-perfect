import { motion } from "framer-motion";
import { useState } from "react";

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-36 bg-secondary text-secondary-foreground">
      <div className="container">
        <div className="grid grid-cols-12 gap-4">
          <motion.div
            className="col-span-12 md:col-span-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-xs tracking-[0.3em] uppercase text-secondary-foreground/70 mb-8">
              Start here
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-light leading-tight mb-8">
              Get your digital
              <br />
              reliability
              <br />
              <em className="italic">roadmap.</em>
            </h2>
            <p className="font-body text-base text-secondary-foreground/80 leading-relaxed max-w-sm">
              Tell us what's not working. We'll assess your digital
              infrastructure and show you what reliable looks like.
            </p>
          </motion.div>

          <motion.div
            className="col-span-12 md:col-span-5 md:col-start-8 mt-12 md:mt-0"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {submitted ? (
              <div className="flex flex-col justify-center h-full">
                <div className="editorial-rule-accent mb-8" />
                <h3 className="font-display text-3xl font-light mb-4">
                  We'll be in touch.
                </h3>
                <p className="font-body text-sm text-secondary-foreground/80">
                  Expect to hear from us within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label
                    htmlFor="name"
                    className="font-body text-xs tracking-[0.2em] uppercase text-secondary-foreground/70 block mb-3"
                  >
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full bg-secondary-foreground/10 border border-secondary-foreground/30 rounded-md px-4 py-3 font-body text-base text-secondary-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors placeholder:text-secondary-foreground/50"
                    placeholder="Jane Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="firm"
                    className="font-body text-xs tracking-[0.2em] uppercase text-secondary-foreground/70 block mb-3"
                  >
                    Firm name
                  </label>
                  <input
                    id="firm"
                    name="firm"
                    type="text"
                    required
                    className="w-full bg-secondary-foreground/10 border border-secondary-foreground/30 rounded-md px-4 py-3 font-body text-base text-secondary-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors placeholder:text-secondary-foreground/50"
                    placeholder="Doe & Associates"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="font-body text-xs tracking-[0.2em] uppercase text-secondary-foreground/70 block mb-3"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full bg-secondary-foreground/10 border border-secondary-foreground/30 rounded-md px-4 py-3 font-body text-base text-secondary-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors placeholder:text-secondary-foreground/50"
                    placeholder="jane@doelaw.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="problem"
                    className="font-body text-xs tracking-[0.2em] uppercase text-secondary-foreground/70 block mb-3"
                  >
                    What's not working?
                  </label>
                  <textarea
                    id="problem"
                    name="problem"
                    rows={3}
                    className="w-full bg-secondary-foreground/10 border border-secondary-foreground/30 rounded-md px-4 py-3 font-body text-base text-secondary-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors resize-none placeholder:text-secondary-foreground/50"
                    placeholder="Our website hasn't been updated in years..."
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-3 font-body text-sm tracking-[0.15em] uppercase text-secondary-foreground border-b border-secondary-foreground pb-2 hover:text-primary hover:border-primary transition-colors duration-300 mt-4"
                >
                  Send assessment request
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
