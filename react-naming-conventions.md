## 🤩 React Naming Convention & Formatting Guide

### 📁 1. File & Folder Naming

| Item           | Convention        | Example                |
| -------------- | ----------------- | ---------------------- |
| Component File | `PascalCase.jsx`  | `UserProfile.jsx`      |
| Folder Name    | `PascalCase`       | `UserProfile/`         |
| Hook File      | `useCamelCase.js` | `useUserData.js`       |
| Utility File   | `camelCase.js`    | `formatPhoneNumber.js` |

---

### 📆 2. Component Naming

| Type               | Convention   | Example         |
| ------------------ | ------------ | --------------- |
| Function Component | `PascalCase` | `AddAgencyForm` |
| Page Component     | `PascalCase` | `DashboardPage` |
| Common UI          | `PascalCase` | `CustomButton`  |

```jsx
// ✅ Good
const AddAgencyForm = () => { ... };

// ❌ Bad
const addagencyform = () => { ... };
```

---

### ⚙️ 3. Function Naming

| Type             | Convention        | Example              |
| ---------------- | ----------------- | -------------------- |
| Event Handler    | `handle + Action` | `handleSubmitForm()` |
| Data Fetching    | `fetch + Data`    | `fetchUserList()`    |
| Utility Function | `camelCase`       | `formatDate()`       |

```jsx
// ✅ Good
function handleLoginClick() { ... }
function fetchAgencyData() { ... }

// ❌ Bad
function login_click() { ... }
function FetchAgencyData() { ... }
```

---

### 🎣 4. Hooks

| Type        | Convention     | Example   |
| ----------- | -------------- | --------- |
| Custom Hook | `useCamelCase` | `useAuth` |

```jsx
// ✅ Good
const useAgencyPermissions = () => { ... };

// ❌ Bad
const Useagencypermissions = () => { ... };
```

---

### 🦾 5. Props & State Naming

| Type  | Convention  | Example               |
| ----- | ----------- | --------------------- |
| Props | `camelCase` | `userData`, `onClick` |
| State | `camelCase` | `isLoading`, `email`  |

```jsx
// ✅ Good
const [isLoading, setIsLoading] = useState(false);
const handleChange = (event) => setEmail(event.target.value);

// ❌ Bad
const [loading_state, setloadingState] = useState(false);
```

---

### 💡 Tips

* Keep component functions short and focused.
* One file = one component ideally.
* Organize folders by feature (e.g. `features/agency/AddAgencyForm.jsx`)
* Always use meaningful names.
