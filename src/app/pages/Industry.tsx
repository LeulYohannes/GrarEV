import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Shield,
  Award,
  Zap,
  DollarSign,
  Users,
  Battery,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export default function Industry() {
  const brands = [
    'BYD',
    'Toyota BZ4X',
    'Volkswagen ID Series',
    'Changan E-Star',
    'Jetour EVs',
    'Additional Brands',
  ];

  const insurancePartners = ['Nyala Insurance', 'Awash Insurance', 'Anbessa Insurance'];

  const tailwinds = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: '2024 Gasoline Vehicle Import Ban',
      description: 'Ethiopia banned gasoline vehicle imports, accelerating EV adoption nationwide',
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: 'EV Tax Incentives',
      description: 'Government tax breaks making EVs more affordable for Ethiopian consumers',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Government EV Adoption',
      description: 'Public sector directives driving demand for EV service infrastructure',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Low-Cost Electricity',
      description: 'Ethiopia\'s renewable energy advantage makes EV charging highly affordable',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Rising Fuel Prices',
      description: 'Increasing gasoline costs making EVs economically attractive',
    },
    {
      icon: <Battery className="w-6 h-6" />,
      title: 'Growing EV Inventory',
      description: 'Expanding vehicle options as more manufacturers enter the market',
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            Industry & Partnerships
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Leading Ethiopia's EV revolution through strategic partnerships and market leadership
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          <div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">First-Mover Advantage</h3>
            <p className="text-muted-foreground">
              Ethiopia's original EV service specialist with unmatched experience and market knowledge since the
              beginning of the country's electric vehicle transition.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Independent Service Provider</h3>
            <p className="text-muted-foreground">
              Not tied to any single manufacturer, we provide unbiased service recommendations and competitive
              pricing for all EV brands.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Brand Agnostic</h3>
            <p className="text-muted-foreground">
              Expert service for all major EV brands, giving customers confidence regardless of their vehicle
              choice.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-3xl p-12 mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Supported Brands</h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive service for all major EV manufacturers in Ethiopia
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/50 transition-all hover:scale-105"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Battery className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-sm">{brand}</h3>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6">
              Don't see your brand? We likely support it. Contact us for specific model information.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105"
            >
              Ask About Your Vehicle
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>

        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Industry Tailwinds</h2>
            <p className="text-xl text-muted-foreground">
              Ethiopia's policy environment strongly favors EV adoption
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tailwinds.map((tailwind, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  {tailwind.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{tailwind.title}</h3>
                <p className="text-muted-foreground">{tailwind.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div className="bg-card border border-border rounded-2xl p-8">
            <h2 className="text-3xl font-bold mb-6">Strategic Partnerships</h2>
            <p className="text-muted-foreground mb-8">
              We've built strong relationships across the EV ecosystem to provide comprehensive service and support.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-3">Insurance Partners</h3>
                <div className="space-y-3">
                  {insurancePartners.map((partner, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-secondary/30 rounded-lg p-4"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="font-medium">{partner}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <h3 className="font-bold text-lg mb-3">Supply Chain Partners</h3>
                <div className="space-y-3">
                  {['Chinese Spare-Parts Suppliers', 'EV Importers', 'Technology Providers'].map(
                    (partner, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 bg-secondary/30 rounded-lg p-4"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="font-medium">{partner}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-2xl p-8 border border-primary/20">
            <h2 className="text-3xl font-bold mb-6">Market Opportunity</h2>
            <p className="text-muted-foreground mb-8">
              Ethiopia's EV market is experiencing explosive growth, creating unprecedented opportunities.
            </p>

            <div className="space-y-6">
              {[
                {
                  title: 'Growing Vehicle Fleet',
                  description: 'Thousands of new EVs entering Ethiopia annually',
                },
                {
                  title: 'Service Gap',
                  description: 'Current demand far exceeds available service capacity',
                },
                {
                  title: 'Regional Expansion',
                  description: 'East African markets following Ethiopia\'s EV adoption path',
                },
                {
                  title: 'Training Demand',
                  description: 'Urgent need for qualified EV technicians across the region',
                },
              ].map((opportunity, index) => (
                <div key={index} className="bg-card rounded-xl p-6">
                  <h3 className="font-bold mb-2">{opportunity.title}</h3>
                  <p className="text-sm text-muted-foreground">{opportunity.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <Link
                to="/expansion"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
              >
                Support Our Expansion
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Partner With Us
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Whether you're an insurance provider, parts supplier, or educational institution,
            we're always looking for strategic partnerships
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105"
          >
            Explore Partnership Opportunities
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
