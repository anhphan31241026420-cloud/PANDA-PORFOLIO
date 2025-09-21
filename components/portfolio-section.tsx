import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export function PortfolioSection() {
  const projects = [
    {
      title: "Interactive Experience Room",
      description:
        "Designed and developed an immersive interactive space that responds to user movements and gestures, creating a dynamic environment for artistic expression.",
      image: "/placeholder-ipuad.png",
      tags: ["Interactive Design", "Sensors", "Digital Art", "User Experience"],
      featured: true,
    },
    {
      title: "Mathematical Fractal Explorer",
      description:
        "Built a Python application that generates and visualizes complex mathematical fractals, allowing users to explore the beauty of mathematical patterns.",
      image: "/placeholder-9ieoc.png",
      tags: ["Python", "Mathematics", "Visualization", "Algorithm"],
      featured: true,
    },
    {
      title: "Tech-Art Exhibition Participation",
      description:
        "Participated in prominent tech-art events and exhibitions, showcasing innovative projects that bridge the gap between technology and artistic expression.",
      image: "/placeholder-lvbo9.png",
      tags: ["Exhibition", "Digital Art", "Technology", "Innovation"],
      featured: false,
    },
    {
      title: "User Interface Design Portfolio",
      description:
        "Collection of UI/UX designs for various digital platforms, focusing on user-centered design principles and aesthetic appeal.",
      image: "/placeholder-fue69.png",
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
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-card-foreground group-hover:text-primary transition-colors">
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
