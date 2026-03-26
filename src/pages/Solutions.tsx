import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { 
  BarChart3, 
  Zap, 
  ShieldCheck, 
  Users, 
  Globe, 
  Layers,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Workflow
} from 'lucide-react';
import { Link } from 'react-router-dom';

const solutions = [
  {
    title: 'Digital Transformation',
    desc: 'Modernize your entire operational infrastructure with a cloud-native ERP built for the 2026 business landscape.',
    icon: Zap,
    features: ['Legacy data migration', 'Process automation', 'Cloud infrastructure setup']
  },
  {
    title: 'Operational Efficiency',
    desc: 'Eliminate manual bottlenecks and silos. Connect your departments into a single, high-performance ecosystem.',
    icon: Workflow,
    features: ['Automated workflows', 'Real-time sync', 'Resource optimization']
  },
  {
    title: 'Data-Driven Growth',
    desc: 'Turn raw data into strategic insights. Use AI-powered analytics to predict trends and identify opportunities.',
    icon: BarChart3,
    features: ['Predictive analytics', 'Custom dashboards', 'Automated reporting']
  },
  {
    title: 'Global Scalability',
    desc: 'Expand your business across borders with multi-currency, multi-language, and global compliance support.',
    icon: Globe,
    features: ['Multi-entity management', 'Global tax compliance', 'Localized reporting']
  }
];

export function Solutions() {
  return (
    <>
      <Section className="bg-slate-50 pt-32 pb-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8 tracking-tight">
            Enterprise <span className="text-blue-600">Solutions.</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Obasphere ERP provides the strategic digital backbone for modern organizations. We solve complex business challenges through unified intelligence.
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid md:grid-cols-2 gap-8">
          {solutions.map((solution, i) => (
            <Card key={i} className="p-12 flex flex-col h-full">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-8">
                <solution.icon size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">{solution.title}</h3>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed flex-grow">{solution.desc}</p>
              <div className="space-y-4 mb-10">
                {solution.features.map((f, j) => (
                  <div key={j} className="flex items-center space-x-3">
                    <CheckCircle2 size={18} className="text-blue-600" />
                    <span className="font-medium text-slate-700">{f}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact">
                <Button variant="outline" className="w-full">Learn More About {solution.title}</Button>
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* Problem -> Solution Storytelling */}
      <Section className="bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-sm font-bold text-blue-400 uppercase tracking-[0.2em] mb-4">The Obasphere Approach</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8">From business chaos to operational excellence.</h3>
        </div>
        <div className="space-y-12">
          {[
            { 
              step: 'Problem', 
              title: 'Disconnected Silos', 
              desc: 'Your finance team uses one software, your warehouse uses another, and your sales team is on spreadsheets. Data is inconsistent, and reporting takes weeks.',
              color: 'text-red-400'
            },
            { 
              step: 'Agitation', 
              title: 'The Cost of Inefficiency', 
              desc: 'Manual errors lead to lost inventory, missed sales, and compliance risks. Your leadership is making decisions based on outdated or inaccurate information.',
              color: 'text-yellow-400'
            },
            { 
              step: 'Solution', 
              title: 'Unified Intelligence', 
              desc: 'Obasphere ERP integrates every department into a single source of truth. Real-time data flows seamlessly, automation handles the busy work, and insights are instant.',
              color: 'text-blue-400'
            }
          ].map((item, i) => (
            <div key={i} className="grid md:grid-cols-4 gap-8 items-start p-10 rounded-[2.5rem] bg-slate-800 border border-slate-700">
              <div className={cn("text-sm font-bold uppercase tracking-widest", item.color)}>{item.step}</div>
              <div className="md:col-span-1">
                <h4 className="text-2xl font-bold">{item.title}</h4>
              </div>
              <div className="md:col-span-2">
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Ready for a tailored solution?</h2>
          <p className="text-xl text-slate-600 mb-12 leading-relaxed">
            Every enterprise is unique. Our solutions architects will work with you to design an ERP ecosystem that fits your specific needs.
          </p>
          <Link to="/contact">
            <Button size="lg">Book a Solution Consultation</Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
