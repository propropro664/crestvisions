"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import TextInput from "./form/TextInput";
import { schema } from "@/validations/carrerFormValidation";

export default function CareerForm() {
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
    setMsg({});
    const formData = new FormData();
    formData.append("full_name", data.full_name);
    formData.append("email", data.email);
    formData.append("country", data.country);
    formData.append("resume", data.resume[0]);

    try {
      const response = await axios.post("/api/send-carrer-email", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.success) {
        setMsg({ msgType: "success", message: response.data.message });
        reset();
      } else {
        setMsg({ msgType: "error", message: response.data.message });
      }
    } catch (error) {
      console.log(error)
      setMsg({
        msgType: "error",
        message: error.response?.data?.message || "Something went wrong",
      });
    }
  };

  return (
    <div className="contact-area pt-120 pb-120">
      <div className="container">
        <div className="row">
          <div className="col-12 mobt-35">
            <form
              id="career-form"
              onSubmit={handleSubmit(onSubmit)}
              className="contact-input position-relative shadow-lg"
              encType="multipart/form-data"
            >
              <div className="row">
                {/* Full Name */}
                <div className="col-xl-6 col-lg-6 col-sm-12 col-12 mb-30">
                  <TextInput
                    id="full_name"
                    name="full_name"
                    label="Full Name*"
                    register={register}
                    placeholder="John Doe"
                    errors={errors}
                  />
                </div>

                {/* Email */}
                <div className="col-xl-6 col-lg-6 col-sm-12 col-12 mb-30">
                  <TextInput
                    id="email"
                    name="email"
                    label="Email*"
                    register={register}
                    placeholder="johndoe@gmail.com"
                    errors={errors}
                  />
                </div>

                {/* Country */}
                <div className="col-xl-6 col-lg-6 col-sm-12 col-12 mb-30">
                  <TextInput
                    id="country"
                    name="country"
                    label="Country*"
                    register={register}
                    placeholder="Saudi Arabia"
                    errors={errors}
                  />
                </div>

                {/* Upload Resume */}
                <div className="col-xl-6 col-lg-6 col-sm-12 col-12 mb-30">
                  <label>Upload Resume* <small className="fs-6">(Max Size: 5MB)</small></label>
                  <input
                    type="file"
                    {...register("resume")}
                    accept=".pdf"
                  />
                  {errors.resume && <p className="text-danger">{errors.resume.message}</p>}
                </div>

                {/* Submit Button */}
                <div className="contact-btn-wrap">
                  <button type="submit" className="common-btn hover-black border-0" disabled={isSubmitting}>
                    <span>
                      {isSubmitting ? "Submitting..." : "Submit"}
                      <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13.6875 7.71875L8.6875 12.7188C8.3125 13.125 7.65625 13.125 7.28125 12.7188C6.875 12.3438 6.875 11.6875 7.28125 11.3125L10.5625 8H1C0.4375 8 0 7.5625 0 7C0 6.46875 0.4375 6 1 6H10.5625L7.28125 2.71875C6.875 2.34375 6.875 1.6875 7.28125 1.3125C7.65625 0.90625 8.3125 0.90625 8.6875 1.3125L13.6875 6.3125C14.0938 6.6875 14.0938 7.34375 13.6875 7.71875Z" fill="currentColor"></path>
                      </svg>
                    </span>
                  </button>
                </div>

                {/* Message */}
                {msg.message && (
                  <p className={`form-message ${msg.msgType === "success" ? "text-success" : "text-danger"}`}>
                    {msg.message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
