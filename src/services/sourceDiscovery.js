import { GovernmentSourceDiscoveryService } from './governmentSourceDiscoveryService.js';

/**
 * Authoritative Government Source Discovery Service for CivicPath (React)
 * Wraps GovernmentSourceDiscoveryService with backward-compatible method signature.
 */
export class SourceDiscoveryService {
  static discoverSources(canonicalKey, taskName, location, serviceType = '', relevantDetails = []) {
    const result = GovernmentSourceDiscoveryService.discoverSources({
      canonicalKey,
      task: taskName,
      location,
      serviceType,
      relevantDetails
    });
    return result.sources;
  }
}
export { GovernmentSourceDiscoveryService };
