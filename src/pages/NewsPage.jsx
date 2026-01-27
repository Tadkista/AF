import React from 'react';

const NewsPage = () => {
    return (
        <div className="min-h-screen bg-void-black text-silver-halide pt-32 px-6 md:pl-32">
            <h1 className="text-6xl font-display font-bold mb-12">AKTUALNOŚCI</h1>
            <div className="border-l border-safety-orange pl-8 space-y-12 max-w-4xl">
                <article>
                    <span className="font-mono text-safety-orange text-sm">25.01.2026</span>
                    <h2 className="text-3xl font-bold mt-2 mb-4">Warsztaty z koloru C-41</h2>
                    <p className="font-mono opacity-80 leading-relaxed">
                        Ruszyły zapisy na zaawansowany kurs wywoływania w procesie C-41.
                        Wymagana znajomość podstaw pracy w ciemni. Zapewniamy odczynniki Tetenal.
                    </p>
                </article>

                <article>
                    <span className="font-mono text-safety-orange text-sm">12.01.2026</span>
                    <h2 className="text-3xl font-bold mt-2 mb-4">Wystawa Końcowa "Światłocień"</h2>
                    <p className="font-mono opacity-80 leading-relaxed">
                        Zapraszamy na wernisaż prac uczestników grupy zaawansowanej.
                        Piątek, godzina 18:00, Sala Lustrzana MDK5.
                    </p>
                </article>

                <article>
                    <span className="font-mono text-safety-orange text-sm">05.01.2026</span>
                    <h2 className="text-3xl font-bold mt-2 mb-4">Nowy powiększalnik w labie</h2>
                    <p className="font-mono opacity-80 leading-relaxed">
                        Dzięki wsparciu rady rodziców zakupiliśmy Durst M605.
                        Można już rezerwować terminy na mały obrazek i średni format.
                    </p>
                </article>
            </div>
        </div>
    );
};

export default NewsPage;
