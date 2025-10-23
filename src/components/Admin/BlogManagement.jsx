import React, { useState } from "react";
import BlogForm from "./BlogForm";
import BlogTable from "./BlogTable";
import { Container, Row, Col, Card } from "react-bootstrap";

export default function BlogManagement() {
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);

  const handleAddOrEdit = (blog) => {
    if (selectedBlog) {
      setBlogs(blogs.map(b => (b.id === selectedBlog.id ? { ...blog, id: b.id } : b)));
      setSelectedBlog(null);
    } else {
      setBlogs([...blogs, { ...blog, id: Date.now(), date: new Date().toLocaleDateString() }]);
    }
  };

  const handleDelete = (id) => {
    setBlogs(blogs.filter(blog => blog.id !== id));
  };

  return (
    <Container fluid>
      <Row>
        <Col md={4}>
          <Card className="p-3 mb-4">
            <h5>{selectedBlog ? "Edit Blog" : "Add New Blog"}</h5>
            <BlogForm onSubmit={handleAddOrEdit} selectedBlog={selectedBlog} />
          </Card>
        </Col>
        <Col md={8}>
          <Card className="p-3">
            <h5>All Blogs</h5>
            <BlogTable blogs={blogs} onEdit={setSelectedBlog} onDelete={handleDelete} />
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
