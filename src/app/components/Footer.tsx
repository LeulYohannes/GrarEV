import { Link } from 'react-router-dom';
import { Facebook, Linkedin, Youtube, MessageCircle } from 'lucide-react';
import logo from '@/assets/logo.jpeg';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img
                src={logo}
                alt="Girar EV Garage Logo"
                className="h-10 w-auto object-contain"
              />
              <span className="font-bold text-xl text-foreground">Girar EV</span>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              Ethiopia's Premier Independent EV Service & Maintenance Center
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Youtube size={20} />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/training" className="text-muted-foreground hover:text-primary transition-colors">
                  Training & Research
                </Link>
              </li>
              <li>
                <Link to="/team" className="text-muted-foreground hover:text-primary transition-colors">
                  Our Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Gofa & Jacross</li>
              <li>Addis Ababa, Ethiopia</li>
              <li className="pt-2">
                <a href="tel:+251973731303" className="hover:text-primary transition-colors">
                  0973731303
                </a>
              </li>
              <li>
                <a href="tel:+251973073307" className="hover:text-primary transition-colors">
                  0973073307
                </a>
              </li>
              <li>
                <a href="tel:+251973731326" className="hover:text-primary transition-colors">
                  0973731326
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Advanced Diagnostics</li>
              <li>Battery Pack Services</li>
              <li>Motor & Drivetrain</li>
              <li>Software Updates</li>
              <li>DC Fast Charging</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Girar EV Garage, Training and Research Center (PLC). All rights reserved.</p>
          <p className="mt-2">Founded 1979 - Leading EV Innovation Since Day One</p>
        </div>
      </div>
    </footer>
  );
}