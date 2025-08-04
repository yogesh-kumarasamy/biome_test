# Biome Rules Analysis

This document provides a comprehensive breakdown of all available rules in Biome across different languages and rule groups.

## Overview

- **Total Rules Available**: 340
- **Counted Rules**: 336
- **Missing Rules**: 4 (likely HTML/config/generic rules)
- **Recommended Rules**: 195 (after removing 2 redundant rules)

## Rules Breakdown by Language

### JavaScript/TypeScript Rules (305 total)

Biome provides extensive linting capabilities for JavaScript and TypeScript with 305 rules across 8 categories:

| Rule Group | Count | Description |
|------------|-------|-------------|
| **a11y** | 35 | Accessibility rules to ensure web content is accessible to all users |
| **complexity** | 39 | Rules to reduce code complexity and improve maintainability |
| **correctness** | 42 | Rules to catch potential bugs and logical errors |
| **nursery** | 46 | Experimental rules that may be promoted to stable categories |
| **performance** | 8 | Rules to identify performance bottlenecks and optimize code |
| **security** | 4 | Rules to identify security vulnerabilities |
| **style** | 58 | Code style and formatting consistency rules |
| **suspicious** | 73 | Rules to catch suspicious patterns that might indicate bugs |

### CSS Rules (25 total)

CSS linting is supported with 25 rules across 4 categories:

| Rule Group | Count | Description |
|------------|-------|-------------|
| **a11y** | 1 | Accessibility rules for CSS |
| **correctness** | 12 | Rules to catch CSS syntax and logical errors |
| **nursery** | 3 | Experimental CSS rules |
| **suspicious** | 9 | Rules to catch suspicious CSS patterns |

### GraphQL Rules (4 total)

GraphQL support includes 4 rules across 3 categories:

| Rule Group | Count | Description |
|------------|-------|-------------|
| **nursery** | 2 | Experimental GraphQL rules |
| **style** | 1 | GraphQL code style rules |
| **suspicious** | 1 | Rules to catch suspicious GraphQL patterns |

### JSON Rules (2 total)

JSON linting includes 2 rules across 2 categories:

| Rule Group | Count | Description |
|------------|-------|-------------|
| **nursery** | 1 | Experimental JSON rules |
| **suspicious** | 1 | Rules to catch suspicious JSON patterns |

## Recommended Rules Configuration

Out of the 340 total rules, **195 rules are recommended** for general use. This recommendation excludes:

- Experimental nursery rules that may change
- Language-specific rules that may not apply to all projects
- 2 redundant rules (see below)

### Recommended Rules by Language

| Language | Recommended Rules |
|----------|-------------------|
| **JavaScript/TypeScript** | 171 |
| **CSS** | 23 |
| **GraphQL** | 2 |
| **JSON** | 1 |

## Redundant Rules

The following rules exist in multiple languages and have been deduplicated in the recommended count:

### 1. `noDuplicateObjectKeys` (suspicious)
- **Languages**: JavaScript, JSON
- **Purpose**: Prevents duplicate keys in object literals
- **Redundancy**: Same rule applies to both JS objects and JSON objects

### 2. `noIrregularWhitespace` (suspicious)
- **Languages**: JavaScript, CSS
- **Purpose**: Detects irregular whitespace characters that can cause parsing issues
- **Redundancy**: Same whitespace detection applies to both languages

## Rule Categories Explained

### Core Categories

- **🔍 correctness**: Catches bugs, type errors, and logical mistakes
- **🚨 suspicious**: Identifies patterns that might indicate bugs or code smells
- **🎨 style**: Enforces consistent code formatting and style
- **♿ a11y**: Ensures accessibility compliance
- **⚡ performance**: Identifies performance optimization opportunities
- **🔒 security**: Detects security vulnerabilities
- **🧠 complexity**: Reduces cognitive complexity and improves maintainability

### Special Categories

- **🌱 nursery**: Experimental rules under development
  - May have false positives
  - Subject to breaking changes
  - Promoted to stable categories over time

## Configuration in This Project

This project uses Biome with the following configuration:

```json
{
  "$schema": "https://biomejs.dev/schemas/2.1.2/schema.json",
  "files": {
    "includes": ["src/**/*.{js,jsx,ts,tsx}"]
  },
  "formatter": {
    "enabled": true,
    "indentStyle": "tab"
  },
  "linter": {
    "enabled": true,
    "rules": {
      // Comprehensive rule configuration
      // See biome.json for full details
    }
  }
}
```

## Available Scripts

The project includes several npm scripts for different Biome operations:

### Check Commands
- `npm run biome:check` - Run all checks (formatting, linting, imports)
- `npm run biome:check:write` - Run checks and apply **safe fixes only**
- `npm run biome:check:unsafe` - Run checks and apply **all fixes** (including unsafe)

### Formatting Commands
- `npm run biome:format` - Check formatting
- `npm run biome:format:write` - Apply formatting changes

### Linting Commands
- `npm run biome:lint` - Run linter only
- `npm run biome:lint:write` - Run linter and apply safe fixes

### Quality Commands
- `npm run quality` - Run Biome checks + TypeScript compilation
- `npm run quality:fix` - Run Biome fixes + TypeScript compilation

## Missing Rules Analysis

The 4 missing rules (340 total - 336 counted) are likely:
- HTML-specific rules
- Configuration file rules
- Generic/meta rules
- Recently added rules not yet categorized

## Best Practices

1. **Start with recommended rules**: Use the 195 recommended rules as a baseline
2. **Gradually add nursery rules**: Test experimental rules in development first
3. **Use safe fixes in CI**: Prefer `--write` over `--unsafe` in automated environments
4. **Regular updates**: Keep Biome updated to benefit from new rules and improvements
5. **Language-specific configs**: Tailor rule sets based on your project's language usage

## Resources

- [Biome Official Documentation](https://biomejs.dev/)
- [Rule Reference](https://biomejs.dev/linter/rules/)
- [Configuration Guide](https://biomejs.dev/reference/configuration/)
