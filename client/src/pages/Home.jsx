import React from 'react';
import Hero from '../components/home/Hero';
import ImpactStats from '../components/home/ImpactStats';
import TeamSection from '../components/home/TeamSection';
import FarmerStories from '../components/home/FarmerStories';
import ContactSection from '../components/home/ContactSection';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            <ImpactStats />
            <TeamSection />
            <FarmerStories />
            <ContactSection />
        </div>
    );
};

export default Home;
