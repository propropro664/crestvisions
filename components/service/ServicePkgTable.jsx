"use client";

export default function DynamicTable({ title, description, headers, data, note }) {
  return (
    <div className="container my-5 pt-120">
      <div className="row justify-content-center">
        <div className="col-lg-7 mb-4">
          <div className="section-title text-center text-anim mb-24">
            <span>{title}</span>
            <h3>{description}</h3>
          </div>
        </div>
        <div className="col-12">
          <div className="card border-0 rounded-4">
            <div className="card-body p-0">
              <div className="table-responsive shadow">
                <table className="table table-hover mb-0">
                  <thead className="bg-light">
                    <tr>
                      {headers.map((header, index) => (
                        <th key={index} className="py-2 px-3 text-center">
                          {header.label}
                          {header.subLabel && <br />}
                          <small className="text-muted">{header.subLabel}</small>
                        </th>
                      ))}
                  </tr>
                  </thead>
                  <tbody>
                    {data.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {headers.map((header, colIndex) => (
                          <td key={colIndex} className={colIndex > 0 ? "py-2 px-3 text-center" : "py-2 px-3"}>
                            {row[header.key]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        {note && (
          <div className="col-10 text-center mt-4">
            <p className="font-weight-bold text-muted">
              <b>Note:</b> {note}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};