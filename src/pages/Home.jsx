import React from 'react';
import Hero from '../components/Hero';
import Thesis from '../components/Thesis';
import Portfolio from '../components/Portfolio';
import About from '../components/About';
import Contact from '../components/Contact';

export default function Home() {
    return (
        <>
            <Hero />
            <Thesis />
            <Portfolio />
            <About />

            <Contact />
        </>
    );
}
