import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export const Route = createFileRoute('/faq')({
  component: FAQ,
})

const faqs = [
  {
    question: 'What is doudiscuss?',
    answer:
      'doudiscuss is a doubt discussion forum built for learners and mentors. It helps users ask questions, get structured answers, and build a searchable knowledge base for recurring topics.',
  },
  {
    question: 'How does the free plan work on doudiscuss?',
    answer:
      'The Starter plan is free for all users and includes unlimited question posting, participation in public communities, and access to shared answers. A paid plan is only needed for advanced mentor and admin features.',
  },
  {
    question: 'Can mentors cancel subscriptions at any time?',
    answer:
      "Yes. Paid subscriptions can be cancelled from account settings at any time. Premium features stay active until the end of the billing cycle.",
  },
  {
    question: 'How is content quality maintained?',
    answer:
      'doudiscuss uses moderation workflows, reporting tools, and trusted contributor roles to keep discussions useful and safe. Communities can assign moderators to review flagged content quickly.',
  },
  {
    question: 'Can discussions be organized by subject and exam?',
    answer:
      'Yes. Communities and tags can be created by subject, topic, or exam type so learners can find relevant threads and avoid duplicate questions.',
  },
  {
    question: 'Do institutes get team-level support?',
    answer:
      'Campus plans include administrative controls, onboarding support, and dedicated success support for schools, coaching centers, and cohort programs.',
  },
  {
    question: 'Can existing Q&A content be imported?',
    answer:
      'Yes. Campus customers can migrate existing discussion archives and FAQ datasets so communities start with useful reference content from day one.',
  },
]

function FAQ() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-center mb-14 max-w-xl mx-auto">
          Common questions about using doudiscuss for learners, mentors, and
          institutions.
        </p>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Accordion key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Accordion({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-lg">{question}</span>
        <ChevronDown
          size={20}
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 leading-relaxed">{answer}</div>
      )}
    </div>
  )
}
