import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Drop, Flask, Timer, Eye, Waves, Sun } from '@phosphor-icons/react';
import AnimatedSection from './AnimatedSection';

const steps = [
    {
        id: 1,
        title: 'NAŚWIETLANIE',
        icon: Eye,
        description: 'Światło przechodzi przez obiektyw i pada na kliszę. Halogenki srebra reagują — obraz utajony zostaje zapisany.',
        color: 'from-yellow-500/20 to-transparent',
        detail: 'ISO 400 | f/2.8 | 1/125s',
    },
    {
        id: 2,
        title: 'WYWOŁYWACZ',
        icon: Flask,
        description: 'Odczynnik zamienia utajony obraz w widoczny. Srebro metaliczne tworzy ciemne partie negatywu.',
        color: 'from-safety-orange/20 to-transparent',
        detail: 'D-76 | 20°C | 8 min',
    },
    {
        id: 3,
        title: 'PRZERYWACZ',
        icon: Timer,
        description: 'Kwaśna kąpiel zatrzymuje proces wywoływania. Dokładnie w tej sekundzie, w której chcesz.',
        color: 'from-red-500/20 to-transparent',
        detail: 'Kwas octowy 2% | 30s',
    },
    {
        id: 4,
        title: 'UTRWALACZ',
        icon: Drop,
        description: 'Rozpuszcza nienaświetlone halogenki. To co pozostaje — to Twoje zdjęcie, na zawsze.',
        color: 'from-blue-500/20 to-transparent',
        detail: 'Rapid Fixer | 5 min',
    },
    {
        id: 5,
        title: 'PŁUKANIE',
        icon: Waves,
        description: 'Woda zabiera resztki chemii. Cierpliwość — każda sekunda płukania to lata trwałości odbitki.',
        color: 'from-cyan-500/20 to-transparent',
        detail: 'Bieżąca woda | 20 min',
    },
    {
        id: 6,
        title: 'SUSZENIE',
        icon: Sun,
        description: 'Klisza wisi jak trofeum. Kurz to wróg. Cierpliwość to cnota. Za kilka godzin — odbitka.',
        color: 'from-amber-500/20 to-transparent',
        detail: 'Temp. pokojowa | 2-4h',
    },
];

const ProcessAnimation = () => {
    const [activeStep, setActiveStep] = useState(0);

    return (
        <section className="py-24 px-6 md:px-12 bg-void-black text-silver-halide border-t border-white/10 overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <AnimatedSection>
                    <h2 className="text-4xl sm:text-5xl md:text-8xl font-display font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-safety-orange to-amber-700">
                        PROCES
                    </h2>
                    <p className="font-mono text-xs md:text-sm opacity-50 mb-16 max-w-lg">
                        Od światła do odbitki. 6 kroków, zero skrótów. Kliknij aby poznać każdy etap.
                    </p>
                </AnimatedSection>

                {/* Step indicators — timeline */}
                <AnimatedSection delay={0.1}>
                    <div className="flex items-center justify-between mb-12 max-w-3xl mx-auto">
                        {steps.map((step, i) => {
                            const Icon = step.icon;
                            return (
                                <button
                                    key={step.id}
                                    onClick={() => setActiveStep(i)}
                                    className={`relative flex flex-col items-center group transition-all duration-300 ${i === activeStep ? 'scale-110' : 'opacity-50 hover:opacity-80'
                                        }`}
                                >
                                    <div className={`w-10 h-10 md:w-14 md:h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${i === activeStep
                                            ? 'border-safety-orange bg-safety-orange/10 text-safety-orange'
                                            : i < activeStep
                                                ? 'border-white/30 bg-white/5 text-white/60'
                                                : 'border-white/10 text-white/30'
                                        }`}>
                                        <Icon size={20} weight={i === activeStep ? 'fill' : 'regular'} className="md:hidden" />
                                        <Icon size={28} weight={i === activeStep ? 'fill' : 'regular'} className="hidden md:block" />
                                    </div>
                                    <span className={`font-mono text-[8px] md:text-[10px] mt-2 uppercase tracking-wider transition-colors ${i === activeStep ? 'text-safety-orange' : 'text-white/40'
                                        }`}>
                                        0{step.id}
                                    </span>

                                    {/* Connecting line */}
                                    {i < steps.length - 1 && (
                                        <div className={`absolute top-5 md:top-7 left-full w-[calc(100%-0.5rem)] h-[1px] ${i < activeStep ? 'bg-safety-orange/40' : 'bg-white/10'
                                            }`} style={{ width: '100%', marginLeft: '0.5rem' }} />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </AnimatedSection>

                {/* Active step detail */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeStep}
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -40 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="max-w-3xl mx-auto"
                    >
                        <div className={`border border-white/10 p-8 md:p-12 bg-gradient-to-br ${steps[activeStep].color} relative overflow-hidden`}>
                            {/* Background step number */}
                            <div className="absolute -right-4 -top-8 text-[12rem] md:text-[16rem] font-display font-black text-white/[0.03] leading-none select-none pointer-events-none">
                                0{steps[activeStep].id}
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-6">
                                    {React.createElement(steps[activeStep].icon, {
                                        size: 40,
                                        weight: 'duotone',
                                        className: 'text-safety-orange',
                                    })}
                                    <h3 className="text-3xl md:text-4xl font-display font-bold">
                                        {steps[activeStep].title}
                                    </h3>
                                </div>

                                <p className="font-mono text-sm md:text-base leading-relaxed opacity-80 mb-6">
                                    {steps[activeStep].description}
                                </p>

                                <div className="font-mono text-[10px] md:text-xs text-safety-orange/80 uppercase tracking-widest border-t border-white/10 pt-4">
                                    {steps[activeStep].detail}
                                </div>
                            </div>
                        </div>

                        {/* Navigation buttons */}
                        <div className="flex justify-between mt-6">
                            <button
                                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                                disabled={activeStep === 0}
                                className="font-mono text-sm text-white/40 hover:text-safety-orange disabled:opacity-20 disabled:hover:text-white/40 transition-colors"
                            >
                                ← POPRZEDNI
                            </button>
                            <button
                                onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                                disabled={activeStep === steps.length - 1}
                                className="font-mono text-sm text-white/40 hover:text-safety-orange disabled:opacity-20 disabled:hover:text-white/40 transition-colors"
                            >
                                NASTĘPNY →
                            </button>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default ProcessAnimation;
