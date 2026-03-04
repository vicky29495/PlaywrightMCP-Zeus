from playwright.sync_api import sync_playwright

def open_amazon_in_headed_mode():
    """
    Launches a Chromium browser in headed mode and navigates to amazon.com.
    """
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False)
        page = browser.new_page()
        page.goto("https://www.amazon.com")
        print("Opened amazon.com in headed mode. Press Ctrl+C to close.")
        # Keep the browser open until manually closed (e.g., via Ctrl+C)
        page.wait_for_timeout(3600000) # Wait for 1 hour, or until manually closed
        browser.close()

if __name__ == "__main__":
    open_amazon_in_headed_mode()
