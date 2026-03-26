import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  Quote,
  Clock,
  Zap,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { Link } from 'react-router-dom';

const cases = [
  {
    client: 'Apex Manufacturing',
    industry: 'Manufacturing',
    challenge: 'Apex was struggling with fragmented production data and manual inventory tracking, leading to a 15% waste rate and frequent stockouts.',
    approach: 'We implemented Obasphere ERP with real-time production tracking and automated inventory reordering modules.',
    results: [
      '30% reduction in raw material waste',
      '25% increase in production efficiency',
      'Zero stockouts in the first 12 months',
      '40% faster financial closing'
    ],
    metrics: [
      { label: 'Waste Reduction', val: '-30%' },
      { label: 'Efficiency', val: '+25%' },
    ],
    quote: 'Obasphere ERP has completely transformed our manufacturing process. We finally have the visibility we need to scale.',
    person: 'Sarah Jenkins, COO',
    image: 'factory'
  },
  {
    client: 'Global Retail Group',
    industry: 'Retail',
    challenge: 'Managing inventory across 200+ stores and multiple e-commerce channels was causing massive inaccuracies and customer dissatisfaction.',
    approach: 'Implementation of unified omnichannel inventory and integrated CRM to provide a single source of truth for all sales channels.',
    results: [
      '20% reduction in inventory carrying costs',
      '30% increase in repeat customer revenue',
      '100% accuracy in omnichannel stock levels',
      '15% boost in average order value'
    ],
    metrics: [
      { label: 'Inventory Costs', val: '-20%' },
      { label: 'Repeat Sales', val: '+30%' },
    ],
    quote: 'The transition was seamless. We now have a unified view of our customers and inventory that we never thought possible.',
    person: 'Michael Chen, Director of IT',
    image: 'retail'
  },
  {
    client: 'Nexus Logistics',
    industry: 'Logistics',
    challenge: 'Inefficient route planning and lack of real-time fleet visibility were driving up fuel costs and causing delivery delays.',
    approach: 'Deployed Obasphere Logistics module with real-time fleet tracking and AI-powered route optimization.',
    results: [
      '18% reduction in annual fuel costs',
      '25% improvement in delivery timelines',
      '22% increase in fleet utilization',
      '100% real-time visibility for customers'
    ],
    metrics: [
      { label: 'Fuel Savings', val: '-18%' },
      { label: 'Delivery Speed', val: '+25%' },
    ],
    quote: 'Obasphere has given us a competitive edge in a crowded market. Our delivery speed is now our biggest selling point.',
    person: 'James Wilson, CEO',
    image: 'truck'
  }
];

export function CaseStudies() {
  return (
    <>
      <Section className="bg-slate-50 pt-32 pb-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8 tracking-tight">
            Success <span className="text-blue-600">Stories.</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            See how Obasphere ERP is driving measurable ROI and operational excellence for leading enterprises worldwide.
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="space-y-32">
          {cases.map((item, i) => (
            <div key={i} className="grid lg:grid-cols-2 gap-20 items-start">
              <div className={cn(i % 2 !== 0 && "lg:order-2")}>
                <div className="flex items-center space-x-4 text-sm text-blue-600 font-bold uppercase tracking-widest mb-6">
                  <span>{item.industry}</span>
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                  <span>{item.client}</span>
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-8">Transforming {item.client} through unified intelligence.</h2>
                
                <div className="space-y-8 mb-12">
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">The Challenge</h4>
                    <p className="text-lg text-slate-600 leading-relaxed">{item.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">The Approach</h4>
                    <p className="text-lg text-slate-600 leading-relaxed">{item.approach}</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 mb-12">
                  <h4 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                    <TrendingUp size={24} className="text-blue-600 mr-3" /> Measurable Results
                  </h4>
                  <div className="grid grid-cols-2 gap-8 mb-8">
                    {item.metrics.map((m, j) => (
                      <div key={j}>
                        <div className="text-4xl font-bold text-blue-600 mb-1">{m.val}</div>
                        <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3 pt-8 border-t border-slate-200">
                    {item.results.map((res, j) => (
                      <div key={j} className="flex items-center space-x-3 text-slate-700 font-medium">
                        <CheckCircle2 size={18} className="text-green-600 flex-shrink-0" />
                        <span>{res}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative p-10 bg-blue-600 rounded-[2.5rem] text-white">
                  <Quote size={48} className="absolute top-6 right-8 opacity-20" />
                  <p className="text-xl italic mb-8 relative z-10">"{item.quote}"</p>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full overflow-hidden">
                      <img src={`https://picsum.photos/seed/${item.client}/100/100`} alt={item.person} referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <div className="font-bold">{item.person}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={cn("relative", i % 2 !== 0 && "lg:order-1")}>
                <div className="sticky top-32">
                  <div className="bg-slate-100 rounded-[3rem] p-4 shadow-inner overflow-hidden">
                    <img 
                      src={`https://picsum.photos/seed/${item.image}/1000/1200`} 
                      alt={item.client} 
                      className="rounded-[2.5rem] shadow-2xl w-full h-auto object-cover aspect-[3/4]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-slate-50 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Ready to be our next success story?</h2>
          <p className="text-xl text-slate-600 mb-12 leading-relaxed">
            Join hundreds of enterprises that have scaled their operations and increased their ROI with Obasphere ERP.
          </p>
          <Link to="/contact">
            <Button size="lg">Book Your Demo Today</Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
