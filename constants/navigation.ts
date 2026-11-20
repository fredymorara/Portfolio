export interface NavLink {
  label: string;
  href: string;
}

/** The single source for both the desktop bar and the mobile dropdown. */
export const mainNavLinks: NavLink[] = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/#about' },
  { label: 'Stack', href: '/#stack' },
  { label: 'Education', href: '/education' },
  { label: 'Certificates', href: '/certificates' },
  { label: 'Contact', href: '/#contact' },
];

export const navSocialLinks: NavLink[] = [
  { label: 'GitHub', href: 'https://github.com/fredymorara/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/freddymorara/' },
];
