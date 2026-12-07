"use client";
import React from "react";
import CollectionDetail from "../../../components/CollectionDetail";

const Page = () => (
  <CollectionDetail
    apiPath="works"
    responseKey="work"
    backLabel="Back to Works"
    relatedTitle="Related Works"
    itemLabel="Works"
  />
);

export default Page;
