'use client';

export default function BulletPoints({ points }) {
  return (
    <div className="container mt-4 pt-60 pb-60">
      <ul className="list-group">
        {points?.map((point, index) => (
          <li key={index} className="list-group-item">
            <strong>{`${index + 1}. ${point.title}`}</strong>
            <p className="mb-0">{point.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};