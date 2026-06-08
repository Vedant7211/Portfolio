import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { socials } from "../constants";
import { Link } from "react-scroll";

const Navbar = () => {
  const navRef = useRef(null);
  const linkRef = useRef([]);
  const contactRef = useRef(null);
  const toplineRef = useRef(null);
  const bottomlineRef = useRef(null);
  const tl = useRef(null);
  const iconTl = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [showBurger, setShowBurger] = useState(true);

  useEffect(() => {
    let lastScroll = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowBurger(currentScrollY <= lastScroll || currentScrollY < 10);
      lastScroll = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  useGSAP(() => {
    // GSAP animations can be added here

    gsap.set(navRef.current, { xPercent: 100 });
    gsap.set([linkRef.current, contactRef.current], {
      autoAlpha: 0,
      x: -20,
    });
    tl.current = gsap
      .timeline({ paused: true })
      .to(navRef.current, {
        xPercent: 0,
        duration: 0.5,
        ease: "power3.out",
      })
      .to(linkRef.current, {
        autoAlpha: 1,
        x: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: "power2.out",
      })
      .to(contactRef.current, {
        autoAlpha: 1,
        x: 0,
        duration: 0.5,
        ease: "power2.out",
      });

    iconTl.current = gsap
      .timeline({ paused: true })
      .to(toplineRef.current, {
        rotate: 45,
        y: 3.3,
        duration: 0.3,
        ease: "power2.inOut",
      })
      .to(
        bottomlineRef.current,
        {
          rotate: -45,
          y: -3.3,
          duration: 0.3,
          ease: "power2.inOut",
        },
        "<",
      );
  }, []);

  const toggleMenu = () => {
    isOpen ? tl.current.reverse() : tl.current.play();
    isOpen ? iconTl.current.reverse() : iconTl.current.play();
    setIsOpen(!isOpen);
  };
  return (
    <>
      <nav
        ref={navRef}
        className="fixed z-50 flex flex-col justify-between w-full h-full px-10 uppercase bg-black text-white/80 py-28 gap-y-10 md:w-1/2 md:left-1/2 "
      >
        <div className="flex flex-col text-5xl gap-y-2 md:text-6xl lg:text-8xl lg:gap-y-4">
          {["home", "service", "about", "work", "contact"].map(
            (item, index) => {
              return (
                <div
                  key={index}
                  className="overflow-hidden"
                  ref={(el) => (linkRef.current[index] = el)}
                >
                  <Link
                    to={item}
                    offset={0}
                    smooth={true}
                    duration={500}
                    className="transition-all duration-300 cursor-pointer hover:text-white"
                  >
                    {item}
                  </Link>
                </div>
              );
            },
          )}
        </div>
        <div
          ref={contactRef}
          className="flex flex-col flex-wrap justify-between  gap-8  md:flex-row"
        >
          <div className="font-light">
            <p className="tracking-wider text-white/50">Email</p>
            <p className="text-xl tracking-widest lowercase text-pretty">
              vyasvedant29@gmail.com
            </p>
          </div>
          <div className="font-light">
            <p className="tracking-wider text-white/50">Social Media</p>
            <div className="flex flex-col flex-wrap md:flex-row gap-x-2">
              {socials.map((item, index) => {
                return (
                  <div className="w-fit" key={index}>
                    <Link
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm leading-loose tracking-widest uppercase hover:text-white transition-colors duration-300"
                    >
                      {item.name}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
      <div
        className="fixed z-50 flex flex-col items-center justify-center gap-1 transition-all duration-300 bg-black rounded-full cursor-pointer w-18 h-18 md:w-18 top-4 right-10"
        onClick={toggleMenu}
        style={showBurger? {clipPath: "circle(50% at 50% 50%)"} : {clipPath: "circle(0% at 50% 50%)"}}
      >
        <span
          ref={toplineRef}
          className="block w-6 h-0.5 bg-white rounded-full origin-center "
        ></span>
        <span
          ref={bottomlineRef}
          className="block w-6 h-0.5 bg-white rounded-full origin-center "
        ></span>
      </div>
    </>
  );
};

export default Navbar;
