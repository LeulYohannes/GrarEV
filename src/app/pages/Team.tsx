import { Link } from 'react-router-dom';
import { Mail, Linkedin, ArrowRight } from 'lucide-react';

export default function Team() {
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {member.name}
                  </h2>
                  <p className="text-lg text-primary font-semibold">{member.role}</p>
                </div>
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-all">
                  <span className="text-3xl font-bold text-primary group-hover:text-primary-foreground transition-colors">
                    {member.name.charAt(0)}
                  </span>
                </div>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">{member.description}</p>

              <div className="border-t border-border pt-6">
                <h3 className="font-semibold mb-3">Key Credentials</h3>
                <ul className="space-y-2">
                  {member.credentials.map((credential, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span>{credential}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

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

            <div className="bg-card border border-border rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Current Openings</h3>
              <div className="space-y-4">
                {[
                  { title: 'EV Technician', level: 'Multiple Positions' },
                  { title: 'Diagnostic Specialist', level: 'Senior Level' },
                  { title: 'Training Coordinator', level: 'Mid Level' },
                  { title: 'Customer Service Representative', level: 'Entry Level' },
                ].map((job, index) => (
                  <div
                    key={index}
                    className="bg-secondary/30 border border-border rounded-lg p-4 hover:border-primary/50 transition-all"
                  >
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

        <div className="bg-card border border-border rounded-2xl p-12">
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
