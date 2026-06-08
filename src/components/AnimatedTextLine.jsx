import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);
const AnimatedTextLine = ({ text, className }) => {
  const containerRef = useRef(null);
  const lineRefs = useRef([]);
  const lines = text.split("\n").filter((line) => line.trim() !== "");
 useGSAP(() => {
   // Filter out any null values that React might leave during renders
   const targets = lineRefs.current.filter(Boolean);

   if (targets.length > 0) {
     gsap.from(targets, {
       y: 100,
       opacity: 0,
       duration: 1,
       stagger: 0.3,
       ease: "back.out",
       scrollTrigger: {
         trigger: containerRef.current,
         start: "top 85%", // Triggers when the top of the container hits 85% from the top of the viewport
         toggleActions: "play none none none",
       },
     });
     setTimeout(() => {
       ScrollTrigger.refresh();
     }, 100);
   }
 }, [text]);

  return (
    <div ref={containerRef} className={className}>
      {lines.map((line, index) => (
        <span
          key={index}
          ref={(el) => (lineRefs.current[index] = el)}
          className="block leading-relaxed tracking-wide text-pretty"
        >
          {line}
        </span>
      ))}
    </div>
  );
};

export default AnimatedTextLine
