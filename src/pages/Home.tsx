import React from 'react';
import { Hero } from '../components/home/Hero';
import { StoryStrip } from '../components/home/StoryStrip';
import { Signatures } from '../components/home/Signatures';
import { MoreToTry } from '../components/home/MoreToTry';
import { CategoryIndex } from '../components/home/CategoryIndex';
import { WhyChoose } from '../components/home/WhyChoose';
import { CraftBand } from '../components/home/CraftBand';
import { AboutTeaser } from '../components/home/AboutTeaser';
import { HoursLocation } from '../components/home/HoursLocation';
import { ClosingCta } from '../components/home/ClosingCta';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <StoryStrip />
      <Signatures />
      <MoreToTry />
      <CategoryIndex />
      <WhyChoose />
      <CraftBand />
      <AboutTeaser />
      <HoursLocation />
      <ClosingCta />
    </div>
  );
};
