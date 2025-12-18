import Link from "next/link";

const Footer = () => {
  return (
    <footer className="container mx-auto bg-white shadow-md p-2 w-full gap-4">
    <div className="flex justify-between items-center gap-4 w-full">
    <div className="flex flex-col gap-2 items-center">
      <h1 className="text-2xl font-bold">Ravi Rajput</h1>
      <p className="text-sm text-gray-500">Full Stack Developer</p>
    </div>
    <div className="flex gap-4 items-center">
      <Link href="/" className="text-sm text-gray-500">Home</Link>
      <Link href="/about" className="text-sm text-gray-500">About</Link>
      <Link href="/contact" className="text-sm text-gray-500">Contact</Link>
      <Link href="/projects" className="text-sm text-gray-500">Projects</Link>
      <Link href="/blog" className="text-sm text-gray-500">Blog</Link>
    </div>
    </div>
    <div className="text-sm text-gray-500 w-full text-center">All Right Reserved © {new Date().getFullYear()}</div>
  </footer>
  );
}

export default Footer