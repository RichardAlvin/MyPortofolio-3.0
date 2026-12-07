'use client'
import React from 'react';
import CollectionPage from '../../components/CollectionPage';
import workCategories from '@/data/work-category.json';

const Page = () => (
  <CollectionPage
    apiPath="works"
    eyebrow="PROJECTS & EXPERIENCE"
    title={<>My <span className="text-cyan-400">Works</span></>}
    description="Here is my work experience and the projects I have worked on, from web and API development to cloud, AI, and IoT."
    categories={workCategories}
    allLabel="All Works"
    itemLabel="works"
  />
);

export default Page;
