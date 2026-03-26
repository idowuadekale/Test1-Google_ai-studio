import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

export function Contact() {
  return (
    <>
      <Section className="bg-slate-50 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 tracking-tight leading-[1.1]">
              Book Your <span className="text-blue-600">ERP Demo.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-12">
              See how Obasphere ERP can transform your enterprise. Our experts will provide a personalized walkthrough based on your specific business challenges.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Fast Response Time</h4>
                  <p className="text-slate-600">We typically respond to demo requests within 2 business hours.</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Expert Consultation</h4>
                  <p className="text-slate-600">No pushy sales. Just a deep dive with our ERP solutions architects.</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Personalized Walkthrough</h4>
                  <p className="text-slate-600">We tailor the demo to your industry, company size, and specific pain points.</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-slate-200">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h5 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Email Us</h5>
                  <div className="flex items-center space-x-2 text-slate-900 font-bold">
                    <Mail size={18} className="text-blue-600" />
                    <span>demo@obasphere.com</span>
                  </div>
                </div>
                <div>
                  <h5 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Call Us</h5>
                  <div className="flex items-center space-x-2 text-slate-900 font-bold">
                    <Phone size={18} className="text-blue-600" />
                    <span>+1 (888) OBA-ERP1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-10 md:p-12 shadow-2xl shadow-blue-600/10 border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Request a Personalized Demo</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Work Email</label>
                    <input 
                      type="email" 
                      placeholder="john@company.com" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Company Name</label>
                    <input 
                      type="text" 
                      placeholder="Enterprise Inc." 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Industry</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-white">
                      <option>Manufacturing</option>
                      <option>Retail</option>
                      <option>Education</option>
                      <option>Healthcare</option>
                      <option>Logistics</option>
                      <option>Professional Services</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Company Size</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-white">
                    <option>1-50 employees</option>
                    <option>51-200 employees</option>
                    <option>201-500 employees</option>
                    <option>501-1000 employees</option>
                    <option>1000+ employees</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Primary Business Challenge</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your current bottlenecks..." 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all resize-none"
                  />
                </div>
                <Button size="lg" className="w-full">
                  Book My Demo Now <ArrowRight className="ml-2" size={20} />
                </Button>
                <p className="text-xs text-slate-500 text-center">
                  By clicking, you agree to our <a href="#" className="underline">Privacy Policy</a>. We promise to keep your data secure and never spam you.
                </p>
              </form>
            </Card>
          </motion.div>
        </div>
      </Section>

      {/* Trust Badges */}
      <Section className="bg-white border-t border-slate-100">
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-30 grayscale">
          <div className="text-xl font-black">SOC2 COMPLIANT</div>
          <div className="text-xl font-black">GDPR READY</div>
          <div className="text-xl font-black">ISO 27001</div>
          <div className="text-xl font-black">HIPAA COMPLIANT</div>
        </div>
      </Section>
    </>
  );
}
