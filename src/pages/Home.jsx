import React from 'react';
import Hero from '../components/Hero';
import Manifesto from '../components/Manifesto';
import Workshop from '../components/Workshop';
import LatestPosts from '../components/LatestPosts';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <>
            <Hero />
            <Manifesto />
            <Workshop />
            <LatestPosts />
            <Contact />
        </>
    );
};

export default Home;
