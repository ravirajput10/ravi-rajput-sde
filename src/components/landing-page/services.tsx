import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code, Smartphone, Cloud, Search, Zap, Users } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom web applications built with modern technologies like React, Next.js, and TypeScript. Focus on performance, scalability, and user experience.",
      features: ["Responsive Design", "SEO Optimized", "Fast Performance"]
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Creating beautiful, responsive interfaces that work seamlessly across all devices and screen sizes.",
      features: ["Progressive Web Apps", "Cross-Platform", "Touch Optimized"]
    },
    {
      icon: Cloud,
      title: "API Development",
      description: "RESTful and GraphQL APIs designed for scalability and security. Integration with third-party services and databases.",
      features: ["RESTful APIs", "GraphQL", "Microservices"]
    },
    {
      icon: Search,
      title: "SEO & Performance",
      description: "Optimization for search engines and performance metrics. Ensuring your application loads fast and ranks well.",
      features: ["Core Web Vitals", "Technical SEO", "Speed Optimization"]
    },
    {
      icon: Zap,
      title: "Consulting & Code Review",
      description: "Technical consulting, architecture planning, and code review services to improve your existing projects.",
      features: ["Architecture Review", "Best Practices", "Performance Audit"]
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Working seamlessly with your team using agile methodologies, clear communication, and modern development practices.",
      features: ["Agile/Scrum", "Git Workflow", "Documentation"]
    }
  ]

  return (
    <section id="services" className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">Services</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Comprehensive development services tailored to your needs
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                        <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
        <div className="text-center mt-12">
          <Button size="lg" asChild>
            <a href="#contact">Discuss Your Project</a>
          </Button>
        </div>
      </div>
    </section>
  )
}