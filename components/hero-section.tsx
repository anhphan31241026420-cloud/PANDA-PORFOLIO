"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Download, Mail } from "lucide-react"

export function HeroSection() {
  const scrollToAbout = () => {
    const element = document.getElementById("about")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center artistic-gradient text-foreground relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-primary/30 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border-2 border-accent/40 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border-2 border-secondary/50 rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-20 right-20 w-20 h-20 border-2 border-primary/40 rounded-full animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 w-40 h-40 border border-accent/20 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 text-balance artistic-text-gradient">
          Welcome to my Portfolio
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-muted-foreground text-pretty max-w-3xl mx-auto leading-relaxed text-center">
          As an ArtTech student, I explore the space<br />
          where technology can meet creativity. I'm <span className="font-semibold artistic-text-gradient">Quynh Anh</span>, and<br />
          I want to build immersive worlds that invite interaction and<br />
          emotion which truly connect people.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" className="font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
            <Mail className="mr-2 h-5 w-5" />
            Get In Touch
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="font-semibold border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent shadow-lg"
          >
            <Download className="mr-2 h-5 w-5" />
            Download CV
          </Button>
        </div>
        <button
          onClick={scrollToAbout}
          className="animate-bounce inline-flex items-center text-muted-foreground hover:text-primary transition-colors duration-300"
        >
          <ArrowDown className="h-6 w-6" />
        </button>
      </div>
    </section>
  )
}
