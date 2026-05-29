import { Link } from 'react-router-dom';
import {
  Building2,
  Users,
  TrendingUp,
  DollarSign,
  GraduationCap,
  Zap,
  Target,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';

export default function Expansion() {
  const economicBenefits = [
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Youth Employment',
      description: 'Create hundreds of high-quality jobs for Ethiopian youth',
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: 'Technical Workforce Development',
      description: 'Train the next generation of skilled EV technicians',
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: 'Reduced Fuel Imports',
      description: 'Support national energy independence and reduce import costs',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Foreign Currency Savings',
      description: 'Decrease dependence on imported petroleum products',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'EV Adoption Acceleration',
      description: 'Expand service capacity to support growing EV fleet',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Technology Development',
      description: 'Build national EV technology expertise and innovation',
    },
  ];

  const expansionNeeds = [
    'Expanded maintenance workshop facilities',
    'Dedicated training and classroom spaces',
    'Research and development laboratories',
    'Battery testing and diagnostic equipment',
    'Student dormitory and accommodation',
    'Administration and office spaces',
    'Advanced charging infrastructure',
    'Parts warehouse and inventory management',
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
            <Building2 className="w-5 h-5" />
            Land Expansion Request
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            Support Our Expansion
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A formal appeal to Addis Ababa City Administration for land to expand our facilities
          </p>
        </div>

        <div className="bg-destructive/10 border border-destructive/30 rounded-2xl p-8 mb-16">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-8 h-8 text-destructive flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-3">Current Capacity Challenge</h2>
              <div className="space-y-3 text-lg text-muted-foreground">
                <p>
                  <span className="font-bold text-foreground">Our facilities are at maximum capacity.</span>{' '}
                  We currently service more than 40 vehicles per day, but demand significantly exceeds our
                  available workshop space.
                </p>
                <p>
                  Without expansion, we cannot adequately serve Ethiopia's growing EV fleet or fulfill our mission
                  to train the next generation of EV technicians.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-8">Why Expansion Matters</h2>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Girar EV Garage has served Ethiopia for over 40 years, evolving from a traditional garage into the
                country's premier independent EV service center. Our success has created a new challenge: we can no
                longer accommodate the demand for our services.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Expanded facilities will enable us to triple our service capacity, launch Ethiopia's first
                comprehensive EV technician academy, and establish research capabilities to advance national EV
                technology expertise.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                This expansion directly supports Ethiopia's clean energy goals, creates quality employment, and
                positions Addis Ababa as East Africa's EV innovation hub.
              </p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Expansion Requirements</h3>
            <p className="text-muted-foreground mb-6">
              To meet current demand and build for the future, we require land for:
            </p>
            <div className="space-y-3">
              {expansionNeeds.map((need, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{need}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
                <div className="text-4xl font-bold text-primary mb-2">3x</div>
                <p className="text-sm text-muted-foreground">
                  Projected service capacity increase with expanded facilities
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Economic Benefits</h2>
            <p className="text-xl text-muted-foreground">
              Our expansion will deliver significant value to Addis Ababa and Ethiopia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {economicBenefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-3xl p-12 mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Future Impact</h2>
            <p className="text-xl text-muted-foreground">
              Positioning Girar and Addis Ababa as regional EV technology leaders
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Ethiopia's EV Innovation Hub</h3>
              <p className="text-muted-foreground">
                Become the national center for EV technology research, development, and training
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">East Africa's EV Training Center</h3>
              <p className="text-muted-foreground">
                Train technicians from across the region, establishing Addis Ababa as the EV education capital
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">African EV Technology Leader</h3>
              <p className="text-muted-foreground">
                Lead the continent in EV service excellence, training, and innovation
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card border-2 border-primary/30 rounded-3xl p-12">
          <div className="text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Support Our Expansion Request
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Help us build Ethiopia's EV future. Contact Addis Ababa City Administration or reach out to learn how
              you can support this critical expansion.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105"
              >
                Contact Us
                <ArrowRight size={20} />
              </Link>
              <a
                href="tel:+251973731303"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/80 transition-all"
              >
                Call Now: 0973731303
              </a>
            </div>

            <div className="border-t border-border pt-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                <div>
                  <h3 className="font-bold mb-2">Current Facility</h3>
                  <p className="text-sm text-muted-foreground">Gofa & Jacross, Addis Ababa</p>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Daily Capacity</h3>
                  <p className="text-sm text-muted-foreground">40+ vehicles (at maximum)</p>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Team Size</h3>
                  <p className="text-sm text-muted-foreground">120+ trained technicians</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
