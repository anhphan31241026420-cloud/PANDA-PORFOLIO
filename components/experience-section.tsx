import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, GraduationCap, Award } from "lucide-react"

export function ExperienceSection() {
  const experiences = [
    {
      type: "education",
      title: "ArtTech Program",
      organization: "University of Economics Ho Chi Minh City",
      period: "2023 - Present",
      location: "Ho Chi Minh City, Vietnam",
      description:
        "Pursuing a unique interdisciplinary program that combines artistic fundamentals with technological skills. Maintaining an exceptional GPA of 3.88/4.0 while developing expertise in design, coding, and computer graphics.",
      achievements: ["GPA: 3.88/4.0", "Dean's List Recognition", "Outstanding Student Award"],
      icon: GraduationCap,
    },
    {
      type: "project",
      title: "Interactive Experience Room Designer",
      organization: "University Project",
      period: "2024",
      location: "Ho Chi Minh City, Vietnam",
      description:
        "Led the design and development of an interactive experience room that responds to user movements and creates immersive environments. Collaborated with a multidisciplinary team to integrate sensors, visual displays, and interactive elements.",
      achievements: [
        "Successfully implemented motion tracking",
        "Created responsive visual environments",
        "Presented at university showcase",
      ],
      icon: Award,
    },
    {
      type: "project",
      title: "Python Fractal Application Developer",
      organization: "Personal Project",
      period: "2024",
      location: "Remote",
      description:
        "Developed a comprehensive Python application for exploring and visualizing mathematical fractals. The application features an intuitive interface for parameter manipulation and real-time fractal generation.",
      achievements: [
        "Implemented complex mathematical algorithms",
        "Created user-friendly interface",
        "Optimized for real-time rendering",
      ],
      icon: Award,
    },
    {
      type: "achievement",
      title: "IELTS Certification",
      organization: "British Council",
      period: "2023",
      location: "Ho Chi Minh City, Vietnam",
      description:
        "Achieved IELTS 7.5 certification, demonstrating strong English proficiency across all four skills: listening, reading, writing, and speaking.",
      achievements: ["Overall Band Score: 7.5", "Strong communication skills", "International standard proficiency"],
      icon: Award,
    },
  ]

  const getIconColor = (type: string) => {
    switch (type) {
      case "education":
        return "text-primary"
      case "project":
        return "text-accent"
      case "achievement":
        return "text-secondary"
      default:
        return "text-muted-foreground"
    }
  }

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "education":
        return "default"
      case "project":
        return "secondary"
      case "achievement":
        return "outline"
      default:
        return "secondary"
    }
  }

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Experience & Achievements</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A timeline of my academic journey, projects, and accomplishments in the ArtTech field.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>

          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <div key={index} className="relative flex gap-6">
                {/* Timeline Dot */}
                <div className="flex-shrink-0 w-16 h-16 bg-card border-4 border-background rounded-full flex items-center justify-center shadow-lg">
                  <experience.icon className={`h-6 w-6 ${getIconColor(experience.type)}`} />
                </div>

                {/* Content Card */}
                <Card className="flex-1 border-accent/20 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-card-foreground mb-1">{experience.title}</h3>
                        <p className="text-primary font-medium">{experience.organization}</p>
                      </div>
                      <Badge variant={getBadgeVariant(experience.type)} className="self-start">
                        {experience.type.charAt(0).toUpperCase() + experience.type.slice(1)}
                      </Badge>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {experience.period}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {experience.location}
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-4">{experience.description}</p>

                    <div className="space-y-2">
                      <h4 className="font-medium text-card-foreground">Key Achievements:</h4>
                      <ul className="space-y-1">
                        {experience.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
