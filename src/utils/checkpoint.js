import readline from 'readline';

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
      resolve(approved);
    });
  });
}