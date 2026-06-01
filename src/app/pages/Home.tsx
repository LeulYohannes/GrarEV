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

  const brandCards = [
    {
      name: 'Tesla',
      tagline: 'Model 3 · Model S · Model X · Model Y · Cybertruck',
      accent: '#e82127',
      image: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dGVzbGElMjBtb2RlbCUyMDN8ZW58MHx8MHx8fDA%3D',
      description: 'Certified Tesla care for aluminum body repairs, battery conditioning, and over-the-air diagnostics.',
    },
    {
      name: 'BYD',
      tagline: 'Atto 3 · Han · Tang · Seal · Dolphin',
      accent: '#26a165',
      image: 'https://images.unsplash.com/photo-1727098353953-929512ce7b90?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEJZRHxlbnwwfHwwfHx8MA%3D%3D',
      description: 'Blade battery specialists delivering precision EV service, charging calibration, and thermal system checks.',
    },
    {
      name: 'Volkswagen ID',
      tagline: 'ID.4 · ID.6 · ID.7',
      accent: '#1f5f8b',
      image: 'https://images.unsplash.com/photo-1657296402147-0a9295f8abd9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHZvbGtzd2FnZW4lMjBJRHxlbnwwfHwwfHx8MA%3D%3D4.0.3',
      description: 'Volkswagen MEB platform expertise for range optimization, software refresh, and chassis alignment.',
    },
  ];

  const galleryItems = [
    {
      src: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3',
      label: 'EV inspection bay',
    },
    {
      src: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3',
      label: 'Battery diagnostics overview',
    },
    {
      src: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3',
      label: 'Premium EV service floor',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBgImage.src})` }}
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-black/0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,45,45,0.18),transparent_20%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-4">
            Ethiopia's First EV Maintenance and Training Center
          </div>

          <h2 className="text-2xl sm:text-3xl font-semibold mb-2 text-primary">Want to maintain and service your EV?</h2>
          <h3 className="text-3xl sm:text-4xl font-bold mb-6 text-white">Girar EV Maintenance and Training Center</h3>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent">
            Powering Ethiopia's
            <br />
            EV Future
          </h1>

          <p className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto tracking-tight">
            Premium independent EV service, maintenance, and training center.
            Building the next generation of EV technicians.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary via-[#ff5a5a] to-[#e02d2d] px-8 py-4 text-primary-foreground font-semibold shadow-[0_24px_80px_rgba(255,45,45,0.22)] transition-all hover:scale-[1.02]"
            >
              Book Service Now
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary/90 px-8 py-4 text-foreground font-semibold hover:bg-secondary transition-all"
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
              
            </ul>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-red-500 uppercase tracking-widest text-xs mb-3">Featured Brands</p>
            <h2 className="text-4xl sm:text-5xl font-bold">Global EV brands we tune and maintain</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
              A  visual showcase of the electric vehicles we service, inspired by Premium EV's gallery approach.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {brandCards.map((brand) => (
              <div key={brand.name} className="group overflow-hidden rounded-3xl border border-border bg-card shadow-lg transition-all hover:-translate-y-1">
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent px-6 py-4"
                    style={{ backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.74), transparent)` }}
                  >
                    <p className="text-sm uppercase tracking-[0.3em] text-white/75">{brand.name}</p>
                    <p className="mt-2 text-lg font-semibold text-white">{brand.tagline.split(' · ')[0]}</p>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="text-xl font-semibold text-white">{brand.name}</div>
                  <p className="text-sm text-muted-foreground">{brand.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {brand.tagline.split(' · ').map((model) => (
                      <span
                        key={model}
                        className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-white/80"
                        style={{ borderColor: `${brand.accent}40` }}
                      >
                        <CheckCircle2 className="w-3 h-3 text-[color:var(--primary)]" />
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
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
