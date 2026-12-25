import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MapPin } from "lucide-react";

// Wrap a phrase in **double asterisks** to emphasize it (used for metrics).
const experiences = [
  {
    title: "Software Engineer II",
    company: "Little Caesars",
    location: "Detroit, MI",
    period: "Aug 2026 – Present",
    bullets: [
      "Revamped C# checkout pricing to support more complex promotions and speed up database-driven calculations.",
      "Built an AI agent that reviews Application Insights logs daily, flags emerging production issues, and traces each one to the code most likely responsible — cutting diagnosis from **hours or days to minutes**.",
      "Designed the logic an AI model follows to turn marketing requests into scoped Azure DevOps work items and generate templated code, saving developers and BAs **8+ hours a week**, with every output human-reviewed.",
      "Migrated the North American coupon system to Talon.One, building the C# .NET and React integration that now also runs promotional campaigns, lifting purchases **10%** since launch.",
      "Rebuilt the loyalty program end to end (React, C# .NET, SQL Server, SendGrid) for nearly **10M members**.",
      "Leading 3 developers migrating **12M+ customer accounts** from Okta to FusionAuth for ordering and fundraising.",
    ],
    tags: ["C# .NET", "React", "SQL Server", "Azure AI Foundry", "App Insights", "Talon.One", "FusionAuth", "SendGrid"],
  },
  {
    title: "Software Engineer I",
    company: "Little Caesars",
    location: "Detroit, MI",
    period: "Jun 2023 – Aug 2026",
    bullets: [
      "Standardized and automated releases in Azure DevOps, taking the team from 4 to **~15 releases a month**.",
      "Ran GrowthBook A/B experiments on the online ordering flow that together raised purchase rate by **25%**.",
      "Improved Core Web Vitals **~30%** across LCP, INP, CLS, FCP, and TTFB in four months with Cloudflare cache rules, Next.js caching, and C# server-side rendering, lifting every tracked SEO metric **20–50%**.",
      "Led 5 developers rebuilding careersatilitchcompanies.com (Azure Functions, MongoDB) for 10 companies and ~4K monthly visitors; mentored an intern.",
      "Wrote SQL Server stored procedures and data scripts for the online menu, 5,000+ stores, and Fundraising.",
      "Upgraded React, Next.js, and .NET across 5+ repos, clearing four years of framework debt, and raised team test coverage from **30% to ~90%** with xUnit, Jest, and Playwright.",
    ],
    tags: ["React", "Next.js", "TypeScript", "C# .NET", "SQL Server", "Azure Functions", "Azure DevOps", "Cloudflare", "GrowthBook", "Playwright"],
  },
  {
    title: "CSE 331 Teaching Assistant",
    company: "Michigan State University",
    location: "East Lansing, MI",
    period: "Dec 2023 – May 2025",
    bullets: [
      "Built the Python autograder for Data Structures and Algorithms projects, used by **~500 students** a semester.",
      "Ran weekly workshops on OOP and algorithms; average course GPA rose **18%** over three semesters.",
    ],
    tags: ["Python", "Data Structures", "Algorithms", "Autograding"],
  },
];

function Emphasized({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <span>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="text-foreground font-medium">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </span>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="text-primary text-sm font-medium mb-2 tracking-widest uppercase">
            Career
          </p>
          <h2 className="text-4xl font-bold text-foreground">Experience</h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-3 bottom-3 w-px bg-border hidden md:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <div key={i} className="md:grid md:grid-cols-[200px_1fr] md:gap-10">
                <div className="hidden md:flex flex-col items-end pt-1 pr-10 relative">
                  <div className="absolute right-[-5px] top-2 w-2.5 h-2.5 rounded-full border-2 border-primary bg-background" />
                  <p className="text-sm text-muted-foreground text-right leading-tight">
                    {exp.period}
                  </p>
                  <p className="text-xs text-muted-foreground/50 mt-1 flex items-center gap-1">
                    <MapPin size={10} />
                    {exp.location}
                  </p>
                </div>

                <Card className="bg-card border-border hover:border-primary/30 transition-colors group">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <CardTitle className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                          {exp.title}
                        </CardTitle>
                        <CardDescription className="text-primary text-sm mt-0.5">
                          {exp.company}
                        </CardDescription>
                      </div>
                      <p className="text-xs text-muted-foreground md:hidden">
                        {exp.period}
                      </p>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <ul className="space-y-2.5 mb-5">
                      {exp.bullets.map((bullet, j) => (
                        <li key={j} className="text-sm text-muted-foreground flex gap-3">
                          <span className="text-primary/60 mt-1 flex-shrink-0 text-xs">▸</span>
                          <Emphasized text={bullet} />
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs font-normal bg-secondary text-muted-foreground border-0"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
