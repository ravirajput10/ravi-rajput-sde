import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight } from "lucide-react"

export default function Blog() {
  const posts = [
    {
      title: "Building Scalable React Applications",
      excerpt: "Learn the best practices and patterns for building large-scale React applications that are maintainable and performant.",
      date: "2024-10-15",
      readTime: "8 min read",
      tags: ["React", "Architecture", "Performance"],
      slug: "building-scalable-react-applications"
    },
    {
      title: "Introduction to Server Components in Next.js",
      excerpt: "Explore the power of React Server Components and how they can improve your Next.js application's performance.",
      date: "2024-09-22",
      readTime: "6 min read",
      tags: ["Next.js", "React", "Server Components"],
      slug: "intro-to-server-components"
    },
    {
      title: "TypeScript Best Practices for 2024",
      excerpt: "A comprehensive guide to writing better TypeScript code with modern patterns and techniques.",
      date: "2024-09-08",
      readTime: "10 min read",
      tags: ["TypeScript", "Best Practices", "Development"],
      slug: "typescript-best-practices-2024"
    },
    {
      title: "Optimizing Database Queries in Node.js",
      excerpt: "Tips and tricks for improving database performance in your Node.js applications using PostgreSQL and MongoDB.",
      date: "2024-08-30",
      readTime: "7 min read",
      tags: ["Node.js", "Database", "Performance"],
      slug: "optimizing-database-queries"
    }
  ]

  return (
    <section id="blog" className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">Blog & Articles</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Sharing my knowledge and experiences in web development
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {posts.map((post, idx) => (
            <Card key={idx} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(post.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {post.readTime}
                  </span>
                </div>
                <CardTitle className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {post.title}
                </CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, i) => (
                    <Badge key={i} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="w-full group" asChild>
                  <a href={`/blog/${post.slug}`}>
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button size="lg" asChild>
            <a href="/blog">View All Articles</a>
          </Button>
        </div>
      </div>
    </section>
  )
}