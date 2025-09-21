import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award, Globe } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold artistic-text-gradient mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            A passionate ArtTech student combining artistic vision with technical expertise to create meaningful digital
            experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-primary">Hello, I'm Quỳnh Anh</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm a motivated second-year ArtTech student at the University of Economics Ho Chi Minh City, maintaining
                an impressive GPA of 3.88/4.0. My unique field of study merges artistic fundamentals like design and
                drawing with technological skills such as coding and computer graphics.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I'm actively seeking opportunities as an Experience Consultant, a role that aligns perfectly with my
                passion for creating and guiding user interactions within immersive environments.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                Interactive Design
              </Badge>
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                Python Development
              </Badge>
              <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
                Computer Graphics
              </Badge>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                User Experience
              </Badge>
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                Digital Art
              </Badge>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="border-primary/20 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-card-foreground">Education</h4>
                    <p className="text-sm text-muted-foreground">University of Economics HCMC</p>
                  </div>
                </div>
                <p className="text-muted-foreground">ArtTech Program • GPA: 3.88/4.0</p>
              </CardContent>
            </Card>

            <Card className="border-accent/20 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Globe className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-card-foreground">Language</h4>
                    <p className="text-sm text-muted-foreground">English Proficiency</p>
                  </div>
                </div>
                <p className="text-muted-foreground">IELTS 7.5 Certification</p>
              </CardContent>
            </Card>

            <Card className="border-secondary/20 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Award className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-card-foreground">Core Strengths</h4>
                    <p className="text-sm text-muted-foreground">Professional Skills</p>
                  </div>
                </div>
                <p className="text-muted-foreground">Time Management • Communication • Teamwork</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
