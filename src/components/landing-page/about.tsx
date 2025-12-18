// components/sections/AboutSection.tsx
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Github, Linkedin, Mail, Code2 } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
              Hi! I'm a passionate developer with 5 years of experience in building web applications. I love turning ideas into reality through clean, efficient code.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
              My journey in tech started with curiosity and has evolved into a career where I constantly learn and adapt to new technologies. I believe in writing code that not only works but is maintainable and scalable.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
              When I'm not coding, you can find me exploring new technologies, contributing to open source, or sharing knowledge with the developer community.
            </p>
            <div className="flex gap-4">
              <Button variant="outline" size="icon" asChild>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href="mailto:your.email@example.com">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="h-5 w-5" />
                  What I Do
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>• Full-stack web development</li>
                  <li>• Responsive UI/UX design</li>
                  <li>• RESTful API development</li>
                  <li>• Database design & optimization</li>
                  <li>• Cloud deployment & DevOps</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Current Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300">
                  Exploring AI integration in web applications and building scalable microservices architectures.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}