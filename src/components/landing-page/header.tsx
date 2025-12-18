import Link from "next/link"
import { Button } from "../ui/button"
import { ArrowRight } from "lucide-react";

const Header = () => {
  return (
    <header className="container mx-auto bg-white shadow-md flex justify-between items-center p-2 fixed top-0 w-full z-50">
      <div className="flex flex-col gap-2 items-center">
        <h1 className="text-2xl font-bold">Ravi Rajput</h1>
        <p className="text-sm text-gray-500">Full Stack Developer</p>
      </div>
      <nav className="flex font-semibold gap-3 items-center">
        <Link href="/#hero" className="text-gray-500">Home</Link>
        <Link href="/#about" className="text-gray-500">About</Link>
        <Link href="/#skills" className="text-gray-500">Skills</Link>
        <Link href="/#projects" className="text-gray-500">Projects</Link>
        <Link href="/#experience" className="text-gray-500">Experience</Link>
        <Link href="/#blog" className="text-gray-500">Blog</Link>
        <Link href="/#testimonials" className="text-gray-500">Testimonials</Link>
        <Link href="/#services" className="text-gray-500">Services</Link>
        <Link href="/#resume" className="text-gray-500">Resume</Link>
        <Link href="/#contact" className="text-gray-500">Contact</Link>
      </nav>
      <Button asChild>
        <a href="/dashboard">
          Dashboard
          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </Button>
    </header>
  );
};

export default Header;