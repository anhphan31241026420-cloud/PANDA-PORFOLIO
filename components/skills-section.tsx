import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Code, Palette, Users, Lightbulb } from "lucide-react"

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Technical Skills",
      icon: Code,
      skills: [
        { name: "Python Development", level: 85 },
        { name: "Computer Graphics", level: 80 },
        { name: "Interactive Design", level: 90 },
        { name: "Web Technologies", level: 75 },
      ],
    },
    {
      title: "Creative Skills",
      icon: Palette,
      skills: [
        { name: "Digital Art", level: 90 },
        { name: "UI/UX Design", level: 85 },
        { name: "Visual Design", level: 88 },
        { name: "Drawing & Illustration", level: 82 },
      ],
    },
    {
      title: "Soft Skills",
      icon: Users,
      skills: [
        { name: "Communication", level: 92 },
        { name: "Teamwork", level: 90 },
        { name: "Time Management", level: 88 },
        { name: "Problem Solving", level: 85 },
      ],
    },
    {
      title: "Experience Design",
      icon: Lightbulb,
      skills: [
        { name: "User Research", level: 80 },
        { name: "Experience Strategy", level: 78 },
        { name: "Immersive Environments", level: 85 },
        { name: "Interactive Installations", level: 82 },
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
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-card-foreground">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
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
