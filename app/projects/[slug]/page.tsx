
"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { projects } from "@/data/projects";
import { useParams } from "next/navigation";

export default function CvAnalyzer() {
  
  const params = useParams();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const project = projects.find(p => p.slug === slug);
  if (!project) return <div>Project not found</div>;

  const screenshots = project.screenshots ?? [];
  

  // Reszecske animáció (opcionális, mint a főoldalon)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.scale(dpr, dpr);

    type Particle = { x: number; y: number; radius: number; dx: number; dy: number };
    const particles: Particle[] = [];
    const numParticles = 60;

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 2 + 1,
        dx: Math.random() * 0.3 - 0.15,
        dy: Math.random() * 0.3 - 0.15,
      });
    }

    

    function animate() {
      if (!ctx) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > window.innerWidth) p.dx *= -1;
        if (p.y < 0 || p.y > window.innerHeight) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(212,175,55,0.3)";
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  useEffect(() => {
  function handleKey(e: KeyboardEvent) {
    if (!project?.screenshots) return; // 

    if (e.key === "Escape") setSelectedIndex(null);

    if (e.key === "ArrowRight") {
      setSelectedIndex((i) =>
        i !== null ? (i + 1) % project.screenshots!.length : null
      );
    }

    if (e.key === "ArrowLeft") {
      setSelectedIndex((i) =>
        i !== null
          ? (i - 1 + project.screenshots!.length) % project.screenshots!.length
          : null
      );
    }
  }

  window.addEventListener("keydown", handleKey);

  return () => {
    window.removeEventListener("keydown", handleKey);
  };
}, [project]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-yellow-50 to-yellow-100 text-gray-900 flex flex-col items-center px-6 py-12 relative overflow-hidden">
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none" />

      <section className="w-full max-w-4xl mt-12 z-10 p-8 bg-white bg-opacity-80 rounded-2xl shadow-lg backdrop-blur-md fade-in"      >
        <h1 className="text-4xl font-bold mb-4 text-center text-yellow-600">
            {project.name}
            </h1>

            <p className="text-gray-700 text-lg mb-6 text-center">
            {project.longDescription || project.description}
            </p>

        {/* Demo gomb */}
      <div className="flex justify-end">
        {project?.hasDemo && project.demoLink && (
          <div className="flex justify-end">
            <Link href={project.demoLink} target="_blank">
              <button className="px-6 py-3 bg-yellow-400 text-white font-semibold rounded-lg shadow hover:bg-yellow-500 transition-colors">
                Demo
              </button>
            </Link>
          </div>
        )}
      </div>

        {project.features && (
            <>
                <h2 className="text-2xl font-semibold mb-2 text-yellow-600">
                Key Features
                </h2>

                <ul className="list-disc list-inside text-gray-700 space-y-2">
                {project.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                ))}
                </ul>
            </>
            )}

        {project.techStack && (
            <>
                <h2 className="text-2xl font-semibold mt-6 mb-2 text-yellow-600">
                Tech Stack
                </h2>

                <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                    <span
                    key={idx}
                    className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium"
                    >
                    {tech}
                    </span>
                ))}
                </div>
            </>
            )}

        <h2 className="text-2xl font-semibold text-yellow-600 mb-4">
          Screenshots
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {project?.screenshots?.length ? (
                project.screenshots.map((src, idx) => (
                <div
                    key={idx}
                    className="w-full h-48 bg-gray-100 flex items-center justify-center rounded-lg cursor-pointer shadow-md"
                    onClick={() => setSelectedIndex(idx)}
                >
                    <img
                    src={src}
                    className="max-w-full max-h-full object-contain transition-transform duration-300 hover:scale-105"
                    alt={`Screenshot ${idx}`}
                    />
                </div>
                ))
            ) : (
                <p className="text-gray-500 col-span-full">No screenshots available</p>
            )}
            </div>

            {project?.hasVideo && project?.video && (
              <>
                <h2 className="text-2xl font-semibold text-yellow-600 mb-4 mt-8">
                  Video
                </h2>

                <video
                  controls
                  className="w-full rounded-xl shadow-lg"
                >
                  <source src={project.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </>
            )}
      </section>

      {/* MODAL */}
      {selectedIndex !== null && project?.screenshots && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

          <button
            className="absolute left-4"
            onClick={() =>
              setSelectedIndex(
                (selectedIndex - 1 + screenshots.length) %
                  screenshots.length
              )
            }
          >
            <ArrowLeft className="text-white w-8 h-8" />
          </button>

          <img
            src={project.screenshots[selectedIndex]}
            className="max-h-[90vh] rounded-xl"
          />

          <button
            className="absolute right-4"
            onClick={() =>
              setSelectedIndex(
                (selectedIndex + 1) % screenshots.length
              )
            }
          >
            <ArrowRight className="text-white w-8 h-8" />
          </button>

          <button
            className="absolute top-4 right-4"
            onClick={() => setSelectedIndex(null)}
          >
            <X className="text-white w-6 h-6" />
          </button>
        </div>
      )}


      <footer className="mt-16 text-gray-500 text-sm z-10">© {new Date().getFullYear()} Kupecz Krisztián Bence</footer>

      <style jsx>{`
        .fade-in {
          opacity: 0;
          transform: translateY(40px);
          animation: fadeInUp 0.8s ease-out forwards;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}