'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How long does a typical automation implementation take?',
    answer:
      'Most implementations are delivered in 6–12 weeks depending on complexity. We use a phased approach — quick wins in weeks 1–3, full deployment by week 12 — so you start seeing ROI before the project is complete.',
  },
  {
    question: 'Do we need a technical team to work with Zertain?',
    answer:
      'No. Zertain handles all technical complexity end-to-end. Our team works directly with your business and operations stakeholders. We document everything thoroughly so your team can manage and expand automations independently after handover.',
  },
  {
    question: 'Which platforms and tools do you integrate with?',
    answer:
      'We integrate with 300+ platforms including Salesforce, HubSpot, SAP, Microsoft 365, Google Workspace, Slack, ServiceNow, Workday, AWS, and all major ERPs and CRMs. If your tool has an API, we can connect it.',
  },
  {
    question: 'How do you ensure data security and compliance?',
    answer:
      'Security is built into every integration we build. We are SOC 2 Type II compliant, support GDPR, HIPAA, and ISO 27001 requirements, and use encryption in transit and at rest. We never store your business data beyond what\'s required for the integration to function.',
  },
  {
    question: 'What is your pricing model?',
    answer:
      'We offer project-based engagements for initial implementations and retainer packages for ongoing optimisation and support. Pricing is scoped to the complexity of your environment. Book a discovery call and we\'ll provide a detailed proposal within 48 hours.',
  },
  {
    question: 'Can you work with legacy systems that lack modern APIs?',
    answer:
      'Yes. We have extensive experience connecting legacy ERPs, on-premise databases, and older SaaS tools using RPA, file-based integrations, database connectors, and custom middleware — so you don\'t need to replace existing systems to benefit from automation.',
  },
  {
    question: 'What kind of ROI can we realistically expect?',
    answer:
      'Our clients average 3x ROI within 6 months. Common outcomes include 40–70% reduction in manual processing time, significant error rate reduction, and cost savings of $500K–$3M annually depending on business size and automation scope.',
  },
  {
    question: 'Do you offer ongoing support after the project is delivered?',
    answer:
      'Yes. We offer tiered managed service packages covering monitoring, incident response, optimisation, and expansion of your automation portfolio. Our average client relationship spans 3+ years as they scale automation across more teams and processes.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-zertain-primary uppercase tracking-wide mb-4">
            FAQ
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to know before getting started. Can't find your answer?{' '}
            <a href="#contact" className="text-zertain-primary font-semibold hover:underline">
              Talk to our team.
            </a>
          </p>
        </div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-zertain-primary/40 shadow-lg shadow-zertain-primary/5'
                    : 'border-gray-100 shadow-sm hover:border-gray-200 hover:shadow-md'
                }`}
              >
                {/* Question row */}
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  aria-expanded={isOpen}
                >
                  {/* Left accent bar when open */}
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <span
                      className={`flex-shrink-0 w-1 h-6 rounded-full transition-all duration-300 ${
                        isOpen
                          ? 'bg-gradient-to-b from-zertain-primary to-zertain-secondary'
                          : 'bg-gray-200'
                      }`}
                    />
                    <span
                      className={`text-base font-display font-semibold leading-snug transition-colors duration-200 ${
                        isOpen ? 'text-zertain-primary' : 'text-gray-900'
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  {/* Icon */}
                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? 'bg-zertain-primary text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {/* Answer — animated height via max-height */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                >
                  <p className="px-6 pb-6 pl-[3.25rem] text-gray-600 leading-relaxed text-[15px]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
