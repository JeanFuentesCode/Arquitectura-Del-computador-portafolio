
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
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
          {/* Identidad en la izquierda */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden">
               {/* Aquí irá tu imagen en el futuro */}
               <span className="text-[10px] text-zinc-600">PHOTO</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-zinc-100">
              Portafolio <span className="text-primary">Jean Fuentes</span>
            </span>
          </div>

          {/* Iconos Sociales en la derecha */}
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

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center space-y-8 py-20 text-center md:py-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <Badge variant="outline" className="px-4 py-1 text-sm font-medium border-primary/30 text-primary bg-primary/5">
              Ingeniería de Software
            </Badge>
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
              Diseño <span className="text-primary">&</span> Código
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-zinc-400 sm:text-xl">
              Bienvenido a mi espacio digital. Soy Jean Fuentes, estudiante enfocado en 
              construir experiencias web de alto impacto y soluciones eficientes.
            </p>
          </motion.div>
        </section>

        {/* Proyectos */}
        <section id="proyectos" className="space-y-12 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-zinc-100">Proyectos Destacados</h2>
            <div className="h-1 w-12 bg-primary mx-auto mt-4 rounded-full" />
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
                    Ver Código <ExternalLink className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* Habilidades */}
        <section id="habilidades" className="py-16">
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
              "La mejor forma de predecir el futuro es inventándolo."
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
