'use client';

import * as React from 'react';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, FileText, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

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

  const activities = [
    {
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
    },
    {
      id: "02",
      title: "Computación cuántica",
      subtitle: "Conceptos y características de los sistemas cuánticos",
      date: "Noviembre de 2026",
      questions: [
        { q: "¿Se refiere a la unidad central de información en la computación cuántica?", a: "Qubits." },
        { q: "Una característica única de los circuitos cuánticos es la capacidad de realizar operaciones irreversibles.", a: "Falso." },
        { q: "Esta propiedad de la física cuántica se conoce como 'acción fantasmal a distancia'.", a: "Entrelazamiento cuántico." },
        { q: "Tipo de algoritmo cuya función principal es descomponer un número entero en sus factores primos, especialmente números grandes.", a: "Factorización." },
        { q: "Los circuitos cuánticos están compuestos por compuertas cuánticas, que son análogas a las compuertas lógicas en la computación clásica.", a: "Verdadero." }
      ],
      reflection: "Entender cómo opera un sistema cuántico implica dejar atrás varios supuestos del cómputo tradicional, algo que pude aterrizar al revisar qubits, entrelazamiento y compuertas cuánticas en esta práctica. Además, relacionar la reversibilidad de los circuitos con algoritmos de factorización permite ver por qué este campo resulta tan relevante para problemas de alto costo computacional."
    }
  ];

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

          <div className="w-full lg:w-3/5 space-y-6 -mt-48">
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
              <div className="space-y-4">
                <div className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900/40 group">
                  <Image 
                    src="/images/alan.webp" 
                    alt="Alan Turing" 
                    fill 
                    unoptimized
                    className="object-cover opacity-60 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                <div className="pl-1">
                  <p className="text-zinc-100 font-bold tracking-tight">Alan Turing</p>
                  <p className="text-zinc-500 text-xs font-medium italic">1912 - 1954</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900/40 group">
                  <Image 
                    src="/images/ada.jpg" 
                    alt="Ada Lovelace" 
                    fill 
                    unoptimized
                    className="object-cover opacity-60 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                <div className="pl-1">
                  <p className="text-zinc-100 font-bold tracking-tight">Ada Lovelace</p>
                  <p className="text-zinc-500 text-xs font-medium italic">1815 - 1852</p>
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
              className="relative w-80 h-[450px] rounded-3xl border border-zinc-800 bg-zinc-900/40 shadow-2xl overflow-hidden group"
            >
              <Image 
                src="/images/yo.jpg" 
                alt="Jean Fuentes" 
                fill 
                unoptimized
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
          </div>

          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase">
                  Presentación
                </h3>
                <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-zinc-100 leading-none">
                  Soy Jean Fuentes
                </h2>
              </div>
              <p className="text-xl text-zinc-400 leading-relaxed max-w-xl font-light">
                Estudiante de Informática en la Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI). Me interesa el Desarrollo de Software moderno, rápido y escalable, el nuevo alcance de la IA y las nuevas tendencias digitales.
              </p>
              <div className="flex gap-4">
                <Button variant="outline" className="rounded-full border-zinc-800 hover:bg-zinc-900 text-xs px-6">
                  <FileText className="mr-2 h-4 w-4" />
                  Descargar CV
                </Button>
                <Button variant="default" className="rounded-full text-xs px-6">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Hablemos
                </Button>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section 
          id="actividades" 
          {...fadeInUp}
          className="space-y-16 py-24 max-w-5xl mx-auto"
        >
          <div className="text-left space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-primary/50" />
              <h3 className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase">Bitácora</h3>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-100">Mis actividades</h2>
            <p className="text-zinc-500 text-lg max-w-2xl font-light">Exploración académica y reflexiones técnicas sobre la evolución de la computación.</p>
          </div>

          <div className="relative space-y-32 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary/50 before:via-zinc-800 before:to-transparent">
            {activities.map((activity, index) => (
              <motion.div 
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-zinc-800 bg-zinc-950 text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <span className="text-xs font-bold">{activity.id}</span>
                </div>

                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 md:p-0">
                  <div className="bg-zinc-900/40 border border-zinc-800 p-8 rounded-[2rem] space-y-8 transition-all duration-500 hover:border-primary/30 hover:bg-zinc-900/60 shadow-2xl">
                    <div className="space-y-2">
                      <time className="text-primary font-bold text-[10px] uppercase tracking-widest">{activity.date}</time>
                      <h4 className="text-2xl font-bold text-zinc-100 leading-tight">{activity.title}</h4>
                      <p className="text-zinc-500 text-sm italic">{activity.subtitle}</p>
                    </div>

                    <div className="space-y-6">
                      {activity.questions.map((item, i) => (
                        <div key={i} className="space-y-2 group/q">
                          <p className="text-zinc-300 text-sm font-semibold flex gap-2">
                            <span className="text-primary opacity-50">#</span>
                            {item.q}
                          </p>
                          <div className="pl-5 border-l border-zinc-800 group-hover/q:border-primary/30 transition-colors">
                            <p className="text-zinc-500 text-sm">
                              {item.a}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="relative bg-black/40 border border-zinc-800/50 rounded-2xl p-6 overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                      <h5 className="text-zinc-100 font-bold text-[9px] mb-3 uppercase tracking-widest opacity-50">
                        Reflexión individual
                      </h5>
                      <p className="text-zinc-400 text-sm leading-relaxed italic font-serif">
                        "{activity.reflection}"
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <footer className="py-24 border-t border-zinc-900">
          <div className="flex flex-col items-center gap-8 text-center">
             <div className="relative h-12 w-32 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
               <Image 
                src="/images/uneti.png" 
                alt="Logo UNETI" 
                fill 
                unoptimized
                className="object-contain"
              />
            </div>
            <p className="text-zinc-500 text-sm italic max-w-md">
              "La tecnología al servicio de la nación."
            </p>
            <div className="space-y-2">
              <p className="text-xs text-zinc-600 uppercase tracking-[0.2em]">© {new Date().getFullYear()} Jean Fuentes</p>
              <p className="text-[10px] text-zinc-700 uppercase tracking-widest">Desarrollado con Next.js & React</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
