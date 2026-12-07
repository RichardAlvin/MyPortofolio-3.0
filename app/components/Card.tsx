import React from 'react';
import "./Card.css";
import { formatDate } from "@/app/utils/dateFormatter";
import Image from "next/image";

export type DataCard = {
  id: string;
  title: string;
  slug: string;
  image: string;
  category: string;
  createdAt: string;
}

interface CardProps {
  data: DataCard;
  basePath: string;
}

const Card: React.FC<CardProps> = ({ data, basePath }) => {
  if (!data) return null;

  return (
    <a className="card-link" href={`/${basePath}/${data.slug}`}>
      <div className="card">
        <div className="card-image">
          {data.image ? (
            <Image
              src={data.image}
              alt={data.title}
              width={640}
              height={360}
              className="image"
            />
          ) : (
            // Belum ada cover: tampilkan placeholder, jangan render <img src="">
            <div className="card-image-placeholder" aria-hidden>
              <span>{(data.category || "Work").toUpperCase()}</span>
            </div>
          )}
        </div>
        <div className="card-content">
          <span className="card-category">{data.category || "Uncategorized"}</span>
          <h3>{data.title}</h3>
          <p className="card-date">{formatDate(data.createdAt)}</p>
        </div>
      </div>
    </a>
  );
};

export default Card;