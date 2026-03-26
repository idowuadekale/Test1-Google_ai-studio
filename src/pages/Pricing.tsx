import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { 
  CheckCircle2, 
  XCircle, 
  Zap, 
  ShieldCheck, 
  Users, 
  Globe,
  HelpCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const tiers = [
  {
    name: 'Growth',
    price: '$499',
    period: '/mo',
    description: 'Perfect for SMEs looking to automate their core business processes.',
    features: [
      'Core Finance & Accounting',
      'Inventory Management (1 Warehouse)',
      'Basic CRM & Sales Pipeline',
      'Standard Reporting Dashboards',
      'Up to 10 User Licenses',
      'Email Support (24/5)'
    ],
    notIncluded: [
      'Advanced AI Analytics',
      'Multi-entity Consolidation',
      'Custom Module Development',
      'Dedicated Account Manager'
    ],
    cta: 'Start Growth Plan',
    popular: false
  },
  {
    name: 'Enterprise',
    price: '$1,299',
    period: '/mo',
    description: 'The complete solution for growing enterprises with complex needs.',
    features: [
      'Everything in Growth',
      'Advanced HR & Payroll',
      'Multi-warehouse Inventory',
      'AI-powered Predictive Analytics',
      'Up to 50 User Licenses',
      'Priority Support (24/7)',
      'API Access & Integrations'
    ],
    notIncluded: [
      'Custom Module Development',
      'Dedicated Account Manager'
    ],
    cta: 'Get Started with Enterprise',
    popular: true
  },
  {
    name: 'Custom',
    price: 'Custom',
    period: '',
    description: 'Bespoke ERP solutions for large-scale global organizations.',
    features: [
      'Everything in Enterprise',
      'Unlimited User Licenses',
      'Multi-entity & Global Consolidation',
      'Custom Module Development',
      'Dedicated Account Manager',
      'On-site Implementation & Training',
      'SLA-backed Performance Guarantees'
    ],
    notIncluded: [],
    cta: 'Request Custom Quote',
    popular: false
  }
];

const faqs = [
  { q: 'How long does implementation take?', a: 'Growth plans typically go live in 4-6 weeks. Enterprise and Custom plans take 3-6 months depending on complexity and data migration requirements.' },
  { q: 'Can we migrate data from our current software?', a: 'Yes, Obasphere includes automated data migration tools for most major ERP and accounting software. Our team provides full support during the migration process.' },
  { q: 'Is my data secure?', a: 'Obasphere uses enterprise-grade AES-256 encryption, multi-factor authentication, and is SOC2 Type II compliant. Your data is hosted on highly secure, redundant cloud infrastructure.' },
  { q: 'Do you offer training for our staff?', a: 'Absolutely. All plans include access to our online learning academy. Enterprise and Custom plans also include live training sessions and dedicated implementation support.' },
];

export function Pricing() {
  return (
    <>
      <Section className="bg-slate-50 pt-32 pb-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8 tracking-tight">
            Transparent <span className="text-blue-600">Pricing.</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Choose the plan that fits your current needs and scale as your enterprise grows. No hidden fees, just clear ROI.
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier, i) => (
            <Card 
              key={i} 
              className={cn(
                "relative flex flex-col p-10",
                tier.popular ? "border-blue-600 shadow-2xl shadow-blue-600/10 scale-105 z-10" : "border-slate-100"
              )}
              hover={!tier.popular}
            >
              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.name}</h3>
                <p className="text-slate-500 text-sm">{tier.description}</p>
              </div>
              <div className="mb-10">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-slate-900">{tier.price}</span>
                  <span className="text-slate-500 ml-2">{tier.period}</span>
                </div>
                <p className="text-xs text-slate-400 mt-2">Billed annually. Monthly options available.</p>
              </div>
              <div className="space-y-4 mb-12 flex-grow">
                {tier.features.map((feature, j) => (
                  <div key={j} className="flex items-start space-x-3">
                    <CheckCircle2 size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 text-sm font-medium">{feature}</span>
                  </div>
                ))}
                {tier.notIncluded.map((feature, j) => (
                  <div key={j} className="flex items-start space-x-3 opacity-40">
                    <XCircle size={18} className="text-slate-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-400 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact">
                <Button 
                  variant={tier.popular ? 'primary' : 'outline'} 
                  className="w-full"
                >
                  {tier.cta}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* ROI Justification */}
      <Section className="bg-slate-900 text-white">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">Why Obasphere is an investment, not a cost.</h2>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              Companies switching to Obasphere ERP see an average ROI of 3.5x within the first 12 months. We don't just provide software; we provide business transformation.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {[
                { label: 'Efficiency Gain', val: '+42%' },
                { label: 'Cost Reduction', val: '-28%' },
                { label: 'Growth Speed', val: '2.5x' },
                { label: 'Data Accuracy', val: '99.9%' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-4xl font-bold text-blue-400 mb-2">{stat.val}</div>
                  <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-800 p-12 rounded-[3rem] border border-slate-700">
            <h4 className="text-2xl font-bold mb-8">ROI Calculator Preview</h4>
            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-400">Current Manual Hours / Month</span>
                  <span className="text-white font-bold">450 hrs</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-blue-600" />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-400">Projected Automation Level</span>
                  <span className="text-white font-bold">85%</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-green-500" />
                </div>
              </div>
              <div className="pt-8 border-t border-slate-700">
                <div className="text-sm text-slate-500 uppercase tracking-widest mb-2 font-bold">Projected Annual Savings</div>
                <div className="text-5xl font-bold text-white">$142,500+</div>
              </div>
              <Link to="/contact">
                <Button className="w-full">Get Full ROI Report</Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section className="bg-white">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
          <p className="text-slate-600">Everything you need to know about Obasphere pricing and implementation.</p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {faqs.map((faq, i) => (
            <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
              <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-start">
                <HelpCircle size={20} className="text-blue-600 mr-3 mt-1 flex-shrink-0" />
                {faq.q}
              </h4>
              <p className="text-slate-600 leading-relaxed pl-8">{faq.a}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-slate-50 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Still have questions?</h2>
          <p className="text-xl text-slate-600 mb-12 leading-relaxed">
            Our pricing experts are ready to help you build a custom plan that fits your business perfectly.
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary">Talk to a Consultant</Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
