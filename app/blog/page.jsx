"use client";

import { useState } from "react";

import BlogCard from "@/components/blog/BlogCard";
import Search from "@/components/blog/includes/Search";
import Breadcrumb from "@/components/includes/Breadcrumb";
import PopularPost from "@/components/blog/includes/PopularPost";

import { blogPostListing } from "@/db/blog";

export default function Page() {
  const [searchTerm, setSearchTerm] = useState("");

  const popularPosts = blogPostListing?.filter((post) => post.isPopular).slice(0, 3);

  const handleSearchChange = (value) => {
    setSearchTerm(value.toLowerCase().trim());
  };

  // Filter posts by tag or title match
  const filteredPosts = blogPostListing.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchTerm))
  );

  return (
    <>
      {/* <Breadcrumb /> */}

      <div className="blog-classic-area pt-120 pb-120">
        <div className="container">
          <div className="row">
            {/* Blog Listing or Detail Page */}
            <div className="col-lg-8">
              {/* Show heading only if search is active */}
              {searchTerm && (
                <h4 className="mb-4">Searching by: <strong>{searchTerm}</strong></h4>
              )}

              {filteredPosts.length > 0 ? (
                <BlogCard blogPostListing={filteredPosts} />
              ) : (
                <p className="text-center text-muted">No blog posts found.</p>
              )}
            </div>

            {/* Sidebar */}
            <div className="col-lg-4 mobt-35">
              <div className="sidebar-wrap sticky-sidebar">
                <Search onSearchChange={handleSearchChange} />
                <PopularPost popularPosts={popularPosts} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
