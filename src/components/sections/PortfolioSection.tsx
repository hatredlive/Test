import { portfolioProjects } from '../../data/portfolio';

const PortfolioSection = () => {
  return (
    <section
      id='portfolio'
      className='mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8'
    >
      <div className='mx-auto max-w-3xl text-center'>
        <p className='text-sm font-semibold uppercase tracking-[0.3em] text-orange-300'>
          From Vision to Launch
        </p>
        <h2 className='mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
          Projects We’re Proud Of
        </h2>
        <p className='mt-4 text-slate-400'>
          Take a closer look at recent work delivering smart digital products
          that grow performance and trust.
        </p>
      </div>
      <div className='mt-12 grid gap-6 lg:grid-cols-3'>
        {portfolioProjects.map((project) => (
          <article
            key={project.id}
            className='overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-2xl shadow-slate-950/20 transition hover:-translate-y-1'
          >
            <img
              src={project.image}
              alt={project.title}
              className='h-64 w-full object-cover'
            />
            <div className='space-y-3 p-6'>
              <p className='text-sm uppercase tracking-[0.22em] text-orange-300'>
                {project.category}
              </p>
              <h3 className='text-xl font-semibold text-white'>
                {project.title}
              </h3>
              <p className='text-sm text-slate-400'>{project.status}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default PortfolioSection;
