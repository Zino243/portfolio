"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Portfolio() {
  const [currentCommand, setCurrentCommand] = useState("")
  const [showCursor, setShowCursor] = useState(true)

  const fullCommand = "echo 'Soy Zino, desarrollador junior apasionado por la tecnología y en constante aprendizaje...'"

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentCommand.length < fullCommand.length) {
        setCurrentCommand(fullCommand.slice(0, currentCommand.length + 1))
      }
    }, 50)

    return () => clearTimeout(timer)
  }, [currentCommand, fullCommand])

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500)

    return () => clearInterval(cursorTimer)
  }, [])

  const technologies = [
    { name: "React", icon: "⚛️", size: "24K", date: "Dec 15 2023" },
    { name: "Tailwind CSS", icon: "🎨", size: "18K", date: "Nov 28 2023" },
    { name: "Python", icon: "🐍", size: "32K", date: "Jan 10 2024" },
    { name: "Flask", icon: "🌶️", size: "16K", date: "Dec 05 2023" },
    { name: "Odoo", icon: "📊", size: "28K", date: "Oct 22 2023" },
    { name: "Vert.x", icon: "⚡", size: "22K", date: "Nov 15 2023" },
    { name: "Apache Camel", icon: "🐪", size: "26K", date: "Sep 30 2023" },
    { name: "Kotlin", icon: "🎯", size: "30K", date: "Jan 08 2024" },
    { name: "SQL", icon: "🗄️", size: "20K", date: "Dec 20 2023" },
    { name: "Clean Code", icon: "✨", size: "14K", date: "Jan 12 2024" },
    { name: "Angular", icon: "🅰️", size: "25K", date: "Nov 10 2023" },
    { name: "React Native", icon: "📱", size: "23K", date: "Dec 01 2023" },
    { name: "Next.js", icon: "▲", size: "27K", date: "Jan 05 2024" },
    { name: "PostgreSQL", icon: "🐘", size: "21K", date: "Dec 18 2023" },
    { name: "MySQL", icon: "🐬", size: "19K", date: "Nov 25 2023" },
    { name: "Maven", icon: "📦", size: "17K", date: "Oct 15 2023" },
  ]

  const projects = [
    {
      title: "Proyecto Web Full-Stack",
      description: "Aplicación web desarrollada con React y Flask, implementando autenticación y base de datos.",
      tech: ["React", "Flask", "PostgreSQL"],
    },
    {
      title: "API REST con Kotlin",
      description: "Microservicio desarrollado con Vert.x y Kotlin, siguiendo principios de Clean Code.",
      tech: ["Kotlin", "Vert.x", "Maven"],
    },
    {
      title: "Dashboard Empresarial",
      description: "Panel de control para gestión empresarial integrado con Odoo.",
      tech: ["Angular", "Odoo", "SQL"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-background via-card to-background border-b border-border">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(233,30,99,0.1),transparent_70%)]" />
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="text-center space-y-6">
            {/* Logo placeholder */}
            <div className="w-24 h-24 mx-auto mb-8">
              <img src="/zino-logo.png" alt="Zino Logo" className="w-full h-full object-contain" />
            </div>

            <h1 className="text-6xl md:text-8xl font-bold font-[family-name:var(--font-space-grotesk)] glow-effect text-primary">
              Zino.dev
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Aitor Sanchez Sanchez-Cogolludo
            </p>
            <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 max-w-2xl mx-auto border border-border">
              <p className="text-secondary font-mono text-sm">$ whoami</p>
              <p className="text-foreground font-[family-name:var(--font-dm-sans)] mt-2">
                Desarrollador Junior | Curioso | Adaptable | Comprometido
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Terminal Introduction */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-card/80 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex gap-1">
                  <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  <div className="w-3 h-3 rounded-full bg-secondary"></div>
                  <div className="w-3 h-3 rounded-full bg-accent"></div>
                </div>
                <span className="font-mono">zino@terminal:~$</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="font-mono text-sm space-y-2">
                <p className="text-secondary">
                  {currentCommand}
                  {showCursor && <span className="text-primary">|</span>}
                </p>
                <div className="text-foreground leading-relaxed font-[family-name:var(--font-dm-sans)]">
                  <p>Soy Zino, desarrollador junior apasionado por la tecnología y en constante aprendizaje.</p>
                  <p className="mt-2">
                    Trabajo con Kotlin (Vert.x, Maven), Python (Flask), PostgreSQL/MySQL, y frameworks frontend como
                    Angular, React Native y Next.js.
                  </p>
                  <p className="mt-2">
                    Me defino como alguien curioso, adaptable y comprometido, con ganas de crecer y aportar en cada
                    proyecto.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 font-[family-name:var(--font-space-grotesk)] text-primary glow-effect">
            $ ls -la /skills/
          </h2>
          <Card className="max-w-5xl mx-auto bg-card/80 backdrop-blur-sm border-primary/20">
            <CardContent className="p-6">
              <div className="font-mono text-sm space-y-1">
                <div className="text-muted-foreground mb-4 pb-2 border-b border-border">
                  total {technologies.length}
                </div>
                {technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 hover:bg-primary/10 px-2 py-1 rounded transition-colors"
                  >
                    <span className="text-secondary">drwxr-xr-x</span>
                    <span className="text-muted-foreground w-8 text-right">2</span>
                    <span className="text-accent w-16">zino</span>
                    <span className="text-accent w-16">dev</span>
                    <span className="text-muted-foreground w-12 text-right">{tech.size}</span>
                    <span className="text-muted-foreground w-24">{tech.date}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{tech.icon}</span>
                      <span className="text-primary font-medium">{tech.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 font-[family-name:var(--font-space-grotesk)] text-primary glow-effect">
            $ cat /projects/*
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="bg-card/80 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <CardHeader>
                  <CardTitle className="text-primary font-[family-name:var(--font-space-grotesk)]">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="font-[family-name:var(--font-dm-sans)]">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-4 space-y-2">
                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      Ver Demo
                    </Button>
                    <Button variant="ghost" size="sm" className="w-full">
                      Ver Código
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto bg-card/80 backdrop-blur-sm border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold font-[family-name:var(--font-space-grotesk)] text-primary glow-effect">
                $ contact --zino
              </CardTitle>
              <CardDescription className="font-[family-name:var(--font-dm-sans)]">
                ¿Tienes un proyecto en mente? ¡Hablemos!
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="font-mono text-sm space-y-2">
                <p>
                  <span className="text-secondary">email:</span> <span className="text-accent">zino@example.com</span>
                </p>
                <p>
                  <span className="text-secondary">linkedin:</span> <span className="text-accent">/in/zino-dev</span>
                </p>
                <p>
                  <span className="text-secondary">github:</span> <span className="text-accent">/zino-dev</span>
                </p>
                <p>
                  <span className="text-secondary">location:</span> <span className="text-accent">España</span>
                </p>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-[family-name:var(--font-dm-sans)]">
                Enviar Mensaje
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-card/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground font-mono text-sm">$ echo "Hecho con ❤️ por Zino" && exit 0</p>
        </div>
      </footer>
    </div>
  )
}
