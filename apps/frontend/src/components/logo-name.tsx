import Logo from '@/assets/logo.png';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export const LogoWithName = ({ className }: { className?: string }) => {
  return (
    <div className={cn('flex gap-2 items-center', className)}>
      <Image src={Logo} alt="Logo" width={30} height={30} />

      <h1 className="text-3xl font-bold tracking-tight text-center">
        <span className="text-primary">QuickPlans</span>AI
      </h1>
    </div>
  );
};
