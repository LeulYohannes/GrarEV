import { Link } from 'react-router-dom';
import { GraduationCap, Users, Award, Lightbulb, Wrench, Battery, BookOpen, ArrowRight } from 'lucide-react';

export default function Training() {
  const partnerships = [
    'TVET Institutions',
    'Addis Ababa University (AAU)',
    'Addis Ababa Institute of Technology (AAIT)',
    'Tegbareid Polytechnic College',
  ];

  const activities = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: 'Technical Workshops',
      description: 'Hands-on training sessions for EV maintenance and repair',
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: 'EV Clinics',
      description: 'Practical diagnostic and troubleshooting workshops',
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: 'Research Initiatives',
      description: 'Advancing EV technology understanding in Ethiopia',
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Certification Programs',
      description: 'Industry-recognized EV technician certifications',
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
            <GraduationCap className="w-5 h-5" />
            Training & Research Center
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            Building Ethiopia's EV Workforce
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Developing the next generation of skilled EV technicians through comprehensive training and research programs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">The Skills Gap Challenge</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Ethiopia's rapid transition to electric vehicles has created an urgent need for qualified EV technicians.
                  As the country embraces clean transportation, the shortage of skilled professionals threatens to slow
                  adoption and service quality.
                </p>
                <p>
                  With over 40 years of automotive experience and more than 120 trained EV technicians, Girar is uniquely
                  positioned to address this critical workforce development need.
                </p>
                <p>
                  Our future EV Technician Academy will bridge the skills gap, creating opportunities for Ethiopian youth
                  while ensuring the country has the technical expertise needed for its electric future.
                </p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Why Local EV Expertise Matters</h3>
              <ul className="space-y-4">
                {[
                  'Reduces dependence on foreign technicians',
                  'Creates high-quality jobs for Ethiopian youth',
                  'Accelerates national EV adoption',
                  'Builds sustainable technical capacity',
                  'Supports national technology development',
                  'Strengthens energy independence',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-2xl p-8 border border-primary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary">120+</div>
                  <div className="text-sm text-muted-foreground">Trained Technicians</div>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-4">Current Team Expertise</h3>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: <Battery className="w-5 h-5" />, skill: 'High-Voltage Safety' },
                  { icon: <Wrench className="w-5 h-5" />, skill: 'Battery Management Systems' },
                  { icon: <Award className="w-5 h-5" />, skill: 'EV Diagnostics' },
                  { icon: <Lightbulb className="w-5 h-5" />, skill: 'Electric Motor Systems' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 bg-card rounded-lg p-4">
                    <div className="text-primary">{item.icon}</div>
                    <span className="font-medium">{item.skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Hands-On Training Philosophy</h3>
              <p className="text-muted-foreground mb-6">
                Our approach combines theoretical knowledge with extensive practical experience, ensuring graduates
                are job-ready from day one.
              </p>
              <div className="space-y-3">
                {[
                  'Real-world vehicle diagnostics',
                  'Live battery system work',
                  'Actual repair scenarios',
                  'Modern diagnostic tools',
                  'Safety-first protocols',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-primary font-bold">{index + 1}</span>
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-3xl p-12 mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Partnership Targets</h2>
            <p className="text-xl text-muted-foreground">
              Collaborating with Ethiopia's leading educational institutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {partnerships.map((partner, index) => (
              <div
                key={index}
                className="bg-secondary/30 border border-border rounded-xl p-8 text-center hover:border-primary/50 transition-all hover:scale-105"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold">{partner}</h3>
              </div>
            ))}
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-xl p-8 text-center">
            <p className="text-lg">
              <span className="font-bold text-primary">Partnership Opportunity:</span>{' '}
              <span className="text-muted-foreground">
                We're actively seeking partnerships with educational institutions to develop comprehensive
                EV technician training programs
              </span>
            </p>
          </div>
        </div>

        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Future Academy Activities</h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive programs to build EV expertise across Ethiopia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  {activity.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{activity.title}</h3>
                <p className="text-muted-foreground text-lg">{activity.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-3xl p-12 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Whether you're an educational institution, potential student, or corporate partner,
            we'd love to hear from you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105"
            >
              Get in Touch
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
