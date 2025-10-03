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

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <img
                    src="/8ce87172d4e9f248ce9afcc177fe33cd.jpg"
                    alt="Quỳnh Anh - ArtTech Student"
                    className="w-48 h-48 object-cover rounded-full border-4 border-primary/20 shadow-xl ring-4 ring-background/50"
                  />
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
              <h3 className="text-2xl font-serif font-semibold text-primary">Hello, I'm Quỳnh Anh</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm a motivated second-year ArtTech student at the University of Economics Ho Chi Minh City. My unique field of study merges artistic fundamentals like design and
                drawing with technological skills such as coding and computer graphics.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I am seeking a position where I can further develop my skills and deepen my knowledge in creating immersive experiences, with a particular interest in the VFX field and interactive technology.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                Interactive Design
              </Badge>
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                VFX
              </Badge>
              <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
                Coding
              </Badge>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                User Experience
              </Badge>
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                Digital Art
              </Badge>
            </div>
          </div>

          <div className="space-y-4">
            <Card className="border-primary/20 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-1.5 bg-primary/10 rounded-lg">
                    <GraduationCap className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-card-foreground text-sm">Education</h4>
                    <p className="text-xs text-muted-foreground">University of Economics HCMC</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">ArtTech Program</p>
              </CardContent>
            </Card>

            <Card className="border-accent/20 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-1.5 bg-accent/10 rounded-lg">
                    <Globe className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-card-foreground text-sm">Language</h4>
                    <p className="text-xs text-muted-foreground">English Proficiency</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">IELTS 7.5 Certification</p>
              </CardContent>
            </Card>

            <Card className="border-secondary/20 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-1.5 bg-secondary/10 rounded-lg">
                    <Award className="h-4 w-4 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-card-foreground text-sm">Certification</h4>
                    <p className="text-xs text-muted-foreground">Professional Qualification</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">MOS (Microsoft Office Specialist)</p>
              </CardContent>
            </Card>

            <Card className="border-secondary/20 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-1.5 bg-secondary/10 rounded-lg">
                    <Award className="h-4 w-4 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-card-foreground text-sm">Core Strengths</h4>
                    <p className="text-xs text-muted-foreground">Professional Skills</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">Time Management • Communication • Teamwork</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
