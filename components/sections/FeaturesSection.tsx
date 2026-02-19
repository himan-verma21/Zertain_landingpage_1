'use client';

import { Bot, GitMerge, Shield, Zap, BarChart3, Settings } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: Bot,
      title: 'AI Strategy Blueprints',
      description: 'Identify the highest ROI use cases and build a clear path to AI adoption.',
    },
    {
      icon: GitMerge,
      title: 'Workflow Automation',
      description: 'Automate processes across apps, teams, and departments seamlessly.',
    },
    {
      icon: Zap,
      title: 'Rapid Implementation',
      description: 'Deploy solutions fast with minimal disruption to your operations.',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade security and compliance built into every integration.',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Real-time dashboards and reporting to measure success.',
    },
    {
      icon: Settings,
      title: 'Ongoing Optimization',
      description: 'Continuous monitoring and improvement to maximize ROI.',
    },
  ];

  return (
    <section id="solutions" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-zertain-primary uppercase tracking-wide mb-4">What's Inside</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Comprehensive Automation Platform
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to transform your business with AI and automation—from strategy to implementation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-zertain-primary to-zertain-blue flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
