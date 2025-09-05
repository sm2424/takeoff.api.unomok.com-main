import { LogoWithName } from '@/components/logo-name';

export const AuthHeader = () => (
  <div className="flex flex-col items-center gap-2 mb-7">
    <LogoWithName />

    <p className="text-muted-foreground font-semibold text-center">
      Admin Panel
    </p>
  </div>
);
