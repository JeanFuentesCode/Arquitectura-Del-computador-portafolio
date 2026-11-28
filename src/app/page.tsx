
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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

  return (
    <div className="min-h-screen bg-black text-foreground selection:bg-primary/20">
      {/* Navbar Minimalista */}
      <nav className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-end px-6">
          <div className="flex items-center gap-5">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-muted-foreground hover:text-white transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-muted-foreground hover:text-white transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center space-y-8 py-20 text-center md:py-32">
          <div className="space-y-4">
            <Badge variant="outline" className="px-4 py-1 text-sm font-medium border-primary/50 text-primary">Estudiante de Ingeniería de Software</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              Hola, soy <span className="text-primary">Tu Nombre</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Apasionado por crear soluciones digitales innovadoras y eficientes. 
              Enfocado en el desarrollo web moderno y la experiencia de usuario.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="h-12 px-8 font-semibold rounded-full">Ver Proyectos</Button>
            <Button variant="outline" size="lg" className="h-12 px-8 font-semibold rounded-full border-border/60">
              <Mail className="mr-2 h-5 w-5" /> Contactar
            </Button>
          </div>
        </section>

        {/* Proyectos */}
        <section id="proyectos" className="space-y-12 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Proyectos Destacados</h2>
            <p className="mt-4 text-muted-foreground">Una selección de mis trabajos universitarios y personales.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden border-border/40 bg-card/30 transition-all hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5">
                <div className="relative aspect-video w-full overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover transition-transform hover:scale-105"
                    data-ai-hint={project.hint}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="bg-secondary/30 text-[10px] uppercase tracking-wider">{t}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="border-t border-border/20 pt-4">
                  <Button variant="ghost" className="w-full gap-2 hover:bg-primary/10 hover:text-primary">
                    Ver Código <ExternalLink className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* Habilidades */}
        <section id="habilidades" className="py-16">
          <div className="flex flex-col items-center justify-center p-8 text-center bg-zinc-900/30 rounded-3xl border border-white/5">
            <h2 className="mb-10 text-3xl font-bold tracking-tight">Habilidades Técnicas</h2>
            <div className="flex flex-wrap justify-center gap-3 max-w-3xl">
              {skills.map((skill) => (
                <Badge key={skill} className="bg-black border-zinc-800 text-zinc-400 hover:border-primary hover:text-primary px-5 py-2 text-sm transition-all shadow-sm rounded-lg">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Sobre Mi / Footer */}
        <footer className="py-20 text-center">
          <div className="mx-auto max-w-2xl space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Sobre Mí</h2>
            <p className="text-muted-foreground">
              Actualmente curso el cuarto año de Ingeniería de Software. Me encanta participar en hackathons 
              y siempre estoy buscando aprender nuevas tecnologías.
            </p>
            <div className="h-[1px] w-20 bg-primary/30 mx-auto my-10" />
            <div className="flex flex-col items-center gap-4 text-xs text-muted-foreground/60">
              <p>© {new Date().getFullYear()} Tu Nombre — Estudiante de Ingeniería</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
