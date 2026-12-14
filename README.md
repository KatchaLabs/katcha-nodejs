# NodeJS Katcha Component Library

## Description
Katcha Component Library for NodeJS

[Katcha](https://docs.katcha.eu/) is a drop-replacement for reCAPTCHA and hCaptcha that protects user privacy, rewards websites, and helps companies get their data labeled.

Sign up at [Katcha](https://docs.katcha.eu/) to get your sitekey today. You need a **sitekey** to use this library.

## Installation

Install using npm:

`npm i @katcha/nodejs`

## Usage

Before doing anything, please read the [documentation](https://docs.katcha.eu/).

```javascript
const katcha = require("@katcha/nodejs");
// Verify challenge
katcha.verify(
  secret_key = "YOUR SECRET_KEY",
  site_key = "YOUR_SITE_KEY",
  challenge_id = "YOUR_CHALLENGE_ID"
).then((data) => {
  console.log(data);
});

// Display API script tag
katcha.display_tag()

// Display captcha HTML tag
katcha.displayCaptcha(YOUR_SITE_KEY)
```

---

### Functions

You can use the following functions with `captcha`:
| Function | Parameters | Description |
|-----------------------|-----------------------------------------------------------------|--------------------------------------------------|
| display_tag() | | Display Katcha javascript resource HTML code. |
| displayCaptcha() | site_key, size, callback(default: None), theme, color(default: None),lang | Display captcha HTML code with all parameter. |
