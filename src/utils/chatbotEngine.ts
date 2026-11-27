import knowledgeBase from '../data/chatbotKnowledgeBase.json';

export interface ChatbotActionLink {
  label: string;
  to?: string;
  href?: string;
}

export interface ChatbotEntry {
  id: string;
  category: string;
  keywords: string[];
  phrases: string[];
  priority: number;
  answer: string;
  actions: ChatbotActionLink[];
  followUps: string[];
}

export interface ChatbotResponse {
  matched: boolean;
  entryId: string;
  category: string;
  answer: string;
  actions: ChatbotActionLink[];
  followUps: string[];
  score: number;
}

interface KnowledgeBaseSchema {
  metadata: {
    brandName: string;
    shortName: string;
    welcomeMessage: string;
    fallbackMessage: string;
    suggestedQuestions: string[];
  };
  synonyms: Record<string, string[]>;
  disallowedUnverifiedTopics: string[];
  entries: ChatbotEntry[];
}

const kb = knowledgeBase as KnowledgeBaseSchema;

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'was',
  'were',
  'am',
  'be',
  'been',
  'to',
  'of',
  'in',
  'on',
  'at',
  'for',
  'with',
  'by',
  'from',
  'or',
  'and',
  'but',
  'can',
  'could',
  'would',
  'should',
  'will',
  'do',
  'does',
  'did',
  'me',
  'my',
  'your',
  'you',
  'we',
  'us',
  'our',
  'tell',
  'please',
  'give',
  'show',
  'some',
  'any',
  'what',
  'which',
]);

const SPELLING_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\barchitec\w*\b/g, 'architecture'],
  [/\binteri?er\b|\bintrior\b|\binteror\b/g, 'interior'],
  [/\brennovat\w*\b|\brenovatn\b/g, 'renovation'],
  [/\bconstructon\b|\bconstrction\b|\bcontruct\w*\b/g, 'construction'],
  [/\bbrocher\b|\bbrochur\b|\bbroshure\b|\bbrouchre\b/g, 'brochure'],
  [/\bprojct\w*\b/g, 'projects'],
  [/\bportfolo\b|\bporfolio\b/g, 'portfolio'],
  [/\bcontct\b|\bcontat\b/g, 'contact'],
  [/\badress\b|\badres\b/g, 'address'],
  [/\blocton\b|\bloction\b|\blocaton\b/g, 'location'],
  [/\bphil?osoph?y\b|\bphlosophy\b|\bphilosofy\b/g, 'philosophy'],
  [/\bwalkthru\b|\bwalktrough\b/g, 'walkthrough'],
  [/\btenement\b/g, 'tenament'],
  [/\bsaloon\b/g, 'salon'],
  [/\b3\s+d\b/g, '3d'],
  [/\b4bhk\b/g, '4 bhk'],
  [/\b3bhk\b/g, '3 bhk'],
  [/\bplz\b|\bpls\b/g, 'please'],
  [/\b(phone|contact|mobile|mob|ph|tel)\s+no\.?\b/g, '$1 number'],
];

const FUZZY_VOCABULARY: string[] = Array.from(
  new Set([
    ...Object.keys(kb.synonyms),
    ...Object.values(kb.synonyms).flat(),
    ...kb.entries.flatMap((entry) => entry.keywords),
  ])
)
  .map((term) => term.toLowerCase().trim())
  .filter((term) => term.length >= 5 && !term.includes(' '));

function levenshtein(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 1) return 2;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dp: number[] = Array.from({ length: cols }, (_, j) => j);

  for (let i = 1; i < rows; i++) {
    let prevDiag = dp[0];
    dp[0] = i;
    for (let j = 1; j < cols; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prevDiag;
      } else {
        dp[j] = 1 + Math.min(prevDiag, dp[j], dp[j - 1]);
      }
      prevDiag = temp;
    }
  }
  return dp[b.length];
}

