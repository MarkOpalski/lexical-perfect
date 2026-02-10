import { motion } from "framer-motion";

const questions = [
  {
    question: "Is your website costing you leads?",
    detail:
      "Prospects check your site before they call. If it's slow, broken, or outdated, they move on — and you never know.",
  },
  {
    question: "Spending your time fixing digital tools?",
    detail:
      "Every hour troubleshooting a portal or updating a page is an hour not spent on billable work.",
  },
  {
    question: "Worried clients can't reach you?",
    detail:
      "Contact forms that don't send, portals that lock out — these aren't minor annoyances. They're practice risks.",
  },
];

const FrictionQuestions = () => {
  return (
    <section className="py-24 md:py-36">
      <div className="container">
        <div className="grid grid-cols-12 gap-4 mb-16">
          <div className="col-span-12 md:col-span-3">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground sticky top-8">
              The problem
            </p>
          </div>
        </div>

        <div className="space-y-0">
          {questions.map((item, index) => (
            <motion.div
              key={index}
              className="grid grid-cols-12 gap-4 py-12 md:py-16 border-t border-border"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="col-span-1 hidden md:block">
                <span className="font-display text-lg text-muted-foreground italic">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="col-span-12 md:col-span-7">
                <h2 className="font-display text-3xl md:text-5xl font-light leading-tight text-foreground">
                  {item.question}
                </h2>
              </div>
              <div className="col-span-12 md:col-span-3 md:col-start-10 flex items-end">
                <p className="font-body text-sm text-muted-foreground leading-relaxed mt-4 md:mt-0">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FrictionQuestions;
