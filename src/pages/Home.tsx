import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { cn } from '../lib/utils';
import { 
  ArrowRight, 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  Users, 
  Globe, 
  Layers,
  CheckCircle2,
  TrendingUp,
  Clock,
  LayoutDashboard
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <>
      {/* Hero Section */}
      <Section className="relative pt-16 pb-32 md:pt-24 md:pb-48 bg-slate-50 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent pointer-events-none" />
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span>Next-Gen Enterprise ERP 2026</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-8 tracking-tight">
              Unified Intelligence for the <span className="text-blue-600">Modern Enterprise.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Obasphere ERP transforms disconnected business processes into a single, high-performance ecosystem. Scale faster, automate smarter, and lead with data.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button size="lg" className="w-full sm:w-auto">
                  Book a Demo <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  See How It Works
                </Button>
              </Link>
            </div>
            <div className="mt-12 flex items-center space-x-6 text-sm text-slate-500">
              <div className="flex items-center space-x-2">
                <ShieldCheck size={18} className="text-green-600" />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe size={18} className="text-blue-600" />
                <span>Global Scalability</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white rounded-3xl shadow-2xl border border-slate-200 p-4 overflow-hidden">
              <img 
                src="https://picsum.photos/seed/dashboard/1200/800" 
                alt="Obasphere Dashboard" 
                className="rounded-2xl w-full h-auto shadow-inner"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
              </div>
            </div>
            {/* Floating elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 z-20 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Efficiency</div>
                  <div className="text-xl font-bold text-slate-900">+42% Increase</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Section>

      {/* Problem Section */}
      <Section className="bg-white">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em] mb-4">The Challenge</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Stop managing business chaos.</h3>
          <p className="text-lg text-slate-600">
            Disconnected systems lead to manual errors, poor reporting, and massive operational silos. You can't scale what you can't see.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Manual Processes', desc: 'Wasting thousands of hours on repetitive data entry across multiple platforms.', icon: Clock },
            { title: 'Poor Reporting', desc: 'Inaccurate data leads to blind decision-making and missed opportunities.', icon: BarChart3 },
            { title: 'Lack of Visibility', desc: 'No real-time view of inventory, sales, or cash flow across your organization.', icon: LayoutDashboard },
          ].map((item, i) => (
            <Card key={i} className="bg-slate-50 border-transparent">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm mb-6">
                <item.icon size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Solution Section */}
      <Section className="bg-slate-900 text-white">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-sm font-bold text-blue-400 uppercase tracking-[0.2em] mb-4">The Solution</h2>
            <h3 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">A unified business intelligence platform.</h3>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              Obasphere ERP integrates every department into a single source of truth. From finance to HR, we provide the digital backbone your enterprise needs to thrive.
            </p>
            <div className="space-y-6">
              {[
                'Real-time data synchronization across all modules',
                'AI-powered predictive analytics and forecasting',
                'Seamless integration with your existing tech stack',
                'Enterprise-grade security and compliance'
              ].map((text, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={14} className="text-white" />
                  </div>
                  <span className="text-slate-200">{text}</span>
                </div>
              ))}
            </div>
            <div className="mt-12">
              <Link to="/contact">
                <Button size="lg">Start Your Transformation</Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Automation', icon: Zap, color: 'bg-blue-500' },
                { label: 'Analytics', icon: BarChart3, color: 'bg-purple-500' },
                { label: 'Scalability', icon: Layers, color: 'bg-green-500' },
                { label: 'Security', icon: ShieldCheck, color: 'bg-red-500' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="bg-slate-800 p-8 rounded-3xl border border-slate-700 flex flex-col items-center text-center"
                >
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6", item.color)}>
                    <item.icon size={32} />
                  </div>
                  <h4 className="text-xl font-bold mb-2">{item.label}</h4>
                  <p className="text-sm text-slate-400">Optimized for enterprise performance.</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Feature Highlights */}
      <Section className="bg-white">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em] mb-4">Core Modules</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Everything you need to run your business.</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Finance', desc: 'Automated accounting, tax compliance, and multi-currency management.', icon: BarChart3 },
            { title: 'HR & Payroll', desc: 'Employee lifecycle management, automated payroll, and performance tracking.', icon: Users },
            { title: 'Inventory', desc: 'Real-time stock tracking, automated reordering, and warehouse optimization.', icon: Layers },
            { title: 'CRM', desc: 'Unified customer data, sales pipeline tracking, and marketing automation.', icon: Users },
            { title: 'Procurement', desc: 'Vendor management, purchase order automation, and cost control.', icon: Zap },
            { title: 'Reporting', desc: 'Custom dashboards, automated reports, and deep data visualization.', icon: LayoutDashboard },
          ].map((feature, i) => (
            <Card key={i} className="group hover:border-blue-200">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <feature.icon size={24} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
              <p className="text-slate-600 mb-6">{feature.desc}</p>
              <Link to="/features" className="text-blue-600 font-semibold flex items-center hover:underline">
                Learn more <ArrowRight size={16} className="ml-2" />
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* Social Proof */}
      <Section className="bg-slate-50">
        <div className="text-center mb-16">
          <p className="text-slate-500 font-semibold uppercase tracking-widest text-sm mb-12">Trusted by industry leaders worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            {/* Logo Placeholders */}
            <div className="text-2xl font-black text-slate-900">GLOBALTECH</div>
            <div className="text-2xl font-black text-slate-900">NEXUS CORP</div>
            <div className="text-2xl font-black text-slate-900">APEX MFG</div>
            <div className="text-2xl font-black text-slate-900">VANTAGE</div>
            <div className="text-2xl font-black text-slate-900">ZENITH</div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-12 mt-24">
          <Card className="p-12">
            <div className="flex space-x-1 mb-6">
              {[1, 2, 3, 4, 5].map((s) => <CheckCircle2 key={s} size={20} className="text-yellow-500 fill-current" />)}
            </div>
            <p className="text-xl text-slate-700 italic mb-8">
              "Obasphere ERP has completely transformed our manufacturing process. We've seen a 30% reduction in waste and a 25% increase in production efficiency within the first six months."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                <img src="https://picsum.photos/seed/person1/100/100" alt="Sarah Jenkins" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="font-bold text-slate-900">Sarah Jenkins</div>
                <div className="text-sm text-slate-500">COO, Apex Manufacturing</div>
              </div>
            </div>
          </Card>
          <Card className="p-12">
            <div className="flex space-x-1 mb-6">
              {[1, 2, 3, 4, 5].map((s) => <CheckCircle2 key={s} size={20} className="text-yellow-500 fill-current" />)}
            </div>
            <p className="text-xl text-slate-700 italic mb-8">
              "The transition was seamless. The implementation team at Obasphere understood our unique challenges in the retail sector and built a solution that actually works."
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                <img src="https://picsum.photos/seed/person2/100/100" alt="Michael Chen" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="font-bold text-slate-900">Michael Chen</div>
                <div className="text-sm text-slate-500">Director of IT, Global Retail Group</div>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* How It Works */}
      <Section className="bg-white">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em] mb-4">The Process</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Three steps to digital excellence.</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 hidden md:block -translate-y-1/2 z-0" />
          {[
            { step: '01', title: 'Analyze', desc: 'We deep-dive into your current processes to identify bottlenecks and opportunities for automation.' },
            { step: '02', title: 'Implement', desc: 'Our experts configure Obasphere to match your unique business requirements and migrate your data.' },
            { step: '03', title: 'Scale', desc: 'Go live with a unified system and watch your enterprise grow with real-time insights and automation.' },
          ].map((item, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-8 shadow-xl border-8 border-white">
                {item.step}
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h4>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-blue-600 py-20">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">Ready to transform your enterprise?</h2>
            <p className="text-xl text-slate-400 mb-12">
              Join hundreds of enterprises that have scaled their operations with Obasphere. Book your personalized demo today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/contact">
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 w-full sm:w-auto">
                  Book a Demo Now
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" size="lg" className="border-slate-700 text-white hover:bg-slate-800 w-full sm:w-auto">
                  View Pricing Plans
                </Button>
              </Link>
            </div>
            <p className="mt-10 text-slate-500 text-sm">No commitment required. Personalized walkthrough with our ERP experts.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
