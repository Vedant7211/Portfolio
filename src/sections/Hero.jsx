import { Canvas } from "@react-three/fiber";
import { Planet } from "../components/Planet";
import { Environment, Lightformer, Float } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import AnimatedheaderSection from "./AnimatedheaderSection";

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 835 });
  const aboutText =
    "I help growing brands and startups gain an unfair advantage through premium results driven webs/apps";

  // 1. Use one ref for the scoping container

  return (
    // Add the container ref here
    <section id="home" className="flex flex-col justify-end min-h-screen pb-24">
      <AnimatedheaderSection
        aboutText={aboutText}
        subText="404 NO BUGS FOUND"
        title="Vedant Vyas"
        textColor={"text-black"}
      />
      <figure
        className="absolute inset-0 -z-50 "
        style={{ width: "100vw", height: "100vh" }}
      >
        <Canvas
          shadows
          camera={{ position: [0, 0, -10], fov: 17.5, near: 1, far: 200 }}
        >
          <ambientLight intensity={0.5} />
          <Float>
            <Planet scale={isMobile ? 0.7 : 1} />
          </Float>
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 3, 4, 1]}>
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[0, 5, -9]}
                scale={10}
              />
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[0, 3, 1]}
                scale={10}
              />
              <Lightformer
                form={"circle"}
                intensity={2}
                position={[-5, -1, -1]}
                scale={10}
              />

              <Lightformer
                form={"circle"}
                intensity={2}
                position={[10, 1, 0]}
                scale={10}
              />
            </group>
          </Environment>
        </Canvas>
      </figure>
    </section>
  );
};

export default Hero;
