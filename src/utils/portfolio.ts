import { BRAND, ROUTE_META, type RouteMeta, type RoutePath } from '../data/brand';
import type { ArticleCategory, ArticleItem } from '../data/articles';
import type { ProjectCategory, ProjectItem } from '../data/projects';

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  } else if (subject.length > 150) {
    errors.subject = 'Subject must be 150 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  } else if (message.length > 3000) {
    errors.message = 'Message must be 3000 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoUrl(recipient: string, input: ContactFormInput): string {
  const subject = encodeURIComponent(`[ZAVYRON Portfolio] ${input.subject.trim()}`);
  const body = encodeURIComponent(
    `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\n\nMessage:\n${input.message.trim()}`
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterArticles(
  articles: ArticleItem[],
  category: ArticleCategory,
  searchQuery = ''
): ArticleItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return articles.filter((article) => {
    const categoryMatch = category === 'All' || article.category === category;
    if (!categoryMatch) return false;
    if (!normalizedQuery) return true;
    return (
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function normalizeRoutePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned in ROUTE_META) {
    return cleaned as RoutePath;
  }
  return '/';
}

export function getRouteMeta(pathname: string): RouteMeta {
  const normalized = normalizeRoutePath(pathname);
  return ROUTE_META[normalized];
}

export interface PassphraseAssessment {
  length: number;
  entropyBits: number;
  strengthLabel: 'Weak' | 'Fair' | 'Strong' | 'Very Strong';
  recommendations: string[];
}

/**
 * Pure educational client-side passphrase entropy estimator for the Cyber Lab.
 * Never transmits or logs input anywhere.
 */
export function assessPassphraseEducation(sample: string): PassphraseAssessment {
  const length = sample.length;
  if (length === 0) {
    return {
      length: 0,
      entropyBits: 0,
      strengthLabel: 'Weak',
      recommendations: ['Enter a hypothetical sample phrase to inspect entropy estimation concepts.'],
    };
  }

  let poolSize = 0;
  const hasLower = /[a-z]/.test(sample);
  const hasUpper = /[A-Z]/.test(sample);
  const hasDigits = /[0-9]/.test(sample);
  const hasSymbols = /[^a-zA-Z0-9]/.test(sample);

  if (hasLower) poolSize += 26;
  if (hasUpper) poolSize += 26;
  if (hasDigits) poolSize += 10;
  if (hasSymbols) poolSize += 32;

  const entropyBits = Math.round(length * Math.log2(Math.max(poolSize, 1)));
  const recommendations: string[] = [];

  if (length < 12) {
    recommendations.push('Increase length to 12–16+ characters (length dominates entropy).');
  }
  if (!hasUpper || !hasLower) {
    recommendations.push('Mix uppercase and lowercase characters.');
  }
  if (!hasDigits) {
    recommendations.push('Include numeric digits or multi-word passphrases.');
  }
  if (!hasSymbols) {
    recommendations.push('Add punctuation or special symbols for a larger character pool.');
  }
  if (recommendations.length === 0) {
    recommendations.push('Good character diversity and length. Pair with MFA for production accounts.');
  }

  let strengthLabel: PassphraseAssessment['strengthLabel'] = 'Weak';
  if (entropyBits >= 80 && length >= 14) {
    strengthLabel = 'Very Strong';
  } else if (entropyBits >= 60 && length >= 12) {
    strengthLabel = 'Strong';
  } else if (entropyBits >= 40) {
    strengthLabel = 'Fair';
  }

  return {
    length,
    entropyBits,
    strengthLabel,
    recommendations,
  };
}

export interface PipelineSimulationResult {
  sanitizedPrompt: string;
  detectedIntent: string;
  guardrailStatus: 'Pass' | 'Trimmed' | 'Blocked Empty';
  structuredPreview: string;
}

/**
 * Pure educational AI Lab simulator demonstrating deterministic input validation
 * and structured JSON output framing without external API calls.
 */
export function simulateAiPipeline(rawInput: string): PipelineSimulationResult {
  const cleaned = rawInput.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!cleaned) {
    return {
      sanitizedPrompt: '',
      detectedIntent: 'none',
      guardrailStatus: 'Blocked Empty',
      structuredPreview: JSON.stringify(
        {
          brand: BRAND.name,
          status: 'rejected',
          reason: 'Input must contain non-whitespace characters.',
        },
        null,
        2
      ),
    };
  }

  const maxLen = 160;
  const wasTrimmed = cleaned.length > maxLen;
  const sanitizedPrompt = wasTrimmed ? cleaned.slice(0, maxLen) : cleaned;
  const lower = sanitizedPrompt.toLowerCase();

  let detectedIntent = 'general_architecture';
  if (lower.includes('security') || lower.includes('owasp') || lower.includes('tls')) {
    detectedIntent = 'defensive_security_guidance';
  } else if (lower.includes('cloud') || lower.includes('deploy') || lower.includes('docker')) {
    detectedIntent = 'cloud_deployment_blueprint';
  } else if (lower.includes('react') || lower.includes('web') || lower.includes('ui')) {
    detectedIntent = 'frontend_architecture';
  }

  return {
    sanitizedPrompt,
    detectedIntent,
    guardrailStatus: wasTrimmed ? 'Trimmed' : 'Pass',
    structuredPreview: JSON.stringify(
      {
        brand: BRAND.name,
        intent: detectedIntent,
        sanitizedLength: sanitizedPrompt.length,
        guardrailCheck: wasTrimmed ? 'truncated_to_policy_limit' : 'schema_valid',
        outputPolicy: 'deterministic_educational_preview',
      },
      null,
      2
    ),
  };
}
