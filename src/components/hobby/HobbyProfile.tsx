/** Hobby UI — inactive while routes in src/app/hobby are disabled. */
import Image from "next/image";
import heroAvatar from "@/assets/profile.jpg";
import Footer from "@/components/Footer";
import { ModeSwitch } from "@/components/SiteMode";
import TravelOverview from "@/components/hobby/TravelOverview";

export default function HobbyProfile() {
  return (
    <>
      <div className="mx-auto flex w-full max-w-[600px] items-center justify-between gap-3 px-3 pt-12 md:px-0 md:pt-24 md:pb-0">
        <div className="flex min-w-0 items-center gap-3">
          <Image
            src={heroAvatar}
            alt="Mrinal Chakraborty"
            width={48}
            height={48}
            priority
            className="h-12 w-12 shrink-0 rounded-full object-cover [image-rendering:pixelated]"
          />
          <div className="flex min-w-0 flex-col">
            <h3 className="font-serif text-[20px] font-normal leading-[120%] text-[#016DFD]">
              Mrinal Chakraborty
            </h3>
            <p className="font-sans text-[16px] font-normal leading-[140%] tracking-[-0.01em] text-muted">
              Hobby · travel
            </p>
          </div>
        </div>
        <ModeSwitch />
      </div>
      <TravelOverview />
      <Footer />
    </>
  );
}