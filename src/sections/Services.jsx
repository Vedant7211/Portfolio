import AnimatedheaderSection from "./AnimatedheaderSection";
import { servicesData } from "../constants";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

const Services = () => {
  const serviceRef = useRef([]);
  const text = "i build secure high performance scalable apps and websites";
  const isDesktop = useMediaQuery({minWidth : "48rem"})
  useGSAP(()=> {
    serviceRef.current.forEach((el) => {
        if(!el) return;

        gsap.from(el , {
            y:200,
            scrollTrigger: {
                trigger: el,
                start: "top 80%"
            },
            duration : 1,
            ease:"circ.out"
        });
    })
  })
  return (
    <section id="service" className="min-h-screen bg-black rounded-t-4xl">
      <AnimatedheaderSection
        aboutText={text}
        subText="Behind the scene, Beyond the screen"
        title="Services"
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      {servicesData.map((item, index) => (
        <div
          ref={(el) => (serviceRef.current[index] = el)}
          key={index}
          style={
            isDesktop
              ? {
                  top: `calc(10vh + ${index * 5}em)`,
                  marginBottom: `${(servicesData.length - index - 1) * 5}rem`,
                }
              : { top: 0 }
          }
          className="sticky px-10 pt-6 pb-12 text-white bg-black border-t-2 border-white/30"
        >
          <div className="flex item-center justify-between gap-4 font-light">
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl lg:text-5xl">{item.title}</h2>
              <p className="text-xl leading-relaxed tracking-widest lg:text-2xl text-white/60 text-pretty">
                {item.description}
              </p>
              <div className="flex flex-col gap-2 text-2xl sm:gap-4 lg:text-3xl text-white/60">
                {item.items.map((subItem, itemIndex) => (
                  <div key={`item-${index}-${itemIndex}`}>
                    <h3 className="flex">
                      <span className="mr-12 text-lg text-white/30">
                        0{itemIndex + 1}
                      </span>
                      {subItem.title}
                    </h3>
                    {itemIndex < item.items.length - 1 && (
                      <div className="w-full h-px my-2 bg-white/30" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Services;
