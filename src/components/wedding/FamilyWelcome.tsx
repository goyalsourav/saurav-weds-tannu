import type { ReactNode } from "react";
import { FAMILY_WELCOME } from "@/lib/wedding";
import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

function WelcomeCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className="h-full">
      <article className="h-full rounded-2xl border border-gold/40 bg-card/70 px-5 py-7 text-center sm:px-8">
        <h3 className="font-display text-2xl font-medium text-primary">{title}</h3>
        <span className="mx-auto my-4 block h-px w-10 bg-gold/60" aria-hidden />
        {children}
      </article>
    </Reveal>
  );
}

function Names({ names, columns = false }: { names: string[]; columns?: boolean }) {
  return (
    <ul className={columns ? "grid grid-cols-2 gap-x-3 gap-y-1.5" : "space-y-1.5"}>
      {names.map((name) => <li key={name}>{name}</li>)}
    </ul>
  );
}

function PartyGroups({ groups }: { groups: string[][] }) {
  return (
    <div className="flex flex-col">
      {groups.map((group) => (
        <ul key={group.join(" · ")} className="flex flex-col leading-normal">
          {group.map((name) => <li key={name}>{name}</li>)}
        </ul>
      ))}
    </div>
  );
}

export function FamilyWelcome() {
  return (
    <section id="family-welcome" aria-label="A heartfelt welcome" className="px-5 py-14 sm:px-8 sm:py-20">
      <Reveal>
        <SectionHeading eyebrow="With love from our family" title="A Heartfelt Welcome" />
      </Reveal>
      <div className="mx-auto mt-10 max-w-5xl font-display text-lg leading-relaxed text-foreground/85">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <WelcomeCard title="Presak">
              <p>{FAMILY_WELCOME.presak}</p>
            </WelcomeCard>
          </div>
          <div className="md:col-span-2">
            <WelcomeCard title="Darshanabhilashi">
              <p className="mx-auto max-w-3xl text-xl">{FAMILY_WELCOME.groomParty}</p>
            </WelcomeCard>
          </div>
          <WelcomeCard title="Swagatotsuk">
            <Names names={FAMILY_WELCOME.swagatotsuk} columns />
          </WelcomeCard>
          <WelcomeCard title="Swagatakankshi">
            <Names names={FAMILY_WELCOME.guests} columns />
          </WelcomeCard>
          <WelcomeCard title="Pratiksharat">
            <Names names={FAMILY_WELCOME.elders} columns />
          </WelcomeCard>
          <WelcomeCard title="Vinit">
            <p>{FAMILY_WELCOME.vinit}</p>
          </WelcomeCard>
          <WelcomeCard title="Swargya Pujyajan">
            <div className="italic"><Names names={FAMILY_WELCOME.memory} /></div>
          </WelcomeCard>
          <WelcomeCard title="Maternal family">
            <p className="mb-3 text-base italic">{FAMILY_WELCOME.maternalElders}</p>
            <Names names={FAMILY_WELCOME.maternal} />
          </WelcomeCard>
          <WelcomeCard title="Sehra Paksh">
            <PartyGroups groups={FAMILY_WELCOME.groomPartyGroups} />
          </WelcomeCard>
          <WelcomeCard title="Chunari Paksh">
            <PartyGroups groups={FAMILY_WELCOME.brideParty} />
          </WelcomeCard>
          <WelcomeCard title="Sweet welcome">
            <div className="space-y-2">
              {FAMILY_WELCOME.sweet.map((group) => <p key={group}>{group}</p>)}
            </div>
          </WelcomeCard>
        </div>
      </div>
    </section>
  );
}