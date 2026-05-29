import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Battery, Zap, Wrench, Settings, TrendingUp, ArrowRight, CheckCircle2 } from 'lucide-react';

function Counter({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,229,160,0.1),transparent_50%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-8">
            Ethiopia's First-Mover EV Service Provider
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Powering Ethiopia's
            <br />
            Electric Future
          </h1>

          <p className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Premium independent EV service, maintenance, and training center.
            Building the next generation of EV technicians.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              to="/contact"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              Book Service Now
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/services"
              className="px-8 py-4 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/80 transition-all flex items-center justify-center gap-2"
            >
              Explore Services
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { number: 40, suffix: '+', label: 'Years Experience' },
              { number: 120, suffix: '+', label: 'Trained Technicians' },
              { number: 40, suffix: '+', label: 'Daily Services' },
              { number: 1979, suffix: '', label: 'Established' },
            ].map((stat, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all">
                <div className="text-4xl font-bold text-primary mb-2">
                  <Counter end={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Comprehensive EV Services</h2>
            <p className="text-xl text-muted-foreground">
              Multi-brand support with cutting-edge diagnostic technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Battery className="w-8 h-8" />,
                title: 'Advanced Diagnostics',
                description: 'Multi-brand diagnostics, battery state of health analysis, and performance evaluation',
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: 'Battery Pack Services',
                description: 'Health inspections, cooling system flushing, module balancing, and BMS diagnostics',
              },
              {
                icon: <Settings className="w-8 h-8" />,
                title: 'Motor & Drivetrain',
                description: 'Motor diagnostics, inverter troubleshooting, and efficiency optimization',
              },
              {
                icon: <Wrench className="w-8 h-8" />,
                title: 'Software Updates',
                description: 'Firmware upgrades, vehicle software updates, and performance optimization',
              },
              {
                icon: <CheckCircle2 className="w-8 h-8" />,
                title: 'General Maintenance',
                description: 'Regenerative brakes, suspension, alignment, tires, body and paint work',
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: 'DC Fast Charging',
                description: 'Two on-site fast chargers providing public charging services',
                badge: 'LIVE',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-background border border-border rounded-xl p-8 hover:border-primary/50 transition-all hover:scale-105"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    {service.icon}
                  </div>
                  {service.badge && (
                    <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-bold animate-pulse">
                      {service.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105"
            >
              View All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Why Choose Girar EV?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Ethiopia's leading independent EV service center with unmatched expertise and technology
              </p>

              <div className="space-y-6">
                {[
                  'First-mover advantage in Ethiopia\'s EV service market',
                  'Independent, brand-agnostic service provider',
                  'Support for BYD, Toyota, Volkswagen, Changan, and more',
                  '120+ certified EV technicians with specialized training',
                  'Advanced diagnostic equipment and tools',
                  'Partnerships with Chinese spare-parts suppliers',
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-1 bg-primary/10 rounded-full mt-1">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-lg">{item}</p>
                  </div>
                ))}
              </div>

              <Link
                to="/industry"
                className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105"
              >
                Learn More
                <ArrowRight size={20} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { title: 'Insurance Partners', items: ['Nyala Insurance', 'Awash Insurance', 'Anbessa Insurance'] },
                { title: 'Supported Brands', items: ['BYD', 'Toyota BZ4X', 'Volkswagen ID', 'Changan E-Star', 'Jetour EVs'] },
              ].map((card, index) => (
                <div key={index} className="col-span-2 bg-card border border-border rounded-xl p-8">
                  <h3 className="text-xl font-bold mb-4">{card.title}</h3>
                  <ul className="space-y-2">
                    {card.items.map((item, i) => (
                      <li key={i} className="text-muted-foreground flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-primary/10 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Service Your EV?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Book your appointment today and experience Ethiopia's premier EV service center
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105"
          >
            Book Service Now
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
