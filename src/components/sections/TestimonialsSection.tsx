import { testimonials } from '../../data/testimonials';

const TestimonialsSection = () => {
  return (
    <section
      id='testimonials'
      className='mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8'
    >
      <div className='mx-auto max-w-3xl text-center'>
        <p className='text-sm font-semibold uppercase tracking-[0.3em] text-orange-300'>
          Client Stories
        </p>
        <h2 className='mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
          What Partners Say About Working With Us
        </h2>
      </div>
      <div className='mt-12 grid gap-6 md:grid-cols-3'>
        {testimonials.map((item) => (
          <article
            key={item.id}
            className='rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/20'
          >
            <div className='flex items-center gap-4'>
              <div className='flex h-14 w-14 items-center justify-center rounded-full bg-orange-500/10 text-xl text-orange-300'>
                “
              </div>
              <div>
                <p className='text-lg font-semibold text-white'>{item.name}</p>
                <p className='text-sm text-slate-400'>
                  {item.role} • {item.company}
                </p>
              </div>
            </div>
            <p className='mt-6 text-slate-300'>{item.quote}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
