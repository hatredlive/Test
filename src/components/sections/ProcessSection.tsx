import { processSteps } from '../../data/process';

const ProcessSection = () => {
  return (
    <section
      id='process'
      className='mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8'
    >
      <div className='mx-auto max-w-3xl text-center'>
        <p className='text-sm font-semibold uppercase tracking-[0.3em] text-orange-300'>
          Our Process
        </p>
        <h2 className='mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
          Close steps. Smart execution. Reliable outcomes.
        </h2>
      </div>
      <div className='relative mt-14 grid gap-8 lg:grid-cols-2'>
        <div className='absolute left-1/2 top-10 hidden h-full w-px -translate-x-1/2 bg-white/10 lg:block' />
        {processSteps.map((step, index) => (
          <article
            key={step.id}
            className={`rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-lg shadow-slate-950/20 ${
              index % 2 === 0 ? 'lg:pr-10 lg:pl-6' : 'lg:pl-10 lg:pr-6'
            } relative`}
          >
            <div className='absolute left-0 top-6 hidden h-5 w-5 -translate-x-1/2 rounded-full bg-orange-500 shadow-lg shadow-orange-500/30 lg:block' />
            <div className='flex items-center gap-4'>
              <div className='flex h-14 w-14 items-center justify-center rounded-3xl bg-orange-500/10 text-xl font-bold text-orange-300'>
                {step.id}
              </div>
              <h3 className='text-xl font-semibold text-white'>{step.title}</h3>
            </div>
            <p className='mt-4 text-slate-400'>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProcessSection;
