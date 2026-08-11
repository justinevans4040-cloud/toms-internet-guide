import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const required = [
  'settings.gradle',
  'build.gradle',
  'app/build.gradle',
  'app/src/main/AndroidManifest.xml',
  'app/src/main/java/com/forgefrontsystems/tomsinternetguidefree/MainActivity.java'
];

for (const relative of required) {
  if (!fs.existsSync(path.join(root, relative))) {
    throw new Error(`Missing Android build file: ${relative}`);
  }
}

const scanFiles = [
  path.join(root, 'build.gradle'),
  path.join(root, 'app/build.gradle'),
  path.join(root, 'app/src/main/AndroidManifest.xml'),
  path.join(root, 'app/src/main/java/com/forgefrontsystems/tomsinternetguidefree/MainActivity.java')
];
const forbidden = /billingclient|com\.android\.billing|purchase|subscription|paywall|stripe|advertising_id|admob|firebase-analytics/i;
for (const file of scanFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const match = content.match(forbidden);
  if (match) throw new Error(`Forbidden monetization or tracking token ${match[0]} in ${file}`);
}

const appGradle = fs.readFileSync(path.join(root, 'app/build.gradle'), 'utf8');
if (!appGradle.includes("applicationId 'com.forgefrontsystems.tomsinternetguide.free'")) {
  throw new Error('Free Android application ID is not isolated from the Microsoft Store package');
}

console.log('PASS: Android wrapper is isolated and contains no monetization or analytics integration.');
