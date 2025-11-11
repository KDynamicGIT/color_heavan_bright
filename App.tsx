import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ServiceCard from './components/ServiceCard';
import ContactForm from './components/ContactForm';
import { SERVICES } from './constants';
import { ChatBubbleLeftRightIcon } from './components/Icons';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 min-h-screen flex flex-col">
      <Header />
      <main id="home" className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <section className="text-center mb-16 md:mb-24">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text mb-4">
            COLOR HEAVEN
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto">
            We transform your ideas into stunning visual realities. From photo editing to video production, we bring creativity and precision to every project.
          </p>
        </section>

        <section id="services" className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-100">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>
        </section>
        
        <section id="contact-form" className="mb-16 md:mb-24">
          <div className="flex justify-center items-center gap-4 mb-12">
            <ChatBubbleLeftRightIcon className="w-8 h-8 text-cyan-400" />
            <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-100">Have a Project in Mind?</h2>
            <ChatBubbleLeftRightIcon className="w-8 h-8 text-pink-500" />
          </div>
          <ContactForm />
        </section>

      </main>
      <Footer />
    </div>
  );
};

export default App;
