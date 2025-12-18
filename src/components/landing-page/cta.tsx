import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function CTA() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-blue-800 dark:to-indigo-900">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Let's Build Something Amazing Together
        </h2>
        <p className="text-xl mb-8 text-blue-100">
          Have a project in mind? I'm available for freelance work and collaborations.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button size="lg" variant="secondary" className="min-w-[200px] group" asChild>
            <a href="#contact">
              Start a Project
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button size="lg" variant="secondary" className="min-w-[200px] group" asChild>
            <a href="#services">
              View Services
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}