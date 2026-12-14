"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./index.module.css";
import Link from "next/link";

type AnimatedSwiperProps = {
  data: Array<{
    shiftBgImgTowards?: string; // currently supports only left or right
    header: string;
    subtitle: string;
    cta: {
      btnText: string;
      page: string;
    };
    bgImageName: string; // Path relative to public/images/
  }>;
};

export default function Hero({ data }: AnimatedSwiperProps) {
  return (
    <div className={styles["swiper-container"]}>
      <Swiper
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        navigation={true}
        modules={[Navigation, Autoplay, Pagination]}
        className="mySwiper"
        effect="slide"
        autoplay={{
          delay: 1500,
          pauseOnMouseEnter: true,
        }}
        speed={750}
        pagination={{ clickable: true }}
      >
        {data.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className={styles["slide-content"]}>
              {/* Background Image */}
              <div
                className={`${styles["swiper-background"]} ${
                  slide.shiftBgImgTowards
                    ? styles[`shift-${slide.shiftBgImgTowards}`]
                    : ""
                }`}
              >
                <Image
                  src={`/images/${slide.bgImageName}`}
                  alt={slide.header}
                  fill
                  priority={index === 0}
                  quality={90}
                  sizes="100vw"
                  className={styles["hero-image"]}
                />
                {/* Overlay */}
                <div className={styles["swiper-overlay"]} />
                <div className={styles["geometric-overlay"]} />
              </div>

              {/* Content */}
              <div className={styles["content-wrapper"]}>
                <div className={styles["content-container"]}>
                  <div className={styles["text-content"]}>
                    {/* Subtitle */}
                    <div className={styles["subtitle"]}>{slide.subtitle}</div>

                    {/* Header */}
                    <h1 className={styles["header"]}>{slide.header}</h1>

                    {/* Buttons */}
                    <div className={styles["button-container"]}>
                      {/* CTA Button */}
                      <Link href="/contact-us" className={styles["cta-button"]}>
                        {slide.cta.btnText}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
