import pc from 'picocolors';
import { fetchLookalikes } from './services/oceanService.js';
import { enrichDomains } from './services/prospeoService.js';
import { requestOutreachApproval } from './utils/checkpoint.js';
import { processOutreachQueue } from './services/brevoService.js';

async function main() {
  const seedDomain = process.argv[2];

  if (!seedDomain) {
    console.log(pc.red('\n[Error] Please provide a seed domain.'));
    console.log(pc.cyan('Usage: npm start <domain.com>\n'));
    process.exit(1);
  }

  console.log(pc.green(`\n System Initialized: OutreachPulse Automation Suite v1.0.0`));
  
  try {
    const lookalikes = await fetchLookalikes(seedDomain);
    
    const targetingMatrix = await enrichDomains(lookalikes);
    
    const proceeds = await requestOutreachApproval(targetingMatrix);
    
    if (!proceeds) {
      console.log(pc.yellow('\n Pipeline run aborted by operator. Core parameters wiped from cache.'));
      process.exit(0);
    }
    
    await processOutreachQueue(targetingMatrix);

  } catch (error) {
    console.error(pc.red(`\n[Fatal Pipeline Fault]:`), error.message);
    process.exit(1);
  }
}

main();