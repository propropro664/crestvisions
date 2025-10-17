'use client';

import Image from 'next/image';
import Link from 'next/link';
import { strToSlug } from '@/utils/slugHelper';

export default function PopularPost({ popularPosts }) {
  return (
    <>
      <div className="single-sidebar">
        <h2 className="sidebar-title">Popular post</h2>
        <div className="listing-box listing-blog-sidebar">
          {popularPosts?.map((post) => (
            <div key={post.id} className="single-listing-box">
              {/* <div className="listing-box-img-wrap">
                <Link href={`/blog/${strToSlug(post.title)}-${post.id}`}>
                  <Image src={post.image} alt={post.title} width={100} height={100} />
                </Link>
              </div> */}
              <div className="listing-box-info">
                <div className="sidebar-post-meta">
                  {post.category} <span className="d-inline-block ms-3">{post.created_at}</span>
                </div>
                <h2>
                  <Link href={`/blog/${strToSlug(post.title)}-${post.id}`}>{post.title}</Link>
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
