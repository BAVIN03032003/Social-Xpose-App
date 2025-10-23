import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import "./Blog.css";

const Blogs = () => {
  const blogPosts = [
    {
      id: 1,
      title: "5 Digital Marketing Trends for 2025",
      summary: "Discover emerging trends that will redefine online marketing strategies.",
      image: "/images/blog1.jpg",
    },
    {
      id: 2,
      title: "Boost Your SEO with React",
      summary: "Learn best practices to make your React apps SEO-friendly and discoverable.",
      image: "/images/blog2.jpg",
    },
    {
      id: 3,
      title: "AI Tools Revolutionizing Social Media Marketing",
      summary: "See how artificial intelligence is optimizing engagement and content creation.",
      image: "/images/blog3.jpg",
    },
  ];

  return (
    <Container className="my-5">
      <div className="text-center mb-5">
        <h1 className="blog-title"> Digital Marketing Insights</h1>
        <p className="blog-subtitle mt-1">Explore trends, tips, and strategies to stay ahead in 2025.</p>
      </div>

      <Row>
        {blogPosts.map((post) => (
          <Col md={4} sm={6} xs={12} key={post.id} className="mb-4">
            <Card className="blog-card h-100">
              <div className="blog-image-wrapper">
                <Card.Img variant="top" src={post.image} alt={post.title} className="blog-image img-fluide" />
              </div>
              <Card.Body>
                <Card.Title>{post.title}</Card.Title>
                <Card.Text>{post.summary}</Card.Text>
                <Link to={`/blogs/${post.id}`} className="btn btn-gradient w-100 mt-2">
                  Read More →
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Blogs;
