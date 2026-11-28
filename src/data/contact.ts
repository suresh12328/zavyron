export interface SocialChannel {
  id: 'email' | 'whatsapp' | 'github' | 'linkedin' | 'facebook';
  label: string;
  handle: string;
  href: string;
  description: string;
}

/**
 * Single editable configuration file for all ZAVYRON contact channels and downloadable CV.
 * Update these values before deploying to production.
 */
export const CONTACT_CONFIG = {
  recipientEmail: 'contact@zavyron.tech',
  heading: "Let's Build Something Extraordinary.",
  subheading:
    'Have a concept, engineering question, or collaboration inquiry? Reach out directly through your preferred channel or prepare an email message below.',
  submissionNotice:
    'Frontend-only portfolio: submitting this form validates your message and opens your default email client via mailto: without storing any data on a server.',
  cvDownloadUrl: '/ZAVYRON-Overview-CV.pdf',
  cvFileName: 'ZAVYRON-Overview-CV.pdf',
  channels: [
    {
      id: 'email',
      label: 'Email',
      handle: 'contact@zavyron.tech',
      href: 'mailto:contact@zavyron.tech?subject=ZAVYRON%20Inquiry',
      description: 'Direct project and collaboration correspondence',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: 'Message via WhatsApp',
      href: 'https://wa.me/?text=Hello%20ZAVYRON%2C%20I%20would%20like%20to%20connect.',
      description: 'Quick direct messaging link (configure phone number in contact.ts)',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/zavyron',
      href: 'https://github.com',
      description: 'Code repositories, architecture experiments, and open templates',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/company/zavyron',
      href: 'https://www.linkedin.com',
      description: 'Professional updates and technology discussions',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'facebook.com/zavyron',
      href: 'https://www.facebook.com',
      description: 'Community updates and published technology insights',
    },
  ] as SocialChannel[],
} as const;
