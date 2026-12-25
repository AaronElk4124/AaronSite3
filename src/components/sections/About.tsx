import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const currently = [
  {
    label: "Leading",
    value:
      "A 3-developer migration of 12M+ customer accounts from Okta to FusionAuth",
  },
  {
    label: "Building",
    value:
      "AI agents that diagnose production issues and turn requests into scoped, human-reviewed work",
  },
  {
    label: "Studying",
    value:
      "MS Computer Science at Johns Hopkins with a specialization in AI, finishing May 2027",
  },
  {
    label: "Side project",
    value:
      "PolyBot — an autonomous weather prediction-market trader, built by AI coding agents I directed and audited",
  },
  {
    label: "Thinking about",
    value:
      "What it means to build software when the model can write the first draft",
  },
  {
    label: "Excited by",
    value: "Teams building at the intersection of AI and developer tooling",
  },
];

export function About() {
  return (
    <section id="about" className="py-28 px-6 bg-muted/20">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="mb-10">
              <p className="text-primary text-sm font-medium mb-2 tracking-widest uppercase">
                About
              </p>
              <h2 className="text-4xl font-bold text-foreground">
                A bit about me
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
              <p>
                The thing I find most interesting about software isn't the tech
                stack — it's figuring out why a system works the way it does,
                and what it would take to make it meaningfully better.
              </p>
              <p>
                At Little Caesars I've owned systems end to end: checkout
                pricing, a loyalty program for nearly 10M members, and the
                coupon platform behind our promotions. That work runs on React
                and TypeScript, C# .NET, and SQL Server, all on Azure. I've also
                automated our releases, run the A/B tests, and pushed back in
                code review when something was more complicated than it needed
                to be.
              </p>
              <p>
                More and more, the work is putting AI where it actually saves
                people time: an agent that reads our production logs each
                morning and points at the likely culprit, and a pipeline that
                turns marketing requests into work items a developer can trust.
                The hard part isn't the model. It's designing the guardrails
                and the review loop around it.
              </p>
              <p>
                Teaching data structures at MSU taught me how to explain hard
                things clearly, and I'm at Johns Hopkins now to go deeper on the
                theory, the systems, and what AI models actually change about
                how software gets built.
              </p>
            </div>
          </div>

          <div className="lg:pt-20">
            <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground/50 mb-4">
              Currently
            </p>
            <Accordion
              type="multiple"
              defaultValue={["item-0", "item-1"]}
              className="w-full"
            >
              {currently.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-border"
                >
                  <AccordionTrigger className="text-sm text-primary/70 font-medium hover:text-primary hover:no-underline py-3">
                    {item.label}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-foreground pb-4">
                    {item.value}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
