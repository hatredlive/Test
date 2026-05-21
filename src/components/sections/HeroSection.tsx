import Button from '../ui/Button';
import { companyInfo } from '../../data/company';
import heroImage from '../../assets/Image Hero/Property 1=Light.png';

const HeroSection = () => {
  return (
    <section
      id='home'
      className='relative overflow-hidden px-4 pt-20 sm:px-6 lg:px-8'
    >
      <div className='absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-orange-500/15 to-transparent blur-3xl' />
      <div className='mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center'>
        <div className='relative z-10'>
          <span className='inline-flex rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-orange-300 ring-1 ring-white/10'>
            Your Tech Partner
          </span>
          <h1 className='mt-8 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl'>
            {companyInfo.heroHeadline}
          </h1>
          <p className='mt-6 max-w-2xl text-lg leading-8 text-slate-300'>
            {companyInfo.heroSubheadline}
          </p>
          <div className='mt-10 flex flex-col gap-4 sm:flex-row'>
            <Button className='shadow-orange-500/20' size='lg'>
              {companyInfo.heroCta}
            </Button>
            <a
              href='#contact'
              className='inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10'
            >
              Free Consultation
            </a>
          </div>
          <div className='mt-14 space-y-4'>
            <p className='text-sm uppercase tracking-[0.28em] text-slate-500'>
              Trusted by global innovators & leading brands
            </p>
            <div className='grid grid-cols-2 gap-3 text-sm text-slate-400 sm:grid-cols-4'>
              <span className='rounded-3xl bg-white/5 px-3 py-2'>Inowork</span>
              <span className='rounded-3xl bg-white/5 px-3 py-2'>Zoom</span>
              <span className='rounded-3xl bg-white/5 px-3 py-2'>
                Databricks
              </span>
              <span className='rounded-3xl bg-white/5 px-3 py-2'>Dropbox</span>
            </div>
          </div>
        </div>

        <div className='relative z-10 mx-auto flex max-w-lg justify-center'>
          <div className='relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-4 shadow-2xl shadow-orange-500/10 sm:p-6'>
            <div className='absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,140,0,0.22),_transparent_45%)]' />
            <img
              src={heroImage}
              alt='Hero illustration'
              className='relative w-full rounded-[1.5rem] object-cover'
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
