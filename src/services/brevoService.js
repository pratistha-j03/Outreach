import { config } from '../config/env.js';

export async function processOutreachQueue(leadsList) {
  console.log(`\n[Stage 4] Activating Email SMTPS Relay...`);
  let successCount = 0;

  for (const lead of leadsList) {
    if (config.mockMode) {
      console.log(`[MOCK MODE] Fired transactional email -> To: ${lead.email} | Subject: Partnership Inquiry`);
      successCount++;
      continue;
    }

    try {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': config.brevoApiKey
        },
        body: JSON.stringify({
          sender: { name: 'Pratistha Jaiswal', email: 'pratisthajais1903@gmail.com' }, 
          to: [{ email: lead.email, name: lead.name }],
          subject: `Quick question regarding engineering scaling at ${lead.company}`,
          textContent: `Hi ${lead.name},\n\nNoticed your work managing engineering priorities as ${lead.title}.\n\nWould love to sync briefly regarding infrastructure scaling optimizations.\n\nBest,\nPratistha`,
        })
      });

      if (response.ok) {
        successCount++;
        console.log(` ✅ Outreach successfully dispatched to: ${lead.email}`);
      } else {
        const errDetails = await response.text();
        console.error(` Gateway rejection for ${lead.email}: ${errDetails}`);
      }

      await new Promise(res => setTimeout(res, 1500));

    } catch (err) {
      console.error(` System crash delivering mail payload: ${err.message}`);
    }
  }

  console.log(`\n [OutreachPulse Run Complete]: ${successCount}/${leadsList.length} transmissions successful.`);
}