export function normalizeQuery(raw: string): string {
  let text = raw
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[-_/]/g, ' ')
    .replace(/[^a-z0-9+.\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  for (const [pattern, replacement] of SPELLING_REPLACEMENTS) {
    text = text.replace(pattern, replacement);
  }

  return text.replace(/\s+/g, ' ').trim();
}

function tokenizeAndExpand(normalized: string): {
  tokens: string[];
  meaningfulTokens: string[];
  matchedGroups: Set<string>;
} {
  const rawTokens = normalized.split(' ').filter(Boolean);

  // Correct small 1-char typos on longer words against studio vocabulary
  const tokens = rawTokens.map((tok) => {
    if (tok.length < 5 || FUZZY_VOCABULARY.includes(tok)) return tok;
    for (const vocab of FUZZY_VOCABULARY) {
      if (levenshtein(tok, vocab) <= 1) {
        return vocab;
      }
    }
    return tok;
  });

  const meaningfulTokens = tokens.filter((t) => !STOP_WORDS.has(t));
  const correctedText = tokens.join(' ');
  const matchedGroups = new Set<string>();

  for (const [group, words] of Object.entries(kb.synonyms)) {
    for (const word of words) {
      const cleanWord = word.toLowerCase();
      if (cleanWord.includes(' ')) {
        if (correctedText.includes(cleanWord)) matchedGroups.add(group);
      } else if (tokens.includes(cleanWord)) {
        matchedGroups.add(group);
      }
    }
  }

  return { tokens, meaningfulTokens, matchedGroups };
}

function containsWholeTerm(haystack: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`).test(haystack);
}

function isUnverifiedTopicRequest(normalizedText: string): boolean {
  if (!normalizedText) return false;
  if (/\bhow much\b/.test(normalizedText) && /\b(cost|price|fee|charge|rate|budget)\b/.test(normalizedText)) {
    return true;
  }
  for (const topic of kb.disallowedUnverifiedTopics) {
    if (containsWholeTerm(normalizedText, topic)) {
      return true;
    }
  }
  return false;
}

export function getChatbotMetadata() {
  return kb.metadata;
}

export function resolveChatbotAnswer(userMessage: string): ChatbotResponse {
  const normalized = normalizeQuery(userMessage);

  if (!normalized) {
    return {
      matched: false,
      entryId: 'fallback',
      category: 'Studio Assistance',
      answer: kb.metadata.fallbackMessage,
      actions: [{ label: 'Contact WHITE SPACE', to: '/contact' }],
      followUps: kb.metadata.suggestedQuestions.slice(0, 3),
      score: 0,
    };
  }

  if (isUnverifiedTopicRequest(normalized)) {
    return {
      matched: false,
      entryId: 'fallback_unverified',
      category: 'Studio Assistance',
      answer: kb.metadata.fallbackMessage,
      actions: [
        { label: 'Contact WHITE SPACE', to: '/contact' },
        { label: 'Call +91 7405043570', href: 'tel:+917405043570' },
      ],
      followUps: [
        'What services do you offer?',
        'How does your design process work?',
        'Where is your office & how to contact?',
      ],
      score: 0,
    };
  }

  const { tokens, meaningfulTokens, matchedGroups } = tokenizeAndExpand(normalized);
  const correctedText = tokens.join(' ');

  let bestEntry: ChatbotEntry | null = null;
  let bestScore = 0;

  for (const entry of kb.entries) {
    let score = 0;

    // 1. Phrase matching (highest signal)
    for (const rawPhrase of entry.phrases) {
      const phrase = normalizeQuery(rawPhrase);
      if (!phrase) continue;
      if (correctedText === phrase || normalized === phrase) {
        score += 14;
      } else if (containsWholeTerm(correctedText, phrase)) {
        score += 9;
      }
    }

    // 2. Keyword matching
    let matchedKeywordCount = 0;
    for (const rawKw of entry.keywords) {
      const kw = normalizeQuery(rawKw);
      if (!kw) continue;
      if (kw.includes(' ')) {
        if (containsWholeTerm(correctedText, kw)) {
          score += 5.5;
          matchedKeywordCount++;
        }
      } else if (tokens.includes(kw)) {
        const isGeneric = STOP_WORDS.has(kw) || kw.length <= 2;
        score += isGeneric ? 2 : 4.5;
        matchedKeywordCount++;
      } else if (meaningfulTokens.some((tok) => tok.length >= 4 && kw.startsWith(tok))) {
        score += 2.2;
        matchedKeywordCount++;
      }
    }

    // 3. Synonym cluster overlap
    let entryGroupMatches = 0;
    for (const group of matchedGroups) {
      const groupWords = kb.synonyms[group] || [];
      const entryText = `${entry.category} ${entry.keywords.join(' ')} ${entry.phrases.join(' ')}`.toLowerCase();
      if (groupWords.some((w) => containsWholeTerm(entryText, w.toLowerCase()))) {
        entryGroupMatches++;
      }
    }
    if (entryGroupMatches > 0) {
      score += entryGroupMatches * 2.5;
    }

    // Penalize pure greeting fallback if another specific topic matched meaningfully
    if (entry.id === 'greeting' && meaningfulTokens.length > 2 && matchedKeywordCount <= 1) {
      score *= 0.35;
    }

    if (score > 0) {
      score += entry.priority * 0.25;
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  const MIN_CONFIDENCE_SCORE = 3.5;

  if (!bestEntry || bestScore < MIN_CONFIDENCE_SCORE) {
    return {
      matched: false,
      entryId: 'fallback',
      category: 'Studio Assistance',
      answer: kb.metadata.fallbackMessage,
      actions: [{ label: 'Contact WHITE SPACE', to: '/contact' }],
      followUps: kb.metadata.suggestedQuestions.slice(0, 3),
      score: bestScore,
    };
  }

  return {
    matched: true,
    entryId: bestEntry.id,
    category: bestEntry.category,
    answer: bestEntry.answer,
    actions: bestEntry.actions,
    followUps: bestEntry.followUps,
    score: bestScore,
  };
}
