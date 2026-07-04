import { useState, useRef } from "react";
import { Layout } from "@/components/Layout";
import { projects } from "@/data/projects";

const Index = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Get 8 unique cover images from projects for the grid (4x2)
  const gridImages = projects.slice(0, 8).map(p => p.coverImage);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const x = (e.clientX - rect.left - centerX) / centerX;
    const y = (e.clientY - rect.top - centerY) / centerY;
    
    setMousePosition({ x, y });
  };

  return (
    <Layout hideFooter noPadding>
      <section 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative h-screen overflow-hidden"
      >
        {/* Image Grid Background with Parallax */}
        <div 
          className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${-mousePosition.x * 40}px, ${-mousePosition.y * 40}px)`,
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 p-12 md:p-16 w-full max-w-7xl">
            {gridImages.map((image, index) => (
              <div 
                key={index}
                className="aspect-[3/4] overflow-hidden"
              >
                <img
                  src={image}
                  alt=""
                  className="w-full h-full object-cover opacity-60"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-background/30" />

        {/* Centered Title */}
        <div className="absolute inset-0 flex items-center justify-center z-10 px-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-display font-bold tracking-tight text-foreground text-center">
            All Saints Tattoo Salon
          </h1>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
