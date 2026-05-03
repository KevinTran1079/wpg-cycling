# Engineering Standards

## Backend Language

No backend language has been selected yet. The first implementation may not need a backend at all if a static, client-rendered 3D viewer is sufficient.

If a backend is introduced, the implementation agent must document why it is needed and which language/runtime was chosen.

## TypeScript

If TypeScript is used for backend code, server-side tools, shared schemas, or generated app code, follow the Google TypeScript Style Guide:

https://google.github.io/styleguide/tsguide.html

Practical requirements for generated work:

- Use `const` by default and `let` only when reassignment is required.
- Do not use `var`.
- Use one variable per declaration.
- Use single quotes for ordinary string literals.
- Use semicolons consistently.
- Use `UpperCamelCase` for classes, interfaces, types, enums, and type parameters.
- Use `lowerCamelCase` for variables, parameters, functions, methods, properties, and module aliases.
- Use `CONSTANT_CASE` for global constants and enum values.
- Do not use leading or trailing underscores for private or unused identifiers.
- Do not use `@ts-ignore`, `@ts-expect-error`, or `@ts-nocheck` in generated production code.
- Keep route data and rendering logic separated with typed data contracts.

## Tooling Gate

If TypeScript is selected, the generated project should include:

- a strict `tsconfig.json`;
- linting/formatting commands documented in `package.json`;
- a verification step that runs type checking and linting before the app is considered complete.

Any deliberate exception to the Google TypeScript Style Guide must be listed in `generated/implementation-notes.md`.
