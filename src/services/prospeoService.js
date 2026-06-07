import { config } from '../config/env.js';
import mockLeads from '../mocks/prospeoMock.json' with { type: 'json' };

export async function enrichDomains(domainsArray) {
  console.log(`\n[Stage 2] Commencing target extraction for ${domainsArray.length} domains...`);

  if (config.mockMode) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`[MOCK MODE] Returning pre-fabricated executive leads payload.`);
    return mockLeads;
  }

  const aggregatedLeads = [];
  const targetTitles = ['ceo', 'founder', 'vp of engineering', 'cto', 'co-founder'];

  for (const domain of domainsArray) {
    try {
      console.log(` -> Indexing profiles on domain: ${domain}...`);
      
      const response = await fetch('https://api.prospeo.io/v1/domain-search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${config.prospeoApiKey}`
        },
        body: JSON.stringify({ domain: domain })
      });

      if (!response.ok) {
        console.warn(`    [Warning] Failed lookup for ${domain} (Status ${response.status}). Skipping.`);
        continue; 
      }

      const payload = await response.json();
      const employees = payload.response?.results || [];
      
      for (const emp of employees) {
        const titleClean = (emp.title || '').toLowerCase();
        const matchesTarget = targetTitles.some(t => titleClean.includes(t));

        if (matchesTarget && emp.email) {
          aggregatedLeads.push({
            name: `${emp.first_name || ''} ${emp.last_name || ''}`.trim(),
            title: emp.title,
            company: domain,
            email: emp.email,
            linkedin: emp.linkedin || 'N/A'
          });
        }
      }

    } catch (err) {
      console.error(`    [Loop Exception] Error handling domain lookup: ${err.message}`);
    }
  }

  return aggregatedLeads;
}