"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StatBox {
  id: string;
  percentage: string;
  description: string;
  position: {
    top?: string;
    bottom?: string;
    right: string;
  };
  bgColor: string;
  textColor: string;
  scrollStart: number;
  scrollEnd: number;
}

const statBoxes: StatBox[] = [
  {
    id: "box1",
    percentage: "58%",
    description: "Increase in pick up point use",
    position: { top: "5%", right: "30%" },
    bgColor: "bg-[#def54f]",
    textColor: "text-[#111]",
    scrollStart: 400,
    scrollEnd: 600,
  },
  {
    id: "box2",
    percentage: "23%",
    description: "Decreased in customer phone calls",
    position: { bottom: "5%", right: "35%" },
    bgColor: "bg-[#6ac9ff]",
    textColor: "text-[#111]",
    scrollStart: 600,
    scrollEnd: 800,
  },
  {
    id: "box3",
    percentage: "27%",
    description: "Increase in pick up point use",
    position: { top: "5%", right: "10%" },
    bgColor: "bg-[#333]",
    textColor: "text-white",
    scrollStart: 800,
    scrollEnd: 1000,
  },
  {
    id: "box4",
    percentage: "40%",
    description: "Decreased in customer phone calls",
    position: { bottom: "5%", right: "12.5%" },
    bgColor: "bg-[#fa7328]",
    textColor: "text-[#111]",
    scrollStart: 1000,
    scrollEnd: 1200,
  },
];

const headlineLetters = [
  "W", "E", "L", "C", "O", "M", "E", "\u00A0",
  "I", "T", "Z", "F", "I", "Z", "Z",
];

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const valueAddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const car = carRef.current;
    const trail = trailRef.current;
    const section = sectionRef.current;
    const valueAdd = valueAddRef.current;

    if (!car || !trail || !section || !valueAdd) return;

    const carWidth = 200;
    const endX = window.innerWidth - carWidth - 50;

    // Get letter positions
    const letterOffsets = lettersRef.current.map((letter) =>
      letter ? letter.offsetLeft : 0
    );
    const valueRect = valueAdd.getBoundingClientRect();

    // Initial load animation for letters
    gsap.fromTo(
      lettersRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 0.3,
        y: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power2.out",
        delay: 0.3,
      }
    );

    // Car animation with scroll
    const carAnimation = gsap.to(car, {
      x: endX,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        pin: trackRef.current,
        onUpdate: (self) => {
          const carX = gsap.getProperty(car, "x") as number;
          const carCenterX = carX + carWidth / 2;

          // Reveal letters as car passes
          lettersRef.current.forEach((letter, i) => {
            if (letter) {
              const letterX = valueRect.left + letterOffsets[i];
              if (carCenterX >= letterX) {
                letter.style.opacity = "1";
                letter.style.color = "#def54f";
              } else {
                letter.style.opacity = "0.3";
                letter.style.color = "#111";
              }
            }
          });

          // Update trail width
          gsap.set(trail, { width: carCenterX });
        },
      },
    });

    // Stat boxes animations
    statBoxes.forEach((box) => {
      gsap.to(`#${box.id}`, {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: section,
          start: `top+=${box.scrollStart} top`,
          end: `top+=${box.scrollEnd} top`,
          scrub: true,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[200vh] bg-[#121212]"
    >
      <div
        ref={trackRef}
        className="sticky top-0 h-screen w-full flex items-center justify-center bg-[#d1d1d1] overflow-hidden"
      >
        {/* Road */}
        <div className="relative w-full h-[200px] bg-[#1e1e1e] overflow-hidden">
          {/* Trail */}
          <div
            ref={trailRef}
            className="absolute top-0 left-0 h-full bg-[#45db7d] z-[1]"
            style={{ width: 0 }}
          />

          {/* Headline */}
          <div
            ref={valueAddRef}
            className="absolute top-[15%] left-[5%] z-[5] flex gap-[0.3rem]"
          >
            {headlineLetters.map((letter, index) => (
              <span
                key={index}
                ref={(el) => { lettersRef.current[index] = el; }}
                className="text-[clamp(3rem,8vw,8rem)] font-bold text-[#111] opacity-0 select-none"
              >
                {letter}
              </span>
            ))}
          </div>

          {/* Car */}
          <div
            ref={carRef}
            className="absolute top-0 left-0 z-10 h-[200px] w-[200px]"
          >
            <svg
              viewBox="0 0 200 100"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Car body */}
              <ellipse cx="100" cy="75" rx="90" ry="20" fill="#333" />
              <path
                d="M20 75 Q20 45 50 40 L80 35 Q100 25 120 35 L150 40 Q180 45 180 75"
                fill="#e74c3c"
              />
              <path
                d="M55 40 L75 28 Q100 20 125 28 L145 40"
                fill="#c0392b"
              />
              {/* Windows */}
              <path
                d="M65 35 L80 28 Q100 22 120 28 L135 35"
                fill="#87ceeb"
                opacity="0.7"
              />
              {/* Wheels */}
              <circle cx="45" cy="75" r="18" fill="#222" />
              <circle cx="45" cy="75" r="10" fill="#555" />
              <circle cx="155" cy="75" r="18" fill="#222" />
              <circle cx="155" cy="75" r="10" fill="#555" />
              {/* Headlight */}
              <ellipse cx="175" cy="55" rx="5" ry="8" fill="#fff9c4" />
              {/* Tail light */}
              <ellipse cx="25" cy="55" rx="5" ry="8" fill="#e74c3c" />
            </svg>
          </div>

          {/* Stat boxes */}
          {statBoxes.map((box) => (
            <div
              key={box.id}
              id={box.id}
              className={`absolute z-[5] p-[30px] rounded-[10px] opacity-0 ${box.bgColor} ${box.textColor}`}
              style={{
                top: box.position.top,
                bottom: box.position.bottom,
                right: box.position.right,
                transform: "translateY(20px)",
              }}
            >
              <div className="flex flex-col gap-[5px]">
                <span className="text-[clamp(2rem,4vw,58px)] font-semibold leading-none">
                  {box.percentage}
                </span>
                <span className="text-[14px] md:text-[16px] lg:text-[18px] max-w-[200px]">
                  {box.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
