"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Quote } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import styles from "./index.module.css";

type testimonials = {
  bgColor?: string;
  data: Array<{
    desc: string;
    name: string;
    designation: string;
    company_name: string;
    imageUrl?: string;
  }>;
};

export default function Testimonials({ data, bgColor }: testimonials) {
  return (
    <div
      className={styles["testimonial-container"]}
      style={{ backgroundColor: bgColor ? bgColor : "#ffffff" }}
    >
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={50}
        slidesPerView={1}
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: true,
          pauseOnMouseEnter: true,
        }}
        loop={true}
        className={styles["testimonial-swiper"]}
      >
        {data.map((testimonial, index) => (
          <SwiperSlide key={index}>
            <div className={styles["testimonial-slide"]}>
              <div className={styles["quote-icon"]}>
                <Quote size={48} />
              </div>

              <p className={styles["testimonial-description"]}>
                {testimonial.desc}
              </p>

              <div className={styles["testimonial-author"]}>
                <h4 className={styles["author-name"]}>{testimonial.name}</h4>
                <p className={styles["author-designation"]}>
                  {testimonial.designation}
                </p>
                {testimonial.company_name && (
                  <p className={styles["company-name"]}>
                    {testimonial.company_name}
                  </p>
                )}
                {/* Image can be used later if needed: testimonial.imageUrl */}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
