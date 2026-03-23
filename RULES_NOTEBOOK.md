# AI Rules & Project Notebook

This notebook serves as a living document for interaction rules, architectural patterns, and lessons learned within this repository.

## 1. Interaction Meta-Rules
- **Conflict Resolution**: If a user request contradicts the mandates in `GEMINI.md` or established project standards, the AI MUST flag the conflict, explain the standard approach, and seek explicit confirmation before proceeding with the override.
- **Explicit Override Mandate**: If I (the user) ask to do anything which overrules the `GEMINI.md` file, you MUST let me know and get confirmation before overriding it.

## 2. Architectural Standards
- **Component-Based POM**: Extract reusable UI elements (Header, Footer, Modals) into `pages/components/` extending `BaseComponent`. Page Objects should delegate component-specific logic to these children.
- **Resilient Locators (Strategy Pattern)**:
    - Actions (like `clickLogin`) SHOULD use a prioritized strategy: `getByRole` -> `getByLabel` -> `getByText` -> `locator(CSS/XPath)`.
    - Always implement `selfHealCloseButton` methods for dynamic banners using multiple locator fallbacks.
- **Declarative Testing**: Prefer data-driven tests using YAML definitions in `test-definitions/` and Zod schemas for strict validation.

## 3. Observability & Debugging
- **Failure Analysis**: The framework MUST be configured to capture screenshots (`only-on-failure`) and traces (`retain-on-failure`) to ensure every failed step is actionable.
- **Logging**: Explicitly log critical data (like extracted OTP tokens) to the console before use to assist in real-time debugging.

## 4. Maintenance
- **Type Safety**: Maintain 100% TypeScript coverage. Avoid `any` at all costs.
- **Fixture Injection**: Always use Playwright fixtures for page and utility injection; never manually instantiate Page Objects within `.spec.ts` files.
