'use client';

import Link from 'next/link';

export const TermsAndPrivacy = () => {
  const TermsAndConditions = () => {
    return (
      <Link
        href={'https://www.quickplans.us/terms'}
        target="_blank"
        className="hover:underline text-primary"
      >
        Terms & Conditions
      </Link>
    );
  };

  const PrivacyPolicy = () => {
    return (
      <Link
        href={'https://www.quickplans.us/privacy'}
        target="_blank"
        className="hover:underline  text-primary"
      >
        Privacy Policy
      </Link>
    );
  };

  return (
    <div className="text-sm text-center text-muted-foreground">
      By clicking, I accept <TermsAndConditions /> and <PrivacyPolicy />
    </div>
  );
};
