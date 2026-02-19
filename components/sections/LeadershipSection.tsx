'use client';

import { Linkedin } from 'lucide-react';

const team = [
  {
    name: 'Arjun Mehta',
    title: 'Chief Executive Officer',
    bio: 'Former McKinsey partner with 15+ years driving digital transformation across Fortune 500 companies.',
    initials: 'AM',
    gradient: 'from-zertain-primary to-zertain-blue',
  },
  {
    name: 'Priya Sharma',
    title: 'Chief Technology Officer',
    bio: 'Ex-Google AI engineer. Pioneered large-scale automation frameworks adopted by 200+ enterprises.',
    initials: 'PS',
    gradient: 'from-zertain-blue to-zertain-tertiary',
  },
  {
    name: 'David Chen',
    title: 'Chief Operating Officer',
    bio: 'Built operations from 0 to $100M ARR at two SaaS unicorns. Obsessed with process excellence.',
    initials: 'DC',
    gradient: 'from-zertain-tertiary to-zertain-secondary',
  },
  {
    name: 'Sarah Williams',
    title: 'VP of Product',
    bio: 'Led product at Salesforce and Workato. Specialises in no-code/low-code automation at scale.',
    initials: 'SW',
    gradient: 'from-zertain-secondary to-zertain-primary',
  },
  {
    name: 'Marcus Johnson',
    title: 'VP of Engineering',
    bio: 'Architected integrations processing 1B+ events/day. Expert in AWS, event-driven systems and ML ops.',
    initials: 'MJ',
    gradient: 'from-zertain-primary to-zertain-secondary',
  },
  {
    name: 'Aisha Patel',
    title: 'Head of Client Success',
    bio: '12 years in enterprise consulting. Ensures every client sees measurable ROI within the first 90 days.',
    initials: 'AP',
    gradient: 'from-zertain-blue to-zertain-primary',
  },
];

export default function LeadershipSection() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-zertain-primary uppercase tracking-wide mb-4">
            Our Leadership
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            The Team Behind Zertain
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Industry veterans from Google, McKinsey, Salesforce, and Workato — united by a mission to make AI automation accessible for every business.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Avatar */}
              <div className="flex items-start justify-between mb-6">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}
                >
                  <span className="text-white font-display font-bold text-xl tracking-tight">
                    {member.initials}
                  </span>
                </div>
                {/* LinkedIn icon */}
                <a
                  href="#"
                  aria-label={`${member.name} on LinkedIn`}
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-zertain-primary hover:border-zertain-primary transition-colors duration-200"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>

              {/* Info */}
              <h4 className="text-xl font-display font-bold text-gray-900 mb-1">
                {member.name}
              </h4>
              <p className="text-sm font-semibold text-zertain-primary mb-4">
                {member.title}
              </p>
              <p className="text-gray-600 leading-relaxed text-sm">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
