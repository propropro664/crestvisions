import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import TextInput from "./form/TextInput";
import SelectInput from "./form/SelectInput";
import TextareaInput from "./form/TextareaInput";

import { CONTACT_AOI } from "@/db/contact";
import { schema } from "@/validations/contactFormValidation";

export default function ContactUsForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
  });

  const [msg, setMsg] = useState({ msgType: "", message: "" });

  const onSubmit = async (data) => {
    try {
      // Create form data for file upload
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("mobile", data.mobile || "");
      formData.append("company", data.company || "");
      formData.append("emirate", data.emirate || "");
      formData.append("area_of_interest", data.area_of_interest);
      formData.append("inquiry_remarks", data.inquiry_remarks || "");

      // Send data to our API endpoint
      const response = await fetch("/api/contact-us-email", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setMsg({ msgType: "success", message: "Your inquiry has been sent successfully!" });
        reset();
      } else {
        throw new Error(result.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Contact Form Error:", error);
      setMsg({ 
        msgType: "error", 
        message: "Failed to send your inquiry. Please try again." 
      });
    }
  };

  return (
    <div className="col-lg-8 mobt-35">
      <form
        id="contact-form"
        onSubmit={handleSubmit(onSubmit)}
        className="contact-input position-relative shadow-lg"
      >
        <div className="row">
          <div className="col-xl-6 col-lg-6 col-sm-12 col-12 mb-30">
            <TextInput
              id="name"
              name="name"
              label="Name*"
              register={register}
              placeholder={"John Doe"}
              errors={errors}
            />
          </div>
          <div className="col-xl-6 col-lg-6 col-sm-12 col-12 mb-30">
            <TextInput
              id="email"
              name="email"
              label="Email*"
              type="email"
              placeholder={"johndoe@gmail.com"}
              register={register}
              errors={errors}
            />
          </div>
          <div className="col-xl-6 col-lg-6 col-sm-12 col-12 mb-30">
            <TextInput
              id="mobile"
              name="mobile"
              label="Mobile No"
              type="tel"
              register={register}
              placeholder={"+971556621868"}
              errors={errors}
            />
          </div>
          <div className="col-xl-6 col-lg-6 col-sm-12 col-12 mb-30">
            <TextInput
              id="company"
              name="company"
              label="Company"
              register={register}
              placeholder={"Crest Visions"}
              errors={errors}
            />
          </div>
          <div className="col-xl-6 col-lg-6 col-sm-12 col-12 mb-30">
            <TextInput
              id="emirate"
              name="emirate"
              label="Emirate"
              register={register}
              placeholder={"Dubai"}
              errors={errors}
            />
          </div>
          <div className="col-xl-6 col-lg-6 col-sm-12 col-12 mb-30">
            <SelectInput
              id="area_of_interest"
              name="area_of_interest"
              label="Area of Interest*"
              register={register}
              errors={errors}
              options={CONTACT_AOI}
            />
          </div>
          <div className="col-xl-12 col-lg-12 col-sm-12 col-12 mb-30">
            <TextareaInput
              id="inquiry_remarks"
              name="inquiry_remarks"
              label="Inquiry Remarks"
              register={register}
              errors={errors}
              placeholder="Enter your inquiry details"
            />
          </div>

          {/* Submit form button */}
          <div className="contact-btn-wrap">
            <button 
              type="submit" 
              className="common-btn hover-black border-0" 
              disabled={isSubmitting}
            >
              <span>
                {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.6875 7.71875L8.6875 12.7188C8.3125 13.125 7.65625 13.125 7.28125 12.7188C6.875 12.3438 6.875 11.6875 7.28125 11.3125L10.5625 8H1C0.4375 8 0 7.5625 0 7C0 6.46875 0.4375 6 1 6H10.5625L7.28125 2.71875C6.875 2.34375 6.875 1.6875 7.28125 1.3125C7.65625 0.90625 8.3125 0.90625 8.6875 1.3125L13.6875 6.3125C14.0938 6.6875 14.0938 7.34375 13.6875 7.71875Z" fill="currentColor"></path>
                </svg>
              </span>
            </button>
            {msg.message && (
              <p className={msg.msgType === "success" ? "success-message" : "failure-message"}>
                {msg.message}
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}