import React from 'react'

const blogPosts = [
  {
    id: 1,
    title: "Understanding React Hooks",
    excerpt: "A deep dive into useState, useEffect, and custom hooks for better state management.",
    date: "Dec 01, 2025",
    category: "Development",
    image: "https://via.placeholder.com/400x250/2d2d2d/61dafb?text=React+Hooks" // Replace with your image
  },
  {
    id: 2,
    title: "Mastering Tailwind CSS",
    excerpt: "How to build responsive layouts faster using utility-first CSS classes.",
    date: "Nov 28, 2025",
    category: "Design",
    image: "https://via.placeholder.com/400x250/2d2d2d/38bdf8?text=Tailwind" // Replace with your image
  },
  {
    id: 3,
    title: "The Future of Web Dev",
    excerpt: "Exploring the rise of AI tools and server components in modern web architecture.",
    date: "Nov 20, 2025",
    category: "Tech Trends",
    image: "https://via.placeholder.com/400x250/2d2d2d/a78bfa?text=Web+Future" // Replace with your image
  }
]

const Blog = () => {
  return (
    // Use py-10 or py-12 to maintain the "seamless" flow without huge gaps
    <section id="blog" className="w-full py-12 px-4 md:px-8 lg:px-16 text-white">
      
      {/* Section Header */}
      <div className="mb-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Insights</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Thoughts on coding, design, and my journey in tech.
        </p>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <article 
            key={post.id} 
            className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-orange-400/50 transition-all duration-300"
          >
            {/* Image Container */}
            <div className="h-48 overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                <span className="text-orange-400 font-medium">{post.category}</span>
                <span>{post.date}</span>
              </div>
              
              <h3 className="text-xl font-bold mb-2 group-hover:text-orange-400 transition-colors">
                {post.title}
              </h3>
              
              <p className="text-gray-400 text-sm mb-4">
                {post.excerpt}
              </p>

              <a href="#" className="inline-flex items-center text-sm font-semibold text-white hover:text-orange-400 transition-colors">
                Read Article 
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Blog;