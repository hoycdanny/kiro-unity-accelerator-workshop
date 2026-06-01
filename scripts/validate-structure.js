import { unified } from 'unified';
import remarkParse from 'remark-parse';
import { readFileSync, readdirSync } from 'fs';
import { join, resolve } from 'path';

// ─── Configuration ───────────────────────────────────────────────────────────

const DOCS_DIR = resolve('docs');
const EXERCISE_MODULES = ['06', '07', '08'];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function parseMarkdown(content) {
  return unified().use(remarkParse).parse(content);
}

function getTextContent(node) {
  if (node.type === 'text') return node.value;
  if (node.type === 'inlineCode') return node.value;
  if (node.children) return node.children.map(getTextContent).join('');
  return '';
}

function collectCodeBlocks(tree) {
  const blocks = [];
  function walk(node) {
    if (node.type === 'code') {
      blocks.push(node);
    }
    if (node.children) {
      node.children.forEach(walk);
    }
  }
  walk(tree);
  return blocks;
}

/**
 * Detect markdown tables from raw content using regex.
 * remark-parse without remark-gfm does not parse tables as 'table' nodes,
 * so we use text-based detection instead.
 */
function findMarkdownTables(content) {
  const tables = [];
  const lines = content.split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    // A table header row starts with | and contains |
    if (line.startsWith('|') && line.endsWith('|')) {
      // Check if next line is a separator row (|---|---|)
      if (i + 1 < lines.length) {
        const nextLine = lines[i + 1].trim();
        if (/^\|[\s\-:|]+\|$/.test(nextLine)) {
          // This is a table - collect all rows
          const tableLines = [line];
          let j = i + 1;
          while (j < lines.length && lines[j].trim().startsWith('|')) {
            tableLines.push(lines[j].trim());
            j++;
          }
          tables.push(tableLines.join('\n'));
          i = j - 1; // Skip past the table
        }
      }
    }
  }

  return tables;
}

// ─── Validation Functions ────────────────────────────────────────────────────

/**
 * 1. Validate metadata table exists (contains 預估時間 and 難度等級)
 */
function validateMetadataTable(_tree, content) {
  const tables = findMarkdownTables(content);

  for (const table of tables) {
    if (table.includes('預估時間') && table.includes('難度等級')) {
      return { pass: true };
    }
  }

  return { pass: false, message: '缺少包含「預估時間」和「難度等級」的元資料表格' };
}

/**
 * 2. Validate navigation block exists (links to previous/next module and 返回主目錄)
 */
function validateNavigationBlock(_tree, content) {
  // Navigation block is typically at the bottom of the file
  const lines = content.split('\n');
  const lastSection = lines.slice(-30).join('\n');

  const hasBackToMain = lastSection.includes('返回主目錄');
  const hasNavLinks = lastSection.includes('上一模組') || lastSection.includes('下一模組') || lastSection.includes('返回主目錄');

  // Module 00 is the first module, so it may not have "上一模組"
  // But all should have 返回主目錄 in the navigation block
  if (hasBackToMain && hasNavLinks) {
    return { pass: true };
  }

  return { pass: false, message: '缺少導航區塊（需包含返回主目錄連結，以及上一模組或下一模組連結）' };
}

/**
 * 3. Validate top of file has back-to-main link (../README.md)
 */
function validateTopBackLink(_tree, content) {
  // The back-to-main link should be near the top of the file (within first 10 lines)
  const lines = content.split('\n');
  const topSection = lines.slice(0, 10).join('\n');

  if (topSection.includes('../README.md')) {
    return { pass: true };
  }

  return { pass: false, message: '頂部缺少返回主目錄連結（../README.md）' };
}

/**
 * 4. Validate PM timeline badge exists (遊戲 PM 時間軸)
 */
function validatePMTimeline(_tree, content) {
  if (content.includes('遊戲 PM 時間軸')) {
    return { pass: true };
  }

  return { pass: false, message: '缺少遊戲 PM 時間軸階段標示' };
}

/**
 * 5. Validate exercise modules have numbered steps, code blocks, and 預期結果
 */
function validateExerciseContent(tree, content) {
  // Check for numbered steps (步驟 N or ### 步驟)
  const hasSteps = /步驟\s*\d+/.test(content);

  // Check for code blocks (the exercise should have copyable command blocks)
  const codeBlocks = collectCodeBlocks(tree);
  const hasCodeBlocks = codeBlocks.length > 0;

  // Check for expected results section
  const hasExpectedResults = content.includes('預期結果');

  const errors = [];
  if (!hasSteps) errors.push('缺少步驟編號（步驟 N）');
  if (!hasCodeBlocks) errors.push('缺少可複製的指令 code block');
  if (!hasExpectedResults) errors.push('缺少預期結果描述');

  if (errors.length === 0) {
    return { pass: true };
  }

  return { pass: false, message: errors.join('；') };
}

/**
 * 6. Validate no {placeholder} patterns in code blocks
 */
