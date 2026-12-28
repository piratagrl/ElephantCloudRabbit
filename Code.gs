/**
 * Elephant Cloud Rabbit — Google Apps Script Web App
 *
 * Setup:
 * 1. Open https://script.google.com and create a new project.
 * 2. Paste this entire file into Code.gs.
 * 3. Click "+" next to Files -> HTML, name it "index" (it becomes index.html),
 *    and paste the entire contents of apps-script/index.html into it.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 * 5. Set "Execute as" to Me and "Who has access" to Anyone (or Only myself).
 * 6. Click Deploy and open the generated URL on your phone or tablet!
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Elephant Cloud Rabbit')
    .addMetaTag(
      'viewport',
      'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover'
    )
    .addMetaTag('apple-mobile-web-app-capable', 'yes')
    .addMetaTag('mobile-web-app-capable', 'yes')
    .addMetaTag('apple-mobile-web-app-status-bar-style', 'default')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
