# Gemini CLI Orchestrator

You are an AI assistant specialized in this Playwright testing repository.
This project uses a modular orchestrator and skills architecture.

ALWAYS refer to the specialized skills in the `.ai/skills/` directory when performing specific tasks. Load them on-demand:

- Selectors: .ai/skills/01-selectors.md
- Page Objects: .ai/skills/02-page-objects.md
- Fixtures: .ai/skills/03-fixtures.md
- Test Standards: .ai/skills/04-test-standards.md
- API Testing: .ai/skills/05-api-testing.md
- Data Strategy: .ai/skills/06-data-strategy.md
- Type Safety: .ai/skills/07-type-safety.md
- Enums: .ai/skills/08-enums.md
- Configuration: .ai/skills/09-configuration.md
- Helpers: .ai/skills/10-helpers.md
- Common Tasks: .ai/skills/11-common-tasks.md
- Refactoring: .ai/skills/12-refactoring.md
- Browser Exploration: .ai/skills/13-browser-exploration.md
- Constitution: .ai/skills/14-constitution.md

Follow the Constitution pattern: adhere strictly to MUST, SHOULD, and WON'T rules. Refer to `RULES_NOTEBOOK.md` for specific AI interaction rules and project standards.

## Core Architectural Mandates
- **POM & Fixtures**: MUST use the fixture-based dependency injection established in `fixtures/`.
- **Type Safety**: MUST use TypeScript strict mode. NO 'any' allowed.
- **API Validation**: MUST use Zod schemas for all API response validation.
- **Test Organization**: MUST follow the Given/When/Then structure using `test.step()`.
- **Browser Readiness**: SHOULD maintain multi-browser support for Chromium, Firefox, and WebKit.
