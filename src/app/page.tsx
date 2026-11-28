
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, ExternalLink, User, GraduationCap, Code2, ChevronDown, MapPin, Calendar } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

export default function PortfolioPage() {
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

  const skills = [
    "React", "Next.js", "TypeScript", "Tailwind CSS", 
    "Node.js", "Firebase", "Git", "Java", "Python"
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

  return (
    <div className="min-h-screen bg-black text-foreground selection:bg-primary/20">
      {/* Navbar Minimalista */}
      <nav className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
               <Image 
                src="/images/uneti.png" 
                alt="Logo UNETI" 
                fill 
                className="object-contain p-1"
                onError={(e) => {
                  // Fallback if image doesn't exist yet
                  const target = e.target as any;
                  target.src = "https://picsum.photos/seed/uneti/100/100";
                }}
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
              <Github className="h-6 w-6" />
            </motion.a>
            <motion.a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 hover:text-white transition-colors"
              variants={socialIconVariants}
              whileHover="hover"
            >
              <Linkedin className="h-6 w-6" />
            </motion.a>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6">
        
        {/* SECCIÓN 1: UNIVERSIDAD */}
        <section className="flex flex-col lg:flex-row items-center justify-center gap-12 py-24 min-h-[80vh]">
          {/* Tarjeta Espejo UNETI */}
          <div className="w-full max-w-sm lg:w-1/2 flex justify-center">
            <div
              className="relative w-64 h-96 rounded-2xl border border-zinc-700 bg-zinc-900/40 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col items-center justify-center"
              style={{ transform: 'rotateY(-15deg) rotateX(5deg)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50" />
              <div className="z-10 flex flex-col items-center gap-6 p-4">
                <div className="relative h-32 w-32">
                   <Image 
                    src="/images/uneti.png" 
                    alt="UNETI" 
                    fill 
                    className="object-contain"
                    onError={(e) => {
                      const target = e.target as any;
                      target.src = "https://picsum.photos/seed/uneti-hero/200/200";
                    }}
                  />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-primary font-bold tracking-widest text-sm uppercase">Alma Mater</p>
                  <p className="text-zinc-100 text-lg font-bold">UNETI</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />
            </div>
          </div>

          {/* Información de la Universidad */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 px-4 py-1">
                Formación Académica
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-100 leading-tight">
                Universidad Nacional Experimental de las <span className="text-primary">Telecomunicaciones</span> e Informática
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
                Institución líder en la formación de profesionales en el área de las TICS, 
                enfocada en la soberanía tecnológica y el desarrollo de soluciones innovadoras para el país.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-200">Ubicación</h4>
                  <p className="text-sm text-zinc-500">Sede Principal, Caracas</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-primary">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-200">Estatus</h4>
                  <p className="text-sm text-zinc-500">Estudiante Activo</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2: SOBRE MÍ */}
        <section className="flex flex-col lg:flex-row items-center justify-center gap-12 py-24 border-t border-zinc-900">
          {/* Tarjeta Espejo Personal */}
          <div className="w-full max-w-sm lg:w-1/2 flex justify-center order-last lg:order-first">
            <div
              className="relative w-64 h-96 rounded-2xl border border-zinc-700 bg-zinc-900/40 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col items-center justify-center"
              style={{ transform: 'rotateY(15deg) rotateX(5deg)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50" />
              <div className="z-10 flex flex-col items-center gap-4">
                <div className="h-24 w-24 rounded-full bg-zinc-800 border-2 border-primary/30 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                  <User className="h-12 w-12 text-primary" />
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

          {/* Información Detallada */}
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
                digitales funcionales y de alto impacto.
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
        </section>

        {/* Proyectos */}
        <section id="proyectos" className="space-y-12 py-24 border-t border-zinc-900">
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
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="bg-zinc-800 text-zinc-300 text-[10px] uppercase tracking-wider border-zinc-700">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="border-t border-zinc-800/50 pt-4">
                  <Button variant="ghost" className="w-full gap-2 text-zinc-400 hover:bg-primary/10 hover:text-primary transition-all">
                    Ver Detalles <ExternalLink className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* Habilidades */}
        <section id="habilidades" className="py-24 border-t border-zinc-900">
          <div className="flex flex-col items-center justify-center p-12 text-center bg-zinc-950 rounded-3xl border border-zinc-800">
            <h2 className="mb-10 text-3xl font-bold tracking-tight text-zinc-100">Tecnologías</h2>
            <div className="flex flex-wrap justify-center gap-4 max-w-3xl">
              {skills.map((skill) => (
                <Badge key={skill} className="bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-primary hover:text-primary px-6 py-3 text-sm transition-all rounded-xl cursor-default">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 text-center border-t border-zinc-900">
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
