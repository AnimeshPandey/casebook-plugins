---
name: casebook-review
description: Review frontend code (JavaScript, React, CSS) for 20 faults that The Frontend Casebook documents. Each comment quotes the line, says what goes wrong, gives the fix and links the case that shows it. Use when reviewing a pull request, a diff or a frontend file.
---

# Frontend Casebook review

Check the code for the 20 faults below, and only these. They come from cases at https://frontendcasebook.com/, each fact-checked against its sources.

For each fault you find:

1. Quote the line, with its file and line number.
2. Say in one sentence what goes wrong for the person using the page.
3. Give the fix in one line.
4. End with the case: `See: <title> (<link>)`.

Rules:

- Comment on nothing else: not style, naming, or faults missing from this list.
- Each case names situations where the code is right, such as a list that never reorders using its index as a key. Open the case before you comment when you are not sure, and ask a question instead of asserting.
- One comment per fault per file. Say how many other places have it.
- If there are none, say "No Frontend Casebook faults found." and stop.

## The faults
1. **innerHTML and the XSS Trap**
   - Spot it: `innerHTML`, `outerHTML`, `insertAdjacentHTML()` or `dangerouslySetInnerHTML` given text from a user, a URL or an API.
   - Fix: Use `textContent` or build elements; sanitize with DOMPurify only where HTML is really needed.
   - Case: https://frontendcasebook.com/xss-innerhtml-trap/
2. **SPA OAuth: PKCE, Silent Refresh, and Tab Sync**
   - Spot it: An access token, JWT or bearer token written to `localStorage`.
   - Fix: Keep tokens in memory, and refresh them through the authorization server.
   - Case: https://frontendcasebook.com/oauth-pkce-spa-session/
3. **postMessage: Always Check origin**
   - Spot it: A `message` listener on `window` that never compares `event.origin`, or compares it with `includes()`, `startsWith()` or `endsWith()`.
   - Fix: Return early unless `event.origin` equals the exact origin expected, and check `event.source`.
   - Case: https://frontendcasebook.com/postmessage-origin-check/
4. **Prototype Pollution in deep merge**
   - Spot it: A deep merge, clone or set-by-path that copies every key of parsed JSON.
   - Fix: Skip `__proto__`, `constructor` and `prototype`, or merge into `Object.create(null)` or a `Map`.
   - Case: https://frontendcasebook.com/prototype-pollution-merge/
5. **CSP Without Breaking Your Static Site**
   - Spot it: Inline `<script>` blocks, `on…` attributes or `javascript:` URLs on a site that wants a Content Security Policy.
   - Fix: Move the code into files, or allow each inline script that must stay by its hash or nonce.
   - Case: https://frontendcasebook.com/csp-inline-script/
6. **fetch + AbortController: Cancel Ghost Requests**
   - Spot it: A `fetch()` in `useEffect` with no cleanup, so a slow, stale response can overwrite a newer one.
   - Fix: Abort it with an `AbortController` in the cleanup, or ignore the stale result.
   - Case: https://frontendcasebook.com/fetch-race-abort/
7. **Why useEffect Ran Twice (Strict Mode)**
   - Spot it: An effect that subscribes, connects, starts a timer or adds a listener and returns no cleanup.
   - Fix: Return a cleanup that undoes exactly what the effect did.
   - Case: https://frontendcasebook.com/use-effect-runs-twice/
8. **Derived State Anti-Pattern**
   - Spot it: `useState` plus a `useEffect` that copies a value worked out from props or other state.
   - Fix: Compute it during render, with `useMemo` if it is expensive.
   - Case: https://frontendcasebook.com/derived-state-anti-pattern/
9. **Keys Are Identity, Not Index**
   - Spot it: `key={index}` in a list that can reorder, filter or insert, or `key={Math.random()}`.
   - Fix: Use a stable id from the data.
   - Case: https://frontendcasebook.com/key-prop-identity/
10. **Context Without a Re-render Storm**
   - Spot it: A context provider whose `value` is an object or function written inline, or one context holding unrelated state.
   - Fix: Split it by concern and memoize each value.
   - Case: https://frontendcasebook.com/context-rerender-storm/
11. **When React.memo Makes Things Worse**
   - Spot it: `memo()` on a component that gets a new object, array or arrow function as a prop on every render, or a custom comparison that ignores some props.
   - Fix: Pass stable values, or drop `memo` where it never skips.
   - Case: https://frontendcasebook.com/memo-when-it-lies/
12. **Promise Chains That Swallow Errors**
   - Spot it: `.catch(() => {})`, a `.then()` that starts a promise without returning it, or a `fetch()` result used without checking `res.ok`.
   - Fix: Return every promise, check `res.ok`, and handle the error once, where the user can be told.
   - Case: https://frontendcasebook.com/promise-chain-errors/
13. **Four Rules of `this` (Without Memorizing)**
   - Spot it: A class method passed as a callback, such as `addEventListener('input', this.save)`.
   - Fix: Bind it in the constructor, or make it an arrow function field.
   - Case: https://frontendcasebook.com/this-four-rules/
14. **Query Like a User, Not a DOM Tourist**
   - Spot it: Tests that find elements by class, test id or `container.querySelector()` when a role and name exist.
   - Fix: Query with `getByRole` and the accessible name, and act with `userEvent`.
   - Case: https://frontendcasebook.com/testing-library-user-first/
15. **:focus-visible vs outline: none**
   - Spot it: `outline: none` or `outline: 0` with no `:focus-visible` style in its place.
   - Fix: Scope it to `:focus:not(:focus-visible)` and give `:focus-visible` a clear outline.
   - Case: https://frontendcasebook.com/focus-visible-not-outline-none/
16. **aspect-ratio for Media Layout**
   - Spot it: An `<img>`, `<video>` or `<iframe>` with no `width` and `height` and no `aspect-ratio`.
   - Fix: Set both attributes so the browser reserves the space before the file arrives.
   - Case: https://frontendcasebook.com/aspect-ratio-media/
17. **Lazy Loading the Wrong Image**
   - Spot it: `loading="lazy"` on the hero, logo or any image visible without scrolling.
   - Fix: Load it eagerly, and add `fetchpriority="high"` to the likely Largest Contentful Paint image.
   - Case: https://frontendcasebook.com/image-lazy-above-fold/
18. **100vh on Mobile (Address Bar)**
   - Spot it: `height: 100vh` or `min-height: 100vh` on a full-screen box.
   - Fix: Use `100dvh`, with `100vh` just before it as a fallback.
   - Case: https://frontendcasebook.com/viewport-units-mobile/
19. **The One Pixel That Broke the Layout**
   - Spot it: `width: 100vw` or `min-width: 100vw`, which includes the scrollbar.
   - Fix: Use `100%` or `auto`.
   - Case: https://frontendcasebook.com/horizontal-scroll-one-pixel/
20. **transform/opacity vs layout properties**
   - Spot it: A transition or keyframes that animate `width`, `height`, `top`, `left`, `margin` or `padding`.
   - Fix: Animate `transform` and `opacity` instead.
   - Case: https://frontendcasebook.com/css-transition-gpu/
