'use client';

import { ArrowRight, Building2, TrendingUp, Clock } from 'lucide-react';

export default function CaseStudiesSection() {
  const caseStudies = [
    {
      company: 'Global Financial Services',
      industry: 'Finance',
      outcome: '60% reduction in processing time',
      description: 'Automated loan approval workflows using AI-powered document processing.',
      metrics: [
        { label: 'Time Saved', value: '15,000 hours/year' },
        { label: 'Cost Reduction', value: '$2.4M annually' },
      ],
    },
    {
      company: 'Healthcare Provider Network',
      industry: 'Healthcare',
      outcome: '3x faster patient onboarding',
      description: 'Integrated EHR systems and automated administrative workflows.',
      metrics: [
        { label: 'Patient Satisfaction', value: '94%' },
        { label: 'Admin Time', value: '-40%' },
      ],
    },
    {
      company: 'Manufacturing Enterprise',
      industry: 'Manufacturing',
      outcome: '85% inventory accuracy',
      description: 'Connected supply chain systems with predictive analytics.',
      metrics: [
        { label: 'Stockouts', value: '-75%' },
        { label: 'ROI', value: '320%' },
      ],
    },
  ];

  return (
    <section id="case-studies" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-zertain-primary uppercase tracking-wide mb-4">Success Stories</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Real Results from Real Clients
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how leading organizations are transforming their operations with Zertain.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-zertain-primary to-zertain-blue flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <span className="text-sm font-medium text-zertain-primary bg-zertain-primary/10 px-3 py-1 rounded-full">
                  {study.industry}
                </span>
              </div>

              {/* Company */}
              <h4 className="text-2xl font-bold text-gray-900 mb-3">{study.company}</h4>

              {/* Outcome */}
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <p className="text-lg font-semibold text-green-600">{study.outcome}</p>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-6 flex-grow">{study.description}</p>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
                {study.metrics.map((metric, idx) => (
                  <div key={idx}>
                    <p className="text-2xl font-bold text-zertain-primary">{metric.value}</p>
                    <p className="text-sm text-gray-600">{metric.label}</p>
                  </div>
                ))}
              </div>

              {/* Link */}
              <a
                href="#"
                className="inline-flex items-center text-zertain-primary font-semibold hover:text-zertain-secondary transition-colors group"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="mt-16 bg-gradient-to-br from-zertain-primary to-zertain-blue rounded-3xl p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <Clock className="w-12 h-12 text-white/80 mx-auto mb-6" />
            <p className="text-2xl md:text-3xl text-white font-medium mb-6 leading-relaxed">
              "Zertain transformed our operations in just 12 weeks. The ROI was immediate and continues to grow."
            </p>
            <div>
              <p className="text-white font-bold">Sarah Chen</p>
              <p className="text-white/80">CTO, Global Financial Services</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
