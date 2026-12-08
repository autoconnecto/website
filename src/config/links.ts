export const DOCS_URL = "https://docs.autoconnecto.in/";
export const DOCS_ABOUT_URL =
  "https://docs.autoconnecto.in/about/what-is-autoconnecto.html";
export const DOCS_PRICING_URL = "https://docs.autoconnecto.in/about/pricing.html";
export const DOCS_FAQ_URL = "https://docs.autoconnecto.in/about/faq.html";
export const DOCS_EXPORT_URL =
  "https://docs.autoconnecto.in/guide/export-your-data.html";
export const DEVICE_CONNECTIVITY_DOCS_URL =
  "https://docs.autoconnecto.in/developer/device-connectivity.html";
export const COMPATIBLE_HARDWARE_DOCS_URL =
  "https://docs.autoconnecto.in/devices/compatible-hardware.html";
export const AVH14_DOCS_URL =
  "https://docs.autoconnecto.in/devices/avh-14-m1-modbus-mqtt.html";
export const DR154_DOCS_URL =
  "https://docs.autoconnecto.in/devices/dr154-modbus-mqtt.html";
export const ESP32_QUICKSTART_DOCS_URL =
  "https://docs.autoconnecto.in/guide/esp32-quickstart.html";
export const ESP32_MODBUS_EDGE_DOCS_URL =
  "https://docs.autoconnecto.in/devices/esp32-modbus-mqtt-edge.html";
export const ESP32_MQTT_URL = "/esp32-mqtt";
export const LINUX_SBC_DOCS_URL =
  "https://docs.autoconnecto.in/guide/linux-sbc-quickstart.html";
export const EDGE_OFFLINE_GATEWAY_DOCS_URL =
  "https://docs.autoconnecto.in/guide/edge-offline-gateway.html";
/** Keep in step with frontend EDGE_GATEWAY_VERSION and tools/edge-gateway package.json. */
export const EDGE_GATEWAY_VERSION = "0.2.0";
export const EDGE_OFFLINE_GATEWAY_DOWNLOAD_URL = `https://docs.autoconnecto.in/downloads/autoconnecto-edge-gateway-v${EDGE_GATEWAY_VERSION}.zip`;
export const ALARM_NOTIFICATIONS_DOCS_URL =
  "https://docs.autoconnecto.in/users/alarm-notification-settings.html";
export const APP_LOGIN_URL = "https://app.autoconnecto.in/login";
export const APP_SIGNUP_URL = "https://app.autoconnecto.in/signup";
export const APP_URL = "https://app.autoconnecto.in";
export const API_URL = "https://api.autoconnecto.in";
/** On-prem Connected licence portal (same website app on AIC). */
export const LICENCES_PORTAL_URL = "https://licences.autoconnecto.in";
export const SUPPORT_EMAIL = "support@autoconnecto.in";
export const FOUNDER_EMAIL = "founder@autoconnecto.in";
export const SUPPORT_PHONE = "+919212100555";
/** Public Telegram community (not alarm L1/L2/L3 ops groups). */
export const COMMUNITY_TELEGRAM_URL = "https://t.me/autoconnecto_community";
export const COMMUNITY_TELEGRAM_HANDLE = "@autoconnecto_community";
export const ARDUINO_SDK_GITHUB_URL =
  "https://github.com/autoconnecto/autoconnecto-sdk";

// Deep links into the SDK repo (used on marketing site)
export const SDK_STM32_ARDUINO_GUIDE_URL =
  "https://github.com/autoconnecto/autoconnecto-sdk/blob/main/extras/stm32/README.md";
export const SDK_LINUX_SBC_EXAMPLES_URL =
  "https://github.com/autoconnecto/autoconnecto-sdk/blob/main/raspberrypi/README.md";
export const SDK_PYTHON_PACKAGE_URL =
  "https://github.com/autoconnecto/autoconnecto-sdk/tree/main/python";
export const SDK_INTEGRATIONS_URL =
  "https://github.com/autoconnecto/autoconnecto-sdk/tree/main/examples/integrations";
export const SDK_OPCUA_GATEWAY_URL =
  "https://github.com/autoconnecto/autoconnecto-sdk/tree/main/examples/integrations/opcua-gateway";
export const SDK_MODBUS_GATEWAY_URL =
  "https://github.com/autoconnecto/autoconnecto-sdk/tree/main/examples/integrations/modbus-gateway";
export const SDK_MQTT_BRIDGE_URL =
  "https://github.com/autoconnecto/autoconnecto-sdk/tree/main/examples/integrations/mqtt-bridge";

/** Keep in step with autoconnecto-mobile package.json and the APK tag. */
export const MOBILE_APP_VERSION = "2.0.0";

/** Marketing hub: Android APK + iPhone TestFlight / App Store (one place for site CTAs). */
export const MOBILE_HUB_PATH = "/mobile";

/** Latest mobile release notes (GitHub redirects to newest tag). */
export const MOBILE_APP_RELEASES_URL =
  "https://github.com/autoconnecto/autoconnecto-mobile/releases/latest";

/** Versioned Android APK — public sideload from GitHub Releases. */
export const MOBILE_APP_DOWNLOAD_URL =
  `https://github.com/autoconnecto/autoconnecto-mobile/releases/latest/download/autoconnecto-mobile-v${MOBILE_APP_VERSION}.apk`;

/**
 * iPhone — no public IPA (Apple). Preferred order on /mobile and login:
 * 1) App Store URL when Ready for Sale
 * 2) TestFlight public link while review / before Store
 * 3) mailto invite request if neither URL is set yet
 *
 * Paste TestFlight public link from App Store Connect → TestFlight → Public Link.
 * Paste apps.apple.com/.../idNNNN when the listing is live.
 */
export const MOBILE_IOS_APP_STORE_URL = "";
export const MOBILE_IOS_APP_STORE_LIVE = Boolean(
  String(MOBILE_IOS_APP_STORE_URL || "").trim()
);

export const MOBILE_IOS_TESTFLIGHT_URL = "";
export const MOBILE_IOS_TESTFLIGHT_LIVE = Boolean(
  String(MOBILE_IOS_TESTFLIGHT_URL || "").trim()
);

/** Request a TestFlight invite when the public link is not pasted yet. */
export const MOBILE_IOS_TESTFLIGHT_REQUEST_MAILTO = `mailto:${FOUNDER_EMAIL}?subject=${encodeURIComponent(
  "Autoconnecto iPhone app — TestFlight"
)}&body=${encodeURIComponent(
  "Please send a TestFlight invite for the Autoconnecto iPhone app.\n\nName:\nCompany:\nApple ID email for TestFlight:\n"
)}`;
