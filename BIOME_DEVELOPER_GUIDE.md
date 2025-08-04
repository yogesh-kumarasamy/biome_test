# Biome Linting Rules - Developer Guide

## Quick Overview

Biome has **340 total rules** across all languages, but you only need to care about **195 recommended rules** for daily development.

## What Languages Does Biome Lint?

| Language | Rules Available | Recommended Rules |
|----------|----------------|------------------|
| JavaScript/TypeScript | 305 | 171 |
| CSS | 25 | 23 |
| GraphQL | 4 | 2 |
| JSON | 2 | 1 |

## Rule Categories Explained

### 🚨 **Critical Rules** (Fix These First)
- **security** (4 rules) - Prevents security vulnerabilities
- **correctness** (33 rules) - Catches bugs and runtime errors
- **a11y** (35 rules) - Ensures accessibility compliance

### ⚡ **Code Quality Rules** 
- **suspicious** (55 rules) - Catches likely bugs and code smells
- **complexity** (32 rules) - Reduces code complexity
- **performance** (2 rules) - Improves runtime performance

### 🎨 **Style Rules** (Optional)
- **style** (11 rules) - Code formatting and conventions

### 🧪 **Experimental Rules** (Skip These)
- **nursery** (52 rules) - Experimental, not recommended for production

## Recommended Setup

### For Most Projects
```json
{
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true
    }
  }
}
```

### For Strict Projects
Enable all 171 JavaScript rules individually (see our comprehensive config files).

## Rule Priority by Impact

### 🔴 **Must Fix** (High Impact)
1. **Security** - All 4 rules prevent vulnerabilities
2. **Correctness** - 33 rules catch runtime errors
3. **A11y** - 35 rules ensure accessibility

### 🟡 **Should Fix** (Medium Impact)
4. **Suspicious** - 55 rules catch likely bugs
5. **Complexity** - 32 rules improve maintainability
6. **Performance** - 2 rules optimize runtime

### 🟢 **Nice to Have** (Low Impact)
7. **Style** - 11 rules for consistent formatting

## Language-Specific Notes

### JavaScript/TypeScript (171 rules)
- **Most comprehensive** - covers React, TypeScript, modern JS
- **Focus areas**: React hooks, TypeScript types, async/await patterns
- **Common catches**: Unused variables, missing dependencies, type issues

### CSS (23 rules)
- **Focus areas**: Invalid properties, duplicate selectors, accessibility
- **Common catches**: Unknown CSS properties, missing font display values

### GraphQL (2 rules)
- **Minimal but important** - catches schema and query issues
- **Focus areas**: Duplicate fields, deprecated usage

### JSON (1 rule)
- **Very minimal** - basic duplicate key detection

## Getting Started

1. **Start small**: Use `"recommended": true`
2. **Add gradually**: Enable specific rules as needed
3. **Customize**: Adjust severity levels (error/warn/info)
4. **Team alignment**: Discuss style rules with your team

## Common Configurations

### Beginner Friendly
```json
{
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true
    }
  }
}
```

### Production Ready
```json
{
  "linter": {
    "enabled": true,
    "rules": {
      "correctness": { "recommended": true },
      "security": { "recommended": true },
      "a11y": { "recommended": true },
      "suspicious": { "recommended": true }
    }
  }
}
```

### Strict Development
Use our comprehensive configuration with all 171 JavaScript rules enabled.

## Tips for Teams

- **Start with security + correctness** rules only
- **Gradually add** suspicious and complexity rules
- **Make style rules warnings** instead of errors
- **Skip nursery rules** until they're promoted to stable
- **Use consistent severity** across the team

## Rule Redundancy Note

Some rules exist in multiple languages but are handled automatically:
- `noDuplicateObjectKeys` - Applies to both JS and JSON files
- `noIrregularWhitespace` - Applies to both JS and CSS files

You don't need to configure these separately - Biome handles the context automatically.
