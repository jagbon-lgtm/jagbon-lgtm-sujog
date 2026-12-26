import React from 'react';
import { CategoryLandingTemplate } from '../components/CategoryLandingTemplate';
import { CATEGORY_LANDING_PAGES } from '../data/categoryLandingPages';

export const TraditionalIndianSarees: React.FC = () => {
  return (
    <CategoryLandingTemplate
      config={CATEGORY_LANDING_PAGES['traditional-indian-sarees']}
    />
  );
};
