import Image from "next/image"

import AppLogoImg from "@/public/images/logo/PNG-04.png";

export default function AppLogo() {
  return (
    <Image src={AppLogoImg} alt="logo" width={100} height={100} />
  )
};