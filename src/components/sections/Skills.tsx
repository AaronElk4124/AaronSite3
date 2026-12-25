import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const skillGroups = [
  {
    id: 'languages',
    label: 'Languages',
    skills: ['C#', 'TypeScript', 'JavaScript', 'Python', 'SQL', 'C++', 'Java', 'HTML', 'CSS / SCSS'],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & APIs',
    skills: ['.NET', 'React', 'Next.js', 'Node.js', 'REST', 'GraphQL', 'FastAPI'],
  },
  {
    id: 'ai',
    label: 'AI',
    skills: ['AI agents', 'Azure AI Foundry', 'Anthropic API', 'AI coding agents', 'Prompt & workflow design', 'Human-in-the-loop review'],
  },
  {
    id: 'testing',
    label: 'Testing',
    skills: ['xUnit', 'Jest', 'Playwright', 'GrowthBook A/B testing', 'Core Web Vitals'],
  },
  {
    id: 'cloud',
    label: 'Cloud & Data',
    skills: [
      'Azure App Service',
      'Azure Functions',
      'Logic Apps',
      'Azure Storage & Queues',
      'Azure Containers',
      'Application Insights',
      'Azure DevOps CI/CD',
      'SQL Server',
      'MongoDB',
      'Cloudflare',
      'Vercel',
      'Git',
    ],
  },
  {
    id: 'platforms',
    label: 'Platforms',
    skills: ['Talon.One', 'FusionAuth', 'Okta', 'SendGrid'],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-28 px-6 bg-muted/20">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="text-primary text-sm font-medium mb-2 tracking-widest uppercase">Expertise</p>
          <h2 className="text-4xl font-bold text-foreground">Skills</h2>
        </div>

        <Tabs defaultValue="languages">
          <TabsList className="bg-muted/50 border border-border mb-10 h-auto p-1 gap-1 flex-wrap justify-start">
            {skillGroups.map((group) => (
              <TabsTrigger
                key={group.id}
                value={group.id}
                className="text-sm data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm text-muted-foreground"
              >
                {group.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {skillGroups.map((group) => (
            <TabsContent key={group.id} value={group.id} className="mt-0">
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="border-border text-foreground text-sm font-normal py-1.5 px-3 hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
