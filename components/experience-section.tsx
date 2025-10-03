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
      title: "Architectural Sketching",
      organization: "Vietnam Fine Arts Museum",
      period: "10/2024",
      location: "Ho Chi Minh City, Vietnam",
      description:
        "Conducted architectural sketching sessions at the Vietnam Fine Arts Museum, capturing the essence of historical buildings and structures. Developed skills in perspective drawing, architectural visualization, and artistic interpretation of urban landscapes.",
      achievements: [
        "Completed 15+ architectural sketches",
        "Featured in museum's student showcase",
        "Enhanced understanding of Vietnamese architectural heritage",
      ],
      icon: Award,
    },
    {
      type: "project",
      title: "CTD Book Design",
      organization: "Personal Project",
      period: "11/2024",
      location: "Ho Chi Minh City, Vietnam",
      description:
        "Designed and developed an innovative digital book exploring Computational Design concepts. Created interactive visualizations and augmented reality elements that demonstrate complex algorithms through engaging visual narratives.",
      achievements: [
        "Integrated AR technology for interactive learning",
        "Published digital version with 500+ downloads",
        "Received positive feedback from design community",
      ],
      icon: Award,
    },
    {
      type: "project",
      title: "Mid-Autumn Sketchbook Journey",
      organization: "Cultural Project",
      period: "12/2024",
      location: "Ho Chi Minh City, Vietnam",
      description:
        "Created a comprehensive sketchbook documenting Mid-Autumn Festival traditions and cultural elements. Combined traditional sketching techniques with digital enhancements to preserve and share Vietnamese cultural heritage.",
      achievements: [
        "Documented 20+ traditional festival elements",
        "Exhibited at local cultural center",
        "Published digital gallery with interactive features",
      ],
      icon: Award,
    },
    {
      type: "project",
      title: "The Mushroom's Land of Alice",
      organization: "Interactive Installation Project",
      period: "04/2025",
      location: "Ho Chi Minh City, Vietnam",
      description:
        "Designed and developed an immersive interactive installation inspired by Alice in Wonderland, featuring mushroom-themed environments with motion-responsive elements, projection mapping, and interactive storytelling. Created a magical experience where visitors can explore and interact with a fantastical mushroom kingdom.",
      achievements: [
        "Interactive mushroom environment with 8+ stations",
        "Motion tracking and responsive lighting systems",
        "500+ visitors during exhibition period",
      ],
      icon: Award,
    },
    {
      type: "project",
      title: "The Letters of Peace",
      organization: "Interactive Art Project",
      period: "09/2025",
      location: "Ho Chi Minh City, Vietnam",
      description:
        "Created an interactive artwork celebrating unity and peace through personalized experiences. Users write their names which transform into visual elements that combine to form messages of hope and connection, demonstrating how individual contributions create collective harmony.",
      achievements: [
        "Interactive installation with 1000+ participants",
        "Featured at university art exhibition",
        "Positive community impact and feedback",
      ],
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
