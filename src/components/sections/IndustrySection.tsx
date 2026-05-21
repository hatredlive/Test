import { industries } from '../../data/industries';

const IndustrySection = () => {
  return (
    <section className='mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-3xl text-center'>
        <p className='text-sm font-semibold uppercase tracking-[0.3em] text-orange-300'>
          Built for Your Industry
        </p>
        <h2 className='mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
          We help companies across modern finance, healthcare, and commerce
          scale faster.
        </h2>
      </div>
      <div className='mt-12 grid gap-6 lg:grid-cols-3'>
        {industries.map((industry) => (
          <article
            key={industry.id}
            className='overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-2xl shadow-slate-950/20'
          >
            <img
              src={industry.image}
              alt={industry.title}
              className='h-48 w-full object-cover'
            />
            <div className='space-y-4 p-6'>
              <p className='text-sm font-semibold uppercase tracking-[0.22em] text-orange-300'>
                {industry.title}
              </p>
              <h3 className='text-2xl font-semibold text-white'>
                {industry.title} Solutions
              </h3>
              <p className='text-slate-400'>{industry.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default IndustrySection;
