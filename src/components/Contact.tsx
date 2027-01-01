import { links } from "@/content/links";
import { Logo, LogoMark } from "./Logo";
import ContactPhone from "./phone/ContactPhone";
import PrismButton from "./PrismButton";
import { Heading, Rise } from "./Rise";
import Target from "./Target";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[linear-gradient(#070b0b00,#1c3a37_52%,#86b3ae)] lg:h-[720px] lg:scroll-mt-5 lg:bg-[linear-gradient(#070b0b,#1c3a37_45%,#86b3ae)]">
      <ContactPhone />
      <div className="wrap relative h-full max-lg:hidden max-lg:pt-24 max-lg:pb-8 lg:pt-[150px]">
        <Heading text={"Let’s build\nsomething useful."} className="text-[clamp(44px,12.6vw,88px)] leading-[1.08] tracking-[-.026em] lg:text-[clamp(72px,6.95vw,100px)]" />
        <Rise i={1}><p className="mt-8 text-[clamp(18px,5vw,24px)] leading-[36px] text-pale lg:ml-1"><a href={`mailto:${links.email}`} className="-my-1 inline-block py-1 underline-offset-4 hover:underline">{links.email}</a></p></Rise>
        <Rise i={2} className="mt-9 flex flex-wrap gap-[14px] max-sm:gap-3 lg:-ml-1">
          <PrismButton label="Email me" icon="mail" d={50} z={18} magnet href={`mailto:${links.email}`} />
          <PrismButton label="LinkedIn" icon="person" d={50} z={18} magnet href={links.linkedin} external />
          <PrismButton label="GitHub" icon="code" d={50} z={18} magnet href={links.github} external />
          {links.whatsapp && <PrismButton label="WhatsApp" icon="chat" d={50} z={18} magnet href={links.whatsapp} external />}
        </Rise>
        <div aria-hidden="true" className="pointer-events-none relative mx-auto mt-14 size-[300px] sm:size-[460px] lg:absolute lg:top-[90px] lg:left-[calc(min(100vw,1440px)-540px)] lg:mt-0 max-xl:lg:left-auto max-xl:lg:right-6 max-xl:lg:origin-top-right max-xl:lg:scale-[.68]">
          <div className="absolute top-0 left-0 size-[460px] origin-top-left max-sm:scale-[.652]">
            <Target r={230} />
            <i className="absolute top-[30px] left-[10px] h-[400px] w-[440px] bg-[radial-gradient(closest-side,rgba(191,245,234,.3),rgba(191,245,234,.126)_45%,rgba(191,245,234,0))]" />
            <LogoMark scale={4.6} className="float absolute top-[162px] left-[152px]" />
          </div>
        </div>
        <footer className="mt-14 flex items-center justify-between gap-4 text-[15px] leading-[23px] text-[#0c1f1d] lg:absolute lg:inset-x-[clamp(20px,4.861vw,70px)] lg:bottom-[52px] lg:mt-0">
          <p className="lg:ml-1">Open to work, Wah Cantt, Pakistan</p>
          <Logo className="shrink-0 max-sm:hidden" />
        </footer>
      </div>
      <i className="page-end absolute inset-x-0 bottom-[39px] h-px" />
    </section>
  );
}
