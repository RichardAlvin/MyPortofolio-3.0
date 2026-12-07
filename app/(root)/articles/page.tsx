'use client'
import React from 'react';
import CollectionPage from '../../components/CollectionPage';
import articleCategories from '@/data/article-category.json';

const Page = () => (
  <CollectionPage
    apiPath="articles"
    eyebrow="WRITING & RESEARCH"
    title={<>My <span className="text-cyan-400">Articles</span></>}
    description="Here is the source of knowledge. Writing based on mood, not my routine."
    categories={articleCategories}
    allLabel="All Articles"
    itemLabel="articles"
  />
);

export default Page;
