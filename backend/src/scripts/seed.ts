import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function runSeed() {
  try {
    console.log('🌱 Starting product seeding...\n');
    const { stdout, stderr } = await execAsync('npx ts-node src/scripts/seed-products.ts');
    console.log(stdout);
    if (stderr) console.error(stderr);
  } catch (error: any) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

runSeed();

