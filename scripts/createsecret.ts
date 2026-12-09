import { execSync } from 'node:child_process';
import { Crypto } from "../src/lib/crypto.ts"
import { encode } from "../src/lib/base64.ts"
import { SECRET_KEY, SESSION_KEY } from "../src/server/settings.ts"

const bs = encode(Crypto.generateBytes(32));
console.log(SECRET_KEY);
console.log(bs);

const bs2 = encode(Crypto.generateBytes(32));
console.log(SESSION_KEY);
console.log(bs2);

if(process.platform === "win32"){
  let output = execSync(`setx ${SECRET_KEY} ${bs}`, { encoding: "utf8" });
  console.log(output);
  output = execSync(`setx ${SESSION_KEY} ${bs2}`, { encoding: "utf8" });
  console.log(output);
}