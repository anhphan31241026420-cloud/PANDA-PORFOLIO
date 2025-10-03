import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Code, Palette, Users, Lightbulb } from "lucide-react"

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Technical Skills",
      icon: Code,
      skills: [
        "Python Development",
        "Computer Graphics",
        "Interactive Design",
        "Web Technologies",
      ],
    },
    {
      title: "Creative Skills",
      icon: Palette,
      skills: [
        "Digital Art",
        "UI/UX Design",
        "Visual Design",
        "Drawing & Illustration",
      ],
    },
    {
      title: "Soft Skills",
      icon: Users,
      skills: [
        "Communication",
        "Teamwork",
        "Time Management",
        "Problem Solving",
      ],
    },
    {
      title: "Experience Design",
      icon: Lightbulb,
      skills: [
        "User Research",
        "Experience Strategy",
        "Immersive Environments",
        "Interactive Installations",
      ],
    },
  ]

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A comprehensive blend of technical proficiency and creative vision, perfectly suited for Experience
            Consultant roles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="border-accent/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-card-foreground">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <category.icon className="h-6 w-6 text-accent" />
                  </div>
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                    <span className="text-sm font-medium text-card-foreground">{skill}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
