'use client';

import * as React from 'react';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, ExternalLink, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function PortfolioPage() {
  const { scrollYProgress } = useScroll();
  
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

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

  const labActivity = {
    id: "01",
    title: "Fundamentos de programación e historia de la computación",
    subtitle: "Conceptos básicos y referentes históricos",
    date: "Noviembre de 2026",
    questions: [
      { q: "¿Qué es una información que nos permite escribir un programa para un computador?", a: "Lenguaje de programación." },
      { q: "La estructura electrónica de los computadores se basa en el principio de:", a: "Álgebra booleana." },
      { q: "¿Quién es considerado el padre de la ciencia de la computación?", a: "Alan Turing." },
      { q: "¿Qué personaje histórico propuso el primer concepto de calculadora en 1822?", a: "Charles Babbage." },
      { q: "¿Quién es considerada la madre de la programación?", a: "Ada Lovelace." }
    ],
    reflection: "Esta práctica me permitió ver que detrás de cada programa y sistema moderno hay una cadena de evolución lógica e histórica. Desde los primeros conceptos de cálculo y programación hasta la lógica booleana que mueve el hardware, comprobar que esos fundamentos siguen vigentes demuestra que dominar lo básico es clave para entender y crear tecnología actual."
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
            <div className="space-y-2 text-center lg:text-left">
              <h2 className="text-xl md:text-2xl font-black tracking-tighter text-zinc-100 leading-tight">
                Universidad Nacional Experimental de las Telecomunicaciones e Informática
              </h2>
              <div className="space-y-1">
                <p className="text-lg text-zinc-400 font-medium">
                  Unidad: Arquitectura del Computador
                </p>
                <p className="text-lg text-zinc-500 font-medium">
                  Sección 13B
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 max-w-2xl mx-auto lg:mx-0">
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

        <motion.section 
          {...fadeInUp}
          className="flex flex-col lg:flex-row items-center justify-center gap-12 py-24 min-h-screen"
        >
          <div className="w-full max-w-sm lg:w-1/2 flex justify-center order-last lg:order-first">
            <div
              className="relative w-72 h-96 rounded-2xl border border-zinc-700/50 bg-zinc-900/40 shadow-2xl overflow-hidden flex flex-col items-center justify-end"
              style={{ transform: 'rotateY(15deg) rotateX(5deg)' }}
            >
              <Image 
                src="/images/yo.jpg" 
                alt="Jean Fuentes" 
                fill 
                unoptimized
                className="object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
          </div>

          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <h3 className="text-primary font-bold tracking-widest text-xs uppercase">
                Presentación
              </h3>
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-100 leading-tight">
                  Soy Jean Fuentes
                </h2>
                <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
                  estudiante de Informática en la Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI). Me interesa el Desarrollo de Software moderno, rápido y escalable, el nuevo alcance de la IA y las nuevas tendencias digitales.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section 
          id="actividades" 
          {...fadeInUp}
          className="space-y-12 py-24 max-w-4xl mx-auto"
        >
          <div className="text-left space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-100">Mis actividades</h2>
            <p className="text-zinc-500 text-sm">Prácticas realizadas y reflexiones individuales de cada aprendizaje.</p>
            <div className="h-1 w-12 bg-primary mt-4 rounded-full" />
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border-zinc-800 bg-zinc-900/40 rounded-xl px-6 overflow-hidden">
              <AccordionTrigger className="hover:no-underline py-6">
                <div className="flex items-center gap-4 text-left">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">
                    {labActivity.id}
                  </div>
                  <div>
                    <p className="text-zinc-100 font-bold leading-tight">{labActivity.title}</p>
                    <p className="text-zinc-500 text-xs mt-1">{labActivity.subtitle}</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-8 space-y-8">
                <div className="flex items-center gap-2">
                   <Badge variant="outline" className="border-primary/30 text-primary/70 text-[10px] uppercase tracking-widest bg-primary/5">
                      {labActivity.date}
                   </Badge>
                </div>

                <div className="space-y-6">
                  {labActivity.questions.map((item, i) => (
                    <div key={i} className="space-y-2">
                      <p className="text-zinc-300 text-sm font-semibold flex gap-2">
                        <span className="text-zinc-600">¿</span>
                        {item.q.replace(/[¿?]/g, '')}
                        <span className="text-zinc-600">?</span>
                      </p>
                      <div className="bg-zinc-800/30 rounded-lg p-4 border border-zinc-700/20 group hover:border-primary/30 transition-colors">
                        <p className="text-zinc-400 text-sm">
                          <span className="text-primary/60 font-bold mr-3 uppercase text-[10px] tracking-tighter">Respuesta:</span>
                          {item.a}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="relative bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 mt-8 overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary/50" />
                  <h4 className="text-primary font-bold text-[10px] mb-3 uppercase tracking-[0.2em]">
                    Reflexión de aprendizaje individual
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed italic">
                    "{labActivity.reflection}"
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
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
