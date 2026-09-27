import { CIVIC_SERVICE_CATALOG } from '../data/civicServiceCatalog.js';
import { TaskParser } from './taskParser.js';
import { MultilingualService } from './multilingualService.js';

/**
 * Service for dynamically matching and scoring civic task suggestions
 * Supports prefix matching, partial matching, keyword matching, and typo tolerance.
 */
export class CivicSuggestionService {
  /**
   * Get ranked suggestions for a user query
   * @param {string} query - The raw or partial user query
   * @param {number} maxResults - Maximum suggestions to return (default 7)
   * @returns {Array<Object>} Ranked suggestions
   */
  static getSuggestions(query, maxResults = 7) {
    if (!query || typeof query !== 'string') return [];
    const trimmed = query.trim();
    if (trimmed.length < 1) return [];

    const lowerQuery = trimmed.toLowerCase();
    const queryTokens = lowerQuery.split(/\s+/).filter(Boolean);
    
    // Multilingual Normalization (Hindi, Marathi, Hinglish, Mixed)
    const multiResult = MultilingualService.normalizeQuery(lowerQuery);
    const combinedQuery = `${lowerQuery} ${multiResult.normalizedText}`.trim();

    // Normalize tokens using TaskParser's fuzzy dictionary
    const normalizedQuery = TaskParser.fuzzyNormalizeQuery(combinedQuery);
    const normalizedTokens = normalizedQuery.toLowerCase().split(/\s+/).filter(Boolean);

    const scored = [];

    for (const item of CIVIC_SERVICE_CATALOG) {
      let score = 0;
      const lowerTitle = item.title.toLowerCase();
      const titleTokens = lowerTitle.split(/[\s/()\-&]+/).filter(Boolean);
      const lowerCategory = item.category.toLowerCase();
      const lowerKeywords = (item.keywords || []).map(k => k.toLowerCase());

      // 1. Full Query vs Full Title Match (Exact or Prefix)
      if (lowerTitle === lowerQuery) {
        score += 1500;
      } else if (lowerTitle.startsWith(lowerQuery)) {
        score += 1000;
      } else if (titleTokens.some(t => t.startsWith(lowerQuery))) {
        score += 700;
      }

      // 2. Full Query vs Keywords Match (Exact or Prefix)
      for (const kw of lowerKeywords) {
        if (kw === lowerQuery) {
          score += 800;
        } else if (kw.startsWith(lowerQuery)) {
          score += 550;
        } else if (lowerQuery.startsWith(kw) && kw.length >= 4) {
          score += 350;
        }
      }

      // 3. Category Match
      if (lowerCategory === lowerQuery || lowerCategory.startsWith(lowerQuery)) {
        score += 300;
      }

      // 4. Token-by-Token Match (Handles multi-word queries)
      const combinedTokens = Array.from(new Set([...queryTokens, ...normalizedTokens]));
      const nonStopwordTokens = combinedTokens.filter(t => !TaskParser.NON_CIVIC_STOPWORDS.includes(t) && t.length >= 2);
      const tokensToEvaluate = nonStopwordTokens.length > 0 ? nonStopwordTokens : combinedTokens.filter(t => t.length >= 2);

      for (const token of tokensToEvaluate) {
        let tokenMatched = false;

        // A. Title Tokens Match
        for (const tToken of titleTokens) {
          if (tToken === token) {
            score += 300;
            tokenMatched = true;
          } else if (tToken.startsWith(token)) {
            score += 200;
            tokenMatched = true;
          } else if (token.startsWith(tToken) && tToken.length >= 4) {
            score += 150;
            tokenMatched = true;
          }
        }

        // B. Keyword Tokens Match
        for (const kw of lowerKeywords) {
          const kwTokens = kw.split(/\s+/);
          for (const kwToken of kwTokens) {
            if (kwToken === token) {
              score += 260;
              tokenMatched = true;
            } else if (kwToken.startsWith(token)) {
              score += 180;
              tokenMatched = true;
            } else if (token.startsWith(kwToken) && kwToken.length >= 4) {
              score += 140;
              tokenMatched = true;
            }
          }
        }

        // C. High-Quality Typo Tolerance (Strict: Only for tokens with length >= 4)
        if (!tokenMatched && token.length >= 4) {
          // Check title tokens for genuine typos
          for (const tToken of titleTokens) {
            if (tToken.length >= 4 && Math.abs(tToken.length - token.length) <= 2) {
              // Ensure starting character correspondence
              if (token[0] === tToken[0] || token[1] === tToken[0] || token[0] === tToken[1]) {
                const dist = TaskParser.damerauLevenshtein(token, tToken);
                if (dist === 1) {
                  score += 220;
                  tokenMatched = true;
                  break;
                } else if (dist === 2 && token.length >= 6 && tToken.length >= 6) {
                  score += 140;
                  tokenMatched = true;
                  break;
                }
              }
            }
          }

          // Check keywords for genuine typos
          if (!tokenMatched) {
            for (const kw of lowerKeywords) {
              if (kw.length >= 4 && Math.abs(kw.length - token.length) <= 2) {
                if (token[0] === kw[0] || token[1] === kw[0] || token[0] === kw[1]) {
                  const dist = TaskParser.damerauLevenshtein(token, kw);
                  if (dist === 1) {
                    score += 200;
                    tokenMatched = true;
                    break;
                  } else if (dist === 2 && token.length >= 6 && kw.length >= 6) {
                    score += 130;
                    tokenMatched = true;
                    break;
                  }
                }
              }
            }
          }
        }
      }

      // Bonus: Multi-word queries where all meaningful tokens matched
      const meaningfulTokens = queryTokens.filter(t => !TaskParser.NON_CIVIC_STOPWORDS.includes(t) && t.length >= 3 && !TaskParser.NON_GEOGRAPHICAL_TOKENS.has(t));
      if (meaningfulTokens.length > 1) {
        const matchesCount = meaningfulTokens.filter(tok => {
          return titleTokens.some(tt => tt === tok || tt.startsWith(tok) || (tok.length >= 4 && TaskParser.damerauLevenshtein(tok, tt) <= 1)) ||
                 lowerKeywords.some(kw => kw === tok || kw.startsWith(tok) || (tok.length >= 4 && TaskParser.damerauLevenshtein(tok, kw) <= 1));
        }).length;

        if (matchesCount === meaningfulTokens.length) {
          score += 400; // Complete multi-word intent match bonus
        } else {
          score += (matchesCount * 60);
        }
      }

      if (score >= 140) {
        scored.push({
          ...item,
          score
        });
      }
    }

    // Sort by descending score
    scored.sort((a, b) => b.score - a.score);

    if (scored.length === 0) return [];

    const topScore = scored[0].score;
    // Relative relevance threshold: filter out weak distant matches if strong matches exist
    const relevant = scored.filter(item => {
      if (topScore >= 600) {
        return item.score >= Math.max(200, topScore * 0.25);
      }
      return item.score >= 140;
    });

    // Return top N results
    return relevant.slice(0, maxResults);
  }
}
