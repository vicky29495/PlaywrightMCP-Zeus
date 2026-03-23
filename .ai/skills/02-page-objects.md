# Page Objects Skill
MUST encapsulate page structure and locators using semantic selector priority: getByRole > getByLabel > getByPlaceholder > getByText > getByTestId.
SHOULD expose business-level actions instead of low-level clicks.
WON'T instantiate page objects manually in tests, use fixtures instead.