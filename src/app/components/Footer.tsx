import { Link } from 'react-router-dom';
import logo from '@/assets/logo.jpeg';

export default function Footer() {
  return (
    <footer className="bg-background border-t border-primary/10 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Girar EV Garage Logo" className="h-10 w-auto object-contain" />
              <div>
                <p className="font-bold text-xl text-foreground">Girar EV</p>
                <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                  Training & Garage
                </p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-7">
              Ethiopia's premier independent EV service, training and research center with a modern electric vehicle focus.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.tiktok.com/@girarevgarage"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Girar EV TikTok"
                className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                  <path d="M12.5 2v7.7c0 .5.4.9.9.9 2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5-4.5-2-4.5-4.5V9.6a4.5 4.5 0 01-4.5-4.5V3.1h3.6C11 3.1 12 3.6 12.5 4.5 13 5.4 12.5 2 12.5 2z" />
                </svg>
                <span className="text-sm text-muted-foreground">@girarevgarage</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold uppercase tracking-[0.15em] text-sm mb-4 text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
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

          <div>
            <h3 className="font-semibold uppercase tracking-[0.15em] text-sm mb-4 text-foreground">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground leading-7">
              <li>Gofa</li>
              <li>Jacross</li>
              <li>Torhayloch</li>
              <li>Addis Ababa, Ethiopia</li>
              <li className="pt-2">
                <a href="tel:+251973731303" className="hover:text-primary transition-colors">
                  0973731303
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold uppercase tracking-[0.15em] text-sm mb-4 text-foreground">
              Services
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground leading-7">
              <li>Advanced Diagnostics</li>
              <li>Battery Pack Services</li>
              <li>Motor & Drivetrain</li>
              <li>Software Updates</li>
              <li>DC Fast Charging</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/70 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Girar EV Garage, Training and Research Center (PLC). All rights reserved.</p>
          <p className="mt-2">Since 1979 – Currently Leading EV Maintenance and Training Center</p>
        </div>
      </div>
    </footer>
  );
}
