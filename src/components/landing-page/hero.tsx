// import Image from "next/image";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";

// export default function Hero() {
//   return (
//     <section className="w-full py-20">
//       <div className="container mx-auto flex flex-col items-center text-center px-4">
//         <div className="mt-12 w-40 h-40 relative rounded-full overflow-hidden shadow-xl">
//           <Image
//             src="/profile.jpg"
//             alt="Profile Image"
//             fill
//             className="object-cover"
//           />
//         </div>
//         <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
//           Hi, I'm <span className="text-primary">Ravi Rajput</span>
//         </h1>
//         <Badge className="mb-4 px-4 py-1 text-sm">Fullstack Developer</Badge>


//         <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
//           I build high‑performance full‑stack applications using React, Next.js,
//           Node.js, and modern tooling. I focus on clean architecture,
//           maintainability, and user‑centric experiences.
//         </p>

//         <div className="flex flex-col sm:flex-row gap-4">
//           <Button size="lg">View Projects</Button>
//           <Button variant="outline" size="lg">
//             Download Resume
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// }
// components/sections/HeroSection.tsx
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-5xl font-bold">
            RR
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
          Ravi Rajput
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8">
          Fullstack Developer | Building Digital Experiences
        </p>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Passionate about creating elegant solutions to complex problems. Specialized in modern web technologies and user-centric design.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button size="lg" asChild>
            <a href="#contact">Get In Touch</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#projects">View My Work</a>
          </Button>
          <Button size="lg" variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download CV
          </Button>
        </div>
      </div>
    </section>
  )
}
