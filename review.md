### Code Review: Sakshi

Sakshi, you have a strong understanding of JavaScript array manipulation, and your logic for hiding and displaying different UI elements based on state is very clever. However, you are mixing old and new JavaScript patterns, and your Java submission has some fundamental compilation errors that prevent it from running. Additionally, dumping all your files into a single root directory without a proper folder structure is a bad practice for full-stack development.

Let's break down the technical details.

**Student Dashboard (Web)**
Your dashboard is functionally the most complete submission I have seen so far.

* **Excellent State Management:** The way you switch between `filterTable` and `scoreTable` using `style.display = "none"` and `"inline"` is a very creative way to handle the UI state without needing complex DOM wiping.
* **The Sorting Logic:** Your sorting logic `return b.score - a.score` handles descending numbers perfectly. Even better, you added a fallback `a.sname.localeCompare(b.sname)` to alphabetize names if the scores are tied! That shows a deep understanding of edge cases.
* **The DOM Wiping Loop:** Using `while (scoreTable.rows.length > 1) { scoreTable.deleteRow(1); }` is the safest, most professional way to clear table data while preserving your `<th>` headers. Excellent job.

**Currency Converter (Web)**
This module has a mix of brilliant reactivity and severely outdated syntax.

* **Reactivity:** You bound `convertCurrency` to the button click, the input change, and both dropdown changes. This makes the application feel incredibly responsive and professional.
* **The XMLHttpRequest Relic:** You used `XMLHttpRequest` to fetch your initial country list.  While it technically works, `XMLHttpRequest` is a legacy pattern from over a decade ago. It results in clunky, callback-heavy code. We use the modern `fetch()` API with Promises or `async/await` now.
* **Event Listener Memory Leak:** Inside your `fetchCountry` loop, you add a `change` event listener to `country1` and `country2` *inside* the loop. If there are 160 currencies, you just attached 160 separate event listeners to the exact same dropdown menus! You should attach event listeners exactly once, outside the loop.

**Weather Analysis Engine (Java)**
Your Java code is incomplete and contains several compilation errors.

* **Constructor Mismatch:** Look at your `WeatherRecord` constructor signature: `WeatherRecord(String date, String city, int temp, int status, String humidity)`. Look at your variable declarations: `private String status;` and `private int humidity;`. You swapped the types in the constructor! It expects an `int` for status, but status is a `String`.
* **Scope Issues:** Inside your `while` loop, you declare `int temp` and `int humidity` inside a `try` block. Because of block scope in Java, those variables cease to exist the moment the `try` block ends.  You cannot use them later to create your `WeatherRecord` object. You must declare them outside the `try` block.
* **Incomplete Logic:** You correctly split the line and caught the `NumberFormatException`, but you never actually instantiate the `WeatherRecord` object or perform the required analytics (Hottest Day, Average Temp).

**Next Steps:**
First, organize your files into proper `web/` and `src/` folders. In your JavaScript, refactor the `XMLHttpRequest` to a modern `fetch()` call and move those dropdown event listeners outside your loop. Finally, fix the scope and constructor errors in your Java file so it actually compiles, and then build out the analytics logic.