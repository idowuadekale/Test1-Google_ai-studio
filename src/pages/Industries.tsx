import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { 
  Factory, 
  ShoppingCart, 
  GraduationCap, 
  Stethoscope, 
  Truck, 
  Briefcase,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';

const industries = [
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    icon: Factory,
    pains: ['Supply chain disruptions', 'Inefficient production scheduling', 'High operational waste'],
    solution: 'Real-time production tracking, automated inventory reordering, and predictive maintenance scheduling.',
    roi: '25% increase in production output, 15% reduction in raw material waste.',
    workflow: 'Order → Automated BOM Generation → Production Scheduling → Quality Control → Logistics Integration.'
  },
  {
    id: 'retail',
    title: 'Retail & E-commerce',
    icon: ShoppingCart,
    pains: ['Inventory inaccuracies', 'Fragmented customer data', 'Omnichannel management complexity'],
    solution: 'Unified inventory across all channels, integrated CRM for personalized marketing, and automated order fulfillment.',
    roi: '30% increase in repeat customers, 20% reduction in inventory carrying costs.',
    workflow: 'Customer Purchase → Real-time Stock Update → Automated Fulfillment → CRM Profile Update.'
  },
  {
    id: 'education',
    title: 'Education',
    icon: GraduationCap,
    pains: ['Manual student records', 'Fragmented fee management', 'Poor communication between stakeholders'],
    solution: 'Centralized student information system, automated fee collection, and integrated learning management.',
    roi: '40% reduction in administrative overhead, 100% accuracy in financial reporting.',
    workflow: 'Student Admission → Automated Fee Schedule → Resource Allocation → Academic Performance Tracking.'
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    icon: Stethoscope,
    pains: ['Compliance risks', 'Inefficient patient scheduling', 'Fragmented medical records'],
    solution: 'HIPAA-compliant data management, automated appointment scheduling, and integrated billing systems.',
    roi: '20% increase in patient throughput, 100% compliance audit success rate.',
    workflow: 'Patient Registration → Appointment Scheduling → Billing Integration → Compliance Reporting.'
  },
  {
    id: 'logistics',
    title: 'Logistics',
    icon: Truck,
    pains: ['Lack of real-time visibility', 'Inefficient route planning', 'High fuel and maintenance costs'],
    solution: 'Real-time fleet tracking, automated route optimization, and integrated warehouse management.',
    roi: '18% reduction in fuel costs, 25% improvement in delivery timelines.',
    workflow: 'Shipment Request → Automated Route Planning → Real-time Tracking → Proof of Delivery.'
  },
  {
    id: 'professional-services',
    title: 'Professional Services',
    icon: Briefcase,
    pains: ['Inaccurate project billing', 'Poor resource utilization', 'Fragmented project management'],
    solution: 'Integrated project tracking, automated time-sheets, and real-time project profitability analytics.',
    roi: '15% increase in billable hours, 22% improvement in project margins.',
    workflow: 'Project Kickoff → Resource Allocation → Time Tracking → Automated Invoicing.'
  }
];

export function Industries() {
  return (
    <>
      <Section className="bg-slate-900 text-white pt-32 pb-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="text-center max-w-3xl mx-auto relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight">
            Tailored for Your <span className="text-blue-400">Industry.</span>
          </h1>
          <p className="text-xl text-slate-400 leading-relaxed">
            Obasphere ERP isn't a one-size-fits-all solution. We've built industry-specific workflows that address your unique challenges and drive measurable ROI.
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="space-y-32">
          {industries.map((industry, i) => (
            <div key={industry.id} id={industry.id} className="grid lg:grid-cols-2 gap-20 items-center">
              <div className={cn(i % 2 !== 0 && "lg:order-2")}>
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-8">
                  <industry.icon size={32} />
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">{industry.title}</h2>
                
                <div className="mb-8">
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Core Pain Points</h4>
                  <div className="space-y-3">
                    {industry.pains.map((pain, j) => (
                      <div key={j} className="flex items-center space-x-3 text-slate-600">
                        <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                        <span>{pain}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-8">
                  <h4 className="text-slate-900 font-bold mb-4 flex items-center">
                    <CheckCircle2 size={18} className="text-blue-600 mr-2" /> The Obasphere Solution
                  </h4>
                  <p className="text-slate-600 leading-relaxed">{industry.solution}</p>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                    <div className="text-blue-600 font-bold text-2xl mb-1 flex items-center">
                      <TrendingUp size={20} className="mr-2" /> ROI
                    </div>
                    <p className="text-sm text-blue-800">{industry.roi}</p>
                  </div>
                  <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                    <div className="text-green-600 font-bold text-2xl mb-1 flex items-center">
                      <Zap size={20} className="mr-2" /> Workflow
                    </div>
                    <p className="text-sm text-green-800">Optimized end-to-end automation.</p>
                  </div>
                </div>

                <div className="text-sm text-slate-500 italic mb-8">
                  <strong>Example Workflow:</strong> {industry.workflow}
                </div>

                <Link to="/contact">
                  <Button className="w-full sm:w-auto">Get {industry.title} Demo</Button>
                </Link>
              </div>
              
              <div className={cn("relative", i % 2 !== 0 && "lg:order-1")}>
                <div className="bg-slate-100 rounded-[3rem] p-4 shadow-inner overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/${industry.id}/1000/1000`} 
                    alt={industry.title} 
                    className="rounded-[2.5rem] shadow-2xl w-full h-auto object-cover aspect-square"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -top-10 -left-10 w-48 h-48 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Industry Trust Section */}
      <Section className="bg-slate-50 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Don't see your industry?</h2>
          <p className="text-xl text-slate-600 mb-12 leading-relaxed">
            Obasphere ERP is highly customizable. Our consultants have experience across dozens of sectors and can build a bespoke solution for your unique business model.
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary">Consult with an Expert</Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
