/* eslint-disable @next/next/no-img-element */
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import styles from "./index.module.css";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

interface SwiperCardData {
  id: string | number;
  image?: string;
  title: string;
  subtext: string;
  iconSvg?: string;
  // iconComponent?: React.ReactElement;
  // href?: string;
}

interface CustomSwiperProps {
  hoverDisabled?: boolean;
  cardBgColor?: string;
  gridBgColor?: string;
  headingColor?: string;
  subtextColor?: string;
  cardRounded?: boolean;
  cards: SwiperCardData[];
  cardImageCss?: string;
  imageContainerCss?: string;
}

const CustomSwiper: React.FC<CustomSwiperProps> = ({
  cards,
  hoverDisabled = false,
  cardImageCss = "",
  imageContainerCss = "",
  cardBgColor,
  gridBgColor,
  headingColor,
  subtextColor,
  cardRounded,
}) => {
  const renderCard = (
    card: SwiperCardData,
    bgColor = "#ffffff",
    headingColor = "#000000",
    subtextColor = "#767676"
  ) => {
    const cardContent = (
      <div
        className={
          hoverDisabled ? `${styles.card} ${styles.noHover}` : styles.card
        }
        style={{
          backgroundColor: bgColor,
          borderRadius: cardRounded ? "12px" : "0",
        }}
      >
        {card.image ? (
          <div className={imageContainerCss || styles.imageContainer}>
            <img
              src={card.image}
              alt={card.title}
              className={cardImageCss || styles.image}
              style={{ borderRadius: cardRounded ? "12px" : "0" }}
            />
          </div>
        ) : card.iconSvg ? (
          <div className={styles.iconContainer}>
            <span dangerouslySetInnerHTML={{ __html: card.iconSvg }} />
          </div>
        ) : null}
        <h3 className={styles.title} style={{ color: headingColor }}>
          {card.title}
        </h3>
        <p className={styles.subtext} style={{ color: subtextColor }}>
          {card.subtext}
        </p>
      </div>
    );

    // Commented out href functionality
    // if (card.href) {
    //   return (
    //     <Link href={card.href} className={styles.cardLink}>
    //       {cardContent}
    //     </Link>
    //   );
    // }

    return cardContent;
  };

  return (
    <div
      className={styles.swiperContainer}
      style={{ backgroundColor: gridBgColor ? gridBgColor : "#ffffff" }}
    >
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={20}
        breakpoints={{
          575: { slidesPerView: 1, spaceBetween: 0 },
          768: { slidesPerView: 2, spaceBetween: 0 },
          990: { slidesPerView: 3, spaceBetween: 0 },
        }}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        loop={true}
        className={styles.swiper}
      >
        {cards.map((card) => (
          <SwiperSlide key={card.id} className={styles.swiperSlide}>
            {renderCard(card, cardBgColor, headingColor, subtextColor)}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CustomSwiper;
