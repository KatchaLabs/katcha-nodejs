

const verify = async (secret_key, site_key, challenge_id) => {
  try {
    const endpoint = new URL(process.env.KATCHA_VERIFY_URL);
    if (endpoint.protocol !== "https:" || endpoint.username || endpoint.password ||
        ![secret_key, site_key, challenge_id].every(value => typeof value === "string" && value.trim())) {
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
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const attributes = { "site-key": site_key, color, size, theme, lang, callback };
  const data = Object.entries(attributes)
    .filter(([, value]) => value != null)
    .map(([name, value]) => `data-${name}="${String(value).replace(/[&<>"']/g, character => entities[character])}"`);
  return `<div class="katcha" ${data.join(" ")}></div>`;
};

const display_tag = () => {
  return "<script src='https://widget.katcha.eu/1/api.js' async defer></script>";
};

module.exports = {
  verify,
  displayCaptcha,
  display_tag,
};
