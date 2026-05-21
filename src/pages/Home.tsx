import { type FormEvent, useEffect, useState } from 'react';
import heroLight from '../assets/Image Hero/Property 1=Light.png';
import heroDark from '../assets/Reference UI/Desktop Dark Mode.png';
import logoIcon from '../assets/Your Logo Icon.png';
import portfolio1 from '../assets/Portofolio Card/Portofolio 1.png';
import portfolio2 from '../assets/Portofolio Card/Portofolio 2.png';
import portfolio3 from '../assets/Portofolio Card/Portofolio 3.png';
import industry1 from '../assets/Industry Section/Industry Image.png';
import industry2 from '../assets/Industry Section/image 220.png';
import industry3 from '../assets/Industry Section/image 221.png';
import iconWeb from '../assets/Smart IT Icon/Property 1=Web Development.png';
import iconMobile from '../assets/Smart IT Icon/Property 1=Mobile App Development.png';
import iconUIUX from '../assets/Smart IT Icon/Property 1=UI, Property 2=UX Design.png';
import iconCloud from '../assets/Smart IT Icon/Property 1=Cloud Solutions.png';
import iconSoftware from '../assets/Smart IT Icon/Property 1=Software Development.png';
import iconIT from '../assets/Smart IT Icon/Property 1=IT Infrastructure.png';
import socFacebook from '../assets/Social Media/Type=Facebook.png';
import socInstagram from '../assets/Social Media/Type=Instagram.png';
import socLinkedin from '../assets/Social Media/Type=Linkedin.png';
import socTiktok from '../assets/Social Media/Type=Tik Tok.png';

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored === 'light' || stored === 'dark') return stored;
    } catch (e) {}
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: light)').matches
        ? 'light'
        : 'dark';
    }
    return 'dark';
  });
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }, [theme]);

  const navigationItems = [
    'About',
    'Service',
    'Projects',
    'Testimonials',
    'FAQ',
  ];

  const services = [
    {
      title: 'Web Development',
      description: 'Build fast, scalable, and SEO-friendly websites.',
      icon: 'Web Development',
    },
    {
      title: 'Mobile App Development',
      description: 'Native & cross-platform apps tailored to user needs.',
      icon: 'Mobile App Development',
    },
    {
      title: 'UI/UX Design',
      description: 'Delight users with intuitive and beautiful interfaces.',
      icon: 'UI/UX Design',
    },
    {
      title: 'Cloud Solutions',
      description: 'Secure and flexible cloud infrastructure for your growth.',
      icon: 'Cloud Solutions',
    },
    {
      title: 'Software Development',
      description: 'Custom solutions built around your business logic.',
      icon: 'Software Development',
    },
    {
      title: 'IT Infrastructure',
      description: 'Scale your backend with reliable tech foundations.',
      icon: 'IT Infrastructure',
    },
  ];

  const serviceIconMap: Record<string, string> = {
    'Web Development': iconWeb,
    'Mobile App Development': iconMobile,
    'UI/UX Design': iconUIUX,
    'Cloud Solutions': iconCloud,
    'Software Development': iconSoftware,
    'IT Infrastructure': iconIT,
  };

  const processes = [
    {
      title: 'Discovery & Consultation',
      subtitle: 'Understand your needs & goals',
      number: '1',
    },
    {
      title: 'Planning & Strategy',
      subtitle: 'Build a clear, scalable roadmap',
      number: '2',
    },
    {
      title: 'Design & Prototyping',
      subtitle: 'Craft UX that converts',
      number: '3',
    },
    {
      title: 'Development & Implementation',
      subtitle: 'Deliver with speed & precision',
      number: '4',
    },
    {
      title: 'Testing & Optimization',
      subtitle: 'Ensure quality at every step',
      number: '5',
    },
    {
      title: 'Launch & Growth',
      subtitle: 'Scale, measure & improve continuously',
      number: '6',
    },
  ];

  const stats = [
    { number: '50+', label: 'Projects Delivered' },
    { number: '5+', label: 'Years of Experience' },
    { number: '10+', label: 'Industry Awards Won' },
    { number: '100%', label: 'Client Satisfaction Rate' },
  ];

  const testimonials = [
    {
      quote:
        'Working with this team was a game-changer for our project. They understood our vision and turned it into reality efficiently and effectively.',
      author: 'John Lee',
      role: 'Creative Director at Innovate Corp',
      rating: 5,
    },
    {
      quote:
        'The team delivered exactly what we needed — on time and with outstanding quality. Their attention to detail and communication were top-notch.',
      author: 'Sarah Tan',
      role: 'Product Manager at Finovate',
      rating: 5,
    },
    {
      quote:
        'The collaboration was seamless, and the results surpassed our expectations. Their expertise transformed our ideas into a successful product.',
      author: 'Emily Chen',
      role: 'Marketing Head at Tech Solutions',
      rating: 5,
    },
  ];

  const portfolioItems = [
    { title: 'Portfolio 1', category: 'Landing Page', image: portfolio1 },
    { title: 'Portfolio 2', category: 'Landing Page', image: portfolio2 },
    { title: 'Portfolio 3', category: 'Landing Page', image: portfolio3 },
  ];

  const faqItems = [
    {
      question: 'What services do you offer?',
      answer:
        'We provide custom web/app development, cloud solutions, UX/UI design, and more.',
    },
    {
      question: 'How do I know if this is right for my business?',
      answer:
        "We'll help you understand if our services align with your business goals.",
    },
    {
      question: 'How much does a project cost?',
      answer:
        'Pricing depends on project scope and complexity. We offer custom quotes.',
    },
    {
      question: 'How long does it take?',
      answer:
        'Timeline varies by project. Discovery phase helps us estimate accurately.',
    },
    {
      question: 'Can I start with a small project first?',
      answer: 'Absolutely! We support small pilots and full-scale builds.',
    },
  ];

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const success = Math.random() > 0.2;
    setFormSubmitted(success);
    setFormError(!success);
  };

  return (
    <div className='min-h-screen bg-black text-white font-quicksand overflow-hidden'>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          scrollY > 40
            ? 'bg-black/85 backdrop-blur-xl border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8 md:py-5'>
          <div className='flex items-center gap-4'>
            <div className='flex items-center gap-3'>
              <img src={logoIcon} alt='Your Logo' className='h-8 w-8' />
              <div className='text-2xl font-bold tracking-tight'>
                <span className='text-orange-400'>Your</span> Logo
              </div>
            </div>

            <button
              aria-label='Toggle theme'
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              className='h-9 w-9 flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-white transition hover:bg-white/10'
            >
              {theme === 'dark' ? (
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='16'
                  height='16'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='text-orange-400'
                >
                  <path d='M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z' />
                </svg>
              ) : (
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='16'
                  height='16'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='text-yellow-400'
                >
                  <circle cx='12' cy='12' r='5' />
                  <path d='M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42' />
                </svg>
              )}
            </button>
          </div>

          <nav className='hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 items-center gap-8'>
            {navigationItems.map((item) => (
              <button
                key={item}
                className='text-sm font-semibold text-white/90 transition hover:text-orange-400'
              >
                {item}
              </button>
            ))}
          </nav>

          <div className='hidden md:block'>
            <button className='rounded-full bg-orange-400 px-6 py-2 text-sm font-bold text-slate-950 transition hover:bg-orange-300'>
              Let's Talk
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className='md:hidden text-white'
            aria-label='Toggle mobile menu'
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className='border-t border-white/10 bg-black/95 px-4 py-4 md:hidden'>
            <div className='space-y-3'>
              {navigationItems.map((item) => (
                <button
                  key={item}
                  className='block w-full text-left text-sm font-semibold text-white transition hover:text-orange-400'
                >
                  {item}
                </button>
              ))}
              <button className='w-full rounded-full bg-orange-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-orange-300'>
                Let's Talk
              </button>
            </div>
          </div>
        )}
      </header>

      <main className='pt-24'>
        <section className='relative overflow-hidden px-4 pb-16 md:px-8 md:pb-24'>
          <div className='absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-orange-400/10 to-transparent' />
          <div className='mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center'>
            <div className='space-y-8'>
              <div className='space-y-4'>
                <p className='text-sm uppercase tracking-[0.32em] text-orange-300'>
                  Your Tech Partner
                </p>
                <h1 className='text-display-2xl font-bold tracking-tight text-white md:text-display-3xl'>
                  Your Tech Partner for{' '}
                  <span className='text-orange-400'>Smarter Growth</span>
                </h1>
                <p className='max-w-2xl text-text-lg leading-relaxed text-slate-300 md:text-text-xl'>
                  We deliver tailored IT solutions that help you scale faster,
                  reduce risk, and improve customer experience.
                </p>
              </div>

              <div className='flex flex-col gap-4 sm:flex-row'>
                <button className='rounded-full bg-orange-500 px-12 py-4 text-base font-bold text-slate-950 shadow-lg transition hover:opacity-95'>
                  Let's Talk
                </button>
                <button className='rounded-full border border-white/10 bg-transparent px-8 py-3 text-base font-semibold text-white transition hover:bg-white/5'>
                  Free Consultation
                </button>
              </div>

              <div className='grid grid-cols-2 gap-3 text-sm text-slate-400 sm:grid-cols-4'>
                {['Inowork', 'Zoom', 'Databricks', 'Dropbox'].map((logo) => (
                  <span
                    key={logo}
                    className='rounded-full bg-white/5 px-3 py-2 text-center'
                  >
                    {logo}
                  </span>
                ))}
              </div>
            </div>

            <div className='mx-auto w-full max-w-xl rounded-[2rem] border border-white/10 bg-slate-950/75 p-6 shadow-2xl md:p-8'>
              <div className='relative overflow-hidden rounded-[1.5rem]'>
                <div className='absolute -right-16 -top-8 h-56 w-56 rounded-full bg-gradient-to-br from-[var(--color-primary)]/20 to-transparent blur-3xl' />
                <div className='absolute -left-12 -bottom-8 h-28 w-28 rounded-full bg-gradient-to-br from-[var(--color-primary)]/10 to-transparent blur-2xl' />
                <div className='rounded-[1.25rem] overflow-hidden border border-white/6'>
                  <img
                    src={theme === 'light' ? heroLight : heroDark}
                    alt='Hero illustration'
                    className='h-full w-full object-cover relative z-10'
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className='rounded-[2rem] border border-white/10 bg-[#0C1118] px-4 py-10 shadow-2xl shadow-slate-950/20 md:px-8 md:py-14'>
          <div className='mx-auto max-w-7xl'>
            <div className='mb-8 grid gap-6 md:grid-cols-2 md:items-center md:justify-between'>
              <div>
                <p className='text-sm uppercase tracking-[0.32em] text-orange-300'>
                  Trusted by Global Innovators & Leading Brands
                </p>
                <h2 className='mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl'>
                  End-to-End IT Solutions That Drive Results
                </h2>
                <p className='mt-4 max-w-2xl text-slate-400'>
                  From strategy to execution, we deliver solutions that grow
                  your business.
                </p>
              </div>
              <div className='grid gap-3 grid-cols-2 sm:grid-cols-4 items-center'>
                {[logoIcon, iconWeb, iconMobile, iconCloud].map((img, i) => (
                  <div
                    key={i}
                    className='flex items-center justify-center rounded-3xl bg-slate-950/80 p-3'
                  >
                    <img
                      src={img}
                      alt={`partner-${i}`}
                      className='h-8 w-auto'
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className='grid gap-6 md:grid-cols-4'>
              {stats.map((stat) => (
                <div key={stat.label} className='text-center'>
                  <div className='mx-auto flex h-32 w-32 items-center justify-center rounded-full border border-white/10 bg-[#0A0D12] shadow-lg shadow-slate-950/20'>
                    <p className='text-3xl font-extrabold text-orange-400'>
                      {stat.number}
                    </p>
                  </div>
                  <p className='mt-3 text-sm uppercase tracking-[0.28em] text-slate-400'>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='px-4 py-16 md:px-8 md:py-24'>
          <div className='mx-auto max-w-7xl'>
            <div className='mb-16 max-w-3xl'>
              <p className='text-sm uppercase tracking-[0.32em] text-orange-300'>
                Our Process
              </p>
              <h2 className='mt-4 text-4xl font-bold tracking-tight text-white'>
                Our Process
              </h2>
              <p className='mt-4 text-lg text-slate-400'>
                Clear steps. Smart execution. Reliable outcomes.
              </p>
            </div>
            <div className='grid gap-6 md:grid-cols-2'>
              {processes.map((process, idx) => (
                <button
                  key={process.title}
                  onClick={() => setActiveStep(activeStep === idx ? null : idx)}
                  className='w-full rounded-[2rem] border border-white/10 bg-[#0A0D12] p-6 text-left transition hover:border-orange-400/30'
                >
                  <div className='flex items-center justify-between gap-4'>
                    <div>
                      <p className='text-sm uppercase tracking-[0.32em] text-orange-300'>
                        Step {process.number}
                      </p>
                      <h3 className='mt-3 text-2xl font-semibold text-white'>
                        {process.title}
                      </h3>
                    </div>
                    <span
                      className={`text-2xl transition ${activeStep === idx ? 'rotate-180' : ''}`}
                    >
                      ⌄
                    </span>
                  </div>
                  {activeStep === idx && (
                    <p className='mt-5 text-slate-400'>{process.subtitle}</p>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className='bg-[#05070D] px-4 py-16 md:px-8 md:py-24'>
          <div className='mx-auto max-w-7xl'>
            <div className='mb-16 max-w-3xl'>
              <p className='text-sm uppercase tracking-[0.32em] text-orange-300'>
                Services
              </p>
              <h2 className='mt-4 text-4xl font-bold tracking-tight text-white'>
                Smart IT Solutions That Grow With You
              </h2>
              <p className='mt-4 text-lg text-slate-400'>
                Tailored tech to boost efficiency, security, and results.
              </p>
            </div>
            <div className='grid gap-6 md:grid-cols-3'>
              {services.map((service) => (
                <div
                  key={service.title}
                  className='rounded-[2rem] border border-white/10 bg-[#0A0D12] p-6 shadow-lg shadow-slate-950/20 transition hover:-translate-y-1 hover:border-orange-400/30'
                >
                  <div className='flex items-start gap-4'>
                    <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-orange-400'>
                      <img
                        src={serviceIconMap[service.title]}
                        alt={`${service.title} icon`}
                        className='h-8 w-8'
                      />
                    </div>
                    <div>
                      <h3 className='text-lg font-bold text-white'>
                        {service.title}
                      </h3>
                      <p className='mt-2 text-sm text-slate-400'>
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='px-4 py-16 md:px-8 md:py-24'>
          <div className='mx-auto max-w-7xl'>
            <div className='mb-16 max-w-3xl'>
              <p className='text-sm uppercase tracking-[0.32em] text-orange-300'>
                Built for Your Industry
              </p>
              <h2 className='mt-4 text-4xl font-bold tracking-tight text-white'>
                Built for Your Industry
              </h2>
              <p className='mt-4 text-lg text-slate-400'>
                We've helped companies across industries launch smarter, faster,
                and more securely.
              </p>
            </div>
            <div className='grid gap-12 lg:grid-cols-3'>
              {[
                {
                  title: 'Fintech',
                  description:
                    'Secure financial products built for modern payments and analytics.',
                  image: industry1,
                },
                {
                  title: 'E-Commerce',
                  description:
                    'Fast commerce platforms designed to convert visitors into loyal customers.',
                  image: industry2,
                },
                {
                  title: 'Healthcare',
                  description:
                    'Patient-first experiences that meet compliance and privacy standards.',
                  image: industry3,
                },
              ].map((industry) => (
                <div key={industry.title} className='space-y-5'>
                  <div className='flex items-center gap-3'>
                    <div className='h-8 w-1 rounded-full bg-orange-400' />
                    <h3 className='text-xl font-bold text-white'>
                      {industry.title}
                    </h3>
                  </div>
                  <p className='text-slate-400'>{industry.description}</p>
                  <div className='overflow-hidden rounded-[2rem] border border-[#252B37] bg-[#090B11]'>
                    <img
                      src={industry.image}
                      alt={industry.title}
                      className='h-72 w-full object-cover'
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='bg-[#05070D] px-4 py-16 md:px-8 md:py-24'>
          <div className='mx-auto max-w-7xl'>
            <div className='mb-16 max-w-3xl'>
              <p className='text-sm uppercase tracking-[0.32em] text-orange-300'>
                From Vision to Launch
              </p>
              <h2 className='mt-4 text-4xl font-bold tracking-tight text-white'>
                From Vision to Launch! Projects We're Proud Of
              </h2>
              <p className='mt-4 text-lg text-slate-400'>
                Take a closer look at our recent work powering startups,
                enterprises, and everything in between.
              </p>
            </div>
            <div className='grid gap-6 md:grid-cols-3'>
              {portfolioItems.map((item) => (
                <div
                  key={item.title}
                  className='group overflow-hidden rounded-[2rem] border border-white/10 bg-[#0A0D12] transition hover:-translate-y-1 hover:border-orange-400/30'
                >
                  <div className='relative h-72 w-full'>
                    <img
                      src={item.image}
                      alt={item.title}
                      className='h-full w-full object-cover'
                    />
                    <div className='absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-6 opacity-0 translate-y-6 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0'>
                      <div>
                        <p className='text-sm uppercase tracking-[0.32em] text-orange-300'>
                          {item.category}
                        </p>
                        <h3 className='text-xl font-bold text-white'>
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='px-4 py-16 md:px-8 md:py-24'>
          <div className='mx-auto max-w-7xl'>
            <div className='mb-16 text-center max-w-3xl'>
              <h2 className='text-4xl font-bold tracking-tight text-white'>
                What Partners Say About Working With Us
              </h2>
            </div>
            <div className='grid gap-6 md:grid-cols-3'>
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.author}
                  className='rounded-[2rem] border border-white/10 bg-[#0A0D12] p-8 shadow-lg shadow-slate-950/20 text-center max-w-lg mx-auto'
                >
                  <div className='mb-6 flex items-center justify-center gap-2 text-3xl text-orange-400'>
                    {Array.from({ length: testimonial.rating }).map(
                      (_, idx) => (
                        <span key={idx}>★</span>
                      )
                    )}
                  </div>
                  <p className='text-lg font-semibold text-white italic leading-snug'>
                    "{testimonial.quote}"
                  </p>
                  <div className='mt-8'>
                    <p className='font-bold text-white'>{testimonial.author}</p>
                    <p className='text-sm font-semibold text-orange-400'>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='bg-[#05070D] px-4 py-16 md:px-8 md:py-24'>
          <div className='mx-auto max-w-7xl'>
            <div className='grid gap-12 lg:grid-cols-[0.9fr_0.8fr]'>
              <div>
                <p className='text-sm uppercase tracking-[0.32em] text-orange-300'>
                  Need help? Start here.
                </p>
                <h2 className='mt-4 text-4xl font-bold tracking-tight text-white'>
                  Common questions, answered clearly.
                </h2>
                <p className='mt-4 text-lg text-slate-400'>
                  We provide answers for project scope, timelines, cost, and
                  collaboration process.
                </p>
                <div className='mt-8 space-y-4'>
                  {faqItems.map((item, idx) => (
                    <div
                      key={item.question}
                      className='rounded-[2rem] border border-white/10 bg-[#0A0D12] p-6'
                    >
                      <button
                        onClick={() =>
                          setActiveAccordion(
                            activeAccordion === idx ? null : idx
                          )
                        }
                        className='flex w-full justify-between items-start gap-4 text-left'
                      >
                        <h3 className='text-xl font-semibold text-white'>
                          {item.question}
                        </h3>
                        <span className='text-2xl text-orange-400'>
                          {activeAccordion === idx ? '−' : '+'}
                        </span>
                      </button>
                      {activeAccordion === idx && (
                        <p className='mt-4 text-slate-400'>{item.answer}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className='rounded-[2rem] border border-white/10 bg-orange-500/10 p-8'>
                <h3 className='text-3xl font-bold text-white'>
                  Let's talk it through
                </h3>
                <p className='mt-4 text-lg text-white/80'>
                  Book a free consultation with our team.
                </p>
                <button className='mt-8 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-slate-100'>
                  Free Consultation
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className='px-4 py-16 md:px-8 md:py-24'>
          <div className='mx-auto max-w-3xl'>
            <div className='mb-12 text-center'>
              <h2 className='text-4xl font-bold tracking-tight text-white'>
                Ready to Start? Let's Talk.
              </h2>
              <p className='mt-4 text-lg text-slate-400'>
                Tell us what you need, and we'll get back to you soon.
              </p>
            </div>

            {(formSubmitted || formError) && (
              <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4'>
                <div className='w-full max-w-md rounded-[2rem] border border-white/10 bg-[#0A0D12] p-8 text-center shadow-2xl shadow-black/40'>
                  <div className='mb-6 text-6xl'>✉️</div>
                  {formSubmitted ? (
                    <>
                      <h3 className='text-2xl font-bold text-white'>
                        Message Received!
                      </h3>
                      <p className='mt-4 text-slate-400'>
                        Thanks for reaching out — we'll get back to you as soon
                        as possible.
                      </p>
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className='mt-8 rounded-full bg-orange-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-orange-300'
                      >
                        Back to Home
                      </button>
                    </>
                  ) : (
                    <>
                      <h3 className='text-2xl font-bold text-white'>
                        Oops! Something went wrong.
                      </h3>
                      <p className='mt-4 text-slate-400'>
                        We couldn't send your message. Please try again.
                      </p>
                      <button
                        onClick={() => setFormError(false)}
                        className='mt-8 rounded-full bg-orange-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-orange-300'
                      >
                        Try Again
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className='space-y-8'>
              <div className='grid gap-6 md:grid-cols-2'>
                <label className='block text-sm font-semibold text-white'>
                  Name
                  <input
                    type='text'
                    required
                    className='mt-3 w-full rounded-2xl border border-white/10 bg-[#0A0D12] px-4 py-3 text-white outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400'
                  />
                </label>
                <label className='block text-sm font-semibold text-white'>
                  Email
                  <input
                    type='email'
                    required
                    className='mt-3 w-full rounded-2xl border border-white/10 bg-[#0A0D12] px-4 py-3 text-white outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400'
                  />
                </label>
              </div>

              <label className='block text-sm font-semibold text-white'>
                Message
                <textarea
                  required
                  rows={5}
                  className='mt-3 w-full rounded-2xl border border-white/10 bg-[#0A0D12] px-4 py-3 text-white outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400'
                />
              </label>

              <div className='rounded-[2rem] border border-white/10 bg-[#0A0D12] p-6'>
                <p className='text-sm font-semibold uppercase tracking-[0.32em] text-orange-300'>
                  Project type
                </p>
                <div className='mt-4 grid gap-3 sm:grid-cols-2'>
                  {[
                    'Web Development',
                    'Cloud Solutions',
                    'Software Development',
                    'Other',
                  ].map((option) => (
                    <label
                      key={option}
                      className='flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-[#090B11] px-4 py-4 text-sm text-white transition hover:border-orange-400/30'
                    >
                      <input
                        type='radio'
                        name='project-type'
                        className='h-4 w-4 accent-orange-400'
                      />
                      {option}
                    </label>
                  ))}
                </div>
                <button className='mt-6 w-full rounded-full bg-orange-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-orange-300'>
                  Send
                </button>
              </div>
            </form>
          </div>
        </section>

        <footer className='border-t border-white/10 bg-[#04060A] px-4 py-12 md:px-8 md:py-16'>
          <div className='mx-auto max-w-7xl'>
            <div className='grid gap-10 lg:grid-cols-2 lg:items-start'>
              <div>
                <p className='text-sm uppercase tracking-[0.32em] text-orange-300'>
                  Let's Discuss Your Ideas
                </p>
                <div className='mt-4 text-3xl font-bold text-white'>
                  <span className='text-orange-400'>Your</span> Logo
                </div>
              </div>
              <div className='flex flex-wrap gap-3 lg:justify-end'>
                {navigationItems.map((item) => (
                  <button
                    key={item}
                    className='rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white transition hover:border-orange-400/30'
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className='mt-10 border-t border-white/10 pt-8'>
              <div className='flex flex-wrap items-center justify-between gap-4'>
                <div className='flex gap-3'>
                  {[socFacebook, socInstagram, socLinkedin, socTiktok].map(
                    (src, idx) => (
                      <img
                        key={idx}
                        src={src}
                        alt={`social-${idx}`}
                        className='h-10 w-10 rounded-full border border-white/10 object-cover'
                      />
                    )
                  )}
                </div>
                <p className='text-sm text-slate-500'>
                  © 2026 Your Company. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Home;
