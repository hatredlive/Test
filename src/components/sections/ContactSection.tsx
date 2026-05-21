import Button from '../ui/Button';

const ContactSection = () => {
  return (
    <section
      id='contact'
      className='mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8'
    >
      <div className='mx-auto max-w-3xl text-center'>
        <p className='text-sm font-semibold uppercase tracking-[0.3em] text-orange-300'>
          Ready to start?
        </p>
        <h2 className='mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl'>
          Ready to Start? Let’s Talk.
        </h2>
        <p className='mt-4 text-slate-400'>
          Tell us what you need and we’ll get back to you soon.
        </p>
      </div>
      <form
        className='mx-auto mt-12 grid gap-6 sm:grid-cols-2'
        onSubmit={(event) => event.preventDefault()}
      >
        <label className='flex w-full flex-col gap-2 text-sm text-slate-200'>
          Name
          <input
            className='rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-slate-100 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20'
            type='text'
            placeholder='Enter your name'
          />
        </label>
        <label className='flex w-full flex-col gap-2 text-sm text-slate-200'>
          Email
          <input
            className='rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-slate-100 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20'
            type='email'
            placeholder='Enter your email'
          />
        </label>
        <label className='sm:col-span-2 flex w-full flex-col gap-2 text-sm text-slate-200'>
          Message
          <textarea
            className='min-h-[150px] rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-slate-100 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20'
            placeholder='Tell us about your project'
          />
        </label>
        <div className='sm:col-span-2 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 text-slate-300 shadow-2xl shadow-slate-950/20'>
          <p className='text-sm font-semibold uppercase tracking-[0.3em] text-orange-300'>
            Project type
          </p>
          <div className='grid gap-3 sm:grid-cols-2'>
            {[
              'Web Development',
              'Cloud Solutions',
              'Software Development',
              'Other',
            ].map((option) => (
              <label
                key={option}
                className='cursor-pointer rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-sm transition hover:border-orange-500/30'
              >
                <input
                  className='mr-3 h-4 w-4 accent-orange-500'
                  type='radio'
                  name='project-type'
                />
                {option}
              </label>
            ))}
          </div>
          <Button
            type='submit'
            variant='primary'
            className='w-full text-center'
          >
            Send Message
          </Button>
        </div>
      </form>
    </section>
  );
};

export default ContactSection;
