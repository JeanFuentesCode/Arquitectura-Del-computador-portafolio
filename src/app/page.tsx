
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, Mail, ExternalLink, Code2, Terminal, User, Briefcase } from 'lucide-react';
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
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <span className="text-xl font-bold tracking-tight text-primary">MiPortafolio</span>
          <div className="hidden space-x-6 md:flex">
            <a href="#proyectos" className="text-sm font-medium hover:text-primary transition-colors">Proyectos</a>
            <a href="#habilidades" className="text-sm font-medium hover:text-primary transition-colors">Habilidades</a>
            <a href="#sobre-mi" className="text-sm font-medium hover:text-primary transition-colors">Sobre Mí</a>
          </div>
          <Button variant="default" size="sm">Contáctame</Button>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center space-y-8 py-20 text-center md:py-32">
          <div className="space-y-4">
            <Badge variant="outline" className="px-4 py-1 text-sm font-medium">Estudiante de Ingeniería de Software</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              Hola, soy <span className="text-primary">Tu Nombre</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Apasionado por crear soluciones digitales innovadoras y eficientes. 
              Enfocado en el desarrollo web moderno y la experiencia de usuario.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="h-12 px-8">Ver Proyectos</Button>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="rounded-full">
                <Github className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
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
              <Card key={index} className="overflow-hidden border-border/40 transition-all hover:shadow-xl">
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
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary">{t}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="border-t pt-4">
                  <Button variant="ghost" className="w-full gap-2">
                    Ver Código <ExternalLink className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* Habilidades */}
        <section id="habilidades" className="py-16">
          <Card className="bg-primary/5 border-none shadow-none">
            <CardContent className="flex flex-col items-center justify-center p-12 text-center">
              <h2 className="mb-8 text-3xl font-bold tracking-tight">Habilidades Técnicas</h2>
              <div className="flex flex-wrap justify-center gap-4 max-w-3xl">
                {skills.map((skill) => (
                  <Badge key={skill} className="bg-background text-foreground hover:bg-primary hover:text-primary-foreground px-6 py-2 text-md transition-all shadow-sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Sobre Mi / Footer minimalista */}
        <section id="sobre-mi" className="py-16 text-center">
          <div className="mx-auto max-w-2xl space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Sobre Mí</h2>
            <p className="text-muted-foreground">
              Actualmente curso el cuarto año de Ingeniería de Software. Me encanta participar en hackathons 
              y siempre estoy buscando aprender nuevas tecnologías. Mi objetivo es convertirme en un 
              desarrollador Full Stack de alto impacto.
            </p>
            <Separator className="my-8" />
            <div className="flex flex-col items-center gap-4 text-sm text-muted-foreground">
              <p>© 2024 Tu Nombre - Diseñado con React y Shadcn UI</p>
              <p className="flex items-center gap-2">
                Hecho con <span className="text-destructive">❤️</span> para la universidad
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Separator({ className }: { className?: string }) {
  return <div className={`h-[1px] w-full bg-border ${className}`} />;
}
