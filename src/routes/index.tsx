import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { Zap, Shield, BarChart3, Users, ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-semibold mb-4 tracking-wide uppercase text-sm">
            Community-powered learning
          </p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            Discuss and solve doubts with{' '}
            <span>
              doudiscuss
            </span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10">
            doudiscuss is a focused doubt discussion forum where students,
            mentors, and peers ask questions, share explanations, and build a
            reliable knowledge base together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-8 py-3 border font-semibold rounded-lg"
            >
              Join the Community <ArrowRight size={18} />
            </a>
            <Link
              to="/faq"
              className="px-8 py-3 border font-semibold rounded-lg"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 border-t">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Everything needed for doubt solving
          </h2>
          <p className="text-center mb-14 max-w-xl mx-auto">
            From quick question posting to curated answers, each feature is
            designed to help learners resolve confusion faster.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <FeatureCard
              icon={<BarChart3 size={28} />}
              title="Trending Doubts"
              description="Spot the most active topics by subject and urgency so mentors can focus where help is needed most."
            />
            <FeatureCard
              icon={<Zap size={28} />}
              title="Smart Threading"
              description="Keep context clear with threaded replies, accepted answers, and follow-up prompts that improve clarity."
            />
            <FeatureCard
              icon={<Users size={28} />}
              title="Study Communities"
              description="Create class or exam-focused groups where learners can discuss doubts and share notes in one place."
            />
            <FeatureCard
              icon={<Shield size={28} />}
              title="Moderation and Trust"
              description="Protect discussions using reporting tools, role-based moderation, and verified mentor badges."
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 border-t">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Simple plans for learners and teams
          </h2>
          <p className="text-center mb-14 max-w-xl mx-auto">
            Start free and scale to premium support when your community grows.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <PricingCard
              name="Starter"
              price="Free"
              description="For individual learners."
              features={[
                'Unlimited question posts',
                'Basic discussion threads',
                'Community moderation',
              ]}
            />
            <PricingCard
              name="Mentor Pro"
              price="$12/mo"
              description="For active tutors and mentors."
              features={[
                'Pinned expert answers',
                'Advanced filtering',
                'Priority moderation queue',
                'Insights dashboard',
              ]}
              highlighted
            />
            <PricingCard
              name="Campus"
              price="Custom"
              description="For institutes and large cohorts."
              features={[
                'Private communities',
                'Admin controls and roles',
                'Onboarding support',
                'SLA-backed support',
              ]}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10 px-4 text-center text-sm">
        &copy; 2026 doudiscuss. All rights reserved.
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="p-6 rounded-xl border">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="leading-relaxed">{description}</p>
    </div>
  )
}

function PricingCard({
  name,
  price,
  description,
  features,
  highlighted,
}: {
  name: string
  price: string
  description: string
  features: string[]
  highlighted?: boolean
}) {
  return (
    <div
      className={`p-6 rounded-xl border flex flex-col ${highlighted ? 'border-2' : ''}`}
    >
      <h3 className="text-lg font-semibold mb-1">{name}</h3>
      <p className="text-3xl font-bold mb-2">{price}</p>
      <p className="text-sm mb-6">{description}</p>
      <ul className="space-y-2 text-sm flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <span>&#10003;</span> {f}
          </li>
        ))}
      </ul>
      <button className="mt-6 w-full py-2 rounded-lg border font-semibold">
        {price === 'Custom' ? 'Contact Sales' : 'Get Started'}
      </button>
    </div>
  )
}
