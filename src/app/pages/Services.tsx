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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all hover:scale-105"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-4 bg-primary/10 text-primary rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  {service.icon}
                </div>
                {service.badge && (
                  <span className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-xs font-bold animate-pulse">
                    {service.badge}
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <ul className="space-y-3">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {futureServices.map((service, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg">
                    {service.icon}
                  </div>
                  <span className="px-3 py-1 bg-secondary text-foreground rounded-full text-xs font-semibold">
                    {service.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-12">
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
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
                <ul className="space-y-4">
                  {[
                    'Independent, brand-agnostic service',
                    '120+ certified EV technicians',
                    'Advanced diagnostic equipment',
                    'Competitive pricing',
                    'Fast turnaround times',
                    'Quality guaranteed',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-primary-foreground text-sm font-bold">{index + 1}</span>
                      </div>
                      <span className="text-lg">{item}</span>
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
