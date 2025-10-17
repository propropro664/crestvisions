import React from 'react';
import Link from 'next/link';
import { SERVICES_PATH } from '@/config';
import '@/styles/coreServices.css';

const CoreService = ({ title, desc, services }) => {
  return (
    <section className="gallery-area pt-32 pb-32 ai-style-bg-color">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 custom-core-services">
            <div className="content-wrapper">
              <h3 className="service-title">{title}</h3>
              <p className="service-desc">{desc}</p>
              <div className="btn-wrapper">
                <Link href={SERVICES_PATH} className="common-btn hover-black">
                  <span>More Services</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="col-lg-6 offset-lg-1">
            <div className="row">
              <div className="col-lg-6">
                <ul className="custom-services-list">
                  {services.filter(service => !service.subServices).map((service) => {
                    let href = '';
                    switch(service.title) {
                      case 'Accounting & Bookkeeping':
                        href = '/finance/accounting-and-bookkeeping-service';
                        break;
                      case 'Auditing & Assurance':
                        href = '/finance/audit-and-assurance-services';
                        break;
                      case 'AML Compliance':
                        href = '/advisory/anti-money-laundering';
                        break;
                      case 'UAE Company Setup':
                        href = '/commercial/uae-business-setup';
                        break;
                      case 'Digital Transformation':
                        href = '/tech';
                        break;
                      case 'Business Advisory':
                        href = '/advisory/business-advisory';
                        break;
                      default:
                        href = '';
                    }

                    return (
                      <li key={service.id}>
                        {href ? (
                          <Link href={href} className="service-link">
                            {service.title}
                          </Link>
                        ) : (
                          service.title
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="col-lg-6">
                {services.filter(service => service.subServices).map((service) => (
                  <div key={service.id} className={`service-group ${service.title === 'Tax Services' ? 'tax-services' : ''}`}>
                    <ul className="custom-services-list">
                      <li className="has-sub">{service.title}</li>
                    </ul>
                    <ul className="sub-services-list">
                      {service.subServices.map((subService) => {
                        let href = '';
                        if (subService.title === 'UAE Corporate Tax') {
                          href = '/tax/uae-corporate-tax';
                        } else if (subService.title === 'Value Added Tax - VAT') {
                          href = '/tax/value-added-tax';
                        } else if (subService.title === 'Excise Tax') {
                          href = '/tax/excise-tax';
                        }

                        return (
                          <li key={subService.id}>
                            <span className="sub-service-dash">-</span>
                            {href ? (
                              <Link href={href} className="tax-service-link">
                                {subService.title}
                              </Link>
                            ) : (
                              subService.title
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreService;