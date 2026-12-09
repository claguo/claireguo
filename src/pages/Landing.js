import React, { useState, useEffect, useCallback } from "react";
// import StarlinkChecker from "../components/custom/StarlinkChecker";
import { Link } from "react-router-dom";
import Sketchbook from "../components/custom/Sketchbook";
import CaseStudyGrid from "../components/custom/CaseStudyGrid";
import Pot, { HORSE } from "../components/custom/Pot";
import posthog from "../posthog";

const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const updateMousePosition = (event) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);
  return mousePosition;
};

const useSize = () => {
  const [dimensions, setDimensions] = useState({});
  const ref = useCallback((node) => {
    if (node) {
      const measure = () => {
        const rect = node.getBoundingClientRect();
        setDimensions({
          width: rect.width,
          height: rect.height,
          top: rect.top,
          left: rect.left,
        });
      };
      if (node.complete) {
        measure();
      } else {
        node.onload = () => measure();
      }
    }
  }, []);
  return [ref, dimensions];
};

function InlineLoveCard({ text, src }) {
  const [isHovered, setIsHovered] = useState(false);
  const { x: mouseX, y: mouseY } = useMousePosition();
  const [refImg, { width: imgWidth, height: imgHeight }] = useSize();
  const imgX = isHovered ? mouseX - (imgWidth || 0) / 2 : -1000;
  const imgY = isHovered ? mouseY - (imgHeight || 0) / 2 : -1000;

  return (
    <>
      <span
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`cursor-default transition-colors relative z-10 ${
          isHovered ? "text-pink-light not-italic" : ""
        }`}
      >
        {text}
      </span>
      <img
        className={`z-0 fixed top-0 left-0 pointer-events-none absolute max-w-[600px] max-h-[600px] object-contain ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
        src={src}
        ref={refImg}
        alt={text}
        style={{
          transform: `translate(${imgX}px, ${imgY}px)`,
        }}
      />
    </>
  );
}

function ContactLink({ text, href, onClick }) {
  const handleClick = (event) => {
    posthog.capture("contact_link_clicked", { channel: text });
    onClick?.(event);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="hover:text-pink-light transition-colors cursor-pointer font-sans text-sm"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {text}
    </a>
  );
}

const activities = [
  {
    text: "hanging out with benny",
    src: "https://images.claireguo.com/about/benny.png",
  },
  {
    text: "sitting in the grass",
    src: "https://images.claireguo.com/about/grass.jpeg",
  },
  {
    text: "waiting for it to snow",
    src: "https://images.claireguo.com/about/snow.jpg",
  },
  {
    text: "eating honey bunches of oats",
    src: "https://images.claireguo.com/about/cereal.png",
  },
  {
    text: "learning debussy's arabesques",
    src: "https://images.claireguo.com/about/debussy.jpg",
  },
  {
    text: "reading OUT by natsuo kirino",
    src: "https://images.claireguo.com/about/out.webp",
  },
  {
    text: "listening to fruit fly by leah dou",
    src: "https://images.claireguo.com/about/fruitfly.jpeg",
  },
];

// a bit larger here than among the other pots on /pots
const HORSE_WIDTH = "240px";

function Landing() {
  return (
    <div className="min-h-screen bg-bg-white text-text-default text-md font-mono px-xs lg:px-md py-20">
      <div className="max-w-4xl mx-auto flex flex-col gap-20">
        <div className="relative flex flex-col justify-center">
          <p className="mb-lg">
            hi, i'm <span className="text-pink-light">claire &#9787;</span>
          </p>

          <p className="mb-3xs font-sans text-sm">
            i'm building{" "}
            <a
              href="https://stardrift.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-pink-light"
              onClick={() => posthog.capture("stardrift_link_clicked")}
            >
              Stardrift
            </a>{" "}
            ★
          </p>

          <p className="text-text-subtle mb-lg font-sans text-sm">
            and{" "}
            {activities.map((activity, index) => (
              <span key={activity.text}>
                <InlineLoveCard text={activity.text} src={activity.src} />
                {index < activities.length - 1 && <span>, </span>}
              </span>
            ))}
          </p>

          <div className="flex flex-col gap-1">
            <ContactLink
              text="email"
              onClick={(e) => {
                e.preventDefault();
                window.location = "mailto:claireguo@gmail.com";
              }}
              href="#"
            />
            <ContactLink
              text="linkedin"
              href="https://www.linkedin.com/in/claguo"
            />
            <ContactLink text="github" href="https://github.com/claguo" />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <p className="text-base">case studies &darr;</p>
          <CaseStudyGrid />
        </div>

        <div className="flex flex-col gap-5 mt-10">
          <p className="text-base">things i made &darr;</p>
          <Sketchbook />
          {/* <div
          className="w-[480px] max-w-full"
          style={{ marginLeft: "max(0px, min(480px, calc(100% - 480px)))" }}
        >
          <StarlinkChecker />
        </div> */}
          <Link
            to="/pots"
            aria-label="pots"
            className="block pointer-events-none"
            onClick={() => posthog.capture("pots_opened")}
          >
            <Pot
              pot={HORSE}
              className="pointer-events-auto"
              // 360px in, or flush with the right edge when that doesn't fit
              style={{
                width: HORSE_WIDTH,
                marginLeft: `max(0px, min(360px, calc(100% - ${HORSE_WIDTH})))`,
              }}
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Landing;
