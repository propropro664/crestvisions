'use client';

export default function Category() {
  return (
    <div className="single-sidebar">
      <h2 className="sidebar-title">Category</h2>
      <ul className="sidebar-category d-flex flex-column">
        <li>
          <a className="category-link" href="blog-details.html">
            Finance & Banking <span>02</span>
          </a>
        </li>
        <li>
          <a className="category-link" href="blog-details.html">
            Business Advice <span>05</span>
          </a>
        </li>
      </ul>
    </div>
  )
};