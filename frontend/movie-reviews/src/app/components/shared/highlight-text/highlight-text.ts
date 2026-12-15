import { Component, computed, input } from '@angular/core';

export interface TextPart {
  text: string;
  match: boolean;
}

/**
 * Renders text with every case-insensitive occurrence of `term` wrapped in <mark>.
 * Builds the output from text parts (no innerHTML), so user text can't inject HTML.
 */
@Component({
  selector: 'app-highlight-text',
  imports: [],
  templateUrl: './highlight-text.html',
  styleUrl: './highlight-text.scss',
})
export class HighlightText {
  text = input<string | null | undefined>('');
  term = input<string | null | undefined>('');

  parts = computed<TextPart[]>(() => splitByTerm(this.text() ?? '', this.term() ?? ''));
}

export function splitByTerm(text: string, term: string): TextPart[] {
  const query = term.trim();
  if (!text) {
    return [];
  }
  if (!query) {
    return [{ text, match: false }];
  }

  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const lowerQuery = query.toLowerCase();

  return text
    .split(new RegExp(`(${escaped})`, 'gi'))
    .filter((part) => part !== '')
    .map((part) => ({ text: part, match: part.toLowerCase() === lowerQuery }));
}

export function containsTerm(text: string | null | undefined, term: string | null | undefined): boolean {
  const query = term?.trim().toLowerCase();
  return !!query && !!text && text.toLowerCase().includes(query);
}
