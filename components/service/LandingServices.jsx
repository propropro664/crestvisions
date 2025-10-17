import React from 'react';
import ServiceCards from './ServiceCards';

const services = [
  'Accounting & Bookkeeping',
  'Auditing & Assurance',
  'UAE Taxations',
  'AML Compliance',
  'UAE Company Setup',
  'Digital Transformation',
  'Business Advisory',
  'Tax Services'
];

const LandingServices = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto text-center">
            <h2 className="mb-3">Our Services</h2>
            <p className="text-muted">Comprehensive business solutions tailored for your success</p>
          </div>
        </div>
        <ServiceCards services={services} />
      </div>
    </section>
  );
};

export default LandingServices;