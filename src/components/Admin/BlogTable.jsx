import React from "react";
import { Table, Button } from "react-bootstrap";

export default function BlogTable({ blogs, onEdit, onDelete }) {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Author</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {blogs.map((blog, index) => (
          <tr key={blog.id}>
            <td>{index + 1}</td>
            <td>{blog.title}</td>
            <td>{blog.author}</td>
            <td>{blog.date}</td>
            <td>
              <Button variant="warning" size="sm" onClick={() => onEdit(blog)}>
                Edit
              </Button>{" "}
              <Button variant="danger" size="sm" onClick={() => onDelete(blog.id)}>
                Delete
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
