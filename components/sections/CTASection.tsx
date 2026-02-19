'use client';

import { ArrowRight, Mail, Phone } from 'lucide-react';

export default function CTASection() {
  return (
    <section id="contact" className="relative section-padding overflow-hidden bg-gradient-to-br from-zertain-darkBg via-zertain-dark to-zertain-primary">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-zertain-blue/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-zertain-secondary/20 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full glass-effect border border-white/20 mb-8">
            <span className="text-white/90 text-sm font-medium">Ready to Transform Your Business?</span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
            Let's Build Your Automation Future
          </h2>

          {/* Description */}
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Schedule a discovery call with our experts. We'll assess your needs and show you exactly how Zertain can accelerate your digital transformation.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a
              href="mailto:hello@zertain.com"
              className="group w-full sm:w-auto px-8 py-4 rounded-full bg-white text-zertain-primary font-semibold hover:shadow-2xl hover:shadow-white/30 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
            >
              <Mail className="w-5 h-5" />
              <span>Schedule a Demo</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+1234567890"
              className="group w-full sm:w-auto px-8 py-4 rounded-full border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Phone className="w-5 h-5" />
              <span>Call Us Now</span>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/20">
            <div>
              <p className="text-3xl font-bold text-white mb-2">500+</p>
              <p className="text-white/70">Projects Delivered</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white mb-2">50+</p>
              <p className="text-white/70">Enterprise Clients</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white mb-2">24/7</p>
              <p className="text-white/70">Expert Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
