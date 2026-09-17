import React, { useState, useEffect, useRef } from 'react';

// Project interfaces
interface Project {
  name: string;
  type: string;
  desc: string;
  result: string;
  gradient: string;
  icon: string;
  liveUrl: string;
}

interface Service {
  icon: string;
  title: string;
  desc: string;
  features: string[];
  colorClass: string;
}

export default function App() {
  // Mobile navigation state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Pricing currency state ('KES' or 'USD')
  const [currency, setCurrency] = useState<'KES' | 'USD'>('KES');
  
  // Active navigation link tracking on scroll
  const [activeSection, setActiveSection] = useState('hero');
  
  // Navbar solid state on scroll
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Interactive Custom Quote Builder States
  const [selectedIndustry, setSelectedIndustry] = useState<string>('Restaurant');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'WhatsApp Ordering',
    'Mobile Responsive'
  ]);
  const [customClientName, setCustomClientName] = useState<string>('');

  // Regional Contact Information (Kenya & Somalia offices)
  const CONTACTS = [
    { id: 'nairobi', label: 'Nairobi HQ', number: '254114347008', display: '+254 114 347 008', region: 'Kenya' },
    { id: 'garowe', label: 'Garowe Office', number: '252904370000', display: '+252 90 437 0000', region: 'Somalia' },
    { id: 'mogadishu', label: 'Mogadishu Office', number: '252907724972', display: '+252 90 772 4972', region: 'Somalia' }
  ];

  const [activeContactIndex, setActiveContactIndex] = useState(0);
  // Fall back to the primary office if the index ever goes out of range so an
  // invalid selection can never crash the whole page during render.
  const activeContact = CONTACTS[activeContactIndex] ?? CONTACTS[0];
  const WHATSAPP_NUMBER = activeContact.number;

  // Validate a contact index before storing it. Parsing a <select> value can
  // yield NaN or an out-of-range number; silently accepting it would break the
  // WhatsApp links and crash the render, so clamp back to the primary office.
  const selectContact = (rawValue: string) => {
    const idx = Number.parseInt(rawValue, 10);
    const safeIdx = Number.isInteger(idx) && idx >= 0 && idx < CONTACTS.length ? idx : 0;
    setActiveContactIndex(safeIdx);
    setCurrency(safeIdx === 0 ? 'KES' : 'USD');
  };

  // Services list
  const services: Service[] = [
    {
      icon: 'fa-utensils',
      title: 'Restaurant & Café Websites',
      desc: 'High-speed digital menus and fast direct-to-WhatsApp ordering systems. Optimized to drive hungry local customers right to your kitchen.',
      features: ['Digital Menu Showcase', 'Direct WhatsApp Ordering', 'Google Maps Location pin', 'Mobile-Optimized Layout'],
      colorClass: 'from-orange-500/10 to-transparent'
    },
    {
      icon: 'fa-hotel',
      title: 'Hotel & Hospitality Websites',
      desc: 'Immersive visual showcases, instant booking inquiries, and nearby attraction maps tailored for tourists and business travelers alike.',
      features: ['High-Res Room Showcase', 'Booking Inquiry System', 'Local Attraction Map', 'Review/Testimonial Slider'],
      colorClass: 'from-teal-500/10 to-transparent'
    },
    {
      icon: 'fa-building',
      title: 'Real Estate Websites',
      desc: 'High-performance property grids with filtering options and simple, instantaneous WhatsApp inquiry buttons for eager property buyers.',
      features: ['Interactive Property Grids', 'Advanced Layout Filters', 'WhatsApp Agent Hotlink', 'Virtual Video Tour Embeds'],
      colorClass: 'from-blue-500/10 to-transparent'
    }
  ];

  // Placeholder Projects with modern styling
  const projects: Project[] = [
    {
      name: 'DICE Sandwich',
      type: 'Restaurant / Cafe',
      desc: 'Ultra-fast visual menu card & instant local reservation hub.',
      result: 'Boosted weekend lunch sales by 42% via instant WhatsApp checkout.',
      gradient: 'linear-gradient(135deg, #FF6B35 0%, #111 100%)',
      icon: 'fa-hamburger',
      liveUrl: '#work'
    },
    {
      name: 'One Seven Hotel',
      type: 'Hospitality',
      desc: 'Elegant rooms list and booking inquiry portal based in Mogadishu.',
      result: 'Tripled monthly room inquiry conversions in Garowe & Garbaharey.',
      gradient: 'linear-gradient(135deg, #17C3B2 0%, #111 100%)',
      icon: 'fa-bed',
      liveUrl: '#work'
    },
    {
      name: 'Pappa Roti',
      type: 'Bakery & Eatery',
      desc: 'Beautiful branch finder and localized WhatsApp express dispatcher.',
      result: 'Turnaround delivery inquiries went from 3 hours to under 2 minutes.',
      gradient: 'linear-gradient(135deg, #A855F7 0%, #111 100%)',
      icon: 'fa-bread-slice',
      liveUrl: '#work'
    },
    {
      name: 'Real Ranch Properties',
      type: 'Real Estate',
      desc: 'Premium property listings catalog with filterable search tags.',
      result: 'Agent response speed rose by 85% by connecting leads directly.',
      gradient: 'linear-gradient(135deg, #FF6B35 30%, #17C3B2 100%)',
      icon: 'fa-house-chimney',
      liveUrl: '#work'
    },
    {
      name: 'Cadduun Plaza',
      type: 'Commercial Real Estate',
      desc: 'Multi-office listing directory and corporate leasing landing page.',
      result: '100% occupancy achieved in 4 weeks through streamlined layout viewings.',
      gradient: 'linear-gradient(135deg, #3B82F6 0%, #111 100%)',
      icon: 'fa-city',
      liveUrl: '#work'
    }
  ];

  // Pricing plans structure
  const pricingPlans = {
    Starter: {
      KES: 'KES 14,999',
      USD: '$119',
      sub: 'For startups needing high impact fast.',
      features: [
        'Single-Page Landing Design',
        '48-Hour Guarantee Delivery',
        'Direct WhatsApp Integration',
        'Fully Responsive Layout',
        'High-Performance Speed Load',
        'Basic SEO & Search Tags'
      ]
    },
    Business: {
      KES: 'KES 34,999',
      USD: '$279',
      sub: 'Most popular option for growing local brands.',
      features: [
        'Multi-Section Interactive Site',
        'Up to 5 custom layout panels',
        'Advanced Menu/Catalog lists',
        'Contact & Inquiry Webforms',
        'Google Maps Integration',
        'Photo Showcase & Lightbox',
        'Enhanced Google Search Rank (SEO)'
      ]
    },
    Premium: {
      KES: 'KES 59,999',
      USD: '$479',
      sub: 'Complete premium suite for market leaders.',
      features: [
        'Full Multi-Page Web App Structure',
        'Advanced Custom Search Filters',
        'Admin Dashboard Setup / CMS',
        '1 Month Free Revisions & Support',
        'Premium Custom Motion & Loading effects',
        'Priority Technical Support 24/7'
      ]
    }
  };

  // Why Bariga Digital checklist items
  const whyUsItems = [
    {
      title: '48-hour turnaround',
      desc: 'We launch professional websites on standard packages in just 48 hours. No endless meetings.',
      icon: 'fa-bolt',
      color: 'text-primary'
    },
    {
      title: 'Fraction of standard agency costs',
      desc: 'High-efficiency systems let us price below bloated design agencies while retaining bespoke quality.',
      icon: 'fa-piggy-bank',
      color: 'text-secondary'
    },
    {
      title: 'No slow email chains — WhatsApp direct',
      desc: 'Direct, quick feedback through a single point of contact on WhatsApp. Decisions made in seconds.',
      icon: 'fa-comments-dollar',
      color: 'text-primary'
    },
    {
      title: 'Tailored for East African audiences',
      desc: 'Optimized to load instantaneously on low-bandwidth mobile connections common in Kenya and Somalia.',
      icon: 'fa-map-location-dot',
      color: 'text-secondary'
    },
    {
      title: 'Ongoing launchpad support',
      desc: 'We don\'t just throw code and run. We provide continuous support for domain, hosting, and content edits.',
      icon: 'fa-handshake',
      color: 'text-primary'
    }
  ];

  // Monitor scroll for nav changes and animations
  useEffect(() => {
    const handleScroll = () => {
      // Toggle nav background
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current section for active highlight
      const sections = ['hero', 'services', 'work', 'pricing', 'process', 'why-us', 'contact'];
      let currentSection = 'hero';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjust threshold based on viewport height
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Trigger scroll animations via Intersection Observer
    const animatedElements = document.querySelectorAll('.reveal-hidden');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach((el) => observer.observe(el));

    // Cleanup listeners
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  // Industry quick feature templates for interactive quote builder
  const featureOptionsMap: Record<string, string[]> = {
    Restaurant: ['Interactive Menu', 'WhatsApp Ordering System', 'Google Map Location', 'Promo Banner Grid', 'Mobile Reservation Link'],
    Hotel: ['High-Res Image Carousel', 'Booking Inquiry Form', 'Room Inventory Grid', 'Guest Review Section', 'Nearby Landmark Guide'],
    'Real Estate': ['Property Grid + Filtering', 'Agent Photo Showcase', 'Location Pin Maps', 'Immediate WhatsApp Inquiry', 'PDF Property Brochure Download'],
    Custom: ['Full Interactive Design', 'Custom Client Form', 'Multi-Language Support', 'Social Media Integrations', 'Domain + Server Deployment']
  };

  // Keep selected features updated when industry template switches
  const handleIndustryChange = (industry: string) => {
    setSelectedIndustry(industry);
    // Auto-select the first two template features. Slicing (instead of indexing
    // [0] and [1]) avoids silently seeding the selection with `undefined`
    // entries when a template defines fewer than two features, which would
    // otherwise leak empty items into the generated WhatsApp message.
    const defaults = featureOptionsMap[industry] || [];
    setSelectedFeatures(defaults.slice(0, 2));
  };

  const handleToggleFeature = (feature: string) => {
    if (selectedFeatures.includes(feature)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
    } else {
      setSelectedFeatures([...selectedFeatures, feature]);
    }
  };

  // Generate dynamic URL-encoded message for WhatsApp Quote CTA
  const getDynamicWhatsAppQuoteLink = () => {
    const isSomalia = activeContactIndex > 0;
    const recipient = isSomalia ? 'Bariga Digital Somalia' : 'Ahmed';
    const clientGreeting = customClientName ? `Hi ${recipient}, I'm ${customClientName}` : `Hi ${recipient}`;
    const selectedList = selectedFeatures.join(', ');
    const textMessage = `${clientGreeting}. I'm looking for a modern, ultra-fast website for my ${selectedIndustry} business. I'm highly interested in these custom options: [${selectedList}]. Please get back to me with a free draft proposal!`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(textMessage)}`;
  };

  // Helper smooth scroll
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false); // Close mobile slide menu
  };

  return (
    <div className="min-h-screen bg-bg text-text antialiased font-sans">
      
      {/* 1. BLURRED ORBS BACKGROUNDS FOR MODERN AESTHETIC */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/10 blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute top-[30%] right-[-15%] w-[45vw] h-[45vw] rounded-full bg-secondary/8 blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] left-[-15%] w-[40vw] h-[40vw] rounded-full bg-primary/5 blur-[100px] pointer-events-none z-0"></div>

      {/* 2. STICKY TOP NAVBAR */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'backdrop-blur-md bg-bg/85 border-b border-border-custom shadow-md py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo brandmark */}
          <a href="#hero" onClick={(e) => handleSmoothScroll(e, 'hero')} className="flex items-center space-x-2 text-2xl font-display font-bold text-white tracking-tight group" id="nav-logo">
            <span className="text-primary transition-all duration-300 group-hover:scale-110 bg-primary/10 px-3 py-1 rounded-md border border-primary/20">B</span>
            <span>ariga <span className="text-secondary">Digital</span></span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {[
              { id: 'services', label: 'Services' },
              { id: 'work', label: 'Work' },
              { id: 'pricing', label: 'Pricing' },
              { id: 'process', label: 'Process' },
              { id: 'why-us', label: 'Why Us' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleSmoothScroll(e, item.id)}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:text-primary ${activeSection === item.id ? 'text-primary' : 'text-text-muted'}`}
                id={`nav-link-${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Actions CTA */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Office Router Selector */}
            <div className="relative inline-block text-left">
              <select
                value={activeContactIndex}
                onChange={(e) => selectContact(e.target.value)}
                className="bg-surface/90 border border-border-custom text-text-muted hover:text-white rounded-md text-xs font-bold px-3 py-2.5 focus:outline-none focus:border-primary cursor-pointer transition-colors"
                id="header-office-select"
              >
                {CONTACTS.map((c, idx) => (
                  <option key={c.id} value={idx} className="bg-bg text-white">
                    📍 {c.region} ({c.label.split(' ')[0]})
                  </option>
                ))}
              </select>
            </div>

            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Bariga%20Digital%2C%20I%27m%20interested%20in%20a%20website%20quote`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-md text-xs font-bold tracking-wider uppercase bg-primary hover:bg-primary-hover text-white transition-all duration-200 border border-primary-hover shadow-[0_4px_14px_rgba(255,107,53,0.3)] hover:translate-y-[-1px]"
              id="cta-nav-quote"
            >
              <i className="fa-brands fa-whatsapp mr-1.5 text-base align-middle"></i>
              Get a Free Quote
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <button 
            className="lg:hidden flex items-center justify-center p-2 text-white hover:text-primary focus:outline-none transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
            id="mobile-menu-toggle"
          >
            <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Fullscreen slide-down Nav */}
        <div className={`lg:hidden fixed inset-x-0 top-[70px] bg-bg-alt/98 border-b border-border-custom backdrop-blur-lg transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-[450px] py-6 opacity-100' : 'max-h-0 py-0 opacity-0'}`} id="mobile-nav-panel">
          <div className="flex flex-col space-y-4 px-6">
            {[
              { id: 'services', label: 'Services' },
              { id: 'work', label: 'Work' },
              { id: 'pricing', label: 'Pricing' },
              { id: 'process', label: 'Process' },
              { id: 'why-us', label: 'Why Us' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleSmoothScroll(e, item.id)}
                className={`text-lg font-medium border-b border-border-custom/30 pb-2 transition-colors ${activeSection === item.id ? 'text-primary' : 'text-text-muted'}`}
                id={`mobile-nav-link-${item.id}`}
              >
                {item.label}
              </a>
            ))}
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Bariga%20Digital%2C%20I%27m%20interested%20in%20a%20website%20quote`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 w-full py-3 rounded-md text-sm font-bold text-center tracking-wider uppercase bg-primary hover:bg-primary-hover text-white transition-all duration-200 border border-primary-hover block"
              id="mobile-nav-whatsapp-cta"
            >
              <i className="fa-brands fa-whatsapp mr-1.5 text-base"></i>
              Get a Free Quote
            </a>

            {/* Mobile office toggle */}
            <div className="flex flex-col space-y-1.5 pt-3 border-t border-border-custom/30">
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted font-display">Route WhatsApp To:</span>
              <div className="grid grid-cols-3 gap-2">
                {CONTACTS.map((c, idx) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setActiveContactIndex(idx);
                      setCurrency(idx === 0 ? 'KES' : 'USD');
                    }}
                    className={`py-2 px-1 rounded text-center text-[10px] font-bold uppercase tracking-wider transition-all duration-150 border ${activeContactIndex === idx ? 'bg-primary border-primary text-white shadow' : 'bg-bg border-border-custom/40 text-text-muted'}`}
                    id={`mobile-contact-btn-${c.id}`}
                  >
                    {c.label.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 3. HERO SECTION */}
      <section id="hero" className="relative pt-32 lg:pt-48 pb-20 lg:pb-32 overflow-hidden flex flex-col justify-center min-h-[90vh]">
        {/* Aesthetic Glow Orbs */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full glow-orb blur-3xl z-0 pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full glow-orb-secondary blur-3xl z-0 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Columns: Pitch & Headline */}
            <div className="lg:col-span-7 flex flex-col items-start space-y-6">
              
              {/* Eyebrow badge */}
              <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full" id="hero-badge">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
                <span className="text-xs font-semibold text-primary uppercase tracking-widest font-display">Web Design Agency · Kenya & Somalia</span>
              </div>

              {/* Title display */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-none" id="hero-title">
                Websites that get your business found — <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-hover drop-shadow-glow">live in 48 hours</span>
              </h1>

              {/* Context subtext */}
              <p className="text-lg text-text-muted max-w-xl leading-relaxed font-sans" id="hero-subtitle">
                We design and build ultra-fast, professional websites for hospitality hotels, restaurants, and real estate agencies across Nairobi, Mogadishu, and Garowe. Standard pricing, lightning delivery, and direct WhatsApp communication.
              </p>

              {/* Dynamic conversion CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-4" id="hero-actions">
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Bariga%20Digital%2C%20I%27m%20interested%20in%20a%20website`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-md text-sm font-bold tracking-wider uppercase bg-primary hover:bg-primary-hover text-white transition-all duration-200 text-center flex items-center justify-center space-x-3 shadow-lg hover:scale-[1.01]"
                  id="hero-cta-whatsapp"
                >
                  <i className="fa-brands fa-whatsapp text-xl"></i>
                  <span>Chat on WhatsApp</span>
                </a>
                
                <a 
                  href="#work"
                  onClick={(e) => handleSmoothScroll(e, 'work')}
                  className="px-8 py-4 rounded-md text-sm font-bold tracking-wider uppercase border-2 border-border-custom hover:border-primary hover:bg-primary/5 text-white transition-all duration-200 text-center flex items-center justify-center space-x-2"
                  id="hero-cta-portfolio"
                >
                  <span>See Our Work</span>
                  <i className="fa-solid fa-arrow-down text-xs"></i>
                </a>
              </div>

              {/* Trust badges row */}
              <div className="w-full pt-10 border-t border-border-custom/50 grid grid-cols-3 gap-4" id="hero-trust-row">
                <div className="flex flex-col">
                  <span className="text-3xl font-display font-bold text-white leading-none">15+</span>
                  <span className="text-xs text-text-muted mt-1 uppercase tracking-wider">Websites Launched</span>
                </div>
                <div className="flex flex-col border-l border-border-custom/50 pl-4">
                  <span className="text-3xl font-display font-bold text-secondary leading-none">48-Hr</span>
                  <span className="text-xs text-text-muted mt-1 uppercase tracking-wider">Turnaround Delivery</span>
                </div>
                <div className="flex flex-col border-l border-border-custom/50 pl-4">
                  <span className="text-3xl font-display font-bold text-white leading-none">2</span>
                  <span className="text-xs text-text-muted mt-1 uppercase tracking-wider">Countries Served</span>
                </div>
              </div>

            </div>

            {/* Right Columns: High Density Specialized Niche Cards & Highlight Plan */}
            <div className="lg:col-span-5 relative flex flex-col justify-center space-y-5 bg-bg-alt/40 p-6 lg:p-8 rounded-2xl border border-border-custom/60 backdrop-blur-sm shadow-glow" id="hero-artwork-col">
              <h2 className="text-2xl font-display font-bold text-white mb-2 tracking-tight">Specialized for your business</h2>
              
              <div className="grid grid-cols-1 gap-4">
                {/* Restaurant Card */}
                <div className="p-4 bg-surface border border-border-custom rounded-2xl group hover:border-primary transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <i className="fa-solid fa-utensils text-lg"></i>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-white group-hover:text-primary transition-colors">Restaurants & Cafés</h3>
                      <p className="text-xs text-text-muted mt-0.5 font-sans leading-relaxed">Digital menus, maps & direct ordering for local eats.</p>
                    </div>
                  </div>
                </div>

                {/* Hotel Card */}
                <div className="p-4 bg-surface border border-border-custom rounded-2xl group hover:border-primary transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <i className="fa-solid fa-hotel text-lg"></i>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-white group-hover:text-primary transition-colors">Hotels & Hospitality</h3>
                      <p className="text-xs text-text-muted mt-0.5 font-sans leading-relaxed">Room showcases and booking inquiries that convert.</p>
                    </div>
                  </div>
                </div>

                {/* Real Estate Card */}
                <div className="p-4 bg-surface border border-border-custom rounded-2xl group hover:border-primary transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <i className="fa-solid fa-building text-lg"></i>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-white group-hover:text-primary transition-colors">Real Estate Agencies</h3>
                      <p className="text-sm text-xs text-text-muted mt-0.5 font-sans leading-relaxed">Modern property listings with high-res galleries.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Highlight Popular Plan Card */}
              <div className="p-5 bg-gradient-to-br from-surface to-bg-alt border border-border-custom rounded-2xl border-l-4 border-l-primary shadow-lg">
                <div className="flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-primary font-bold uppercase tracking-widest mb-1 font-display">Business Tier</span>
                    <h4 className="text-base font-display font-bold text-white">The Popular Plan</h4>
                    <span className="text-xs text-text-muted mt-0.5 font-sans">Multi-section, SEO, Maps, Gallery</span>
                  </div>
                  <div className="text-right flex flex-col justify-end">
                    <span className="text-xl font-display font-bold text-white tracking-tight">{currency === 'KES' ? 'KES 34,999' : '$279'}</span>
                    <span className="text-[9px] font-mono uppercase text-text-muted mt-0.5">Fixed Cost</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section id="services" className="py-24 bg-bg-alt relative border-y border-border-custom/30 overflow-hidden">
        {/* Aesthetic Glow Orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full glow-orb blur-3xl z-0 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 reveal-hidden" id="services-header">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary font-display mb-3">Our Core Niches</h2>
            <p className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Bespoke Websites Engineered for Fast conversions
            </p>
            <p className="text-text-muted mt-4 leading-relaxed font-sans">
              We focus purely on the three business sectors that benefit most from high-speed, direct mobile bookings and inquiries in Kenya and Somalia.
            </p>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="services-grid">
            {services.map((service, index) => (
              <div 
                key={index} 
                className={`reveal-hidden bg-surface border border-border-custom p-6 lg:p-7 rounded-2xl hover:border-primary/50 hover:shadow-glow hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group bg-gradient-to-b ${service.colorClass}`}
                id={`service-card-${index}`}
              >
                <div>
                  {/* Icon Area */}
                  <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <i className={`fa-solid ${service.icon}`}></i>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-display font-bold text-white mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-text-muted leading-relaxed mb-6 font-sans">
                    {service.desc}
                  </p>
                </div>

                {/* Feature Checklist */}
                <div className="pt-6 border-t border-border-custom/50">
                  <ul className="space-y-2.5">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center text-xs text-text leading-tight">
                        <i className="fa-solid fa-circle-check text-secondary mr-2 text-[10px]"></i>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. PORTFOLIO / OUR WORK SECTION */}
      <section id="work" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 reveal-hidden" id="work-header">
            <h2 className="text-xs font-bold uppercase tracking-widest text-secondary font-display mb-3">Recent Work</h2>
            <p className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Crafted Projects Driving Real Client Growth
            </p>
            <p className="text-text-muted mt-4 leading-relaxed font-sans">
              Take a look at our placeholder structures representing the high-speed layouts we deploy. All interfaces are optimized for local search engine performance.
            </p>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="work-grid">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="reveal-hidden bg-surface border border-border-custom rounded-2xl overflow-hidden flex flex-col group hover:border-secondary/40 hover:shadow-glow transition-all duration-300"
                id={`work-card-${index}`}
              >
                
                {/* CSS gradient layout placeholder - NO BROKEN IMAGES */}
                <div 
                  className="h-48 relative flex items-center justify-center overflow-hidden" 
                  style={{ background: project.gradient }}
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
                  
                  {/* Large visual vector overlay icon */}
                  <div className="relative text-white/90 group-hover:scale-110 transition-transform duration-300 flex flex-col items-center">
                    <i className={`fa-solid ${project.icon} text-5xl opacity-40 mb-2`}></i>
                    <span className="text-[10px] font-mono tracking-widest bg-black/55 px-2.5 py-1 rounded border border-white/10 uppercase">{project.type}</span>
                  </div>

                  {/* High Quality Design Accent lines */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
                </div>

                {/* Info Text */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-display font-bold text-white group-hover:text-secondary transition-colors">{project.name}</h3>
                      <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">48h Live</span>
                    </div>
                    
                    <p className="text-xs text-text-muted mb-4 leading-relaxed font-sans">{project.desc}</p>
                    
                    {/* Live Metric result indicator */}
                    <div className="p-3 bg-bg-alt border border-border-custom/50 rounded-md mb-4 flex items-start space-x-2">
                      <i className="fa-solid fa-chart-line text-secondary text-xs mt-0.5"></i>
                      <p className="text-[11px] text-secondary leading-normal font-sans font-medium">{project.result}</p>
                    </div>
                  </div>

                  <a 
                    href={project.liveUrl} 
                    onClick={(e) => {
                      if (project.liveUrl.startsWith('#')) {
                        handleSmoothScroll(e, project.liveUrl.substring(1));
                      }
                    }}
                    className="inline-flex items-center text-xs font-bold text-white group-hover:text-primary transition-colors pt-2 border-t border-border-custom/30 w-full"
                    id={`work-link-${index}`}
                  >
                    <span>Inspect Live Framework Demo</span>
                    <i className="fa-solid fa-arrow-right ml-2 text-[10px] group-hover:translate-x-1 transition-transform"></i>
                  </a>
                </div>

              </div>
            ))}

            {/* CTA card block to fill grid */}
            <div className="reveal-hidden bg-bg-alt border-2 border-dashed border-border-custom p-6 lg:p-7 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-primary/50 transition-all duration-300" id="work-card-cta">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-lg mb-4">
                <i className="fa-solid fa-plus"></i>
              </div>
              <h3 className="text-lg font-display font-bold text-white mb-2">Your Business Here?</h3>
              <p className="text-xs text-text-muted leading-relaxed max-w-[200px] mb-6">
                Get a custom conceptual web draft designed completely free.
              </p>
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Ahmed%2C%20I%27d%20love%20a%20free%20concept%20draft%20for%20my%20business`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded bg-surface border border-border-custom hover:border-primary text-xs font-bold text-white uppercase tracking-wider hover:bg-primary transition-colors"
                id="work-cta-btn"
              >
                Claim Free Draft
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* 6. PRICING SECTION */}
      <section id="pricing" className="py-24 bg-bg-alt relative border-y border-border-custom/30">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Header + Interactive Currency Toggle */}
          <div className="text-center max-w-2xl mx-auto mb-16 reveal-hidden" id="pricing-header">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary font-display mb-3">Simple, Transparent Pricing</h2>
            <p className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Bespoke Quality with Flat Rates
            </p>
            <p className="text-text-muted mt-3 leading-relaxed font-sans text-sm">
              Choose your ideal web strategy. No hidden fees, no long contracts. Directly communicate on WhatsApp to deploy.
            </p>

            {/* Currency Switcher */}
            <div className="inline-flex items-center p-1 bg-surface border border-border-custom rounded-lg mt-8" id="currency-toggle-wrapper">
              <button 
                onClick={() => setCurrency('KES')}
                className={`px-4 py-2 rounded-md text-xs font-bold tracking-wider uppercase transition-all duration-200 ${currency === 'KES' ? 'bg-primary text-white shadow' : 'text-text-muted hover:text-white'}`}
                id="currency-kes-btn"
              >
                Kenyan Shillings (KES)
              </button>
              <button 
                onClick={() => setCurrency('USD')}
                className={`px-4 py-2 rounded-md text-xs font-bold tracking-wider uppercase transition-all duration-200 ${currency === 'USD' ? 'bg-primary text-white shadow' : 'text-text-muted hover:text-white'}`}
                id="currency-usd-btn"
              >
                Somalia / Global (USD)
              </button>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4" id="pricing-grid">
            
            {/* Starter Plan */}
            <div className="reveal-hidden bg-surface border border-border-custom p-6 lg:p-7 rounded-2xl flex flex-col justify-between hover:border-border-custom/80 transition-all duration-300" id="pricing-starter">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-text-muted font-display">Starter Setup</span>
                <div className="flex items-baseline mt-4 mb-2">
                  <span className="text-4xl font-display font-bold text-white tracking-tight">
                    {pricingPlans.Starter[currency]}
                  </span>
                  <span className="text-xs text-text-muted ml-2">Flat Rate</span>
                </div>
                <p className="text-xs text-text-muted mb-6">{pricingPlans.Starter.sub}</p>
                
                <ul className="space-y-3.5 pt-6 border-t border-border-custom/50">
                  {pricingPlans.Starter.features.map((feat, index) => (
                    <li key={index} className="flex items-start text-xs text-text">
                      <i className="fa-solid fa-check text-primary mr-2.5 mt-0.5"></i>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Bariga%20Digital%2C%20I%27d%20like%20to%20get%20started%20on%20the%20Starter%20Plan%20(${pricingPlans.Starter[currency]})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded text-center text-xs font-bold tracking-wider uppercase bg-bg-alt hover:bg-bg border border-border-custom hover:border-primary text-white block transition-colors"
                  id="pricing-starter-cta"
                >
                  Get Started
                </a>
              </div>
            </div>

            {/* Business Plan (MOST POPULAR) */}
            <div className="reveal-hidden bg-surface border-2 border-primary p-6 lg:p-7 rounded-2xl flex flex-col justify-between relative shadow-glow scale-100 lg:scale-[1.03] transition-all duration-300 z-10" id="pricing-business">
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[10px] font-bold tracking-widest uppercase px-4 py-1 rounded-full shadow-md">
                Most Popular
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary font-display">Business Growth</span>
                <div className="flex items-baseline mt-4 mb-2">
                  <span className="text-5xl font-display font-bold text-white tracking-tight">
                    {pricingPlans.Business[currency]}
                  </span>
                  <span className="text-xs text-text-muted ml-2">Flat Rate</span>
                </div>
                <p className="text-xs text-text-muted mb-6">{pricingPlans.Business.sub}</p>
                
                <ul className="space-y-3.5 pt-6 border-t border-border-custom/50">
                  {pricingPlans.Business.features.map((feat, index) => (
                    <li key={index} className="flex items-start text-xs text-text">
                      <i className="fa-solid fa-check text-secondary mr-2.5 mt-0.5"></i>
                      <span className="font-medium text-white">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Bariga%20Digital%2C%20I%27d%20like%20to%20get%20started%20on%20the%20Business%20Plan%20(${pricingPlans.Business[currency]})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded text-center text-xs font-bold tracking-wider uppercase bg-primary hover:bg-primary-hover text-white block transition-colors shadow-lg hover:scale-[1.01]"
                  id="pricing-business-cta"
                >
                  Get Started
                </a>
              </div>
            </div>

            {/* Premium Plan */}
            <div className="reveal-hidden bg-surface border border-border-custom p-6 lg:p-7 rounded-2xl flex flex-col justify-between hover:border-border-custom/80 transition-all duration-300" id="pricing-premium">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-text-muted font-display">Premium Custom</span>
                <div className="flex items-baseline mt-4 mb-2">
                  <span className="text-4xl font-display font-bold text-white tracking-tight">
                    {pricingPlans.Premium[currency]}
                  </span>
                  <span className="text-xs text-text-muted ml-2">Flat Rate</span>
                </div>
                <p className="text-xs text-text-muted mb-6">{pricingPlans.Premium.sub}</p>
                
                <ul className="space-y-3.5 pt-6 border-t border-border-custom/50">
                  {pricingPlans.Premium.features.map((feat, index) => (
                    <li key={index} className="flex items-start text-xs text-text">
                      <i className="fa-solid fa-check text-primary mr-2.5 mt-0.5"></i>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Bariga%20Digital%2C%20I%27d%20like%20to%20get%20started%20on%20the%20Premium%20Plan%20(${pricingPlans.Premium[currency]})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded text-center text-xs font-bold tracking-wider uppercase bg-bg-alt hover:bg-bg border border-border-custom hover:border-primary text-white block transition-colors"
                  id="pricing-premium-cta"
                >
                  Get Started
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 7. PROCESS SECTION - "HOW IT WORKS" */}
      <section id="process" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-20 reveal-hidden" id="process-header">
            <h2 className="text-xs font-bold uppercase tracking-widest text-secondary font-display mb-3">Seamless delivery</h2>
            <p className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Our 48-Hour Web Deployment Pipeline
            </p>
            <p className="text-text-muted mt-4 leading-relaxed font-sans text-sm">
              We cut the agency bloat. No 4-week research phases or endless email reviews. Just immediate direct building and fast delivery.
            </p>
          </div>

          {/* Timeline Process Pipeline */}
          <div className="relative" id="process-pipeline">
            
            {/* Center connector line for desktop */}
            <div className="hidden lg:block absolute top-[44px] left-8 right-8 h-[2px] bg-gradient-to-r from-primary/30 via-secondary/40 to-primary/30 z-0"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10" id="process-steps">
              
              {[
                {
                  step: '01',
                  title: 'Message Us',
                  desc: 'Reach out directly on WhatsApp with your core niche (Restaurant, Hotel, Real Estate) or build a custom quote below.',
                  icon: 'fa-comments'
                },
                {
                  step: '02',
                  title: 'Get a Flat Quote',
                  desc: 'We immediately review your requirements, confirm the flat-rate price, and setup your temporary testing sandbox domain.',
                  icon: 'fa-file-invoice-dollar'
                },
                {
                  step: '03',
                  title: 'We Build in 48-Hrs',
                  desc: 'Our high-performance template codebase is configured, content is populated, maps are integrated, and direct testing starts.',
                  icon: 'fa-laptop-code'
                },
                {
                  step: '04',
                  title: 'Go Live with Pride',
                  desc: 'Your project launches on your customized domain with full ownership, fast loading speeds, and 1 year post support.',
                  icon: 'fa-rocket'
                }
              ].map((step, idx) => (
                <div key={idx} className="reveal-hidden flex flex-col items-start lg:items-center text-left lg:text-center group" id={`process-step-${idx}`}>
                  
                  {/* Step bubble */}
                  <div className="relative mb-6 flex lg:mx-auto items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-surface border-2 border-border-custom group-hover:border-primary flex items-center justify-center text-white text-xl transition-all duration-300 shadow-lg relative z-10">
                      <i className={`fa-solid ${step.icon} text-primary group-hover:text-secondary transition-colors`}></i>
                    </div>
                    {/* Badge Step indicator */}
                    <span className="absolute -top-1 -right-1 bg-secondary text-bg font-mono font-bold text-[10px] w-6 h-6 rounded-full flex items-center justify-center border border-bg shadow-sm z-20">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-xs text-text-muted leading-relaxed font-sans max-w-xs">{step.desc}</p>
                </div>
              ))}

            </div>
          </div>

        </div>
      </section>

      {/* 8. WHY BARIGA DIGITAL SECTION */}
      <section id="why-us" className="py-24 bg-bg-alt relative border-y border-border-custom/30">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-5 flex flex-col items-start space-y-6 reveal-hidden" id="why-us-info">
              <h2 className="text-xs font-bold uppercase tracking-widest text-primary font-display mb-1">Local Dominance</h2>
              <h3 className="text-3xl sm:text-4xl font-display font-bold text-white leading-tight">
                Designed for East African Speed & Conversion
              </h3>
              <p className="text-sm text-text-muted leading-relaxed font-sans">
                Traditional agencies are slow, expensive, and design heavy-weight frameworks that crawl on local mobile connections. Bariga Digital solves this by developing responsive web frameworks built for low latency.
              </p>
              
              {/* Visual trust stats */}
              <div className="pt-6 border-t border-border-custom/50 w-full flex items-center space-x-6">
                <div>
                  <span className="text-2xl font-display font-bold text-secondary">100%</span>
                  <p className="text-[10px] text-text-muted uppercase tracking-wider mt-1">Mobile Response Score</p>
                </div>
                <div className="border-l border-border-custom/50 pl-6">
                  <span className="text-2xl font-display font-bold text-white">Zero</span>
                  <p className="text-[10px] text-text-muted uppercase tracking-wider mt-1">Hidden Setup Fees</p>
                </div>
              </div>
            </div>

            {/* Right Checklist Column */}
            <div className="lg:col-span-7 space-y-4" id="why-us-list">
              {whyUsItems.map((item, idx) => (
                <div 
                  key={idx} 
                  className="reveal-hidden p-5 bg-surface border border-border-custom rounded-2xl hover:border-secondary/40 transition-colors duration-200 flex space-x-4 items-start"
                  id={`why-us-card-${idx}`}
                >
                  <div className="w-10 h-10 rounded bg-bg-alt flex items-center justify-center text-sm flex-shrink-0">
                    <i className={`fa-solid ${item.icon} ${item.color}`}></i>
                  </div>
                  <div>
                    <h4 className="text-sm font-display font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-xs text-text-muted leading-relaxed font-sans">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 9. INTERACTIVE QUOTE BUILDER & CONTACT SECTION */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column: Traditional Address info + custom copy */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-10 reveal-hidden" id="contact-info-col">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-primary font-display mb-3">Immediate Proposal</h2>
                <h3 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight">
                  Ready to deploy your professional website?
                </h3>
                <p className="text-sm text-text-muted mt-4 leading-relaxed font-sans">
                  Use our interactive quote builder on the right to construct your website profile. When you're ready, click to dispatch the specifications directly to us on WhatsApp.
                </p>
              </div>

              {/* Office listing and mail details */}
              <div className="space-y-6 pt-6 border-t border-border-custom/50">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm flex-shrink-0">
                    <i className="fa-solid fa-map-pin"></i>
                  </div>
                  <div>
                    <h4 className="text-xs text-text-muted font-bold tracking-wider uppercase font-display">Local Operations</h4>
                    <p className="text-sm text-white font-medium mt-1">Nairobi, Kenya &bull; Garowe & Mogadishu, Somalia</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary text-sm flex-shrink-0">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div>
                    <h4 className="text-xs text-text-muted font-bold tracking-wider uppercase font-display">Digital Support</h4>
                    <p className="text-sm text-white font-medium mt-1">hello@barigadigital.com &bull; support@bariga.io</p>
                  </div>
                </div>
              </div>

              {/* Direct Regional Contacts list */}
              <div className="space-y-4 pt-6 border-t border-border-custom/50">
                <h4 className="text-xs text-text-muted font-bold tracking-wider uppercase font-display">Direct WhatsApp Hotlines</h4>
                <div className="grid grid-cols-1 gap-3">
                  {CONTACTS.map((c, idx) => (
                    <a
                      key={c.id}
                      href={`https://wa.me/${c.number}?text=Hi%20Bariga%20Digital%2C%20I%27d%20like%20to%20chat%20about%20a%20website%20proposal`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 rounded-xl border flex items-center justify-between group transition-all duration-200 ${activeContactIndex === idx ? 'bg-primary/5 border-primary/40' : 'bg-surface border-border-custom hover:border-border-custom/80'}`}
                      onClick={(e) => {
                        // Let it route, but also change the active spec preview route
                        setActiveContactIndex(idx);
                        setCurrency(idx === 0 ? 'KES' : 'USD');
                      }}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
                          <i className="fa-brands fa-whatsapp text-sm"></i>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white group-hover:text-primary transition-colors leading-none">{c.label}</p>
                          <p className="text-[10px] text-text-muted mt-1 leading-none">{c.display} &bull; {c.region}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        {activeContactIndex === idx && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>}
                        <i className="fa-solid fa-arrow-right text-[10px] text-text-muted group-hover:text-primary transition-colors group-hover:translate-x-0.5"></i>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Instant support guarantee badge */}
              <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg flex items-center space-x-3">
                <i className="fa-solid fa-circle-check text-primary text-lg flex-shrink-0"></i>
                <span className="text-xs text-text leading-snug">Average response time under 15 minutes during East Africa business hours (8:00 AM - 8:00 PM).</span>
              </div>
            </div>

            {/* Right Column: Custom Interactive WhatsApp Quote Configurator */}
            <div className="lg:col-span-7 reveal-hidden bg-surface border border-border-custom p-6 lg:p-8 rounded-2xl shadow-glow relative" id="contact-configurator-col">
              
              <div className="absolute top-0 right-6 translate-y-[-50%] bg-secondary text-bg font-mono font-bold text-[9px] uppercase tracking-wider px-3 py-1 rounded-full border border-surface shadow-md">
                Interactive Quote Configurator
              </div>

              <h3 className="text-lg font-display font-bold text-white mb-6 flex items-center">
                <i className="fa-solid fa-sliders text-secondary mr-2 text-sm"></i>
                Configure Website Specifications
              </h3>

              <div className="space-y-6">
                
                {/* 1. Pick Client Name */}
                <div id="config-step-name" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2 font-display">Your Name or Business Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Garowe Plaza Hotel"
                      value={customClientName}
                      onChange={(e) => setCustomClientName(e.target.value)}
                      className="w-full bg-bg border border-border-custom rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors font-sans"
                      id="input-client-name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2 font-display">Route Contact / Inquiry To</label>
                    <div className="relative">
                      <select
                        value={activeContactIndex}
                        onChange={(e) => selectContact(e.target.value)}
                        className="w-full bg-bg border border-border-custom rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors font-sans appearance-none cursor-pointer"
                        id="input-contact-route"
                      >
                        {CONTACTS.map((c, idx) => (
                          <option key={c.id} value={idx}>
                            📍 {c.label} ({c.display})
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-text-muted">
                        <i className="fa-solid fa-chevron-down text-xs"></i>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Choose Sector (Industry) */}
                <div id="config-step-industry">
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2 font-display">Select Your Industry Sector</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['Restaurant', 'Hotel', 'Real Estate', 'Custom'].map((industry) => (
                      <button 
                        key={industry}
                        onClick={() => handleIndustryChange(industry)}
                        className={`py-3 px-2 rounded text-xs font-bold uppercase tracking-wider transition-all duration-200 border ${selectedIndustry === industry ? 'bg-primary border-primary text-white shadow-md' : 'bg-bg border-border-custom text-text-muted hover:border-text-muted'}`}
                        id={`btn-industry-${industry.toLowerCase().replace(' ', '-')}`}
                      >
                        {industry}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Toggle Custom Features checklist based on selection */}
                <div id="config-step-features">
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2.5 font-display">
                    Include Key Features for <span className="text-primary font-semibold">{selectedIndustry}</span>
                  </label>
                  <div className="space-y-2">
                    {(featureOptionsMap[selectedIndustry] || []).map((feat, idx) => {
                      const isSelected = selectedFeatures.includes(feat);
                      return (
                        <button 
                          key={idx}
                          onClick={() => handleToggleFeature(feat)}
                          className={`w-full p-3 rounded text-left text-xs transition-all duration-150 flex items-center justify-between border ${isSelected ? 'bg-secondary/10 border-secondary/40 text-white' : 'bg-bg/50 border-border-custom/40 text-text-muted hover:border-border-custom'}`}
                          id={`btn-feature-${idx}`}
                        >
                          <span className="flex items-center space-x-3 font-sans">
                            <i className={`fa-solid ${isSelected ? 'fa-circle-check text-secondary' : 'fa-circle text-border-custom'} text-sm`}></i>
                            <span>{feat}</span>
                          </span>
                          {isSelected && <span className="text-[9px] font-mono font-bold text-secondary tracking-widest uppercase">ADD TO SPEC</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Live Render Generated spec summary before Whatsapp Dispatch */}
                <div className="p-4 bg-bg rounded-lg border border-border-custom/60" id="config-live-preview">
                  <span className="text-[10px] font-mono text-primary uppercase tracking-widest block mb-2 font-bold">Dynamic Dispatch Preview</span>
                  <p className="text-[11px] text-text-muted font-sans leading-relaxed italic">
                    "{customClientName ? `Hi Ahmed, I'm ${customClientName}` : 'Hi Bariga Digital'}. I'm looking for a modern, ultra-fast website for my {selectedIndustry} business. I'm highly interested in these custom options: [{selectedFeatures.join(', ') || 'None Selected'}]. Please get back to me with a free draft proposal!"
                  </p>
                </div>

                {/* 5. BIG WHATSAPP CTA Dispatch */}
                <div className="pt-2">
                  <a 
                    href={getDynamicWhatsAppQuoteLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 rounded-md text-sm font-bold tracking-wider uppercase bg-primary hover:bg-primary-hover text-white transition-all duration-200 text-center flex items-center justify-center space-x-3 shadow-lg"
                    id="quote-submit-whatsapp"
                  >
                    <i className="fa-brands fa-whatsapp text-xl"></i>
                    <span>Send Quote via WhatsApp</span>
                  </a>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-bg-alt border-t border-border-custom/50 py-16 text-text-muted relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-border-custom/30" id="footer-cols">
            
            {/* Column 1: Branding and tagline */}
            <div className="md:col-span-5 flex flex-col space-y-4">
              <a href="#hero" onClick={(e) => handleSmoothScroll(e, 'hero')} className="flex items-center space-x-2 text-xl font-display font-bold text-white tracking-tight group" id="footer-logo">
                <span className="text-primary bg-primary/10 px-2.5 py-0.5 rounded border border-primary/20">B</span>
                <span>ariga <span className="text-secondary">Digital</span></span>
              </a>
              <p className="text-xs text-text-muted leading-relaxed max-w-sm font-sans">
                A streamlined web development agency crafting premium, ultra-fast digital solutions for small and medium hotels, restaurant, and real estate properties across Nairobi and Somalia. Live in 48 hours.
              </p>
              
              {/* Social links block */}
              <div className="flex space-x-4 pt-2" id="footer-socials">
                <a href="#footer" className="w-8 h-8 rounded-full bg-surface border border-border-custom flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors text-xs" aria-label="Instagram">
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a href="#footer" className="w-8 h-8 rounded-full bg-surface border border-border-custom flex items-center justify-center text-white hover:text-secondary hover:border-secondary transition-colors text-xs" aria-label="LinkedIn">
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>
                <a href="#footer" className="w-8 h-8 rounded-full bg-surface border border-border-custom flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors text-xs" aria-label="Facebook">
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
              </div>
            </div>

            {/* Column 2: Navigation map links */}
            <div className="md:col-span-2.5 flex flex-col space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white font-display">Navigation</h4>
              {[
                { id: 'services', label: 'Agency Services' },
                { id: 'work', label: 'Recent Work' },
                { id: 'pricing', label: 'Flat Pricing' },
                { id: 'process', label: 'Our Process' },
                { id: 'why-us', label: 'Why Choose Us' }
              ].map((link) => (
                <a 
                  key={link.id} 
                  href={`#${link.id}`} 
                  onClick={(e) => handleSmoothScroll(e, link.id)}
                  className="text-xs text-text-muted hover:text-primary transition-colors leading-relaxed font-sans"
                  id={`footer-nav-${link.id}`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Column 3: Niche Solutions */}
            <div className="md:col-span-2.5 flex flex-col space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white font-display">Niche Services</h4>
              <a href="#services" onClick={(e) => handleSmoothScroll(e, 'services')} className="text-xs text-text-muted hover:text-secondary transition-colors leading-relaxed font-sans" id="footer-srv-rest">Restaurant & Café Menus</a>
              <a href="#services" onClick={(e) => handleSmoothScroll(e, 'services')} className="text-xs text-text-muted hover:text-secondary transition-colors leading-relaxed font-sans" id="footer-srv-hotel">Hotel & Room Showcases</a>
              <a href="#services" onClick={(e) => handleSmoothScroll(e, 'services')} className="text-xs text-text-muted hover:text-secondary transition-colors leading-relaxed font-sans" id="footer-srv-real">Real Estate Property Grids</a>
              <a href="#contact" onClick={(e) => handleSmoothScroll(e, 'contact')} className="text-xs text-text-muted hover:text-secondary transition-colors leading-relaxed font-sans" id="footer-srv-custom">Bespoke Frameworks</a>
            </div>

            {/* Column 4: Local Contact operations */}
            <div className="md:col-span-2 flex flex-col space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white font-display font-medium">Our Regional Hotlines</h4>
              <div className="flex flex-col space-y-2.5">
                {CONTACTS.map((c) => (
                  <div key={c.id} className="flex flex-col">
                    <span className="text-[10px] text-text-muted leading-none font-medium uppercase tracking-wider">{c.label} ({c.region})</span>
                    <a 
                      href={`https://wa.me/${c.number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary font-bold hover:underline mt-1 font-sans"
                      id={`footer-phone-cta-${c.id}`}
                    >
                      {c.display}
                    </a>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Copyright Area */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-center gap-4" id="footer-bottom">
            <p className="text-[11px] leading-none font-sans">&copy; 2026 Bariga Digital. All rights reserved.</p>
            <div className="flex space-x-6 text-[11px] font-sans">
              <a href="#footer" className="hover:text-white transition-colors" id="footer-privacy">Privacy Policy</a>
              <a href="#footer" className="hover:text-white transition-colors" id="footer-terms">Terms of Services</a>
            </div>
          </div>

        </div>
      </footer>

      {/* 11. FLOATING STICKY WHATSAPP TRIGGER */}
      <a 
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Bariga%20Digital%2C%20I%27m%20interested%20in%20a%20website`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95 duration-200 pulse-button"
        aria-label="Chat with Bariga Digital on WhatsApp"
        id="floating-whatsapp-btn"
      >
        <i className="fa-brands fa-whatsapp text-3xl"></i>
      </a>

    </div>
  );
}
