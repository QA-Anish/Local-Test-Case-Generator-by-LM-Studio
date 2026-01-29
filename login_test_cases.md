# Login Page Test Cases

**Application URL**: [https://www.extramarksforte.com/login](https://www.extramarksforte.com/login)
**Description**: Test scenarios for the login functionality covering positive, negative, and blank field inputs.

| Test Case ID | Scenario | Preconditions | Steps | Test Data | Expected Result | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_LOGIN_001** | Verify successful login with valid credentials | User is on the login page. | 1. Enter valid username in 'Username' field.<br>2. Enter valid password in 'Password' field.<br>3. Click the 'Sign In' button. | Valid Username, Valid Password | User should be successfully authenticated and navigated to the **Dashboard**. | High |
| **TC_LOGIN_002** | Verify error message for invalid username | User is on the login page. | 1. Enter an invalid username in 'Username' field.<br>2. Enter any password in 'Password' field.<br>3. Click the 'Sign In' button. | Invalid Username: `invalid_user` | Error message **"Username not found"** should be displayed. | High |
| **TC_LOGIN_003** | Verify error message for incorrect password | User is on the login page. | 1. Enter a valid username in 'Username' field.<br>2. Enter an incorrect password in 'Password' field.<br>3. Click the 'Sign In' button. | Valid Username, Invalid Password: `wrong_pass` | Error message **"Incorrect Password. Try Again"** should be displayed. | High |
| **TC_LOGIN_004** | Verify login behavior with blank fields | User is on the login page. | 1. Leave 'Username' and 'Password' fields blank.<br>2. Click the 'Sign In' button. | Blank Username, Blank Password | System should display appropriate validation errors or prevent form submission. | Medium |
| **TC_LOGIN_005** | Verify presence of 'Forget Username' and 'Forget Password' links | User is on the login page. | 1. Observe the login form elements. | N/A | 'Forget Username' and 'Forget Password' links should be visible and clickable. | Low |

## JSON Format (Compatible with Project Generator)

```json
[
  {
    "id": "TC_LOGIN_001",
    "scenario": "Verify successful login with valid credentials",
    "preconditions": "User is on the login page",
    "steps": "1. Enter valid username\\n2. Enter valid password\\n3. Click 'Sign In'",
    "expectedResult": "Navigate to Dashboard",
    "priority": "High"
  },
  {
    "id": "TC_LOGIN_002",
    "scenario": "Verify error message for invalid username",
    "preconditions": "User is on the login page",
    "steps": "1. Enter invalid username\\n2. Enter password\\n3. Click 'Sign In'",
    "expectedResult": "Error: 'Username not found'",
    "priority": "High"
  },
  {
    "id": "TC_LOGIN_003",
    "scenario": "Verify error message for incorrect password",
    "preconditions": "User is on the login page",
    "steps": "1. Enter valid username\\n2. Enter invalid password\\n3. Click 'Sign In'",
    "expectedResult": "Error: 'Incorrect Password. Try Again'",
    "priority": "High"
  },
  {
    "id": "TC_LOGIN_004",
    "scenario": "Verify behavior with blank fields",
    "preconditions": "User is on the login page",
    "steps": "1. Leave fields blank\\n2. Click 'Sign In'",
    "expectedResult": "Validation errors displayed",
    "priority": "Medium"
  }
]
```
