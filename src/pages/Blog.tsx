import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Search, 
  ArrowRight, 
  Calendar, 
  User, 
  BookOpen, 
  Download,
  Mail
} from 'lucide-react';
import { Link } from 'react-router-dom';

const articles = [
  {
    title: 'The Future of ERP: 5 Trends to Watch in 2026',
    category: 'ERP Education',
    date: 'March 15, 2026',
    author: 'David Obas',
    image: 'tech1',
    excerpt: 'From AI-driven automation to decentralized data architectures, explore the trends shaping the next generation of enterprise software.'
  },
  {
    title: 'How SMEs Can Compete with Global Giants Through Automation',
    category: 'Business Efficiency',
    date: 'March 10, 2026',
    author: 'Elena Rodriguez',
    image: 'business1',
    excerpt: 'Automation is the great equalizer. Learn how small and medium enterprises are leveraging ERP to outpace larger competitors.'
  },
  {
    title: 'The Hidden Costs of Legacy ERP Systems',
    category: 'Digital Transformation',
    date: 'March 5, 2026',
    author: 'Marcus Thorne',
    image: 'finance1',
    excerpt: 'Legacy systems are more than just slow; they are expensive. We break down the total cost of ownership for outdated software.'
  },
  {
    title: 'A Guide to Successful ERP Implementation',
    category: 'Automation Trends',
    date: 'February 28, 2026',
    author: 'Sarah Chen',
    image: 'team1',
    excerpt: 'Implementation is the most critical phase of your ERP journey. Follow our step-by-step guide to ensure a seamless transition.'
  }
];

export function Blog() {
  return (
    <>
      <Section className="bg-slate-50 pt-32 pb-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8 tracking-tight">
            Resources & <span className="text-blue-600">Insights.</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Stay ahead of the curve with our expert guides on digital transformation, automation, and enterprise efficiency.
          </p>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {articles.map((article, i) => (
              <Card key={i} className="p-0 overflow-hidden flex flex-col md:flex-row border-transparent bg-slate-50">
                <div className="md:w-1/3 aspect-video md:aspect-auto">
                  <img 
                    src={`https://picsum.photos/seed/${article.image}/800/600`} 
                    alt={article.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 md:w-2/3 flex flex-col">
                  <div className="flex items-center space-x-4 text-sm text-blue-600 font-bold uppercase tracking-widest mb-4">
                    <span>{article.category}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 hover:text-blue-600 transition-colors cursor-pointer">
                    {article.title}
                  </h3>
                  <p className="text-slate-600 mb-6 flex-grow leading-relaxed">{article.excerpt}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center space-x-4 text-sm text-slate-500">
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User size={14} />
                        <span>{article.author}</span>
                      </div>
                    </div>
                    <Link to="#" className="text-blue-600 font-bold flex items-center hover:underline">
                      Read More <ArrowRight size={16} className="ml-2" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
            <div className="flex justify-center pt-8">
              <Button variant="outline" size="lg">Load More Articles</Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-12">
            {/* Search */}
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
              <h4 className="text-xl font-bold text-slate-900 mb-6">Search Resources</h4>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search articles..." 
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              </div>
            </div>

            {/* Lead Magnet */}
            <div className="bg-blue-600 p-10 rounded-[2.5rem] text-white shadow-xl shadow-blue-600/20">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                <Download size={28} />
              </div>
              <h4 className="text-2xl font-bold mb-4">Free ERP Guide</h4>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Download our comprehensive guide on "Selecting the Right ERP for Your Growing Enterprise."
              </p>
              <form className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 placeholder:text-blue-200 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <Button className="w-full bg-white text-blue-600 hover:bg-blue-50">Download Guide</Button>
              </form>
              <p className="mt-4 text-xs text-blue-200 text-center">Join 5,000+ enterprise leaders.</p>
            </div>

            {/* Categories */}
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
              <h4 className="text-xl font-bold text-slate-900 mb-6">Categories</h4>
              <ul className="space-y-4">
                {['Digital Transformation', 'ERP Education', 'Business Efficiency', 'Automation Trends', 'Case Studies'].map((cat, i) => (
                  <li key={i}>
                    <Link to="#" className="flex items-center justify-between text-slate-600 hover:text-blue-600 transition-colors group">
                      <span className="font-medium">{cat}</span>
                      <span className="text-xs bg-slate-200 px-2 py-1 rounded-full group-hover:bg-blue-100 group-hover:text-blue-600">12</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-8">
                <Mail size={28} />
              </div>
              <h4 className="text-2xl font-bold mb-4">Stay Updated</h4>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Get the latest enterprise insights delivered straight to your inbox every week.
              </p>
              <form className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <Button className="w-full">Subscribe Now</Button>
              </form>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-slate-50 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Ready to transform your business?</h2>
          <p className="text-xl text-slate-600 mb-12 leading-relaxed">
            Our experts are ready to help you navigate your digital transformation journey.
          </p>
          <Link to="/contact">
            <Button size="lg">Book a Free Consultation</Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