function validateNoPlaceholders(tree, _content) {
  const codeBlocks = collectCodeBlocks(tree);
  // Match {word} patterns that look like unfilled placeholders
  const placeholderPattern = /\{[a-zA-Z_][a-zA-Z0-9_]*\}/g;

  const violations = [];

  for (const block of codeBlocks) {
    // Skip markdown/md code blocks (they may contain template syntax)
    if (block.lang === 'markdown' || block.lang === 'md') {
      continue;
    }

    // For JSON blocks, only flag string values that are pure placeholders
    if (block.lang === 'json' || block.lang === 'jsonc') {
      const jsonPlaceholderPattern = /:\s*"\{[a-zA-Z_][a-zA-Z0-9_]*\}"/g;
      const jsonMatches = block.value.match(jsonPlaceholderPattern);
      if (jsonMatches) {
        violations.push(...jsonMatches.map(m => m.trim()));
      }
      continue;
    }

    // For mermaid blocks, skip (they use {text} for node labels)
    if (block.lang === 'mermaid') {
      continue;
    }

    const matches = block.value.match(placeholderPattern);
    if (matches) {
      violations.push(...matches);
    }
  }

  if (violations.length === 0) {
    return { pass: true };
  }

  return {
    pass: false,
    message: `code block 中包含佔位符：${[...new Set(violations)].join(', ')}`
  };
}

/**
 * 7. Validate JSON code blocks are valid JSON
 */
function validateJsonBlocks(tree, _content) {
  const codeBlocks = collectCodeBlocks(tree);
  const jsonBlocks = codeBlocks.filter(b => b.lang === 'json' || b.lang === 'jsonc');

  const errors = [];

  for (const block of jsonBlocks) {
    try {
      JSON.parse(block.value);
    } catch (e) {
      const preview = block.value.slice(0, 50).replace(/\n/g, '\\n');
      errors.push(`無效 JSON（開頭：${preview}...）: ${e.message}`);
    }
  }

  if (errors.length === 0) {
    return { pass: true };
  }

  return { pass: false, message: errors.join('；') };
}

// ─── Main Execution ──────────────────────────────────────────────────────────

function validateFile(filePath, fileName) {
  const content = readFileSync(filePath, 'utf-8');
  const tree = parseMarkdown(content);
  const moduleNumber = fileName.slice(0, 2);
  const isExercise = EXERCISE_MODULES.includes(moduleNumber);

  const results = [];

  // Run common validations
  results.push({
    name: '元資料表格（預估時間、難度等級）',
    ...validateMetadataTable(tree, content)
  });

  results.push({
    name: '導航區塊（上一模組/下一模組/返回主目錄）',
    ...validateNavigationBlock(tree, content)
  });

  results.push({
    name: '頂部返回主目錄連結',
    ...validateTopBackLink(tree, content)
  });

  results.push({
    name: '遊戲 PM 時間軸階段標示',
    ...validatePMTimeline(tree, content)
  });

  // Exercise-specific validations
  if (isExercise) {
    results.push({
      name: '練習步驟（步驟編號、指令 code block、預期結果）',
      ...validateExerciseContent(tree, content)
    });
  }

  // Code block validations (all modules)
  results.push({
    name: 'code block 無佔位符',
    ...validateNoPlaceholders(tree, content)
  });

  results.push({
    name: 'JSON code block 格式合法',
    ...validateJsonBlocks(tree, content)
  });

  return results;
}

function main() {
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('  Workshop 教材結構驗證');
  console.log('═══════════════════════════════════════════════════════════════\n');

  // Find all module files in docs/
  const files = readdirSync(DOCS_DIR)
    .filter(f => /^\d{2}-.*\.md$/.test(f))
    .sort();

  if (files.length === 0) {
    console.log('❌ 在 docs/ 目錄中找不到模組文件（格式：XX-name.md）');
    process.exit(1);
  }

  let totalPass = 0;
  let totalFail = 0;
  const failures = [];

  for (const file of files) {
    const filePath = join(DOCS_DIR, file);
    const moduleNumber = file.slice(0, 2);
    const isExercise = EXERCISE_MODULES.includes(moduleNumber);

    console.log(`📄 ${file}${isExercise ? ' [練習模組]' : ''}`);

    const results = validateFile(filePath, file);

    for (const result of results) {
      if (result.pass) {
        console.log(`   ✅ ${result.name}`);
        totalPass++;
      } else {
        console.log(`   ❌ ${result.name}`);
        console.log(`      → ${result.message}`);
        totalFail++;
        failures.push({ file, check: result.name, message: result.message });
      }
    }

    console.log('');
  }

  // Summary
  console.log('═══════════════════════════════════════════════════════════════');
  console.log(`  結果摘要：${totalPass} 通過 / ${totalFail} 失敗`);
  console.log('═══════════════════════════════════════════════════════════════');

  if (failures.length > 0) {
    console.log('\n❌ 失敗項目：\n');
    for (const f of failures) {
      console.log(`  • ${f.file} → ${f.check}`);
      console.log(`    ${f.message}`);
    }
    console.log('');
    process.exit(1);
  } else {
    console.log('\n✅ 所有驗證通過！\n');
    process.exit(0);
  }
}

main();
