import React from "react";
import Image from "next/image";
import styles from "./index.module.css";

interface ImgShowcaseProps {
  images: string[];
}

const ImgShowcase: React.FC<ImgShowcaseProps> = ({ images }) => {
  // Duplicate images for infinite scroll effect
  const duplicatedImages = images.concat(images);

  return (
    <div className={styles.container}>
      <div className={styles.track}>
        {duplicatedImages.map((src, index) => {
          const originalIndex = index % images.length;

          return (
            <div key={`${src}-${index}`} className={styles.imageWrapper}>
              <Image
                src={src}
                alt={`Team photo ${originalIndex + 1}`}
                className={styles.image}
                width={400}
                height={300}
                loading="lazy"
                quality={85}
                sizes="(max-width: 768px) 300px, 400px"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ImgShowcase;
