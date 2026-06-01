import { Link } from 'react-router-dom';
import { Mail, Linkedin, ArrowRight } from 'lucide-react';

export default function Team() {
  const heroBgImage = {
    src: 'https://images.unsplash.com/photo-1694027655519-016c93b014e6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'BYD electric vehicle silhouette with team focus',
    brands: 'BYD and Volkswagen ID series',
  };

  const team = [
    {
      name: 'Zelalem Bayu',
      role: 'CEO & Co-Founder',
      credentials: [
        'Electrical Engineer',
        'Certified EV Training',
        '12+ years at Ethiopian Airlines',
        'Leading Ethiopia\'s EV Revolution',
      ],
      description:
        'Visionary leader transforming Girar from a traditional garage into Ethiopia\'s premier EV service center. Zelalem combines deep technical expertise with strategic vision to drive the country\'s clean transportation future.',
    },
    {
      name: 'Mr. Amha',
      role: 'Strategic Advisor',
      credentials: [
        'Political Economist',
        'Researcher',
        'ALX Software Engineering Graduate',
        'Futurist & Technology Strategist',
      ],
      description:
        'Strategic thinker bridging policy, economics, and technology. Amha provides critical insights into market positioning, government relations, and long-term strategic planning for regional expansion.',
    },
    {
      name: 'Ato Fisseha',
      role: 'Business Manager',
      credentials: [
        'Operations Management',
        'Customer Relations',
        'Business Development',
        'Strategic Partnerships',
      ],
      description:
        'Driving operational excellence and business growth. Fisseha manages day-to-day operations, customer relationships, and strategic partnerships with insurance providers and suppliers.',
    },
    {
      name: 'Mr. Getachew',
      role: 'Head EV Technician',
      credentials: [
        'Lead Technical Expert',
        'EV Systems Specialist',
        'Team Training & Development',
        '120+ Technicians Leadership',
      ],
      description:
        'Technical leader overseeing our team of 120+ certified EV technicians. Getachew ensures service quality, drives technical innovation, and leads the development of our training programs.',
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">Our Leadership Team</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experienced professionals driving Ethiopia's electric vehicle revolution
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
              Leadership for BYD and Volkswagen ID series service
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-white">Our Leadership Team</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Experienced professionals guiding Ethiopia's electric vehicle transformation with clear, modern strategy.
            </p>
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">Experts in electric vehicle care and leadership</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Our leadership blends technical EV expertise with operations, policy, and customer care for a well-rounded service experience.
              </p>
            </div>
            <div className="space-y-10">
              {team.map((member, index) => (
                <div key={index} className="space-y-4">
                  <div>
                    <div className="text-3xl font-bold">{member.name}</div>
                    <div className="text-lg text-primary font-semibold">{member.role}</div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{member.description}</p>
                  <ul className="grid gap-2 sm:grid-cols-2 text-muted-foreground">
                    {member.credentials.map((credential, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-2.5 h-2.5 bg-primary rounded-full mt-2" />
                        <span>{credential}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-3xl p-12 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">Join Our Team</h2>
              <p className="text-xl text-muted-foreground mb-8">
                We're always looking for talented individuals passionate about electric vehicles and clean
                transportation to join our growing team.
              </p>
              <div className="space-y-4">
                {[
                  'Work with cutting-edge EV technology',
                  'Continuous learning and development',
                  'Competitive compensation',
                  'Career growth opportunities',
                  'Be part of Ethiopia\'s clean energy future',
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary-foreground text-xs font-bold">{index + 1}</span>
                    </div>
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">Current Openings</h3>
              <div className="space-y-4">
                {[
                  { title: 'EV Technician', level: 'Multiple Positions' },
                  { title: 'Diagnostic Specialist', level: 'Senior Level' },
                  { title: 'Training Coordinator', level: 'Mid Level' },
                  { title: 'Customer Service Representative', level: 'Entry Level' },
                ].map((job, index) => (
                  <div key={index} className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold mb-1">{job.title}</h4>
                        <p className="text-sm text-muted-foreground">{job.level}</p>
                      </div>
                      <Link
                        to="/contact"
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-all"
                      >
                        Apply
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-border text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Don't see the right position? Send us your resume anyway!
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
                >
                  <Mail size={18} />
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="p-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Impact</h2>
            <p className="text-xl text-muted-foreground">
              Building Ethiopia's EV ecosystem one technician at a time
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { number: '120+', label: 'Trained Technicians', description: 'Expert team members' },
              { number: '40+', label: 'Daily Services', description: 'Vehicles maintained' },
              { number: '40+', label: 'Years Experience', description: 'Industry expertise' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-xl font-semibold mb-1">{stat.label}</div>
                <div className="text-muted-foreground">{stat.description}</div>
              </div>
            ))}
          </div>

          <div className="text-center pt-8 border-t border-border">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              Learn More About Our Story
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
