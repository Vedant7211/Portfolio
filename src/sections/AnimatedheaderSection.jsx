import AnimatedTextLine from "../components/AnimatedTextLine";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const AnimatedheaderSection = ({
  aboutText,
  subText,
  title,
  textColor,
  withScrollTrigger = false,
}) => {
  const container = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: withScrollTrigger
          ? {
              trigger: container.current,
            }
          : undefined,
      });

      // 2. Animate elements using scoped classes instead of animating the parent container
      tl.from(".hero-title-box", {
        y: 100,
        duration: 1,
        ease: "circ.out",
        opacity: 0,
      });

      tl.from(
        ".hero-subtitle",
        {
          opacity: 0,
          y: "200",
          duration: 1,
          ease: "circ.out",
        },
        "<+0.2",
      );
    },
    { scope: container },
  );
  return (
    <div>
      <div style={{ clipPath: "polygon(0 0, 100% 0%, 100% 100%, 0% 100%)" }}>
        <div className="flex flex-col justify-center gap-12 pt-16 sm:gap-16 sm:pt-28 md:gap-20 md:pt-40 hero-title-box">
          <p
            className={`hero-subtitle font-light text-sm tracking-[.5em] ${textColor} uppercase`}
          >
            {subText}
          </p>
          <div className="px-10">
            <h1
              className={`flex flex-col ${textColor} gap-12 text-4xl uppercase banner-text-responsive sm:gap-16 md:block`}
            >
              {title}
            </h1>
          </div>
        </div>
      </div>

      {/* 4. Removed absolute positioning to allow correct DOM height mapping */}
      <div className={`relative px-10 ${textColor} border-t-2`}>
        <div className="py-4 text-end sm:py-8">
          <AnimatedTextLine
            text={aboutText}
            className={`font-light text-sm ${textColor} uppercase value-text-responsive`}
          />
        </div>
      </div>
    </div>
  );
};

export default AnimatedheaderSection;
