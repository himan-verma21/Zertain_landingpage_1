'use client';

import { Brain, Workflow, Rocket } from 'lucide-react';

export default function SolutionSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-sm font-semibold text-zertain-primary uppercase tracking-wide mb-4">Our Approach</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              AI-Powered Automation That Delivers Results
            </h3>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We don't just implement technology—we transform how your business operates. Our integrated approach combines strategic AI planning with practical automation deployment.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              From initial assessment to full-scale implementation, we ensure your automation initiatives drive measurable business value while maintaining security and compliance.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-zertain-primary to-zertain-secondary text-white font-semibold hover:shadow-xl hover:shadow-zertain-primary/30 transition-all duration-300 hover:scale-105"
            >
              Start Your Transformation
            </a>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="grid grid-cols-1 gap-6">
              <div className="glass-effect bg-gradient-to-br from-zertain-primary/10 to-zertain-secondary/10 rounded-3xl p-8 border border-zertain-primary/20">
                <Brain className="w-12 h-12 text-zertain-primary mb-4" />
                <h4 className="text-2xl font-bold text-gray-900 mb-3">Strategic AI Planning</h4>
                <p className="text-gray-600">Identify high-ROI use cases and create actionable roadmaps tailored to your business goals.</p>
              </div>
              
              <div className="glass-effect bg-gradient-to-br from-zertain-blue/10 to-zertain-tertiary/10 rounded-3xl p-8 border border-zertain-blue/20 ml-8">
                <Workflow className="w-12 h-12 text-zertain-blue mb-4" />
                <h4 className="text-2xl font-bold text-gray-900 mb-3">Intelligent Integration</h4>
                <p className="text-gray-600">Connect systems seamlessly and automate workflows across your entire technology stack.</p>
              </div>
              
              <div className="glass-effect bg-gradient-to-br from-zertain-secondary/10 to-zertain-tertiary/10 rounded-3xl p-8 border border-zertain-secondary/20">
                <Rocket className="w-12 h-12 text-zertain-secondary mb-4" />
                <h4 className="text-2xl font-bold text-gray-900 mb-3">Rapid Deployment</h4>
                <p className="text-gray-600">Fast, secure implementation with minimal disruption to your existing operations.</p>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-zertain-primary to-zertain-secondary rounded-full blur-3xl opacity-20" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-zertain-blue to-zertain-tertiary rounded-full blur-3xl opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
}
