import ExperienceTimeline from "@/components/ExperienceTimeline";
import CertificationList from "@/components/CertificationList";
import GitHubContributions from "@/components/GitHubContributions";
import { featuredProjects } from "@/data/projects";
import Header from "@/components/Header";
import ProjectCarousel from "@/components/ProjectCarousel";
import PublicationList from "@/components/PublicationList";
import Section from "@/components/Section";
import StackSummary from "@/components/StackSummary";
import SectionActionLink from "@/components/SectionActionLink";
import { profile } from "@/data/profile";
import { ArrowUpRight } from "lucide-react";
import PageEntrance from "@/components/PageEntrance";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  const projects = featuredProjects.slice(0, 3);
  return (
    <PageEntrance>
      <ScrollReveal>
        <main className="mx-auto w-[calc(100%-48px)] max-w-[760px] pb-8 max-[560px]:w-[calc(100%-36px)]">
          <Header />

          <Section number="01" title="Projects" action={<SectionActionLink label="All Projects" href="/projects" />}>
            <ProjectCarousel projects={projects} />
          </Section>

          <Section number="02" title="Experience">
            <ExperienceTimeline />
            <StackSummary />
          </Section>

          <Section number="03" title="Publications">
            <PublicationList />
          </Section>

          <Section number="04" title="Certifications">
            <CertificationList />
          </Section>

          <Section number="05" title="GitHub Contributions">
            <GitHubContributions />
          </Section>

          <Section number="06" title="Contact">
            <a className="inline-flex items-center gap-2 font-semibold hover:text-accent" href={`mailto:${profile.email}`}>
              Email me <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Section>
        </main>
      </ScrollReveal>
    </PageEntrance>
  );
}
