import { useState, useEffect } from 'react';
import sponsorService, { Sponsor } from '../../services/firebase/sponsorService';

const CACHE_KEY = 'clublympics_sponsors_cache';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

interface CachedSponsors {
  data: Sponsor[];
  timestamp: number;
}

const hasSessionStorage = (): boolean =>
  typeof window !== 'undefined' && typeof window.sessionStorage !== 'undefined';

const getCachedSponsors = (): Sponsor[] | null => {
  if (!hasSessionStorage()) return null;
  
  try {
    const cached = window.sessionStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    
    const parsed: CachedSponsors = JSON.parse(cached);
    const now = Date.now();
    
    // Check if cache is still valid
    if (now - parsed.timestamp < CACHE_DURATION) {
      return parsed.data;
    }
    
    // Cache expired, remove it
    window.sessionStorage.removeItem(CACHE_KEY);
    return null;
  } catch (error) {
    console.error('Error reading sponsor cache:', error);
    return null;
  }
};

const setCachedSponsors = (sponsors: Sponsor[]): void => {
  if (!hasSessionStorage()) return;
  
  try {
    const cache: CachedSponsors = {
      data: sponsors,
      timestamp: Date.now(),
    };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error('Error caching sponsors:', error);
  }
};

export const SponsorLogoSection = (): JSX.Element => {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchSponsors = async () => {
      // Check cache first
      const cached = getCachedSponsors();
      if (cached) {
        setSponsors(cached);
        setLoading(false);
        return;
      }

      // Fetch from Firebase
      try {
        setLoading(true);
        const allSponsors = await sponsorService.listSponsors({ status: 'Active' });
        
        // Filter sponsors that have logos
        const sponsorsWithLogos = allSponsors.filter(
          (sponsor) => sponsor.logoUrl && sponsor.logoUrl.trim() !== ''
        );
        
        // Sort by tier: Gold > Silver > Bronze
        const tierOrder = { Gold: 1, Silver: 2, Bronze: 3 };
        const sortedSponsors = sponsorsWithLogos.sort(
          (a, b) => tierOrder[a.tier] - tierOrder[b.tier]
        );
        
        setSponsors(sortedSponsors);
        setCachedSponsors(sortedSponsors);
      } catch (error) {
        console.error('Error fetching sponsors:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSponsors();
  }, []);

  return (
    <section className="py-16 bg-black border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-xl font-bold text-white mb-4">SPONSORS & PARTNERS</h3>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-400 text-lg">Loading sponsors...</div>
          </div>
        ) : sponsors.length === 0 ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-400 text-lg">No sponsors available at the moment</div>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-12">
            {sponsors.map((sponsor) => (
              <a
                key={sponsor.id}
                href={sponsor.website || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="group transition-all duration-300 hover:scale-110"
              >
                {sponsor.logoUrl ? (
                  <img
                    src={sponsor.logoUrl}
                    alt={sponsor.name}
                    className="h-16 md:h-20 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300 filter grayscale group-hover:grayscale-0"
                    onError={(e) => {
                      // Fallback to text if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `<div class="text-white font-bold text-xl opacity-80">${sponsor.name}</div>`;
                      }
                    }}
                  />
                ) : (
                  <div className="text-white font-bold text-xl opacity-80">
                    {sponsor.name}
                  </div>
                )}
              </a>
            ))}
          </div>
        )}
        
        <div className="text-center">
          <button 
            onClick={() => window.location.href = '/sponsors'}
            className="px-8 py-3 bg-orange-400 text-black font-bold hover:bg-orange-300 transition-colors duration-300 tracking-wide"
          >
            BECOME A SPONSOR
          </button>
        </div>
      </div>
    </section>
  );
};
