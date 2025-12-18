import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      name: "John Doe",
      role: "CEO at TechCorp",
      image: "/testimonials/john.jpg",
      content: "Working with this developer was an absolute pleasure. They delivered high-quality work on time and exceeded our expectations. Their attention to detail and problem-solving skills are outstanding."
    },
    {
      name: "Sarah Johnson",
      role: "Product Manager at StartupXYZ",
      image: "/testimonials/sarah.jpg",
      content: "Exceptional developer who really understands both the technical and business side. They helped us build a scalable platform that our users love. Highly recommend!"
    },
    {
      name: "Michael Chen",
      role: "CTO at Innovation Labs",
      image: "/testimonials/michael.jpg",
      content: "One of the best developers I've worked with. Great communication, clean code, and always goes the extra mile to ensure project success. Would definitely work together again."
    },
    {
      name: "Emily Rodriguez",
      role: "Founder at DesignHub",
      image: "/testimonials/emily.jpg",
      content: "Not only technically skilled but also a great collaborator. They brought creative solutions to complex problems and made the entire development process smooth and efficient."
    }
  ]

  return (
    <section id="testimonials" className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">What People Say</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Don't just take my word for it - here's what clients and colleagues have to say
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <Card key={idx} className="relative">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-blue-200 dark:text-blue-900" />
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-lg">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                    <CardDescription>{testimonial.role}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 italic">
                  "{testimonial.content}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}