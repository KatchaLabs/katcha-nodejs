

const verify = async (secret_key, site_key, challenge_id) => {
  try {
    const endpoint = new URL(process.env.KATCHA_VERIFY_URL);
    if (endpoint.protocol !== "https:" || endpoint.username || endpoint.password ||
        !secret_key || !site_key || typeof challenge_id !== "string" || !challenge_id.trim()) {
      return false;
    }
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ site_key, secret_key, challenge_id }),
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    return response.ok && (await response.json())?.success === true;
  } catch {
    return false;
  }
};

const displayCaptcha = (
  site_key,
  size = "normal",
  callback = null,
  theme = "light",
  color = null,
  lang = "fa"
) => {
  return `<div class=katcha data-site-key=${site_key} data-color=${color} data-size=${size} data-theme=${theme} data-lang=${lang} data-callback=${callback}></div>`;
};

const display_tag = () => {
  return "<script src='https://widget.katcha.eu/1/api.js' async defer></script>";
};

module.exports = {
  verify,
  displayCaptcha,
  display_tag,
};
