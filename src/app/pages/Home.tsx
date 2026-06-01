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
  const heroBgImage = {
    src: 'https://images.unsplash.com/photo-1694027655519-016c93b014e6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'BYD electric vehicle',
    brands: 'BYD and Volkswagen ID series',
  };

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBgImage.src})` }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,229,160,0.1),transparent_50%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-8">
            Ethiopia's First EV Maintainance and Training Center
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Powering Ethiopia's
            <br />
            EV Future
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto text-white/90">
            {[
              { number: 40, suffix: '+', label: 'Years Experience' },
              { number: 120, suffix: '+', label: 'EV Technicians' },
              { number: 40, suffix: '+', label: 'Daily Services' },
              { number: 1979, suffix: '', label: 'Established' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-white mb-2">
                  <Counter end={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1571872579986-c175acbbcc5a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dm9sa3N3YWdlbiUyMElEfGVufDB8fDB8fHww)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background to-transparent" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold mb-4">
              Serving all Electric Vehicles
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Premium electric vehicle service and support
            </h2>
            
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-lg text-muted-foreground">
            
          
            <ul className="space-y-4">
              <li> We focus on EV expertise, precision diagnostics, battery health, and software support.</li>
              <li>Brand-aware EV maintenance for modern BYD and Volkswagen ID vehicles</li>
              <li>Soft visual background imagery that supports the service story</li>
              <li>Efficient, elegant presentation with clean typography and spacing</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Comprehensive EV Services</h2>
            <p className="text-xl text-muted-foreground">
              We support BYD and Volkswagen ID models with service tailored for electric vehicle systems.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 text-lg text-muted-foreground">
            <div>
              <h3 className="text-2xl font-semibold mb-4">What we do</h3>
              <ul className="space-y-4 list-disc list-inside">
                <li>Battery diagnostics, cooling system maintenance, and BMS support</li>
                <li>Motor and inverter checks for efficient EV operation</li>
                <li>Software updates, charging system calibration, and safety inspections</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Why it matters</h3>
              <ul className="space-y-4 list-disc list-inside">
                <li>Protects lifetime performance for BYD and Volkswagen ID vehicles</li>
                <li>Maintains efficiency and reduces range loss</li>
                <li>Ensures a premium service experience with no visual clutter</li>
              </ul>
            </div>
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
                {
                  title: 'Insurance Partners',
                  subtitle: 'All insurance companies including',
                  items: ['Nyala Insurance', 'Awash Insurance', 'Anbessa Insurance'],
                },
                {
                  title: 'Supported Brands',
                  subtitle: 'All major EV brands including',
                  items: ['BYD', 'Toyota BZ4X', 'Volkswagen ID series', 'Changan E-Star', 'Jetour EVs and many more '],
                },
              ].map((card, index) => (
                <div key={index} className="col-span-2 p-0">
                  <h3 className="text-xl font-bold mb-1">{card.title}</h3>
                  <p className="text-sm font-bold text-white mb-4">{card.subtitle}</p>
                  <ul className="space-y-2 text-muted-foreground">
                    {card.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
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
