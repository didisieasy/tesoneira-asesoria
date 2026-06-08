import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Employability from "@/components/Employability";
import Resources from "@/components/Resources";
import ChatPreview from "@/components/ChatPreview";
import ContactForm from "@/components/ContactForm";
import AcademicNotice from "@/components/AcademicNotice";
import Footer from "@/components/Footer";

/**
 * Páxina principal da web de Tesoneira Asesoría.
 * Proxecto académico (TFM) — simulación sen backend real.
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Employability />
        <Resources />
        <ChatPreview />
        <ContactForm />
        <AcademicNotice />
      </main>
      <Footer />
    </>
  );
}
