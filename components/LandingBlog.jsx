import Image from 'next/image';
import AdminSvg from '@/public/images/blog/admin.svg';
import CalenderSvg from '@/public/images/blog/calender.svg';
import Link from 'next/link';
import { BLOG_PATH } from '@/config';
import { strToSlug } from '@/utils/slugHelper';

export default function LandingBlog({ blogPostListing }) {
  const topBlogs = blogPostListing
    .filter(blog => blog.isPopular)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 3);

  return (
    <section className="blog-area pt-70 pb-70">
      <div className="container">
        <div className="row justify-content-between align-items-end">
          <div className="col-lg-8">
            <div className="section-title text-anim">
              <span>news and blog</span>
              <h2 className="main-section-title">Navigating the Digital Landscape with Expertise</h2>
            </div>
          </div>
          <div className="col-lg-3 mobt-24">
            <Link className="common-btn hover-black" href={BLOG_PATH}>
              <span>See All Blogs</span>
            </Link>
          </div>
        </div>

        <div className="row mt-60 justify-content-center">
          {topBlogs.map((blog) => (
            <div key={blog.id} className="col-lg-4 col-md-6 fade_left">
              <div className="blog-box blog-box-three d-flex flex-column h-100">
                {/* <div className="blog-img position-relative">
                  <Link href={`/blog/${strToSlug(blog.title)}-${blog.id}`}>
                    <Image src={blog.image} width={752} height={602} alt={blog.title} />
                  </Link>
                </div> */}

                <div className="blog-info bg-color-of-white d-flex flex-column h-100 justify-content-between shadow">
                  <div>
                    <ul className="blog-meta d-flex justify-content-between">
                      <li className='sidebar-tag'>
                        <Image src={AdminSvg} alt="admin" width={13} height={15} />
                        By {blog.author}
                      </li>
                      <li className='sidebar-tag'>
                        <Image src={CalenderSvg} alt="calendar" width={13} height={15} />
                        {blog.created_at}
                      </li>
                    </ul>

                    <div>
                      <h2>{blog.title}</h2>
                      <p>{blog.description}</p>
                    </div>
                  </div>

                  <div>
                    <Link
                      className="common-btn hover-black mt-4"
                      href={`/blog/${strToSlug(blog.title)}-${blog.id}`}
                    >
                      <span>
                        Read More
                        <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M13.6875 7.71875L8.6875 12.7188C8.3125 13.125 7.65625 13.125 7.28125 12.7188C6.875 12.3438 6.875 11.6875 7.28125 11.3125L10.5625 8H1C0.4375 8 0 7.5625 0 7C0 6.46875 0.4375 6 1 6H10.5625L7.28125 2.71875C6.875 2.34375 6.875 1.6875 7.28125 1.3125C7.65625 0.90625 8.3125 0.90625 8.6875 1.3125L13.6875 6.3125C14.0938 6.6875 14.0938 7.34375 13.6875 7.71875Z" fill="currentColor"></path>
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};