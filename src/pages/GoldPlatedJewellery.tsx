import React from 'react';
import { CategoryLandingTemplate } from '../components/CategoryLandingTemplate';
import { CATEGORY_LANDING_PAGES } from '../data/categoryLandingPages';

export const GoldPlatedJewellery: React.FC = () => {
  return (
    <CategoryLandingTemplate
      config={CATEGORY_LANDING_PAGES['gold-plated-jewellery']}
    />
  );
};
