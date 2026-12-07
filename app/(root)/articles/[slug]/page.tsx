"use client";
import React from "react";
import CollectionDetail from "../../../components/CollectionDetail";

const Page = () => (
  <CollectionDetail
    apiPath="articles"
    responseKey="article"
    backLabel="Back to Articles"
    relatedTitle="Related Articles"
    itemLabel="Articles"
  />
);

export default Page;
