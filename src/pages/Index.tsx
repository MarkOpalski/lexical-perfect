import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FrictionQuestions from "@/components/FrictionQuestions";
import About from "@/components/About";
import Specialties from "@/components/Specialties";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <FrictionQuestions />
      <About />
      <Specialties />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Index;
