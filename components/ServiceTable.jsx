import { EXC_TAX_PATH } from "@/config";
import Link from "next/link";

export default function ServiceTable({ title, desc, columns, rows }) {
  return (
    <section
      className="service-table py-5"
      style={{ backgroundColor: '#242424', borderRadius: '70px', padding: '60px 30px' }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="section-title text-center mb-5">
              <span className="fw-bold">{title}</span>
              <h2 className="text-white mt-2">{desc}</h2>
            </div>
          </div>
        </div>

        <div className="srv-table table-responsive">
          <table
            className="table table-borderless"
            style={{ borderCollapse: 'separate', borderSpacing: 0 }}
          >
            <thead>
              <tr>
                {columns.map((column, index) => (
                  <th
                    key={index}
                    className="text-center text-white py-3 table-header"
                    style={{
                      borderRadius:
                        index === 0 ? '35px 0 0 0' : index === columns.length - 1 ? '0 35px 0 0' : '0',
                      backgroundColor: '#F44730',
                      color: '#ffffff',
                      fontWeight: 700,
                    }}
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: Math.max(...rows.map((row) => row.length)) }, (_, rowIndex) => {
                const isLastRow =
                  rowIndex === Math.max(...rows.map((row) => row.length)) - 1;

                return (
                  <tr key={rowIndex}>
                    {columns.map((_, colIndex) => {
                      const isFirstColumn = colIndex === 0;
                      const isLastColumn = colIndex === columns.length - 1;

                      let borderRadiusStyle = '0';
                      if (isLastRow && isFirstColumn) {
                        borderRadiusStyle = '0 0 0 35px';
                      } else if (isLastRow && isLastColumn) {
                        borderRadiusStyle = '0 0 35px 0';
                      }

                      return (
                        <td
                          key={colIndex}
                          className="align-top p-3 border border-secondary"
                          style={{
                            borderRadius: borderRadiusStyle,
                            backgroundColor: '#2a2a2a',
                            color: '#ffffff',
                            borderTop: '1px solid rgba(255,255,255,0.06)'
                          }}
                        >
                          {rows[colIndex] && rowIndex < rows[colIndex].length && (
                            <div className="d-flex align-items-start">
                              <span className="me-2 arrow">➔</span>
                              <span className="text-white table-content">
                                {rows[colIndex][rowIndex]}
                              </span>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add CSS for responsive font size */}
      <style jsx>{`
        @media (max-width: 576px) {
          .table-header {
            font-size: 9px;
          }
          .table-content {
            font-size: 11px;
          }
          .arrow {
            font-size: 9px;
          }
        }
      `}</style>
    </section>
  );
};