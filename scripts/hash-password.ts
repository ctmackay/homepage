import { hashPassword } from "../src/lib/password";

async function main() {
  const password = process.argv[2];

  if (!password) {
    console.error('Usage: npm run hash-password -- "your family password"');
    process.exit(1);
  }

  console.log(await hashPassword(password));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
