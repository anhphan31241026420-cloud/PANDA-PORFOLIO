import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ToolsSection() {
  const toolCategories = [
    {
      category: "3D & Animation",
      tools: ["Blender", "After Effects"],
      icon: "🎨"
    },
    {
      category: "Design & Graphics",
      tools: ["Photoshop", "Illustrator"],
      icon: "✨"
    },
    {
      category: "Video Editing",
      tools: ["Premiere", "CapCut"],
      icon: "🎬"
    },
    {
      category: "Programming",
      tools: ["Processing", "Python"],
      icon: "💻"
    }
  ]

  return (
    <section id="tools" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Tools & Software</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A comprehensive collection of professional tools and software that power my creative and technical workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {toolCategories.map((category, index) => (
            <Card key={index} className="border-accent/20 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/50 backdrop-blur-sm">
              <CardHeader className="text-center pb-4">
                <div className="text-3xl mb-2">{category.icon}</div>
                <CardTitle className="text-lg text-card-foreground">
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {category.tools.map((tool, toolIndex) => (
                    <div key={toolIndex} className="flex items-center gap-3 p-3 rounded-lg bg-accent/5 border border-accent/10">
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-sm font-medium text-card-foreground">{tool}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            These tools enable me to bring creative visions to life, from concept to final execution.
          </p>
        </div>
      </div>
    </section>
  )
}
