import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { 
  BarChart3, 
  Users, 
  Layers, 
  Zap, 
  ShieldCheck, 
  LayoutDashboard,
  CheckCircle2,
  ArrowRight,
  Database,
  Search,
  Settings
} from 'lucide-react';
import { Link } from 'react-router-dom';

const modules = [
  {
    id: 'finance',
    title: 'Financial Management',
    icon: BarChart3,
    problem: 'Manual accounting and fragmented financial data lead to errors and compliance risks.',
    capabilities: [
      'Automated general ledger and journal entries',
      'Multi-currency and multi-entity consolidation',
      'Real-time tax compliance and reporting',
      'AI-powered cash flow forecasting'
    ],
    outcome: 'Reduce closing times by 40% and ensure 100% audit readiness.',
    useCase: 'A global retail group automated their multi-currency consolidation across 12 countries, saving 200 hours per month.'
  },
  {
    id: 'hr',
    title: 'Human Resources',
    icon: Users,
    problem: 'Disconnected HR processes result in poor employee engagement and payroll inaccuracies.',
    capabilities: [
      'Full employee lifecycle management',
      'Automated payroll and benefits administration',
      'Performance tracking and talent development',
      'Self-service employee portal'
    ],
    outcome: 'Increase employee satisfaction by 25% and eliminate payroll errors.',
    useCase: 'A tech firm reduced their onboarding time from 2 weeks to 2 days using our automated HR workflows.'
  },
  {
    id: 'inventory',
    title: 'Inventory Management',
    icon: Layers,
    problem: 'Overstocking or stockouts cause massive financial losses and customer dissatisfaction.',
    capabilities: [
      'Real-time multi-warehouse stock tracking',
      'Automated reorder points and demand planning',
      'Batch and serial number tracking',
      'Integrated barcode and RFID support'
    ],
    outcome: 'Reduce inventory carrying costs by 15% and eliminate stockouts.',
    useCase: 'A manufacturing plant optimized their raw material stock, reducing waste by 22% in the first quarter.'
  },
  {
    id: 'crm',
    title: 'Sales & CRM',
    icon: Users,
    problem: 'Fragmented customer data leads to missed sales opportunities and poor service.',
    capabilities: [
      'Unified 360-degree customer view',
      'Automated lead scoring and pipeline management',
      'Integrated marketing automation',
      'Customer service ticketing and support'
    ],
    outcome: 'Boost sales conversion rates by 18% and improve customer retention.',
    useCase: 'A service provider increased their upsell revenue by 30% through targeted CRM insights.'
  },
  {
    id: 'procurement',
    title: 'Procurement',
    icon: Zap,
    problem: 'Manual procurement processes lead to overspending and vendor management issues.',
    capabilities: [
      'Automated purchase order workflows',
      'Vendor performance tracking and analytics',
      'Contract management and renewal alerts',
      'Spend analysis and cost control'
    ],
    outcome: 'Reduce procurement costs by 12% through better vendor negotiation.',
    useCase: 'A logistics company centralized their procurement, saving $500k annually on operational supplies.'
  },
  {
    id: 'analytics',
    title: 'Analytics Dashboard',
    icon: LayoutDashboard,
    problem: 'Data silos make it impossible to get a clear picture of business performance.',
    capabilities: [
      'Customizable real-time dashboards',
      'Automated scheduled reporting',
      'Deep-dive data visualization',
      'Mobile-ready business intelligence'
    ],
    outcome: 'Make data-driven decisions 3x faster with real-time visibility.',
    useCase: 'A CEO used our custom dashboard to identify a failing product line and pivot resources in real-time.'
  }
];

export function Features() {
  return (
    <>
      <Section className="bg-slate-50 pt-32 pb-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8 tracking-tight">
            Powerful Modules. <span className="text-blue-600">Unified Platform.</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Obasphere ERP is built with modular flexibility. Start with what you need and scale as you grow. Every module is natively integrated.
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="space-y-32">
          {modules.map((module, i) => (
            <div key={module.id} className={cn("grid lg:grid-cols-2 gap-20 items-center", i % 2 !== 0 && "lg:flex-row-reverse")}>
              <div className={cn(i % 2 !== 0 && "lg:order-2")}>
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-8">
                  <module.icon size={32} />
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">{module.title}</h2>
                <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8 rounded-r-xl">
                  <p className="text-red-900 font-medium italic">"{module.problem}"</p>
                </div>
                <div className="space-y-4 mb-10">
                  {module.capabilities.map((cap, j) => (
                    <div key={j} className="flex items-center space-x-3">
                      <CheckCircle2 size={20} className="text-blue-600 flex-shrink-0" />
                      <span className="text-slate-700 font-medium">{cap}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
                  <h4 className="text-blue-900 font-bold mb-2 flex items-center">
                    <Zap size={18} className="mr-2" /> Business Outcome
                  </h4>
                  <p className="text-blue-800 mb-6">{module.outcome}</p>
                  <div className="text-sm text-blue-700 italic border-t border-blue-200 pt-4">
                    <strong>Real-world Case:</strong> {module.useCase}
                  </div>
                </div>
              </div>
              <div className={cn("relative", i % 2 !== 0 && "lg:order-1")}>
                <div className="bg-slate-100 rounded-[2.5rem] p-4 shadow-inner">
                  <img 
                    src={`https://picsum.photos/seed/${module.id}/1000/800`} 
                    alt={module.title} 
                    className="rounded-[2rem] shadow-2xl w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Comparison Table */}
      <Section className="bg-slate-50">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Obasphere vs. Traditional Software</h2>
          <p className="text-slate-600">Why leading enterprises are making the switch to a unified platform.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-8 py-6 text-left font-bold">Feature</th>
                <th className="px-8 py-6 text-left font-bold">Traditional ERP</th>
                <th className="px-8 py-6 text-left font-bold text-blue-400">Obasphere ERP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { feature: 'Data Integration', trad: 'Manual/Fragile APIs', oba: 'Native Unified Database' },
                { feature: 'Implementation', trad: '12-24 Months', oba: '3-6 Months' },
                { feature: 'User Interface', trad: 'Complex/Legacy', oba: 'Modern/Intuitive UX' },
                { feature: 'Scalability', trad: 'Hardware Dependent', oba: 'Cloud-Native Auto-Scaling' },
                { feature: 'Reporting', trad: 'Batch/Delayed', oba: 'Real-Time Streaming' },
                { feature: 'AI Capabilities', trad: 'None/Add-on', oba: 'Built-in Core AI' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-6 font-bold text-slate-900">{row.feature}</td>
                  <td className="px-8 py-6 text-slate-500">{row.trad}</td>
                  <td className="px-8 py-6 text-blue-600 font-bold">{row.oba}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Ready to see these features in action?</h2>
          <p className="text-xl text-slate-600 mb-12 leading-relaxed">
            Our experts can show you exactly how Obasphere ERP will solve your specific business challenges.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact">
              <Button size="lg">Book a Module Walkthrough</Button>
            </Link>
            <Link to="/pricing">
              <Button variant="outline" size="lg">Explore Pricing</Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
