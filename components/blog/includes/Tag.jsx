'use client';

import { blogPostListing } from "@/db/blog";
import { useParams } from "next/navigation";

export default function Tag({ blog }) {
  if (!blog) return null;

  return (
    <div className="single-sidebar">
      <h2 className="sidebar-title">Tags</h2>
      <ul className="sidebar-tag d-flex flex-wrap">
        {blog?.tags?.map((tag, index) => (
          <li key={index}><a href="#">{tag}</a></li>
        ))}
      </ul>
    </div>
  );
};