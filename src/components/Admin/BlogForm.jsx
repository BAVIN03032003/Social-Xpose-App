import React, { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";

export default function BlogForm({ onSubmit, selectedBlog }) {
  const [form, setForm] = useState({ title: "", content: "", author: "" });

  useEffect(() => {
    if (selectedBlog) setForm(selectedBlog);
  }, [selectedBlog]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ title: "", content: "", author: "" });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Title</Form.Label>
        <Form.Control name="title" value={form.title} onChange={handleChange} required />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Author</Form.Label>
        <Form.Control name="author" value={form.author} onChange={handleChange} required />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Content</Form.Label>
        <Form.Control
          as="textarea"
          name="content"
          rows={4}
          value={form.content}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Button type="submit" variant="primary">
        {selectedBlog ? "Update Blog" : "Add Blog"}
      </Button>
    </Form>
  );
}
