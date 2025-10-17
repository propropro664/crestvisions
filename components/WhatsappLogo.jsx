import Image from "next/image";

import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/config";
import WhatsLogo from "@/public/images/socials/whatsapp.svg";

export default function WhatsappLogo() {
  return (
    <div className="whatsapp_main">
      <Link href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank">
        <div className="whatsapp_container">
          <Image src={WhatsLogo} alt="whatsapp_logo" width={60} height={60} />
          <span className="whatsapp_tooltip">Let's Chat</span>
        </div>
      </Link>
    </div>
  );
}