import { Link } from 'react-router-dom';
import {
  Battery,
  Zap,
  Settings,
  Wrench,
  Activity,
  Radio,
  Rocket,
  Recycle,
  GraduationCap,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

export default function Services() {
  const heroBgImage = {
    src: 'https://images.unsplash.com/photo-1571872579986-c175acbbcc5a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dm9sa3N3YWdlbiUyMElEfGVufDB8fDB8fHww',
    alt: 'Volkswagen ID series electric vehicle',
    brands: 'BYD and Volkswagen ID series',
  };

  const services = [
    {
      icon: <Activity className="w-10 h-10" />,
      title: 'Advanced Diagnostics',
      features: [
        'Multi-brand diagnostic support',
        'Battery State of Health (SoH) analysis',
        'Comprehensive fault code identification',
        'Vehicle performance evaluation',
      ],
    },
    {
      icon: <Battery className="w-10 h-10" />,
      title: 'Battery Pack Services',
      features: [
        'Complete battery health inspections',
        'Cooling system flushing and maintenance',
        'Module balancing and optimization',
        'Battery Management System (BMS) diagnostics',
      ],
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: 'Electric Motor & Drivetrain Services',
      features: [
        'Comprehensive motor diagnostics',
        'Inverter troubleshooting and repair',
        'Gearbox maintenance and service',
        'Drivetrain efficiency optimization',
      ],
    },
    {
      icon: <Settings className="w-10 h-10" />,
      title: 'Software & Firmware Updates',
      features: [
        'Latest firmware upgrades',
        'Vehicle software updates',
        'System calibration services',
        'Performance optimization tuning',
      ],
    },
    {
      icon: <Wrench className="w-10 h-10" />,
      title: 'General EV Maintenance',
      features: [
        'Regenerative brake system service',
        'Suspension inspection and maintenance',
        'Wheel alignment and balancing',
        'Tire service and replacement',
        'Body and paint work',
      ],
    },
    {
      icon: <Radio className="w-10 h-10" />,
      title: 'DC Fast Charging',
      badge: 'LIVE',
      features: [
        'Public charging services available',
        'Two high-speed on-site chargers',
        'Revenue-generating charging infrastructure',
        'Convenient location access',
      ],
    },
  ];

  const futureServices = [
    {
      icon: <Recycle className="w-8 h-8" />,
      title: 'Battery Recycling Facility',
      description: 'Sustainable end-of-life battery management and recycling',
      status: 'Planned',
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'EV Assembly Plant',
      description: 'Partnership with Chinese manufacturers for local assembly',
      status: 'In Development',
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: 'Certified EV Technician Academy',
      description: 'Comprehensive training programs for the next generation',
      status: 'Coming Soon',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'East African Expansion',
      description: 'Regional service centers starting with Kenya',
      status: 'Planning Phase',
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive EV maintenance and repair services for all major brands
          </p>
        </div>

        <section className="relative py-24 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBgImage.src})` }}
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold mb-6">
              Supporting BYD and Volkswagen ID series
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-white">Our Services</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Comprehensive EV maintenance and repair for modern electric vehicle brands with a streamlined page design.
            </p>
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">Service clarity without extra cards</h2>
              <p className="text-xl text-muted-foreground">
                Our service offerings are presented as straightforward, easy-to-scan categories.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 text-lg text-muted-foreground">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Core EV support</h3>
                <ul className="space-y-4 list-disc list-inside">
                  <li>Battery diagnostics and BMS health checks</li>
                  <li>Motor and inverter inspection</li>
                  <li>Charging system evaluation and calibration</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">Trusted for modern brands</h3>
                <ul className="space-y-4 list-disc list-inside">
                  <li>BYD high-voltage service readiness</li>
                  <li>Volkswagen ID series diagnostics and tuning</li>
                  <li>Cross-brand EV technology expertise</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 text-lg text-muted-foreground">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Why this works</h3>
                <p>
                  Clean page structure means visitors see the brand promise first, with supporting detail following without visual clutter.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">More than a photo</h3>
                <p>
                  The car image is part of the page background, not a separate card, creating a polished, immersive experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 text-lg text-muted-foreground">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Advanced Diagnostics</h3>
                <p>Multi-brand diagnostic support, battery state of health analysis, and performance evaluation.</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">Battery Pack Services</h3>
                <p>Health inspections, cooling system maintenance, module balancing, and BMS diagnostics.</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">Electric Motor & Drivetrain</h3>
                <p>Motor diagnostics, inverter troubleshooting, and efficiency optimization.</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">Software & Firmware Updates</h3>
                <p>Firmware upgrades, vehicle software updates, system calibration, and performance tuning.</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">General EV Maintenance</h3>
                <p>Regenerative brake service, suspension checks, alignment, tire care, and body maintenance.</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">DC Fast Charging</h3>
                <p>Public charging services with two high-speed on-site chargers and convenient access.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-3xl p-12 mb-24">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full text-primary font-semibold mb-6">
              <Rocket className="w-5 h-5" />
              Coming Soon
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Future Services Roadmap</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Expanding our capabilities to serve Ethiopia and East Africa better
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-lg text-muted-foreground">
            {futureServices.map((service, index) => (
              <div key={index}>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="mb-2">{service.description}</p>
                <p className="text-sm text-muted-foreground">{service.status}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Multi-Brand Support
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We provide expert service for all major EV brands available in Ethiopia
              </p>
              <div className="grid grid-cols-2 gap-4">
                {['BYD', 'Toyota BZ4X', 'Volkswagen ID Series', 'Changan E-Star', 'Jetour EVs', 'And More'].map(
                  (brand, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-secondary/50 rounded-lg p-4"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="font-medium">{brand}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
                <ul className="space-y-4 text-lg text-muted-foreground">
                  {[
                    'Independent, brand-agnostic service',
                    '120+ certified EV technicians',
                    'Advanced diagnostic equipment',
                    'Competitive pricing',
                    'Fast turnaround times',
                    'Quality guaranteed',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2.5 h-2.5 bg-primary rounded-full mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center mt-12 pt-12 border-t border-border">
            <h3 className="text-2xl font-bold mb-4">Ready to Book Your Service?</h3>
            <p className="text-muted-foreground mb-8">
              Get your EV serviced by Ethiopia's most trusted technicians
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105"
            >
              Book Service Now
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
