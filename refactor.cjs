const fs = require('fs');

const traverse = (dir, files = []) => {
  const list = fs.readdirSync(dir);
  for (const file of list) {
    if (file.includes('node_modules') || file.includes('.git') || file.includes('OverviewPage.tsx') || file.includes('InboxPage.tsx')) continue;
    const path = dir + '/' + file;
    if (fs.statSync(path).isDirectory()) {
      traverse(path, files);
    } else if (path.endsWith('.tsx')) {
      files.push(path);
    }
  }
  return files;
};

const files = traverse('/Users/muhadshahid/Downloads/Fleetii-main 2/rampx/src/pages/dashboard');
let count = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // 1. Grid layout wrapper
  content = content.replace(
    /className="flex flex-wrap items-start gap-x-[^"]*"/g,
    (match) => {
      if (match.includes('border-b')) {
        return 'className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 border-b border-gray-100 dark:border-zinc-800 pb-8"';
      }
      return 'className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"';
    }
  );

  // 2. Inner card tile
  content = content.replace(
    /<div key=\{([^}]+)\}>/g,
    '<div key={$1} className="rounded-2xl border border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-[0_1px_4px_rgba(0,0,0,0.04)] dark:shadow-none flex flex-col justify-between hover:shadow-md transition-shadow">'
  );

  // 3. Title format
  content = content.replace(
    /<p className="text-xs font-medium text-gray-400 dark:text-zinc-500 uppercase tracking-widest"/g,
    '<p className="text-sm font-bold text-gray-900 dark:text-zinc-50 tracking-tight leading-none"'
  );

  // 4. Subtext formats
  content = content.replace(
    /text-xs mt-0\.5 text-gray-400 dark:text-zinc-500/g,
    'text-sm font-medium text-gray-500 dark:text-zinc-400 mt-2'
  );
  content = content.replace(
    /cn\('text-xs mt-0\.5'/g,
    'cn(\'text-sm font-medium mt-2\''
  );

  // 5. Main value formats
  content = content.replace(
    /text-3xl font-bold tabular-nums tracking-tight mt-1/g,
    'text-3xl font-bold tabular-nums tracking-tight mt-3'
  );
  content = content.replace(
    /text-xl sm:text-3xl font-bold tabular-nums tracking-tight mt-1/g,
    'text-3xl font-bold tabular-nums tracking-tight mt-3'
  );

  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log('Updated', file);
    count++;
  }
});
console.log(`Refactored ${count} files.`);
