import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, GraduationCap } from "lucide-react"

export default function Experience() {
  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "Company Name",
      period: "2022 - Present",
      type: "work",
      description: [
        "Led development of customer-facing web applications serving 100K+ users",
        "Implemented CI/CD pipelines reducing deployment time by 60%",
        "Mentored junior developers and conducted code reviews",
        "Architected microservices infrastructure using Node.js and Docker"
      ]
    },
    {
      title: "Full Stack Developer",
      company: "Previous Company",
      period: "2020 - 2022",
      type: "work",
      description: [
        "Developed and maintained RESTful APIs using Express and PostgreSQL",
        "Built responsive frontend applications with React and TypeScript",
        "Collaborated with UX designers to implement pixel-perfect designs",
        "Improved application performance by 40% through optimization"
      ]
    },
    {
      title: "Bachelor of Computer Science",
      company: "University Name",
      period: "2016 - 2020",
      type: "education",
      description: [
        "Graduated with honors. Focused on software engineering, algorithms, and data structures."
      ]
    }
  ]

  return (
    <section id="experience" className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <Card key={idx}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      exp.type === "education" 
                        ? "bg-purple-100 dark:bg-purple-900" 
                        : idx === 0 
                          ? "bg-blue-100 dark:bg-blue-900"
                          : "bg-green-100 dark:bg-green-900"
                    }`}>
                      {exp.type === "education" ? (
                        <GraduationCap className={`h-6 w-6 text-purple-600 dark:text-purple-400`} />
                      ) : (
                        <Briefcase className={`h-6 w-6 ${
                          idx === 0 
                            ? "text-blue-600 dark:text-blue-400"
                            : "text-green-600 dark:text-green-400"
                        }`} />
                      )}
                    </div>
                    <div>
                      <CardTitle>{exp.title}</CardTitle>
                      <CardDescription>{exp.company} • {exp.period}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {exp.type === "education" ? (
                  <p className="text-gray-700 dark:text-gray-300">{exp.description[0]}</p>
                ) : (
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    {exp.description.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}