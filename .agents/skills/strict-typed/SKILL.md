---
name: Strict Typed
description: Enforce strict TypeScript typing across the project
---
# Strict Typed Skill

When working in TypeScript within this project, uphold maximum type safety:
1. **No `any`**: Strictly avoid the use of `any`. Rely on `unknown` if a type is truly indistinguishable, and then narrow the type before using.
2. **Explicit Typings**: Use explicit interfaces and types for function arguments, React components, and return types where inference might be brittle.
3. **Null/Undefined Checks**: Guarantee that missing or undefined properties are handled securely (using optional chaining, nullish coalescing, or explicit guard clauses).
4. **Enums & Constants**: Use discriminated unions, strict enums, or well-typed constant objects instead of loose string matching.
