import { certificates } from "@/content/certificates";
import { DrawerButton } from "../Drawer";
import { Rise } from "../Rise";
import Target from "../Target";

export default function EducationPhone() {
  return (
    <div className="wrap grid gap-y-12 overflow-x-clip pt-[84px] pb-6 md:grid-cols-2 md:items-center md:gap-x-10 lg:hidden">
      <Rise>
        <h2 className="text-[clamp(34px,9.4vw,46px)] leading-[1.1] font-light text-white">BS Computer Science</h2>
        <p className="mt-2 text-[16px] leading-[24px] text-body">COMSATS University Islamabad, Wah Campus, 2023 to present</p>
        <div className="dial">
          <i /><Target r={150} />
          <p><b>3.64</b>CGPA</p>
        </div>
        <h3 className="text-[16px] leading-[24px] font-medium text-white">F.Sc Pre-Engineering</h3>
        <p className="text-[15px] leading-[23px] text-body">FG Degree College for Men, 2021 to 2023</p>
      </Rise>
      <div>
        <Rise className="flex items-center justify-between gap-4">
          <h2 className="text-[clamp(28px,8vw,32px)] leading-[1.2] font-light text-white">Certificates</h2>
          <DrawerButton tab="certificates" label="See all" icon="arrow" d={36} z={15} />
        </Rise>
        <ul className="mt-3">
          {certificates.slice(0, 3).map((c, i) => (
            <li key={c.name}>
              <Rise i={i} className="grid grid-cols-[1fr_auto] gap-x-4 border-t border-line/25 py-3">
                <h3 className="text-[16.5px] leading-[24px] text-white">{c.name}</h3>
                <p className="text-[15px] leading-[24px] text-mint">{c.when}</p>
                <p className="text-[15px] leading-[22px] text-body">{c.by}</p>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
