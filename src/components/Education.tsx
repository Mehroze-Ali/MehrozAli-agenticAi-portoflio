import { certificates } from "@/content/certificates";
import { DrawerButton } from "./Drawer";
import EducationPhone from "./phone/EducationPhone";
import { Rise } from "./Rise";
import Target from "./Target";

export default function Education() {
  return (
    <section id="education" aria-label="Education and certificates" className="relative">
      <EducationPhone />
      <div className="wrap grid max-lg:hidden! gap-x-[clamp(40px,4.58vw,66px)] gap-y-14 pt-20 pb-10 lg:grid-cols-[minmax(390px,424fr)_810fr] lg:pb-[58px]">
      <Rise>
        <div className="relative h-[500px] overflow-hidden rounded-[4px] bg-[#0c1f1d]">
          <i className="absolute -top-[260px] -left-[200px] h-[700px] w-[760px] bg-[radial-gradient(closest-side,rgba(118,176,167,.78),rgba(70,132,124,.7)_22%,rgba(63,130,122,.52)_50%,rgba(12,31,29,0))]" />
          <Target r={210} className="absolute top-[120px] left-[120px]" />
          <div className="relative px-[30px] pt-[30px]">
            <h2 className="text-[38px] leading-[44px] font-light text-white">BS Computer<br />Science</h2>
            <p className="mt-4 text-[16px] leading-[24px] text-white">COMSATS University Islamabad,<br />Wah Campus, 2023 to present</p>
            <p className="mt-[88px] text-[84px] leading-none font-light tracking-[-.02em] text-white">3.64</p>
            <p className="mt-[6px] ml-1 text-[16px] leading-[24px] text-[#cfe0dd]">CGPA</p>
            <div className="mt-6 border-t border-white/25 pt-[13px]">
              <h3 className="text-[16px] leading-[24px] font-medium text-white">F.Sc Pre-Engineering</h3>
              <p className="text-[15px] leading-[23px] text-soft">FG Degree College for Men, 2021 to 2023</p>
            </div>
          </div>
        </div>
      </Rise>
      <div>
        <Rise className="flex items-center justify-between">
          <h2 className="text-[34px] leading-[42px] font-light text-white">Certificates</h2>
          <div className="-my-[9px]"><DrawerButton tab="certificates" label="See all" icon="arrow" /></div>
        </Rise>
        <ul className="mt-5">
          {certificates.map((c, i) => (
            <li key={c.name}>
              <Rise i={i} className="grid grid-cols-[1fr_auto] gap-x-4 border-t border-line/18 py-3 xl:h-[55px] xl:grid-cols-[390fr_280fr_140fr] xl:gap-x-0 xl:pt-[14px] xl:pb-0">
                <h3 className="text-[17px] leading-[26px] text-white">{c.name}</h3>
                <p className="mt-px text-[15.5px] leading-[23px] text-quiet max-xl:row-start-2">{c.by}</p>
                <p className="mt-px text-right text-[15.5px] leading-[23px] text-mint">{c.when}</p>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
      </div>
    </section>
  );
}
