'use client'

import { useState, useRef } from 'react'
import { Nav } from '@/components/Nav'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sparkles, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

const LANGUAGES = [
  { value: 'auto', label: 'Auto-detect' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'rust', label: 'Rust' },
  { value: 'go', label: 'Go' },
  { value: 'java', label: 'Java' },
  { value: 'csharp', label: 'C#' },
  { value: 'cpp', label: 'C++' },
  { value: 'sql', label: 'SQL' },
]

const EXAMPLES = [
  {
    label: 'React hook',
    lang: 'typescript',
    code: `function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}`,
  },
  {
    label: 'Python sort',
    lang: 'python',
    code: `def sort_by_frequency(arr):
    freq = {}
    for item in arr:
        if item in freq:
            freq[item] += 1
        else:
            freq[item] = 1
    return sorted(arr, key=lambda x: freq[x], reverse=True)`,
  },
]

export default function ReviewPage() {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('auto')
  const [review, setReview] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const outputRef = useRef<HTMLDivElement>(null)

  async function runReview() {
    if (!code.trim() || loading) return
    setReview('')
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language }),
      })

      if (!res.ok) throw new Error('Review failed')

      const reader = res.body!.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value)
        setReview((prev) => prev + chunk)
        outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
      }
    } catch {
      setError('Something went wrong. Check your API key and try again.')
    } finally {
      setLoading(false)
    }
  }

  function loadExample(example: (typeof EXAMPLES)[0]) {
    setCode(example.code)
    setLanguage(example.lang)
    setReview('')
    setError('')
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />

      <main className="pt-28 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-3">
              <p className="text-primary text-sm font-medium tracking-widest uppercase">Tool</p>
              <Badge variant="secondary" className="text-xs font-normal">
                Powered by Claude
              </Badge>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-3">AI Code Reviewer</h1>
            <p className="text-muted-foreground text-sm max-w-lg">
              Paste any code snippet and get an instant, actionable review covering correctness,
              readability, performance, and bugs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="text-xs bg-muted text-foreground border border-border rounded-md px-3 py-1.5 outline-none focus:ring-1 focus:ring-primary/50 cursor-pointer"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l.value} value={l.value}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2">
                  {EXAMPLES.map((ex) => (
                    <button
                      key={ex.label}
                      onClick={() => loadExample(ex)}
                      className="text-xs text-muted-foreground hover:text-foreground border border-border hover:border-primary/40 rounded-md px-2.5 py-1 transition-colors"
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your code here..."
                className="w-full h-80 bg-card border border-border rounded-xl p-4 text-xs font-mono text-foreground placeholder:text-muted-foreground/40 outline-none focus:ring-1 focus:ring-primary/50 resize-none leading-relaxed transition-all"
                spellCheck={false}
              />

              <div className="flex gap-3">
                <Button
                  onClick={runReview}
                  disabled={loading || !code.trim()}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Sparkles size={14} className="mr-2" />
                  {loading ? 'Reviewing...' : 'Review Code'}
                </Button>
                {(review || error) && (
                  <Button
                    variant="outline"
                    onClick={() => { setReview(''); setError(''); setCode(''); }}
                    className="border-border text-muted-foreground hover:text-foreground"
                  >
                    <RotateCcw size={14} className="mr-2" />
                    Reset
                  </Button>
                )}
              </div>
            </div>

            <div
              className={cn(
                'bg-card border border-border rounded-xl p-6 min-h-80 transition-all',
                !review && !error && !loading && 'flex items-center justify-center'
              )}
            >
              {!review && !error && !loading && (
                <p className="text-muted-foreground/40 text-sm text-center">
                  Review will appear here
                </p>
              )}
              {loading && !review && (
                <div className="flex items-center gap-2 text-muted-foreground text-sm pt-2">
                  <span className="animate-bounce" style={{ animationDelay: '0ms' }}>·</span>
                  <span className="animate-bounce" style={{ animationDelay: '150ms' }}>·</span>
                  <span className="animate-bounce" style={{ animationDelay: '300ms' }}>·</span>
                  <span className="ml-1">Analyzing...</span>
                </div>
              )}
              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}
              {review && (
                <div
                  ref={outputRef}
                  className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap font-mono"
                >
                  {review}
                  {loading && <span className="inline-block w-1.5 h-3.5 bg-primary ml-0.5 animate-pulse rounded-sm" />}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
