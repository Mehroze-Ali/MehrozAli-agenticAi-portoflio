import { skills } from "@/content/skills";
import { Heading, Rise } from "./Rise";
import SpotlightCard from "./reactbits/SpotlightCard";

export default function Skills() {
  return (
    <section id="skills" className="wrap scroll-mt-[60px] pt-[70px] pb-[14px]">
      <Heading text="What I work with" className="text-[clamp(38px,10.4vw,52px)] leading-[1.24] tracking-[-.012em]" />
      <ul className="mt-[46px] grid gap-[14px] max-lg:mt-8 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <li key={s.title}>
            <Rise i={i + 1} className="h-full">
              <SpotlightCard spotlightColor="#7fbdb4" intensity={0.5} spotlightSize={260} borderGlow={0.7} flare={false} style={{ borderRadius: 4, padding: 0, "--spotlight-card-surface": "#0a1312", "--spotlight-card-shadow": "none", "--spotlight-card-border": "transparent" } as React.CSSProperties} className="group h-full md:min-h-[176px] border border-line/12 transition-colors duration-320 hover:border-line/50 hover:bg-[#102a27]!">
                <div className="px-[25px] pt-[21px] pb-6">
                  <h3 className="relative pl-[22px] text-[20px] leading-[30px] text-white"><i className="absolute top-[10px] left-0 size-2 bg-mint-3 transition-colors duration-320 group-hover:bg-white" />{s.title}</h3>
                  <p className="mt-[14px] max-w-[370px] text-[16px] leading-[24px] text-quiet transition-colors duration-320 group-hover:text-pale">{s.items}</p>
                </div>
              </SpotlightCard>
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}
