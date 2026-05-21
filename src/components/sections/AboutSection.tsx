const AboutSection = () => {
  return (
    <section className='mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8'>
      <div className='grid gap-12 lg:grid-cols-[0.95fr_0.85fr] lg:items-center'>
        <div>
          <p className='text-sm font-semibold uppercase tracking-[0.3em] text-orange-300'>
            About
          </p>
          <h2 className='mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
            We solve complex business problems with design-driven technology.
          </h2>
          <p className='mt-6 max-w-2xl text-slate-400'>
            Our team helps ambitious companies deliver high-performing digital
            products using lean delivery, modern architecture, and strong
            collaboration.
          </p>
        </div>
        <div className='grid gap-6 sm:grid-cols-2'>
          {[
            {
              title: 'Strategy First',
              description:
                'We align technology to product goals to make every solution measurable and effective.',
            },
            {
              title: 'Modern Engineering',
              description:
                'Scalable systems built with clean architecture, automation, and strong quality practices.',
            },
            {
              title: 'Design & Research',
              description:
                'Human-centered experiences that convert visitors into loyal customers and users.',
            },
            {
              title: 'Ongoing Support',
              description:
                'We stay engaged after launch with monitoring, optimization, and product growth support.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className='rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20'
            >
              <h3 className='text-xl font-semibold text-white'>{item.title}</h3>
              <p className='mt-3 text-slate-400'>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
