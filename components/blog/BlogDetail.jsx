'use client';

import Image from 'next/image';
import Calender2Svg from '@/public/images/blog/calender2.svg';


export default function BlogDetail({ blog }) {
  return (
    <div className="blog-box blog-box-classic blog-box-details">
      {/* Cover Image */}
      {/* <div className="blog-img position-relative">
        <Image src={blog.image} alt={blog.title} className="w-100" width={752} height={602} />
        <span className="blog-img-hover-info position-absolute d-inline-flex align-items-center">
          <Image src={Calender2Svg} alt="Calendar" width={15} height={17} />
          <span className="ms-2">{blog.created_at}</span>
        </span>
      </div> */}

      <div className="blog-info">
        <ul className="blog-meta d-flex">
          <li>
            <svg width="19" height="15" viewBox="0 0 19 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.875 8.28516L14.875 14.2852C14.7188 14.6289 14.375 14.8164 13.9688 14.8164H2C0.875 14.8164 0 13.9414 0 12.8164V2.81641C0 1.72266 0.875 0.816406 2 0.816406H5.65625C6.1875 0.816406 6.6875 1.03516 7.0625 1.41016L8.59375 2.81641H13C14.0938 2.81641 15 3.72266 15 4.81641V5.81641H13.5V4.81641C13.5 4.56641 13.25 4.31641 13 4.31641H8L6 2.47266C5.90625 2.37891 5.78125 2.31641 5.65625 2.31641H2C1.71875 2.31641 1.5 2.56641 1.5 2.81641V11.8164L3.71875 7.37891C3.875 7.03516 4.21875 6.81641 4.59375 6.81641H17C17.7188 6.81641 18.2188 7.59766 17.875 8.28516Z" fill="currentColor" />
            </svg>
            {blog.category}
          </li>
          <li>
            <svg width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.10938 8.81641C4.89062 8.81641 3.10938 7.03516 3.10938 4.81641C3.10938 2.62891 4.89062 0.816406 7.10938 0.816406C9.29688 0.816406 11.1094 2.62891 11.1094 4.81641C11.1094 7.03516 9.29688 8.81641 7.10938 8.81641ZM5.67188 10.3164H8.51562C11.6094 10.3164 14.1094 12.8164 14.1094 15.9102C14.1094 16.4102 13.6719 16.8164 13.1719 16.8164H1.01562C0.515625 16.8164 0.109375 16.4102 0.109375 15.9102C0.109375 12.8164 2.57812 10.3164 5.67188 10.3164Z" fill="currentColor" />
            </svg>
            {blog.author}
          </li>
        </ul>

        <h2>{blog.title}</h2>
      </div>

      {/* Blog Details Section */}
      <div className="details-info-wrap">
        {/* <h2 className="details-info-title mt-3">{blog.title}</h2> */}
        <div className="details-info-text">{blog.content}</div>

        {/* Highlighted Quote */}
        {blog?.highlighted_quote && (
          <div className="details-quote position-relative z-index-one bg-color-of-white">
            <p>{blog.highlighted_quote.text}</p>
            <h3>{blog.highlighted_quote.author}</h3>
          </div>
        )}

        {/* Points List */}
        {blog?.points_list && (
          <ul className="details-list">
            {blog.points_list.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        )}

        {/* Additional Images */}
        {blog?.additional_images && (
          <div className="row mt-4">
            {blog.additional_images.map((img, index) => (
              <div key={index} className="col-md-6 mt-4 mt-md-0">
                <Image src={img} alt="Blog Detail Image" className="w-100" width={752} height={602} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};