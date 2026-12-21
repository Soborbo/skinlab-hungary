// GYIK szerkezet: kategóriák és kérdéssorrend, egy helyen.
//
// Kétféle kérdés van:
//  - { key }   : a 19 alapkérdés, mind a 9 nyelven az i18n JSON `faq` ágában (faq.<key> q/a pár).
//  - { extra } : a bővítés kérdései, nyelvenkénti típusos fájlban (./hu.ts). Amelyik nyelvben
//                nincs meg egy extra kérdés, ott az a kérdés nem jelenik meg (nincs magyar
//                szöveg a nem magyar oldalon). Új nyelvhez: ./<nyelv>.ts + felvétel az EXTRAS-ba.
import { t, type Locale } from '../../i18n/ui';
import { faqExtrasHu } from './hu';

export interface FaqExtra {
  q: string;
  a: string;
  /** Jóváhagyásra vár: éles buildben nem jelenik meg. */
  pending?: boolean;
}
export type FaqExtras = Record<string, FaqExtra>;

type FaqRef = { key: string } | { extra: string };

interface FaqCategoryDef {
  id: string;
  /** i18n kulcs a kategória nevéhez */
  labelKey: string;
  items: FaqRef[];
}

const k = (key: string): FaqRef => ({ key });
const x = (extra: string): FaqRef => ({ extra });

export const FAQ_STRUCTURE: FaqCategoryDef[] = [
  {
    id: 'rendeles-szallitas',
    labelKey: 'faq.category.orderShipping',
    items: [k('orderShipping.1'), x('stock'), x('afterOrder'), x('quote'), k('orderShipping.2'), k('orderShipping.4'), x('accessories'), x('color')],
  },
  {
    id: 'fizetes-finanszirozas',
    labelKey: 'faq.category.payment',
    items: [k('orderShipping.3'), x('installment'), x('discount'), x('plasmaPrice'), x('invoice'), x('transfer'), x('depositConfirm'), x('euro')],
  },
  {
    id: 'bemutatoterem',
    labelKey: 'faq.category.showroom',
    items: [k('general.3'), x('saturday'), x('whichDevices'), x('onlineDemo'), x('reschedule'), x('companion'), x('ownModel')],
  },
  {
    id: 'garancia-szerviz',
    labelKey: 'faq.category.warrantyService',
    items: [k('warrantyService.1'), k('warrantyService.2'), k('warrantyService.3'), k('warrantyService.4'), x('toService'), x('maintenance'), x('wearParts')],
  },
  {
    id: 'kepzesek',
    labelKey: 'faq.category.training',
    items: [k('training.4'), x('trainingPrice'), k('training.1'), k('training.2'), k('training.3'), x('trainingPlace'), x('groupSize')],
  },
  {
    id: 'termekek',
    labelKey: 'faq.category.products',
    items: [k('products.2'), k('products.3'), x('fluids'), x('starter'), x('electro'), x('argon'), x('skinSubscription'), x('skinMeasure'), x('ledDome')],
  },
  {
    id: 'biztonsag-dokumentacio',
    labelKey: 'faq.category.safety',
    items: [k('products.4'), k('products.1'), x('ce'), x('documents'), x('medical'), x('ndyagScope'), x('plasmaSafety'), x('plasmaTemp'), x('biopen'), x('plasmaAfter'), x('plasmaParams')],
  },
  {
    id: 'altalanos',
    labelKey: 'faq.category.general',
    items: [k('general.1'), k('general.2')],
  },
];

const EXTRAS: Partial<Record<Locale, FaqExtras>> = {
  hu: faqExtrasHu,
};

export interface ResolvedFaq {
  id: string;
  question: string;
  /** Bekezdésekre bontott válasz */
  answer: string[];
  pending: boolean;
}
export interface ResolvedFaqCategory {
  id: string;
  label: string;
  questions: ResolvedFaq[];
}

function fill(text: string, params: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (m, name) => params[name] ?? m);
}

const paragraphs = (text: string) => text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

/**
 * A megjelenítendő GYIK az adott nyelven.
 * @param includePending jóváhagyásra váró kérdések is (csak fejlesztői előnézethez)
 */
export function getFaq(
  locale: Locale,
  params: Record<string, string>,
  includePending = false
): ResolvedFaqCategory[] {
  const extras = EXTRAS[locale] ?? {};

  return FAQ_STRUCTURE.map((category) => {
    const questions: ResolvedFaq[] = [];
    for (const ref of category.items) {
      if ('key' in ref) {
        const [group, n] = ref.key.split('.');
        questions.push({
          id: `${group}-${n}`,
          question: t(locale, `faq.${group}.q${n}`),
          answer: paragraphs(t(locale, `faq.${group}.a${n}`, params)),
          pending: false,
        });
        continue;
      }
      const extra = extras[ref.extra];
      if (!extra) continue;
      if (extra.pending && !includePending) continue;
      questions.push({
        id: ref.extra,
        question: extra.q,
        answer: paragraphs(fill(extra.a, params)),
        pending: Boolean(extra.pending),
      });
    }
    return { id: category.id, label: t(locale, category.labelKey), questions };
  }).filter((category) => category.questions.length > 0);
}
