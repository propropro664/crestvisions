'use client';

// Next
import { useParams } from 'next/navigation';

// Components
import Tag from "@/components/blog/includes/Tag";
import BlogDetail from '@/components/blog/BlogDetail';
import SocialMedia from '@/components/blog/SocialMedia';
import Breadcrumb from "@/components/includes/Breadcrumb";
import PopularPost from "@/components/blog/includes/PopularPost";
import CallUsToday from "@/components/blog/includes/CallUsToday";

// DB
import { blogPostListing } from '@/db/blog';

export default function BlogPage() {
  const params = useParams();
  const activeBlogSlug = params.blogId;
  const chunks = activeBlogSlug.split('-');
  const lastChunk = chunks[chunks.length - 1];
  const activeBlog = blogPostListing.find(post => post.id === Number(lastChunk));
  const popularPosts = blogPostListing?.filter(post => post.isPopular).slice(0, 3);

  if (!activeBlog) return <div className="text-center"><h1>No Blog Found</h1></div>

  return (
    <>
      {/* <Breadcrumb /> */}

      <div className="blog-classic-area pt-120 pb-120">
        <div className="container">
          <div className="row">

            {/* <!-- Blog Listing or Detail Page --> */}
            <div className="col-lg-8">
              <BlogDetail blog={activeBlog} />
              <SocialMedia />
            </div>

            {/* <!-- Sidebar --> */}
            <div className="col-lg-4 mobt-35">
              <div className="sidebar-wrap sticky-sidebar">
                <Tag blog={activeBlog} />
                <PopularPost popularPosts={popularPosts} />
                {/* <CallUsToday /> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};