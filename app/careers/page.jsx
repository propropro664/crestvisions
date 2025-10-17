import CareerForm from "@/components/CareerForm";
import Breadcrumb from "@/components/includes/Breadcrumb";

export const metadata = {
  title: "Careers at Crest Visions - Join Our Team",
  description: "Explore exciting career opportunities at Crest Visions. Join us to work in a dynamic environment where innovation meets excellence. Apply today to be part of our talented team.",
  keywords: [
    "careers at Crest Visions",
    "job opportunities",
    "join our team",
    "career growth",
    "work environment",
    "employment opportunities",
    "innovation",
    "excellence",
    "dynamic careers",
    "apply for jobs"
  ]
};

export default function page() {
  return (
    <>
      <Breadcrumb />
      <CareerForm />
    </>
  )
};