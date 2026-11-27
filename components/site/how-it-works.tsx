import { HOW_IT_WORKS } from '@/lib/services'

export function HowItWorks() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <p className="text-sm font-bold uppercase tracking-widest text-brand">How It Works</p>
        <h2 className="mt-2 text-balance text-3xl font-black tracking-tight text-navy sm:text-4xl">
          Junk Gone in 3 Easy Steps
        </h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {HOW_IT_WORKS.map((step, i) => (
            <li key={step.title} className="flex gap-4 rounded-2xl border border-border bg-surface p-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-xl font-black text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-navy">{step.title}</h3>
                <p className="mt-1 text-pretty text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
