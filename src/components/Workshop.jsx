import React from 'react';
import AnimatedSection from './AnimatedSection';

const Workshop = () => {
    return (
        <section id="warsztat" className="min-h-screen py-24 px-6 md:px-12 bg-void-black text-silver-halide border-t border-white/10 flex items-center">
            <div className="max-w-6xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <AnimatedSection>
                        <div>
                            <h2 className="text-5xl md:text-8xl font-display font-bold mb-12 text-stroke text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.5)]">
                                WARSZTAT
                            </h2>
                            <p className="font-mono text-sm leading-relaxed mb-8 border-l border-safety-orange pl-4">
                                Mamy powiększalniki starsze od Twoich rodziców i aparaty, które pamiętają czasy bez internetu. One nie wybaczają błędów.
                            </p>
                        </div>
                    </AnimatedSection>

                    <div className="space-y-12">
                        <AnimatedSection delay={0.1}>
                            <div className="group cursor-pointer">
                                <h3 className="text-2xl font-bold mb-2 group-hover:text-safety-orange transition-colors">01 / PROCES</h3>
                                <p className="font-mono text-xs opacity-60">
                                    Od zakładania filmu po ostatnie płukanie odbitki. Żadnych skrótów.
                                    Tylko Ty, ciemność i czerwona żarówka.
                                </p>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <div className="group cursor-pointer">
                                <h3 className="text-2xl font-bold mb-2 group-hover:text-safety-orange transition-colors">02 / CHEMIA</h3>
                                <p className="font-mono text-xs opacity-60">
                                    Wywoływacz, przerywacz, utrwalacz. Zapach, którego nie zapomnisz.
                                    Nauczymy Cię mieszać odczynniki jak alchemik.
                                </p>
                            </div>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <div className="group cursor-pointer">
                                <h3 className="text-2xl font-bold mb-2 group-hover:text-safety-orange transition-colors">03 / SPRZĘT</h3>
                                <p className="font-mono text-xs opacity-60">
                                    Zenit, Praktica, Canon A-1.
                                    Jeśli myślisz, że aparat robi zdjęcie - wyprowadzimy Cię z błędu.
                                </p>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Workshop;
