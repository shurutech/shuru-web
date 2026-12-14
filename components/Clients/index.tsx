/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./index.css";

type Client = {
  name: string;
  logo: string;
  fullSize?: boolean;
  scale?: number;
  background?: boolean;
  backgroundColor?: string;
};

const clients: Client[] = [
  {
    name: "Gojek",
    logo: "/images/client-logos/Gojek-logo.png",
    // scale: 0.85,
  },
  {
    name: "Paper",
    logo: "/images/client-logos/Paper-logo.svg",
  },
  {
    name: "Equiti",
    logo: "/images/client-logos/Equiti-logo.svg",
    scale: 0.85,
  },
  {
    name: "Kulu",
    logo: "/images/client-logos/Kulu-logo.svg",
    scale: 0.9,
  },
  {
    name: "Gopay",
    logo: "/images/client-logos/Gopay-logo.svg",
    // scale: 0.85,
  },
  {
    name: "PickupCoffee",
    logo: "/images/client-logos/PickupCoffee-logo.png",
  },
  {
    name: "Agriaku",
    logo: "/images/client-logos/Agriaku.webp",
    scale: 1.5,
  },
  {
    name: "Fairatmos",
    logo: "/images/client-logos/Fairatmos-logo.webp",
    scale: 1.1,
  },
  {
    name: "BalioTech",
    logo: "/images/client-logos/BalioTech-logo.svg",
  },
  {
    name: "Mosaic",
    logo: "/images/client-logos/Mosaic.webp",
    scale: 0.9,
  },
  {
    name: "Halodoc",
    logo: "/images/client-logos/Halodoc.webp",
  },
  {
    name: "Viditec",
    logo: "/images/client-logos/Viditec-logo.webp",
  },
  {
    name: "Acuasam",
    logo: "/images/client-logos/Acuasam-logo.webp",
  },
  {
    name: "Finaimo",
    logo: "/images/client-logos/Finaimo-logo.webp",
    scale: 1.2,
  },
  {
    name: "Glomopay",
    logo: "/images/client-logos/Glomopay-logo.webp",
  },
  {
    name: "Connected Health",
    logo: "/images/client-logos/Connected-Health-logo.webp",
    scale: 1.1,
  },
  {
    name: "Tenderd",
    logo: "/images/client-logos/Tenderd-logo.webp",
  },
  {
    name: "Modern Foundry",
    logo: "/images/client-logos/Modern-Foundry-logo.webp",
  },
  {
    name: "Japfa",
    logo: "/images/client-logos/Japfa-logo.webp",
    scale: 1.2,
  },
  {
    name: "BoardRoom",
    logo: "/images/client-logos/BoardRoom-logo.webp",
    // scale: 1.1,
  },
  {
    name: "DP Jewellers",
    logo: "/images/client-logos/DPJ-logo.webp",
    scale: 1.7,
  },
  {
    name: "Pluvia",
    logo: "/images/client-logos/Pluvia-logo.webp",
    fullSize: true,
  },
  {
    name: "AugMind",
    logo: "/images/client-logos/AugMind-logo.webp",
    fullSize: true,
    scale: 1.0,
  },
  {
    name: "Torbay Council",
    logo: "/images/client-logos/TorbayCouncil-logo.webp",
    fullSize: true,
    scale: 1.15,
  },
  {
    name: "Nomadic Advisory",
    logo: "/images/client-logos/NomadicAdvisory-logo.webp",
    fullSize: true,
  },
  {
    name: "AlphaForm",
    logo: "/images/client-logos/AlphaForm-logo.png",
    fullSize: true,
  },
  {
    name: "Carboledger",
    logo: "/images/client-logos/Carboledger-logo.png",
    fullSize: true,
    scale: 2.0,
  },
  {
    name: "Cerofy",
    logo: "/images/client-logos/Cerofy-logo.webp",
    fullSize: true,
    scale: 0.7,
  },
  {
    name: "Credit Help India",
    logo: "/images/client-logos/CreditHelpIndia-logo.webp",
    fullSize: true,
    scale: 1.0,
  },
  {
    name: "Inta",
    logo: "/images/client-logos/Inta-logo.png",
    fullSize: true,
    scale: 1.4,
  },
  {
    name: "Confident Pose",
    logo: "/images/client-logos/ConfidentPose-logo.png",
    fullSize: true,
    scale: 2.0,
  },
  {
    name: "Leadership HQ",
    logo: "/images/client-logos/LeadershipHQ-logo.jpeg",
    fullSize: true,
    scale: 1.2,
  },
  {
    name: "My Threapy  Alliance",
    logo: "/images/client-logos/MTA-logo.png",
    scale: 1.3,
    fullSize: true,
  },
  {
    name: "Quicklend",
    logo: "/images/client-logos/Quicklend-logo.png",
    fullSize: true,
    scale: 1.3,
  },
  {
    name: "Uttara Labs",
    logo: "/images/client-logos/UttaraLabs-logo.png",
    fullSize: true,
    scale: 1.0,
  },
  {
    name: "Zluri",
    logo: "/images/client-logos/Zluri-logo.svg",
    fullSize: true,
    scale: 0.7,
  },
  {
    name: "Inviz AI",
    logo: "/images/client-logos/InvizAI-logo.png",
    scale: 1.6,
    fullSize: true,
  },
  {
    name: "Journee",
    logo: "/images/client-logos/Journee-logo.png",
    fullSize: true,
    scale: 1.0,
  },
  {
    name: "Monk Hill",
    logo: "/images/client-logos/MonkHill-logo.png",
    fullSize: true,
    scale: 1.5,
  },
  {
    name: "Herald Fire Prevention Council",
    logo: "/images/client-logos/HeraldFirePreventionCouncil-logo.webp",
    fullSize: true,
    scale: 1.5,
  },
  // {
  //   name: "Montr AI",
  //   logo: "/images/client-logos/MontrAI-logo.png",
  //   fullSize: true,
  //   scale: 1.6,
  // },
  {
    name: "SIHA",
    logo: "/images/client-logos/SIHA-logo.webp",
    // background: true,
    // backgroundColor: "#070707",
    scale: 2.0,
  },
  {
    name: "Happy Skin",
    logo: "/images/client-logos/HappySkin-logo.webp",
    scale: 2.5,
  },
  {
    name: "Code Ignition",
    logo: "/images/client-logos/codeIgnition-logo.webp",
    scale: 3.7,
  },
  {
    name: "Echovane",
    logo: "/images/client-logos/echovane-logo.webp",
    scale: 1.1,
  },
  {
    name: "Smart Arrivals",
    logo: "/images/client-logos/smartArrivals-logo.webp",
    scale: 1.3,
  },
  {
    name: "Green Future Projects",
    logo: "/images/client-logos/gfp-logo.webp",
    scale: 2.5,
  },
  {
    name: "Pepper Tap",
    logo: "/images/client-logos/pepperTap-logo.webp",
    scale: 1.2,
  },
  {
    name: "Nova",
    logo: "/images/client-logos/Nova-logo.webp",
    scale: 2,
  },
];

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

export default function Clients() {
  const slides = chunk(clients, 100);

  return (
    <section className="clients-wrap">
      <div className="clients-container">
        <header className="clients-head">
          <h2 className="clients-title">Our Valued Clients</h2>
          <p className="clients-subtitle">
            Every logo here tells a story of shared success. We have led digital
            transformation for startups and enterprises alike, building fast,
            modern, and resilient systems at scale.
          </p>
        </header>

        <div className="clients-row" role="list">
          {slides.flat().map((c, idx) => (
            <div
              key={`${c.name}-${idx}`}
              className={`clients-card${c.background ? " clients-card--bg" : ""}`}
              role="listitem"
              style={
                c.background
                  ? { backgroundColor: c.backgroundColor || undefined }
                  : undefined
              }
            >
              <img
                src={c.logo}
                alt={c.name}
                className={`clients-logo${c.fullSize ? " clients-logo--full" : ""}`}
                style={c.scale ? { transform: `scale(${c.scale})` } : undefined}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
