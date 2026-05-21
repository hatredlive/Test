import { stats } from '../../data/stats';

const StatsSection = () => {
  return (
    <section className='mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8'>
      <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
        {stats.map((item) => (
          <article
            key={item.id}
            className='rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 text-center shadow-xl shadow-slate-950/25'
          >
            <p className='text-5xl font-bold text-white'>{item.value}</p>
            <p className='mt-4 text-sm uppercase tracking-[0.22em] text-slate-400'>
              {item.label}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
