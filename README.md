# NodeJS Katcha Component Library

## Description
Katcha Component Library for NodeJS

[Katcha](https://docs.katcha.eu/) is a drop-replacement for reCAPTCHA and hCaptcha that protects user privacy, rewards websites, and helps companies get their data labeled.

Sign up at [Katcha](https://docs.katcha.eu/) to get your sitekey today. You need a **sitekey** to use this library.

## Installation

Install using npm:

`npm i @katcha/nodejs`

## Usage

Set `KATCHA_VERIFY_URL` in the server environment to the HTTPS verification URL
provided by your Katcha operator. Keep your secret key on the server.

```javascript
const katcha = require("@katcha/nodejs");
// Verify challenge
async function verifyForm(challengeToken) {
  return katcha.verify(
    process.env.KATCHA_SECRET_KEY,
    process.env.KATCHA_SITE_KEY,
    challengeToken
  );
}

// Display API script tag
katcha.display_tag();

// Display captcha HTML tag
katcha.displayCaptcha(process.env.KATCHA_SITE_KEY);
```

---

### Functions

You can use the following functions with `captcha`:
| Function | Parameters | Description |
|-----------------------|-----------------------------------------------------------------|--------------------------------------------------|
| display_tag() | | Display Katcha javascript resource HTML code. |
| displayCaptcha() | site_key, size, callback(default: None), theme, color(default: None),lang | Display captcha HTML code with all parameter. |
