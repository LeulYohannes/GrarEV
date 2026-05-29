import { Link } from 'react-router-dom';
import { Target, Eye, Rocket, TrendingUp, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">About Girar EV</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From a family business established in 1979 to Ethiopia's premier EV service center
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold">Our Story</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded in 1979 as a family automotive business, Girar has been serving Ethiopia for over four decades.
              What began as a traditional garage has evolved into the country's leading independent electric vehicle
              service and maintenance center.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Under the visionary leadership of CEO Zelalem Bayu, an Electrical Engineer with certified EV training
              and over 12 years of experience at Ethiopian Airlines, we've transformed our operations to meet the
              demands of Ethiopia's electric vehicle revolution.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Today, we service more than 40 vehicles daily with a team of 120+ trained EV technicians, making us
              the most trusted name in EV service across Ethiopia.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
            <h3 className="text-2xl font-bold">Leadership</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-primary pl-6">
                <h4 className="font-bold text-xl mb-1">Zelalem Bayu</h4>
                <p className="text-primary mb-2">CEO & Co-Founder</p>
                <ul className="text-muted-foreground space-y-1 text-sm">
                  <li>• Electrical Engineer</li>
                  <li>• Certified EV Training</li>
                  <li>• 12+ years at Ethiopian Airlines</li>
                  <li>• Leading Ethiopia's EV revolution</li>
                </ul>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 mt-8">
              <p className="text-sm text-muted-foreground mb-4">Current Capacity</p>
              <div className="text-4xl font-bold text-primary mb-2">40+ Vehicles</div>
              <p className="text-muted-foreground">Serviced daily at our facilities</p>
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-sm text-destructive">
                  Demand significantly exceeds our current workshop space
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-card border border-border rounded-2xl p-8">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              Provide sustainable, affordable, and high-quality EV maintenance, repair, charging, and technology
              services while accelerating clean transportation across Ethiopia and East Africa.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <Eye className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To become the leading and most respected EV maintenance, repair, and technology solutions provider
              in East Africa while helping create the next generation of skilled EV technicians.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-3xl p-12 mb-24">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full text-primary font-semibold mb-6">
              <Rocket className="w-5 h-5" />
              Future Plans
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Roadmap</h2>
            <p className="text-xl text-muted-foreground">
              Building the future of EV technology in East Africa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'East African Expansion',
                description: 'Beginning with Kenya market entry',
                icon: <TrendingUp className="w-6 h-6" />,
              },
              {
                title: 'EV Technician Academy',
                description: 'Training the next generation of experts',
                icon: <Target className="w-6 h-6" />,
              },
              {
                title: 'Battery Recycling Plant',
                description: 'Sustainable battery lifecycle management',
                icon: <Rocket className="w-6 h-6" />,
              },
              {
                title: 'EV Assembly Facility',
                description: 'Partnership with Chinese manufacturers',
                icon: <Eye className="w-6 h-6" />,
              },
            ].map((plan, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:scale-105"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                  {plan.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{plan.title}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Join Us in Building Ethiopia's Electric Future
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether you need service, want to join our team, or support our expansion plans
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105"
            >
              Book Service
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/expansion"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/80 transition-all"
            >
              Support Our Expansion
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
