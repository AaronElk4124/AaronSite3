import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink } from 'lucide-react'
import { GitHubIcon } from '@/components/icons/SocialIcons'

const polybot = {
  title: 'PolyBot',
  subtitle: 'Autonomous Prediction-Market Trader',
  description:
    'A system that scans every weather market on Kalshi, fusing National Weather Service forecasts, Open-Meteo, and live airport sensor data into probability estimates and position sizes. I directed AI coding agents to build it, then designed the guardrails for unattended runs and audited the AI-written code against simulated trades.',
  bullets: [
    'Risk checks, exposure limits, a circuit breaker, a kill switch, and a full audit log',
    'Audits against simulated Kalshi trades surfaced bugs that let trades bypass risk checks — which I tracked down and fixed',
  ],
  tags: ['Python', 'SciPy', 'AI coding agents', 'Kalshi'],
}

const featured = [
  {
    title: 'Ask Aaron',
    description:
      'A Claude-powered chat widget that answers questions about my background, skills, and experience. Built with the Anthropic API and streaming responses — live on this site.',
    tags: ['Next.js', 'Anthropic API', 'TypeScript', 'Streaming'],
    live: '#top',
    liveLabel: 'Try it →',
    highlight: true,
  },
  {
    title: 'AI Code Reviewer',
    description:
      'Paste any code snippet and get an instant, actionable review covering correctness, readability, performance, and bugs. Powered by Claude Sonnet via the Anthropic API.',
    tags: ['Next.js', 'Anthropic API', 'TypeScript'],
    live: '/tools/review',
    liveLabel: 'Open tool →',
    highlight: true,
  },
]

const projects = [
  {
    title: 'MSU Fourpoint',
    description:
      "Rebuilt part of MSU's math coursework platform with React, Python and TypeScript services, and SQL. Designed a GraphQL schema as the typed contract between the two backends, replacing ad hoc REST calls.",
    tags: ['React', 'Python', 'TypeScript', 'GraphQL', 'SQL'],
    github: null,
    live: null,
  },
  {
    title: 'On the Rise MSU',
    role: 'Front-End Team Lead',
    description:
      'Spearheaded web development of a full-stack community service application. Led Agile sprints, enforced engineering best practices, and collaborated closely with clients to deliver a platform providing internship experience to students.',
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'Python'],
    github: null,
    live: null,
  },
  {
    title: 'Animation Application',
    description:
      'Cartoon animation software built with C++ and wxWidgets. Implemented advanced animation features with a focus on intuitive user interface design, using object-oriented programming for flexibility and maintainability.',
    tags: ['C++', 'wxWidgets', 'OOP'],
    github: null,
    live: null,
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="text-primary text-sm font-medium mb-2 tracking-widest uppercase">Work</p>
          <h2 className="text-4xl font-bold text-foreground">Projects</h2>
        </div>

        <div className="mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground/50 mb-4">
            Featured
          </p>
          <Card className="bg-card border-primary/20 hover:border-primary/50 transition-all hover:-translate-y-1 group relative overflow-hidden">
            <div className="h-0.5 w-full bg-gradient-to-r from-primary/60 via-primary/20 to-transparent" />
            <CardContent className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-6 md:gap-10">
              <div>
                <h3 className="font-semibold text-foreground text-lg group-hover:text-primary transition-colors">
                  {polybot.title}
                </h3>
                <p className="text-xs text-primary/70 mt-0.5 mb-4">{polybot.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {polybot.description}
                </p>
              </div>
              <div className="flex flex-col gap-5">
                <ul className="space-y-2.5">
                  {polybot.bullets.map((b, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-3">
                      <span className="text-primary/60 mt-1 flex-shrink-0 text-xs">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {polybot.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs font-normal bg-primary/10 text-primary/80 border-0"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-6">
          <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground/50 mb-4">
            AI Tools on this site
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {featured.map((project, i) => (
              <Card
                key={i}
                className="bg-card border-primary/20 hover:border-primary/50 transition-all hover:-translate-y-1 group flex flex-col"
              >
                <CardContent className="p-6 flex flex-col flex-1">
                  <div className="flex-1">
                    <div className="mb-3">
                      <h3 className="font-semibold text-foreground text-base group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {project.description}
                    </p>
                  </div>
                  <div className="space-y-4 mt-auto">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs font-normal bg-primary/10 text-primary/80 border-0"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    {project.live && (
                      <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-xs text-primary/70 hover:text-primary">
                        <a href={project.live}>
                          <ExternalLink size={13} className="mr-1" />
                          {project.liveLabel}
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground/50 mb-4">
            Other Projects
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <Card
                key={i}
                className="bg-card border-border hover:border-primary/30 transition-all hover:-translate-y-1 group flex flex-col"
              >
                <CardContent className="p-6 flex flex-col flex-1">
                  <div className="flex-1">
                    <div className="mb-3">
                      <h3 className="font-semibold text-foreground text-base group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      {project.role && (
                        <p className="text-xs text-primary/70 mt-0.5">{project.role}</p>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {project.description}
                    </p>
                  </div>
                  <div className="space-y-4 mt-auto">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs font-normal bg-secondary text-muted-foreground"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    {(project.github || project.live) && (
                      <div className="flex gap-2">
                        {project.github && (
                          <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground">
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <GitHubIcon size={13} />
                              <span className="ml-1">Code</span>
                            </a>
                          </Button>
                        )}
                        {project.live && (
                          <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground">
                            <a href={project.live} target="_blank" rel="noopener noreferrer">
                              <ExternalLink size={13} className="mr-1" /> Live
                            </a>
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
