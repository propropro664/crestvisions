import ContactUsForm from './ContactUsForm';

import { CREST_VISIONS_CELL, CREST_VISIONS_EMAIL } from '@/config';

export default function ContactUs() {
  return (
    <div className="contact-area pt-120 pb-120">
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className="section-title">
              <span>Contact us</span>
              <h2>Get in touch with us</h2>
            </div>
            <ul className="contact-address mt-5">
              <li>
                <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.71875 16.6172C6.34375 17.0859 5.625 17.0859 5.25 16.6172C3.65625 14.5859 0 9.74219 0 6.99219C0 3.67969 2.6875 0.992188 6 0.992188C9.3125 0.992188 12 3.67969 12 6.99219C12 9.74219 8.34375 14.5859 6.71875 16.6172ZM6 8.99219C7.09375 8.99219 8 8.11719 8 6.99219C8 5.89844 7.09375 4.99219 6 4.99219C4.875 4.99219 4 5.89844 4 6.99219C4 8.11719 4.875 8.99219 6 8.99219Z" fill="currentColor"></path>
                </svg>
                <div className="contact-info">
                  <h3>Address</h3>
                  <p>Shams Business Center</p>
                  <p>Sharjah Media City, Sharjah - UAE</p>
                </div>
              </li>
              <li>
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4.48438 1.3125L5.57812 3.9375C5.76953 4.375 5.66016 4.89453 5.27734 5.19531L3.9375 6.31641C4.83984 8.23047 6.39844 9.78906 8.3125 10.6914L9.43359 9.35156C9.73438 8.96875 10.2539 8.85938 10.6914 9.05078L13.3164 10.1445C13.8359 10.3359 14.082 10.9102 13.9453 11.4297L13.2891 13.8359C13.1523 14.3008 12.7422 14.6289 12.25 14.6289C5.46875 14.6289 0 9.16016 0 2.37891C0 1.88672 0.328125 1.47656 0.792969 1.33984L3.19922 0.683594C3.71875 0.546875 4.29297 0.792969 4.48438 1.3125Z" fill="currentColor"></path>
                </svg>
                <div className="contact-info">
                  <h3>Call us</h3>
                  <p><a href={`tel:${CREST_VISIONS_CELL}`}>{CREST_VISIONS_CELL}</a></p>
                </div>
              </li>
              <li>
                <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.3125 0.378906H12.6875C13.3984 0.378906 14 0.980469 14 1.69141C14 2.12891 13.7812 2.51172 13.4531 2.75781L7.51953 7.21484C7.19141 7.46094 6.78125 7.46094 6.45312 7.21484L0.519531 2.75781C0.191406 2.51172 0 2.12891 0 1.69141C0 0.980469 0.574219 0.378906 1.3125 0.378906ZM0 3.44141L5.93359 7.92578C6.5625 8.39062 7.41016 8.39062 8.03906 7.92578L14 3.44141V9.12891C14 10.1133 13.207 10.8789 12.25 10.8789H1.75C0.765625 10.8789 0 10.1133 0 9.12891V3.44141Z" fill="currentColor"></path>
                </svg>
                <div className="contact-info">
                  <h3>Email</h3>
                  <p><a href={`mailto:${CREST_VISIONS_EMAIL}`}>{CREST_VISIONS_EMAIL}</a></p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Us Form */}
          <ContactUsForm />

        </div>
      </div>
    </div>
  );
};