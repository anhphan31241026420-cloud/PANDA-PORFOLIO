import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export function PortfolioSection() {
  const projects = [
    {
      title: "The Letters of Peace",
      description:
        "\"The Letter of Peace\" carries the message that every name holds its own light, like stars shining in the night sky. When these lights come together, they form the wings of a dove, lifting our hopes for peace and creating the words 'The letters of peace'. The project reminds us that peace does not begin with grand gestures, but with the simple faith and hope within each of us, ultimately forming 'We are one'.",
      image: "/placeholder-ipuad.png",
      tags: ["Interactive Design", "Peace", "Digital Art", "User Experience"],
      featured: true,
    },
    {
      title: "Mathematical Fractal Explorer",
      description:
        "Developed a Python-based application that generates and visualizes complex mathematical fractals, including Mandelbrot and Julia sets. Features interactive interface for zooming, parameter adjustment, and real-time rendering. Combines advanced mathematics with efficient programming to showcase the intersection of math, code, and art.",
      image: "/placeholder-9ieoc.png",
      tags: ["Python", "Mathematics", "Visualization", "Algorithm"],
      featured: true,
    },
    {
      title: "Mushroom's Land of Alice",
      description:
        "Designed an immersive interactive mushroom room inspired by Alice's Wonderland, where visitors feel transported into a magical dream world. Integrated cutting-edge technologies including motion sensors, projection mapping, and interactive lighting systems to create responsive environments that react to user movements and gestures. Features include size-changing optical illusions, talking flora interfaces, and adaptive soundscapes that evolve based on visitor interactions, showcasing innovative tech-art integration.",
      image: "/Screenshot 2025-09-27 232542.png",
      tags: ["Exhibition", "Digital Art", "Technology", "Innovation"],
      featured: false,
    },
    {
      title: "CTD BOOK",
      description:
        "Designed an innovative digital book showcasing CTD (Computational Design) concepts through immersive holographic aesthetics. Features iridescent color schemes, interactive 3D elements, and augmented reality integration that brings mathematical formulas to life. The book explores the intersection of art, technology, and mathematics, presenting complex algorithms as visual poetry through spectrum-shifting gradients and morphing geometric patterns.",
      image: "/Screenshot 2025-01-03 220706.png",
      tags: ["UI/UX", "Design Systems", "Prototyping", "User Research"],
      featured: false,
    },
  ]

  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A showcase of my work combining artistic vision with technical implementation to create meaningful digital
            experiences.
          </p>
        </div>

        <div className="grid gap-8">
          {/* Featured Projects */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects
              .filter((project) => project.featured)
              .map((project, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-xl transition-all duration-300 border-accent/20 overflow-hidden"
                >
                  <div className="aspect-video overflow-hidden">
                    <video
                      src={project.title === "The Letters of Peace" ? "/THIÊN THẦN.mp4" : "/Untitled design.mp4"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      controls
                      autoPlay
                      muted
                      loop
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Project
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Github className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>

          {/* Other Projects */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {projects
              .filter((project) => !project.featured)
              .map((project, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-accent/20">
                  <div className="flex gap-4 p-6">
                    <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 space-y-3">
                      <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {project.tags.slice(0, 3).map((tag, tagIndex) => (
                          <Badge key={tagIndex} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Project
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Github className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}
