import { trustedLogos, companyInfo } from '../../data/company';

const TrustedSection = () => {
  return (
    <section className='mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8'>
      <div className='rounded-4xl border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-slate-950/20 sm:p-10'>
        <div className='flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between'>
          <div>
            <p className='text-sm font-semibold uppercase tracking-[0.3em] text-orange-300'>
              Trusted work
            </p>
            <h2 className='mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
              {companyInfo.trustedHeadline}
            </h2>
            <p className='mt-4 max-w-2xl text-slate-400'>
              {companyInfo.trustedDescription}
            </p>
          </div>
          <div className='grid gap-3 sm:grid-cols-2 md:grid-cols-4'>
            {trustedLogos.map((logo) => (
              <span
                key={logo}
                className='rounded-3xl bg-slate-900 px-4 py-3 text-sm font-medium text-slate-300 shadow-sm shadow-black/10'
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedSection;
