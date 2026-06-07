import readline from 'readline';
import fs from 'fs';
import path from 'path';
 
function saveAbortLog(leads) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `outreachpulse-aborted-${timestamp}.json`;
  const logPath = path.resolve(process.cwd(), filename);
 
  const logData = {
    status: 'ABORTED_BY_OPERATOR',
    abortedAt: new Date().toISOString(),
    totalLeadsDiscovered: leads.length,
    leads,
  };
 
  fs.writeFileSync(logPath, JSON.stringify(logData, null, 2), 'utf-8');
  console.log(`\n Log saved to: ${filename}`);
}

export function requestOutreachApproval(leads) {
  return new Promise((resolve) => {
    if (leads.length === 0) {
      console.log('\n No valid executive leads with deliverable emails found.');
      return resolve(false);
    }

    console.log('\n=================== PIPELINE AUDIT CHECKPOINT ===================');
    console.table(leads, ['name', 'title', 'company', 'email']);
    console.log('=================================================================');

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    rl.question(`\n Confirm execution: Send outreach emails to these ${leads.length} contacts? (y/n): `, (answer) => {
      rl.close();
      const approved = answer.trim().toLowerCase() === 'y';
      if (!approved) {
        saveAbortLog(leads);
      }
      resolve(approved);
    });
  });
}