import { navItems } from '../../data/navigation';
import { companyInfo } from '../../data/company';
import Button from '../ui/Button';

const Navbar = () => {
  return (
    <header className='sticky top-0 z-30 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl'>
      <div className='mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6'>
        <div className='text-xl font-bold tracking-tight text-white'>
          {companyInfo.logoText}
        </div>
        <nav className='hidden items-center gap-8 md:flex'>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className='text-sm font-medium text-slate-300 transition hover:text-white'
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className='hidden md:block'>
          <Button variant='outline' size='sm' className='border-white/15'>
            Let’s talk
          </Button>
        </div>
        <div className='md:hidden'>
          <a
            href='#contact'
            className='rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-orange-400'
          >
            Talk
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
