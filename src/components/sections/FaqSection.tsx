import { faqs } from '../../data/faqs';

const FaqSection = () => {
  return (
    <section className='mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8'>
      <div className='grid gap-10 lg:grid-cols-[0.9fr_0.8fr]'>
        <div>
          <p className='text-sm font-semibold uppercase tracking-[0.3em] text-orange-300'>
            Need help? Start here.
          </p>
          <h2 className='mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
            Common questions, answered clearly.
          </h2>
          <p className='mt-4 text-slate-400'>
            We provide answers for project scope, timelines, cost, and
            collaboration process.
          </p>
          <div className='mt-8 space-y-4'>
            {faqs.map((item) => (
              <div
                key={item.id}
                className='rounded-3xl border border-white/10 bg-slate-950/80 p-5'
              >
                <h3 className='text-base font-semibold text-white'>
                  {item.question}
                </h3>
                <p className='mt-3 text-slate-400'>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
        <div className='rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20'>
          <div className='rounded-3xl bg-slate-900/80 p-6'>
            <p className='text-sm uppercase tracking-[0.3em] text-orange-300'>
              Let’s talk it through
            </p>
            <h3 className='mt-4 text-2xl font-bold text-white'>
              Speak to a product expert within just hours.
            </h3>
            <p className='mt-4 text-slate-400'>
              Start planning your next digital product with clarity, speed, and
              confidence.
            </p>
            <div className='mt-8 space-y-4'>
              <div className='rounded-3xl bg-slate-950/70 p-4'>
                <p className='text-base font-semibold text-white'>
                  Free Consultation
                </p>
                <p className='mt-2 text-sm text-slate-400'>
                  Book a quick call with our senior experts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
