import ExperienceTimeline from "@/components/ExperienceTimeline";
import CertificationList from "@/components/CertificationList";
import GitHubContributions from "@/components/GitHubContributions";
import Header from "@/components/Header";
import ProjectCarousel from "@/components/ProjectCarousel";
import PublicationList from "@/components/PublicationList";
import Section from "@/components/Section";
import SectionAction from "@/components/SectionAction";
import StackSummary from "@/components/StackSummary";
import { profile } from "@/data/profile";
import { ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <main className="mx-auto w-[calc(100%-48px)] max-w-[760px] pt-3 pb-8 max-[560px]:w-[calc(100%-36px)] max-[560px]:pt-7">
      <Header />

      <Section
        number="01"
        title="Experiences"
        action={<SectionAction label="Full History" />}
      >
        <ExperienceTimeline />
        <StackSummary />
      </Section>

      <Section number="02" title="Projects" action={<SectionAction label="All Projects" />}>
        <ProjectCarousel />
      </Section>

      <Section number="03" title="Publications">
        <PublicationList />
      </Section>

      <Section number="04" title="Certifications" action={<SectionAction label="All Certifications" />}>
        <CertificationList />
      </Section>

      <Section number="05" title="GitHub Contributions">
        <GitHubContributions />
      </Section>

      <footer className="flex items-center justify-between gap-4 pt-6 text-xs text-muted max-[560px]:flex-col max-[560px]:items-start max-[560px]:gap-1">
        <span>Thanks for stopping by.</span>
        <a className="font-semibold text-ink hover:text-accent" href={`mailto:${profile.email}`}>
          <span className="inline-flex items-center gap-1">Let’s talk <ArrowUpRight className="size-3.5" aria-hidden="true" /></span>
        </a>
      </footer>
    </main>
  );
}
