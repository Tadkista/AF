import React from 'react';
import AnimatedSection from './AnimatedSection';
import Footer from './Footer';

const Contact = () => {
    return (
        <section id="sygnal" className="min-h-[50vh] py-24 px-6 md:px-12 bg-safety-orange text-void-black flex flex-col justify-center">
            <div className="max-w-4xl mx-auto w-full text-center">
                <AnimatedSection>
                    <h2 className="text-6xl md:text-9xl font-display font-black mb-8">
                        SYGNAŁ
                    </h2>
                </AnimatedSection>

                <AnimatedSection delay={0.1}>
                    <p className="font-mono text-lg md:text-xl font-bold mb-12 max-w-xl mx-auto">
                        CHCESZ DOŁĄCZYĆ DO LABORATORIUM?
                        <br />NADAJ KOMUNIKAT.
                    </p>
                </AnimatedSection>

                <AnimatedSection delay={0.2}>
                    <a
                        href="mailto:kontakt@mdk5.pl"
                        className="inline-block border-4 border-void-black px-12 py-4 font-mono text-xl font-bold hover:bg-void-black hover:text-safety-orange transition-all duration-300 uppercase tracking-widest"
                    >
                        NADAJ WIADOMOŚĆ
                    </a>
                </AnimatedSection>

                <AnimatedSection delay={0.3}>
                    <div className="mt-24">
                        <Footer />
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
};

export default Contact;
