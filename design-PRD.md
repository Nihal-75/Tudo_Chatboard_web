# Design Product Requirements Document (Design PRD)
**Project Name:** Professional Todo App
**Design System:** Tailwind CSS Utility-First
**Theme Goal:** Clean, Modern, Professional, Minimalist ("Antigravity" feel - lightweight and focused)
**Document Version:** 1.0

---

## 1. Design Philosophy
Design ka mukhya uddeshya (goal) user ka dhyaan content (unke tasks) par rakhna hai, na ki UI par. Hum "less is more" approach use karenge.

* **Clean aesthetics:** Safed (white) aur halke gray background ka use taaki interface bhari na lage.
* **Visual Hierarchy:** Typography aur rangon ka istemaal karke zaroori cheezon (jaise primary buttons ya active tasks) ko highlight karna.
* **Subtle Depth:** "Antigravity" feel dene ke liye, hum elements ko flat rakhne ke bajaye halki shadows (`box-shadow`) ka use karenge taaki wo background se thoda upar uthe hue (floating) lagen.
* **Responsive:** Mobile se lekar desktop tak seamless experience.

---

## 2. Color System (Tailwind Palette)
Hum ek professional blue/indigo palette ka use karenge jo trust aur focus evoke karta hai, saath hi modern grays ka base banayenge.

### 2.1 Primary Brand Colors (Actions & Focus)
Used for primary buttons, active states, and links.
| Role | Tailwind Class | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Primary** | `bg-indigo-600` / `text-indigo-600` | #4f46e5 | Main call-to-action buttons (Login, Add Task). |
| **Hover** | `bg-indigo-700` | #4338ca | Hover state for primary buttons. |
| **Ring/Focus**| `ring-indigo-500` | #6366f1 | Focus rings on input fields for accessibility. |

### 2.2 Neutral Colors (Backgrounds & Text)
Used for typography, borders, and backgrounds.
| Role | Tailwind Class | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Body BG** | `bg-gray-50` | #f9fafb | Main page background (very light gray). |
| **Card BG** | `bg-white` | #ffffff | Forms, Todo items, Navbar background. |
| **Main Text** | `text-gray-900` | #111827 | Primary content headings, active tasks. |
| **Sub Text** | `text-gray-500` | #6b7280 | Hints, placeholders, completed task text. |
| **Borders** | `border-gray-200` | #e5e7eb | Subtle dividers and input borders. |

### 2.3 Semantic Colors (Status Indicators)
| Role | Tailwind Class | Usage |
| :--- | :--- | :--- |
| **Success** | `text-emerald-500` / `bg-emerald-500` | Completed checkmarks. |
| **Danger** | `text-rose-500` / `hover:text-rose-600` | Delete buttons, error messages. |

---

## 3. Typography
Hum Tailwind ka default sans-serif font stack (Inter, Roboto, system UI) use karenge jo ki highly professional aur legible hai.

* **Body Text:** `text-sm` ya `text-base` (approx 14px-16px), `font-normal`, `text-gray-900`.
* **Headings (H1/H2):** `text-2xl` ya `text-3xl`, `font-bold` ya `font-semibold`, `text-gray-900`.
* **Buttons:** `text-sm`, `font-medium`, tracking-wide (thoda spacing).

---

## 4. UI Components & Tailwind Specs

### 4.1 General Layout Container
Poori application content ko screen ke beech mein rakhne ke liye.
```jsx
<div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
  <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
     {/* Content goes here */}
  </div>
</div>
4.2 Auth Forms (Login/Register)
Ek centered card jo "float" kar raha ho.

Container Card: bg-white p-8 rounded-xl shadow-lg max-w-md mx-auto mt-10

Input Fields:

Base: w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm

Focus State: focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent

Submit Button: w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition duration-200

4.3 Navbar (Dashboard)
Clean header with separation.

Container: flex justify-between items-center bg-white py-4 px-6 shadow-sm rounded-lg mb-6

Logo/Title: text-xl font-bold text-indigo-600

Logout Button: text-sm text-gray-500 hover:text-indigo-600 transition

4.4 Add Todo Input Area
Prominent area to encourage adding tasks.

Wrapper: flex gap-3 mb-6

Input: Same as Auth forms, but larger (flex-grow py-3).

Add Button: bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-lg font-medium flex items-center justify-center shadow-sm

4.5 Todo List Item (The core element)
Har task ek alag card hoga.

Item Container: flex items-center justify-between bg-white p-4 rounded-lg shadow-sm mb-3 border border-transparent hover:border-gray-200 transition duration-150 ease-in-out (Subtle hover effect).

4.5.1 Task States
State: Pending (Active)

Checkbox: h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500

Text: ml-3 text-gray-900 text-base font-medium flex-grow

State: Completed

Container: Background slightly dims, e.g., bg-gray-50.

Checkbox: Checked state, turns text-emerald-500.

Text: ml-3 text-gray-400 line-through flex-grow (Strikethrough and grayed out).

4.5.2 Actions (Edit/Delete Icons)
Icons right side mein honge. Hum Heroicons (Tailwind recommended) use karenge.

Icon Wrapper: flex gap-2 items-center

Edit Icon: text-gray-400 hover:text-indigo-500 cursor-pointer p-1

Delete Icon: text-gray-400 hover:text-rose-500 cursor-pointer p-1

5. Responsive Behavior
Tailwind ke default breakpoints use honge.

Mobile (Default): Layout single column hoga. Padding thodi kam hogi. Fonts thode chote ho sakte hain.

Tablet/Desktop (sm: and up): Auth forms ki max-width set ho jayegi. Dashboard main container mein padding badh jayegi taaki content breathe kar sake.