import { config } from '../config/env.js';
import mockDomains from '../mocks/oceanMock.json' with { type: 'json' };

export async function fetchLookalikes(seedDomain) {
  console.log(`\n[Stage 1] Querying lookalikes for: ${seedDomain}...`);
  if (config.mockMode) {
    await new Promise(resolve => setTimeout(resolve, 800));
    console.log(`[MOCK MODE] Safely intercepted Ocean.io API call. Returning simulated lookalikes.`);
    return mockDomains;
  }
  try{
    const response = await fetch(`https://api.ocean.io/v2/search/companies/lookalike`,{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Api-Token': config.oceanApiKey
      },
      body: JSON.stringify({
        seedDomain: [seedDomain],
        limit: 10
      })
    })
    if (!response.ok) {
      throw new Error(`Ocean.io API error: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    const domains = data.results?.map(company=>company.domain).filter(Boolean) || [];
    return domains.slice(0,2);
  }
  catch(error){
    console.error(`\n[Stage 1 Error] Failed to fetch lookalikes:`, error.message);
    throw error;
  }
}