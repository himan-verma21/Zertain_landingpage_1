'use client';

import { Search, Lightbulb, Code, TrendingUp } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Assess',
      description: 'Evaluate your current state and define transformation goals',
      detail: 'We analyze your systems, workflows, and pain points to identify quick wins and long-term opportunities.',
    },
    {
      number: '02',
      icon: Lightbulb,
      title: 'Design',
      description: 'Build your AI and automation roadmap',
      detail: 'Create a strategic blueprint with prioritized use cases, technology selection, and implementation timeline.',
    },
    {
      number: '03',
      icon: Code,
      title: 'Implement',
      description: 'Integrate solutions rapidly and securely',
      detail: 'Deploy automation with our proven methodology, ensuring seamless integration and minimal disruption.',
    },
    {
      number: '04',
      icon: TrendingUp,
      title: 'Optimize',
      description: 'Measure results and scale success',
      detail: 'Continuously monitor performance, gather insights, and expand automation across your organization.',
    },
  ];

  return (
    <section id="how-it-works" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-zertain-primary uppercase tracking-wide mb-4">Our Process</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            How We Transform Your Business
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A proven 4-step methodology that delivers measurable results in weeks, not months.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-zertain-primary via-zertain-blue to-zertain-secondary -translate-y-1/2 z-0" />

          {/* Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Card */}
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-gray-100 hover:border-zertain-primary/30">
                  {/* Number Badge */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-zertain-primary to-zertain-secondary flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-zertain-primary/10 to-zertain-blue/10 flex items-center justify-center mb-6">
                    <step.icon className="w-8 h-8 text-zertain-primary" />
                  </div>

                  {/* Content */}
                  <h4 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h4>
                  <p className="text-gray-700 font-medium mb-3">{step.description}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-zertain-primary to-zertain-secondary text-white font-semibold hover:shadow-xl hover:shadow-zertain-primary/30 transition-all duration-300 hover:scale-105"
          >
            Start Your Journey
          </a>
        </div>
      </div>
    </section>
  );
}
