import { links } from "@/content/links";
import { LogoMark } from "../Logo";
import PrismButton from "../PrismButton";
import { Heading, Rise } from "../Rise";
import Target from "../Target";

export default function ContactPhone() {
  return (
    <div className="contact wrap lg:hidden">
      <div aria-hidden="true" className="sealbox"><div className="seal">
        <i /><div className="slow"><Target r={230} /></div>
        <LogoMark scale={4.4} className="mark" />
      </div></div>
      <Heading text={"Let’s build\nsomething useful."} className="text-[clamp(40px,11.7vw,76px)] leading-[1.06] tracking-[-.026em] [text-shadow:0_0_24px_#0a2321]" />
      <Rise i={1}><a href={`mailto:${links.email}`} className="mt-3 inline-flex min-h-11 items-center text-[clamp(18px,5vw,24px)] text-white">{links.email}</a></Rise>
      <Rise i={2} className="mt-3 grid grid-cols-2 gap-3 *:w-full md:max-w-[460px]">
        <PrismButton label="Email me" icon="mail" d={42} z={16.5} href={`mailto:${links.email}`} />
        <PrismButton label="LinkedIn" icon="person" d={42} z={16.5} href={links.linkedin} external />
        <PrismButton label="GitHub" icon="code" d={42} z={16.5} href={links.github} external />
        {links.whatsapp && <PrismButton label="WhatsApp" icon="chat" d={42} z={16.5} href={links.whatsapp} external />}
      </Rise>
      <footer className="mt-7 text-[15px] leading-[23px] text-[#0c1f1d]">Open to work, Wah Cantt, Pakistan</footer>
    </div>
  );
}
