import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Target, 
  Eye, 
  History, 
  Users, 
  Cpu, 
  Handshake,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function About() {
  return (
    <>
      <Section className="bg-white pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 tracking-tight leading-[1.1]">
              The Digital Backbone of <span className="text-blue-600">Future Enterprises.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-10">
              Obasphere was founded on a simple belief: enterprise software shouldn't be a burden. It should be the engine that drives innovation, efficiency, and growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button size="lg">Join Our Mission</Button>
              </Link>
              <Link to="/case-studies">
                <Button variant="outline" size="lg">See Our Impact</Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-slate-100 rounded-[4rem] overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/office/1000/1000" 
                alt="Obasphere Office" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-blue-600 text-white p-10 rounded-[2.5rem] shadow-xl max-w-xs hidden md:block">
              <div className="text-5xl font-bold mb-2">10+</div>
              <div className="text-sm font-bold uppercase tracking-widest opacity-80">Years of Innovation in Enterprise Software</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section className="bg-slate-50">
        <div className="grid md:grid-cols-2 gap-12">
          <Card className="p-12 bg-white border-transparent">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-8">
              <Target size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              To empower every enterprise with unified, intelligent, and scalable digital solutions that transform operational complexity into strategic advantage.
            </p>
          </Card>
          <Card className="p-12 bg-white border-transparent">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-8">
              <Eye size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Vision</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              To be the global standard for business intelligence, where data-driven decision making is seamless, automated, and accessible to every growing organization.
            </p>
          </Card>
        </div>
      </Section>

      {/* Story Section */}
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em] mb-4 text-center">Our Journey</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-12 text-center">Built by enterprise experts, for enterprise leaders.</h3>
          <div className="space-y-12">
            <p className="text-xl text-slate-600 leading-relaxed">
              Obasphere didn't start in a garage; it started in the boardrooms and factory floors of struggling enterprises. Our founders, a team of veteran ERP consultants and software architects, saw first-hand how legacy systems were strangling business growth.
            </p>
            <p className="text-xl text-slate-600 leading-relaxed">
              In 2016, we set out to build something different: a cloud-native ERP that was as powerful as the legacy giants but as intuitive as a modern consumer app. Today, Obasphere powers hundreds of organizations across 30 countries, managing billions in transactions and millions of employee records.
            </p>
          </div>
        </div>
      </Section>

      {/* Innovation Philosophy */}
      <Section className="bg-slate-900 text-white">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-blue-400 uppercase tracking-[0.2em] mb-4">Our Philosophy</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Innovation without compromise.</h3>
          <p className="text-slate-400">We believe in three core pillars that guide every line of code we write.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Unified by Design', desc: 'We never use bolt-on modules. Every feature is built natively into our core engine for perfect data integrity.', icon: Cpu },
            { title: 'Human-Centered', desc: 'Enterprise software should be intuitive. We prioritize user experience to ensure high adoption and productivity.', icon: Users },
            { title: 'Future-Proof', desc: 'Our cloud-native architecture scales automatically and evolves with your business through continuous updates.', icon: History },
          ].map((item, i) => (
            <div key={i} className="bg-slate-800 p-10 rounded-[2.5rem] border border-slate-700">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-8">
                <item.icon size={28} />
              </div>
              <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
              <p className="text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Leadership / Team Placeholder */}
      <Section className="bg-white">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Led by Industry Visionaries</h2>
          <p className="text-slate-600">Our leadership team brings decades of experience from the world's leading technology and consulting firms.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: 'David Obas', role: 'CEO & Founder', img: 'person1' },
            { name: 'Elena Rodriguez', role: 'CTO', img: 'person2' },
            { name: 'Marcus Thorne', role: 'Chief Product Officer', img: 'person3' },
            { name: 'Sarah Chen', role: 'VP of Customer Success', img: 'person4' },
          ].map((person, i) => (
            <div key={i} className="text-center group">
              <div className="aspect-square rounded-[2rem] overflow-hidden mb-6 bg-slate-100 group-hover:shadow-xl transition-all">
                <img 
                  src={`https://picsum.photos/seed/${person.img}/400/400`} 
                  alt={person.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-xl font-bold text-slate-900">{person.name}</h4>
              <p className="text-slate-500 text-sm">{person.role}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Partnership Narrative */}
      <Section className="bg-slate-50">
        <div className="bg-blue-600 rounded-[3rem] p-12 md:p-24 text-white">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">More than a vendor. A partner in your growth.</h2>
              <p className="text-xl text-blue-100 mb-10 leading-relaxed">
                We don't just hand you the keys and walk away. Our partnership model includes continuous consulting, regular performance audits, and a dedicated success team.
              </p>
              <div className="space-y-4">
                {[
                  'Dedicated Strategic Account Manager',
                  'Quarterly Business Reviews (QBRs)',
                  'Customized Digital Transformation Roadmap',
                  '24/7 Priority Enterprise Support'
                ].map((text, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle2 size={20} className="text-blue-200" />
                    <span className="font-medium">{text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-[2rem] p-10 border border-white/20">
              <h4 className="text-2xl font-bold mb-6">Our Technology Stack</h4>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Built on a foundation of security, speed, and reliability. We leverage the latest in cloud-native technologies and AI to ensure your enterprise stays ahead.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {['Cloud-Native', 'AI-Powered', 'SOC2 Compliant', 'API-First', 'Real-time Sync', 'Multi-tenant'].map((tech, i) => (
                  <div key={i} className="bg-white/10 px-4 py-3 rounded-xl text-sm font-bold text-center border border-white/10">
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
