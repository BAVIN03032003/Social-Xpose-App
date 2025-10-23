import React from "react";
import { useParams, Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import "./Blog.css";

const BlogDetail = () => {
  const { id } = useParams();

  const blogs = {
    1: {
      title: "5 Digital Marketing Trends for 2025",
      content: `
        The world of digital marketing continues to evolve rapidly in 2025. 
        Businesses must adapt to AI-driven analytics, voice search optimization, 
        and immersive video marketing to stay competitive.
      `,
      image: "/images/blog1.jpg",
    },
    2: {
      title: "Boost Your SEO with React",
      content: `
        React applications are known for speed, but SEO can be tricky. 
        Learn techniques like server-side rendering, dynamic meta tags, 
        and pre-rendering to make your site discoverable by Google.
      `,
      image: "/images/blog2.jpg",
    },
    3: {
      title: "AI Tools Revolutionizing Social Media Marketing",
      content: `
        Artificial Intelligence is shaping how brands interact with audiences. 
        From automated content generation to predictive analytics, 
        discover tools that maximize social reach effortlessly.
      `,
      image: "/images/blog3.jpg",
    },
  };

  const blog = blogs[id];

  if (!blog) {
    return (
      <Container className="my-5 text-center text-muted">
        <h3>Blog not found</h3>
        <Link to="/blogs" className="btn btn-gradient mt-3">Go Back</Link>
      </Container>
    );
  }

  return (
    <Container className="my-5 blog-detail">
      <img src={blog.image} alt={blog.title} className="blog-detail-image mb-4" />
      <h2 className="blog-detail-title">{blog.title}</h2>
      <p className="blog-detail-content">{blog.content}</p>

      <Link to="/blogs" className="btn btn-gradient mt-4">← Back to Blogs</Link>
    </Container>
  );
};

export default BlogDetail;
