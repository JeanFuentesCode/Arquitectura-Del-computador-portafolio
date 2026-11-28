
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, ExternalLink, GraduationCap, Code2 } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function PortfolioPage() {
  const { scrollYProgress } = useScroll();
  
  // Animaciones para la primera sección (desaparecer al bajar)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  const projects = [
    {
      title: "Sistema de Gestión Académica",
      description: "Desarrollado para la facultad, permite gestionar notas y asistencia en tiempo real.",
      tech: ["Next.js", "Firebase", "Tailwind"],
      image: PlaceHolderImages[0].imageUrl,
      hint: PlaceHolderImages[0].imageHint
    },
    {
      title: "App de Delivery Sostenible",
      description: "Prototipo de aplicación móvil enfocado en rutas optimizadas para reducir huella de carbono.",
      tech: ["React Native", "Genkit AI", "Postgres"],
      image: PlaceHolderImages[1].imageUrl,
      hint: PlaceHolderImages[1].imageHint
    },
    {
      title: "Visualizador de Algoritmos",
      description: "Herramienta interactiva para visualizar estructuras de datos y algoritmos de ordenamiento.",
      tech: ["TypeScript", "Canvas API", "Vite"],
      image: PlaceHolderImages[2].imageUrl,
      hint: PlaceHolderImages[2].imageHint
    }
  ];

  const socialIconVariants = {
    hover: {
      scale: 1.2,
      rotateY: 15,
      rotateX: -15,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, margin: "-100px" },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div className="min-h-screen bg-black text-foreground selection:bg-primary/20">
      <nav className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-6">
          <div className="flex items-center">
            <div className="relative h-20 w-48">
               <Image 
                src="/images/uneti.png" 
                alt="Logo UNETI" 
                fill 
                priority
                unoptimized
                className="object-contain object-left"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <motion.a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 hover:text-white transition-colors"
              variants={socialIconVariants}
              whileHover="hover"
            >
              <div className="p-2 rounded-full hover:bg-zinc-900">
                <Github className="h-5 w-5" />
              </div>
            </motion.a>
            <motion.a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 hover:text-white transition-colors"
              variants={socialIconVariants}
              whileHover="hover"
            >
              <div className="p-2 rounded-full hover:bg-zinc-900">
                <Linkedin className="h-5 w-5" />
              </div>
            </motion.a>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6">
        {/* Sección Principal con Animación de Desaparición */}
        <motion.section 
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="flex flex-col lg:flex-row items-center justify-center gap-12 min-h-screen"
        >
          <div className="w-full max-w-sm lg:w-2/5 flex justify-center -mt-48">
            <div
              className="relative w-72 h-96 rounded-2xl border border-zinc-700/50 bg-zinc-900/40 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col items-center justify-center p-8"
              style={{ transform: 'rotateY(-15deg) rotateX(5deg)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50" />
              <div className="relative w-full h-full">
                 <Image 
                  src="/images/uneti.png" 
                  alt="UNETI Logo" 
                  fill 
                  unoptimized
                  className="object-contain"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />
            </div>
          </div>

          <div className="w-full lg:w-4/5 space-y-6 -mt-48">
            <div className="space-y-2">
              <h2 className="text-xl md:text-2xl font-black tracking-tighter text-zinc-100 leading-tight whitespace-nowrap">
                Universidad Nacional Experimental de las Telecomunicaciones e Informática
              </h2>
              <div className="space-y-0.5">
                <p className="text-lg text-zinc-400 font-medium">
                  Unidad: Arquitectura del Computador
                </p>
                <p className="text-lg text-zinc-500 font-medium">
                  Sección 13B
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 max-w-2xl">
              <div className="space-y-3">
                <div className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900/40 group">
                  <Image 
                    src="/images/alan.webp" 
                    alt="Alan Turing" 
                    fill 
                    unoptimized
                    className="object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                <div className="pl-1">
                  <p className="text-zinc-100 font-bold tracking-tight">Alan Turing</p>
                  <p className="text-zinc-500 text-sm font-medium italic">1912 - 1954</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900/40 group">
                  <Image 
                    src="/images/ada.jpg" 
                    alt="Ada Lovelace" 
                    fill 
                    unoptimized
                    className="object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                <div className="pl-1">
                  <p className="text-zinc-100 font-bold tracking-tight">Ada Lovelace</p>
                  <p className="text-zinc-500 text-sm font-medium italic">1815 - 1852</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Sección Sobre Mí con Animación de Entrada */}
        <motion.section 
          {...fadeInUp}
          className="flex flex-col lg:flex-row items-center justify-center gap-12 py-24 min-h-screen"
        >
          <div className="w-full max-w-sm lg:w-1/2 flex justify-center order-last lg:order-first">
            <div
              className="relative w-72 h-96 rounded-2xl border border-zinc-700/50 bg-zinc-900/40 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col items-center justify-center"
              style={{ transform: 'rotateY(15deg) rotateX(5deg)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50" />
              <div className="z-10 flex flex-col items-center gap-4">
                <div className="relative h-24 w-24 rounded-full bg-zinc-800 border-2 border-primary/30 overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                  <Image 
                    src="/images/yo.jpg" 
                    alt="Jean Fuentes" 
                    fill 
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div className="text-center space-y-1">
                  <p className="text-primary font-bold tracking-widest text-xs uppercase">Perfil</p>
                  <p className="text-zinc-100 font-bold">Jean Fuentes</p>
                  <p className="text-zinc-400 text-xs italic">Ingeniería de Software</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />
            </div>
          </div>

          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 px-4 py-1">
                Sobre mí
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-100">
                Jean Fuentes
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
                Soy un apasionado desarrollador en formación, enfocado en dominar las tecnologías 
                más modernas del ecosistema web. Mi meta es transformar ideas en productos 
                digitales funcionales.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-200">Carrera</h4>
                  <p className="text-sm text-zinc-500 italic">Ing. de Software</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800">
                  <Code2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-200">Especialidad</h4>
                  <p className="text-sm text-zinc-500 italic">Fullstack Developer</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Sección de Proyectos con Animación de Entrada */}
        <motion.section 
          id="proyectos" 
          {...fadeInUp}
          className="space-y-12 py-24"
        >
          <div className="text-left">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-100">Proyectos Universitarios</h2>
            <div className="h-1 w-12 bg-primary mt-4 rounded-full" />
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden border-zinc-800 bg-zinc-900/40 transition-all hover:border-primary/50 hover:bg-zinc-900/60">
                <div className="relative aspect-video w-full overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover transition-transform duration-500 hover:scale-110"
                    data-ai-hint={project.hint}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-zinc-100">{project.title}</CardTitle>
                  <CardDescription className="line-clamp-2 text-zinc-400">{project.description}</CardDescription>
                </CardHeader>
                <CardHeader>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="bg-zinc-800 text-zinc-300 text-[10px] uppercase tracking-wider border-zinc-700">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardFooter className="border-t border-zinc-800/50 pt-4">
                  <Button variant="ghost" className="w-full gap-2 text-zinc-400 hover:bg-primary/10 hover:text-primary transition-all">
                    Ver Detalles <ExternalLink className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </motion.section>

        <footer className="py-20 text-center">
          <div className="mx-auto max-w-2xl space-y-6">
            <p className="text-zinc-500 text-sm italic">
              "La tecnología al servicio de la nación."
            </p>
            <div className="flex flex-col items-center gap-2 text-xs text-zinc-600 uppercase tracking-widest">
              <p>© {new Date().getFullYear()} Jean Fuentes — Hecho con Next.js & React</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
