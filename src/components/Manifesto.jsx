import React from 'react';
import AnimatedSection from './AnimatedSection';

const Manifesto = () => {
    return (
        <section id="manifest" className="min-h-screen py-24 px-6 md:px-12 border-t border-white/10 bg-void-black text-silver-halide flex items-center">
            <div className="max-w-4xl mx-auto">
                <AnimatedSection>
                    <h2 className="text-5xl md:text-8xl font-display font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-silver-halide to-gray-600 opacity-90">
                        MANIFEST
                    </h2>
                </AnimatedSection>

                <div className="space-y-8 font-mono text-sm md:text-lg leading-relaxed max-w-2xl">
                    <AnimatedSection delay={0.1}>
                        <p>
                            <span className="text-safety-orange font-bold mr-2">01.</span>
                            Tu nie ma filtrów z Instagrama. Nie ma AI, która poprawi Ci cerę.
                            Jesteśmy my, ciemnia i chemia, która zostaje pod paznokciami.
                        </p>
                    </AnimatedSection>

                    <AnimatedSection delay={0.2}>
                        <p>
                            <span className="text-safety-orange font-bold mr-2">02.</span>
                            Uczymy patrzeć, a nie tylko klikać. Jeśli szukasz lajków, idź na TikToka.
                            Jeśli szukasz prawdy, zapraszamy do piwnicy.
                        </p>
                    </AnimatedSection>

                    <AnimatedSection delay={0.3}>
                        <p className="pt-8 text-xs uppercase tracking-widest opacity-50">
                            // FOTOGRAFIA ANALOGOWA MDK5 // EST. {new Date().getFullYear()}
                        </p>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
};

export default Manifesto;
