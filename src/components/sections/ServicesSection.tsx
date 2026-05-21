import { services } from '../../data/services';

const ServicesSection = () => {
  return (
    <section
      id='services'
      className='mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8'
    >
      <div className='mx-auto max-w-3xl text-center'>
        <p className='text-sm font-semibold uppercase tracking-[0.3em] text-orange-300'>
          Services
        </p>
        <h2 className='mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
          Smart IT Solutions That Grow With You
        </h2>
        <p className='mt-4 text-slate-400'>
          Tailored tech to boost efficiency, security, and resilience for
          ambitious teams.
        </p>
      </div>
      <div className='mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3'>
        {services.map((service) => (
          <article
            key={service.id}
            className='group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20 transition duration-300 hover:-translate-y-1 hover:border-orange-500/30'
          >
            <div className='flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-500/10 text-2xl'>
              <img
                src={service.icon}
                alt={service.title}
                className='h-10 w-10 object-contain'
              />
            </div>
            <h3 className='mt-6 text-xl font-semibold text-white'>
              {service.title}
            </h3>
            <p className='mt-3 text-slate-400'>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
