import { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicleModel: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9+\s-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.vehicleModel.trim()) {
      newErrors.vehicleModel = 'Vehicle model is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', phone: '', vehicleModel: '' });
        setIsSubmitted(false);
      }, 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Location',
      details: ['Gofa', 'Jacross', 'Torhayloch', 'Addis Ababa, Ethiopia'],
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone Numbers',
      details: ['0973731303', '0973073307', '0973731326'],
      links: ['tel:+251973731303', 'tel:+251973073307', 'tel:+251973731326'],
    },
  ];

  const socialMedia = [
    {
      name: 'TikTok',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden="true">
          <path d="M12.5 2v7.7c0 .5.4.9.9.9 2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5-4.5-2-4.5-4.5V9.6a4.5 4.5 0 01-4.5-4.5V3.1h3.6C11 3.1 12 3.6 12.5 4.5 13 5.4 12.5 2 12.5 2z" />
        </svg>
      ),
      url: 'https://www.tiktok.com/@girarevgarage',
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">Get in Touch</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Book your EV service or reach out with any questions. We're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div>
            <div className="bg-card border border-border rounded-2xl p-8 mb-8">
              <h2 className="text-3xl font-bold mb-6">Book Your Service</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and we'll contact you to schedule your appointment.
              </p>

              {isSubmitted ? (
                <div className="bg-primary/10 border border-primary/30 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                  <p className="text-muted-foreground">
                    We've received your request. Our team will contact you shortly to confirm your appointment.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-input border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                        errors.name
                          ? 'border-destructive focus:ring-destructive'
                          : 'border-border focus:ring-primary'
                      }`}
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <p className="mt-2 text-sm text-destructive">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-input border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                        errors.phone
                          ? 'border-destructive focus:ring-destructive'
                          : 'border-border focus:ring-primary'
                      }`}
                      placeholder="Enter your phone number"
                    />
                    {errors.phone && (
                      <p className="mt-2 text-sm text-destructive">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="vehicleModel" className="block mb-2">
                      Vehicle Model
                    </label>
                    <input
                      type="text"
                      id="vehicleModel"
                      name="vehicleModel"
                      value={formData.vehicleModel}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-input border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                        errors.vehicleModel
                          ? 'border-destructive focus:ring-destructive'
                          : 'border-border focus:ring-primary'
                      }`}
                      placeholder="e.g., BYD Atto 3, Toyota BZ4X"
                    />
                    {errors.vehicleModel && (
                      <p className="mt-2 text-sm text-destructive">{errors.vehicleModel}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:scale-105"
                  >
                    Submit Request
                  </button>
                </form>
              )}
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4">Operating Hours</h3>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-semibold">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-semibold">8:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-semibold">Closed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-card border border-border rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div key={index}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        {info.icon}
                      </div>
                      <h3 className="text-xl font-bold">{info.title}</h3>
                    </div>
                    <div className="ml-15 space-y-2">
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-muted-foreground">
                          {info.links ? (
                            <a
                              href={info.links[i]}
                              className="hover:text-primary transition-colors"
                            >
                              {detail}
                            </a>
                          ) : (
                            detail
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8">
              <h2 className="text-2xl font-bold mb-6">Follow Us</h2>
              <p className="text-muted-foreground mb-6">
                Stay updated with our latest news, EV tips, and service offerings
              </p>
              <div className="grid grid-cols-2 gap-4">
                {socialMedia.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-secondary/30 hover:bg-primary/10 border border-border hover:border-primary/50 rounded-lg p-4 transition-all group"
                  >
                    <div className="text-muted-foreground group-hover:text-primary transition-colors">
                      {social.icon}
                    </div>
                    <span className="font-medium group-hover:text-primary transition-colors">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-2xl p-8 border border-primary/20">
              <h3 className="text-2xl font-bold mb-4">Emergency Service?</h3>
              <p className="text-muted-foreground mb-6">
                For urgent EV service needs, call us directly and we'll do our best to accommodate you.
              </p>
              <a
                href="tel:+251973731303"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
              >
                <Phone className="w-5 h-5" />
                Call Now: 0973731303
              </a>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Visit Our Facility
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Located at Gofa, Jacross, and Torhayloch in Addis Ababa. Come see Ethiopia's premier EV service center in action.
          </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-secondary rounded-lg">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-semibold">Gofa, Jacross & Torhayloch, Addis Ababa, Ethiopia</span>
            </div>
        </div>
      </div>
    </div>
  );
}
