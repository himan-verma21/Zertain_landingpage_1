'use client';

import { AlertCircle, GitBranch, TrendingDown, Zap } from 'lucide-react';

export default function ProblemSection() {
  const challenges = [
    {
      icon: TrendingDown,
      title: 'Manual Workflows',
      description: 'Slow down innovation and waste valuable time on repetitive tasks',
    },
    {
      icon: GitBranch,
      title: 'Siloed Systems',
      description: 'Block visibility and prevent data-driven decision making',
    },
    {
      icon: AlertCircle,
      title: 'Data Overload',
      description: 'Overwhelming amounts of data with no actionable insights',
    },
    {
      icon: Zap,
      title: 'Stalled AI Initiatives',
      description: 'Lack of strategy and implementation expertise holding you back',
    },
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-zertain-primary uppercase tracking-wide mb-4">The Challenge</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Why Businesses Struggle Today
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Modern enterprises face unprecedented complexity. Traditional approaches can't keep pace with digital transformation demands.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {challenges.map((challenge, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-zertain-primary to-zertain-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <challenge.icon className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{challenge.title}</h4>
              <p className="text-gray-600 leading-relaxed">{challenge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
