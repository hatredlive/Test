import { trustedLogos } from '../../data/company';

const Footer = () => {
  return (
    <footer className='border-t border-white/10 bg-slate-950/90 py-16'>
      <div className='mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 sm:px-6 md:flex-row md:items-start md:justify-between'>
        <div className='max-w-xl space-y-4'>
          <div className='text-2xl font-bold text-white'>Your Logo</div>
          <p className='max-w-md text-slate-400'>
            We build strategy-led digital products for companies that thrive on
            innovation, performance, and meaningful customer outcomes.
          </p>
        </div>

        <div className='grid gap-6 sm:grid-cols-2 md:grid-cols-3'>
          <div>
            <h3 className='text-sm font-semibold uppercase tracking-[0.18em] text-slate-400'>
              Services
            </h3>
            <ul className='mt-4 space-y-3 text-slate-300'>
              <li>Web Development</li>
              <li>Mobile Apps</li>
              <li>UI/UX Design</li>
            </ul>
          </div>
          <div>
            <h3 className='text-sm font-semibold uppercase tracking-[0.18em] text-slate-400'>
              Company
            </h3>
            <ul className='mt-4 space-y-3 text-slate-300'>
              <li>About</li>
              <li>Projects</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h3 className='text-sm font-semibold uppercase tracking-[0.18em] text-slate-400'>
              Partners
            </h3>
            <div className='mt-4 flex flex-wrap gap-2 text-xs text-slate-400'>
              {trustedLogos.slice(0, 4).map((logo) => (
                <span key={logo} className='rounded-full bg-white/5 px-3 py-1'>
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className='mx-auto mt-10 max-w-7xl px-4 text-center text-xs text-slate-500 sm:px-6'>
        © 2026 Your Company. Crafted for modern digital experiences.
      </div>
    </footer>
  );
};

export default Footer;
