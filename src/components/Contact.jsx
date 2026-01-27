import React from 'react';

const Contact = () => {
    return (
        <section id="sygnal" className="min-h-[50vh] py-24 px-6 md:px-12 bg-safety-orange text-void-black flex flex-col justify-center">
            <div className="max-w-4xl mx-auto w-full text-center">
                <h2 className="text-6xl md:text-9xl font-display font-black mb-8">
                    SYGNAŁ
                </h2>

                <p className="font-mono text-lg md:text-xl font-bold mb-12 max-w-xl mx-auto">
                    CHCESZ DOŁĄCZYĆ DO LABORATORIUM?
                    <br />NADADAJ KOMUNIKAT.
                </p>

                <a
                    href="mailto:kontakt@mdk5.pl"
                    className="inline-block border-4 border-void-black px-12 py-4 font-mono text-xl font-bold hover:bg-void-black hover:text-safety-orange transition-all duration-300 uppercase tracking-widest"
                >
                    NADAJ WIADOMOŚĆ
                </a>

                <div className="mt-24 grid grid-cols-2 gap-8 font-mono text-xs uppercase border-t-2 border-void-black pt-8 text-left">
                    <div>
                        <span className="block font-bold">LOKALIZACJA</span>
                        MDK5, BYDGOSZCZ
                    </div>
                    <div className="text-right">
                        <span className="block font-bold">COPYRIGHT</span>
                        © 2026 AF PROJECT
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
