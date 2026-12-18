window.__RR_SLICE__ = {"manifest":{"$about":"The breathing-counter slice as a list of pointers, in the shape of apps/ors-slice/slice.manifest.json. Nothing here is clinical content or caregiver wording. The live page (app.js), the offline build (tools/build-rr-slice.mjs) and test/rr-slice.test.mjs all read this one file. The count's length and its arithmetic are packages/core/src/breathCounter.js, the same file the full app's counter imports. To remove the slice, delete this folder, tools/build-rr-slice.mjs and its two tests, and the two lines that name it in tools/build-public-demo.mjs.","id":"rr","title":"Breathing counter","phrases":{"$about":"Which phrase-bank slugs the offline build carries: every literal tx. slug in the listed source files. The slice holds no phrase of its own; test/rr-slice.test.mjs fails if a slug it names is missing from the bank.","scanSources":["apps/rr-slice/ui.js"]},"code":{"entry":"apps/rr-slice/app.js","page":"apps/rr-slice/index.html","stylesheets":["apps/pwa-sandbox/tokens.css"]},"languages":{"$about":"The languages the language switch offers, in order. 'name' is how the language names itself and says it is a draft; it is a name, not caregiver wording. Outside the prototype phase the list is narrowed to the deployment's activeLocales (config/switches.json). ?lang=<locale> opens the slice in an offered language. Bangla is in the bank but has no breathing-counter text yet, so it is not offered.","default":"en","offered":[{"locale":"en","name":"English"},{"locale":"hi-IN","name":"हिन्दी (ड्राफ़्ट)"},{"locale":"kn-IN","name":"ಕನ್ನಡ (ಕರಡು)"},{"locale":"fr","name":"Français (brouillon)"},{"locale":"rw-RW","name":"Ikinyarwanda (draft)"}]},"locales":["en","hi-IN","kn-IN","fr","rw-RW"]},"files":{"phraseBank":{"locales":["en","fr","hi-IN","rw-RW","kn-IN"],"phrases":{"tx.feature_respiratory_timer":{"en":{"text":"Breathing counter"},"hi-IN":{"text":"सांस गिनने का यंत्र"},"kn-IN":{"text":"ಉಸಿರಾಟ ಎಣಿಕೆ"},"fr":{"text":"Compteur de respirations"},"rw-RW":{"text":"Igikoresho cyo kubara uko ahumeka"}},"tx.prefs.language":{"en":{"text":"Language"},"hi-IN":{"text":"भाषा"},"kn-IN":{"text":"ಭಾಷೆ"},"fr":{"text":"Langue"},"rw-RW":{"text":"Ururimi"}},"tx.rr.breath_count":{"en":{"text":"{count} breaths"},"hi-IN":{"text":"{count} साँसें"},"kn-IN":{"text":"{count} ಉಸಿರುಗಳು"},"fr":{"text":"{count} respirations"},"rw-RW":{"text":"inshuro {count} zo guhumeka"}},"tx.rr.counting_left":{"en":{"text":"{seconds} seconds left. Tap once for each breath: each time the belly or chest rises."},"hi-IN":{"text":"{seconds} सेकंड बाकी। हर साँस पर एक बार दबाएँ: हर बार जब पेट या छाती ऊपर उठे।"},"kn-IN":{"text":"ಇನ್ನೂ {seconds} ಸೆಕೆಂಡುಗಳಿವೆ. ಪ್ರತಿ ಉಸಿರಿಗೂ ಒಮ್ಮೆ ಒತ್ತಿ: ಹೊಟ್ಟೆ ಅಥವಾ ಎದೆ ಮೇಲೇಳುವ ಪ್ರತಿ ಬಾರಿ."},"fr":{"text":"Il reste {seconds} secondes. Appuyez une fois pour chaque respiration : chaque fois que le ventre ou la poitrine se soulève."},"rw-RW":{"text":"Hasigaye amasegonda {seconds}. Kanda rimwe kuri buri mwuka: buri uko inda cyangwa igituza bizamutse."}},"tx.rr.howto.calm":{"en":{"text":"Wait until the child is calm: asleep, or awake and quiet. Do not count while the child cries, feeds or moves about."},"hi-IN":{"text":"बच्चे के शांत होने तक रुकें: सोता हुआ, या जागा हुआ और चुप। जब बच्चा रो रहा हो, खा या पी रहा हो, या हिल-डुल रहा हो, तब न गिनें।"},"kn-IN":{"text":"ಮಗು ಶಾಂತವಾಗುವವರೆಗೆ ಕಾಯಿರಿ: ನಿದ್ರಿಸುತ್ತಿರಲಿ ಅಥವಾ ಎಚ್ಚರವಾಗಿದ್ದು ಸುಮ್ಮನಿರಲಿ. ಮಗು ಅಳುವಾಗ, ಹಾಲು ಕುಡಿಯುವಾಗ ಅಥವಾ ಅಲುಗಾಡುವಾಗ ಎಣಿಸಬೇಡಿ."},"fr":{"text":"Attendez que l'enfant soit calme : endormi, ou éveillé et tranquille. Ne comptez pas pendant que l'enfant pleure, mange ou s'agite."},"rw-RW":{"text":"Tegereza umwana atuze: asinziriye, cyangwa akangutse ariko atuje. Ntubare igihe umwana arira, arya cyangwa yinyeganyeza."}},"tx.rr.howto.heading":{"en":{"text":"How to count the breathing"},"hi-IN":{"text":"साँस कैसे गिनें"},"kn-IN":{"text":"ಉಸಿರಾಟವನ್ನು ಎಣಿಸುವುದು ಹೇಗೆ"},"fr":{"text":"Comment compter les respirations"},"rw-RW":{"text":"Uko wabara guhumeka"}},"tx.rr.howto.interrupt":{"en":{"text":"If the child starts to cry or moves a lot, tap Stop count. Wait until the child is calm, then start again."},"hi-IN":{"text":"अगर बच्चा रोने लगे या बहुत हिले, तो गिनना बंद करें दबाएँ। बच्चे के शांत होने तक रुकें, फिर दोबारा शुरू करें।"},"kn-IN":{"text":"ಮಗು ಅಳಲು ಶುರು ಮಾಡಿದರೆ ಅಥವಾ ತುಂಬ ಅಲುಗಾಡಿದರೆ, ಎಣಿಕೆ ನಿಲ್ಲಿಸಿ ಒತ್ತಿ. ಮಗು ಶಾಂತವಾಗುವವರೆಗೆ ಕಾದು ಮತ್ತೆ ಆರಂಭಿಸಿ."},"fr":{"text":"Si l'enfant se met à pleurer ou bouge beaucoup, appuyez sur Arrêter le comptage. Attendez qu'il soit calme, puis recommencez."},"rw-RW":{"text":"Niba umwana atangiye kurira cyangwa yinyeganyeza cyane, kanda Hagarika kubara. Tegereza atuze, hanyuma wongere utangire."}},"tx.rr.howto.look":{"en":{"text":"Lift or open the child's clothes so you can see the belly and chest. Watch them rise and fall."},"hi-IN":{"text":"बच्चे के कपड़े ऊपर करें या खोलें ताकि पेट और छाती दिखे। उन्हें ऊपर उठते और नीचे जाते देखें।"},"kn-IN":{"text":"ಮಗುವಿನ ಹೊಟ್ಟೆ ಮತ್ತು ಎದೆ ಕಾಣುವಂತೆ ಬಟ್ಟೆಯನ್ನು ಮೇಲಕ್ಕೆತ್ತಿ ಅಥವಾ ಬಿಚ್ಚಿ. ಅವು ಮೇಲೆದ್ದು ಕೆಳಗಿಳಿಯುವುದನ್ನು ನೋಡಿ."},"fr":{"text":"Soulevez ou ouvrez les vêtements de l'enfant pour voir le ventre et la poitrine. Regardez-les se soulever et redescendre."},"rw-RW":{"text":"Zamura cyangwa ufungure imyenda y'umwana kugira ngo ubone inda n'igituza. Itegereze uko bizamuka bikamanuka."}},"tx.rr.howto.result":{"en":{"text":"At the end, the app shows how many breaths you counted in one minute, or asks you to count again if you counted too few."},"hi-IN":{"text":"आख़िर में, ऐप दिखाता है कि आपने एक मिनट में कितनी साँसें गिनीं, या अगर आपने बहुत कम गिनीं तो फिर से गिनने को कहता है।"},"kn-IN":{"text":"ಕೊನೆಯಲ್ಲಿ, ಒಂದು ನಿಮಿಷದಲ್ಲಿ ನೀವು ಎಣಿಸಿದ ಉಸಿರುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಆ್ಯಪ್ ತೋರಿಸುತ್ತದೆ. ತುಂಬ ಕಡಿಮೆ ಎಣಿಸಿದ್ದರೆ ಮತ್ತೆ ಎಣಿಸಲು ಹೇಳುತ್ತದೆ."},"fr":{"text":"À la fin, l'application affiche combien de respirations vous avez comptées en une minute, ou vous demande de recompter si vous en avez compté trop peu."},"rw-RW":{"text":"Iyo birangiye, porogaramu yerekana inshuro wabaze ahumeka mu munota umwe, cyangwa ikagusaba kongera kubara niba wabaze nke cyane."}},"tx.rr.howto.tap":{"en":{"text":"Tap Start. Then tap the big button once each time the belly or chest rises. One rise is one breath."},"hi-IN":{"text":"शुरू करें दबाएँ। फिर हर बार जब पेट या छाती ऊपर उठे, बड़े बटन को एक बार दबाएँ। एक बार ऊपर उठना एक साँस है।"},"kn-IN":{"text":"ಆರಂಭಿಸಿ ಒತ್ತಿ. ನಂತರ ಹೊಟ್ಟೆ ಅಥವಾ ಎದೆ ಮೇಲೇಳುವ ಪ್ರತಿ ಬಾರಿ ದೊಡ್ಡ ಬಟನ್ ಒಮ್ಮೆ ಒತ್ತಿ. ಒಮ್ಮೆ ಮೇಲೇಳುವುದು ಒಂದು ಉಸಿರು."},"fr":{"text":"Appuyez sur Commencer. Puis appuyez une fois sur le grand bouton chaque fois que le ventre ou la poitrine se soulève. Une montée, c'est une respiration."},"rw-RW":{"text":"Kanda Tangira. Hanyuma ukande rimwe kuri buto nini buri uko inda cyangwa igituza bizamutse. Kuzamuka rimwe ni umwuka umwe."}},"tx.rr.howto.time":{"en":{"text":"The count lasts one minute and stops by itself. Keep your eyes on the child, not on the phone."},"hi-IN":{"text":"गिनती एक मिनट चलती है और अपने आप रुक जाती है। अपनी नज़र बच्चे पर रखें, फ़ोन पर नहीं।"},"kn-IN":{"text":"ಎಣಿಕೆ ಒಂದು ನಿಮಿಷ ನಡೆಯುತ್ತದೆ ಮತ್ತು ತಾನಾಗಿಯೇ ನಿಲ್ಲುತ್ತದೆ. ಫೋನನ್ನು ನೋಡದೆ ಮಗುವನ್ನೇ ನೋಡುತ್ತಿರಿ."},"fr":{"text":"Le comptage dure une minute et s'arrête tout seul. Gardez les yeux sur l'enfant, pas sur le téléphone."},"rw-RW":{"text":"Kubara bimara umunota umwe kandi bihagarara byonyine. Komeza urebe umwana, ntureba telefoni."}},"tx.rr.measured":{"en":{"text":"You counted {rate} breaths in one minute. If the child cried or moved during the count, tap Time again."},"hi-IN":{"text":"आपने एक मिनट में {rate} साँसें गिनीं। अगर गिनती के समय बच्चा रोया या हिला, तो 'फिर से समय लें' दबाएँ।"},"kn-IN":{"text":"ಒಂದು ನಿಮಿಷದಲ್ಲಿ ನೀವು {rate} ಉಸಿರುಗಳನ್ನು ಎಣಿಸಿದ್ದೀರಿ. ಎಣಿಸುವಾಗ ಮಗು ಅತ್ತಿದ್ದರೆ ಅಥವಾ ಅಲುಗಾಡಿದ್ದರೆ, \"ಮತ್ತೆ ಸಮಯ ಹಿಡಿದು ಎಣಿಸಿ\" ಒತ್ತಿ."},"fr":{"text":"Vous avez compté {rate} respirations en une minute. Si l'enfant a pleuré ou bougé pendant le comptage, appuyez sur Chronométrer à nouveau."},"rw-RW":{"text":"Wabaze inshuro {rate} umwana ahumeka mu munota umwe. Niba umwana yarize cyangwa yinyeganyeje mu gihe wabaraga, kanda Ongera ubare igihe."}},"tx.rr.not_measured":{"en":{"text":"You have not counted yet. When the count starts, tap once for each breath you see."},"hi-IN":{"text":"आपने अभी गिनती नहीं की है। गिनती शुरू होने पर, आपको दिखने वाली हर साँस पर एक बार दबाएँ।"},"kn-IN":{"text":"ನೀವು ಇನ್ನೂ ಎಣಿಸಿಲ್ಲ. ಎಣಿಕೆ ಆರಂಭವಾದಾಗ ನೀವು ನೋಡುವ ಪ್ರತಿ ಉಸಿರಿಗೂ ಒಮ್ಮೆ ಒತ್ತಿ."},"fr":{"text":"Vous n'avez pas encore compté. Quand le comptage commence, appuyez une fois pour chaque respiration que vous voyez."},"rw-RW":{"text":"Ntiwarabara. Kubara nibitangira, kanda rimwe buri uko ubonye ahumeka."}},"tx.rr.progress_aria":{"en":{"text":"Time left in breathing count"},"hi-IN":{"text":"साँस गिनने में बचा हुआ समय"},"kn-IN":{"text":"ಉಸಿರಾಟ ಎಣಿಕೆಯಲ್ಲಿ ಉಳಿದ ಸಮಯ"},"fr":{"text":"Temps restant pour compter la respiration"},"rw-RW":{"text":"Igihe gisigaye mu kubara guhumeka"}},"tx.rr.ready_again":{"en":{"text":"Ready to time again. Previous result: {rate} per minute. Tap Start to begin, or Cancel to keep the previous result."},"hi-IN":{"text":"फिर से गिनने के लिए तैयार। पिछली गिनती: {rate} प्रति मिनट। शुरू करने के लिए 'शुरू करें' दबाएँ, या पिछली गिनती रखने के लिए 'रद्द करें' दबाएँ।"},"kn-IN":{"text":"ಮತ್ತೆ ಸಮಯ ಅಳೆಯಲು ಸಿದ್ಧವಾಗಿದೆ. ಹಿಂದಿನ ಫಲಿತಾಂಶ: ನಿಮಿಷಕ್ಕೆ {rate}. ಎಣಿಕೆ ಆರಂಭಿಸುವ ಬಟನ್ ಒತ್ತಿ. ಹಿಂದಿನ ಫಲಿತಾಂಶ ಉಳಿಸಿಕೊಳ್ಳಲು \"ರದ್ದುಮಾಡಿ\" ಒತ್ತಿ."},"fr":{"text":"Prêt à recommencer. Résultat précédent : {rate} par minute. Appuyez sur Démarrer pour commencer, ou sur Annuler pour garder le résultat précédent."},"rw-RW":{"text":"Byiteguye kongera gupima igihe. Igisubizo cya mbere: {rate} ku munota. Kanda Tangira kugira ngo utangire, cyangwa Hagarika kugira ngo ugumane igisubizo cya mbere."}},"tx.rr.stop":{"en":{"text":"Stop count"},"hi-IN":{"text":"गिनना बंद करें"},"kn-IN":{"text":"ಎಣಿಕೆ ನಿಲ್ಲಿಸಿ"},"fr":{"text":"Arrêter le comptage"},"rw-RW":{"text":"Hagarika kubara"}},"tx.rr.stopped":{"en":{"text":"Count stopped. Wait until the child is calm, then tap Start again."},"hi-IN":{"text":"गिनना बंद हुआ। बच्चे के शांत होने तक रुकें, फिर दोबारा शुरू करें दबाएँ।"},"kn-IN":{"text":"ಎಣಿಕೆ ನಿಂತಿದೆ. ಮಗು ಶಾಂತವಾಗುವವರೆಗೆ ಕಾದು ಮತ್ತೆ ಆರಂಭಿಸಿ ಒತ್ತಿ."},"fr":{"text":"Comptage arrêté. Attendez que l'enfant soit calme, puis appuyez de nouveau sur Commencer."},"rw-RW":{"text":"Kubara byahagaze. Tegereza umwana atuze, hanyuma wongere ukande Tangira."}},"tx.rr.undo":{"en":{"text":"Undo last tap"},"hi-IN":{"text":"पिछला टैप हटाएँ"},"kn-IN":{"text":"ಕೊನೆಯ ಒತ್ತುವಿಕೆಯನ್ನು ತೆಗೆದುಹಾಕಿ"},"fr":{"text":"Annuler le dernier appui"},"rw-RW":{"text":"Kuraho gukanda kwa nyuma"}},"tx.shell.prototype_banner":{"en":{"text":"Prototype: Not for real patients"},"hi-IN":{"text":"प्रोटोटाइप: असली मरीज़ों के लिए नहीं"},"kn-IN":{"text":"ಮಾದರಿ ಆ್ಯಪ್: ನಿಜವಾದ ರೋಗಿಗಳಿಗೆ ಬಳಸಬೇಡಿ"},"fr":{"text":"Prototype : ne pas utiliser pour de vrais patients"},"rw-RW":{"text":"Igerageza: Ntibikoreshwa ku barwayi nyabo"}},"tx.tool_respiratory_timer_body":{"en":{"text":"Count for 60 seconds and read the number. This screen shows the rate it counted and says nothing about what it means."},"hi-IN":{"text":"60 सेकंड तक गिनें और संख्या पढ़ें। यह स्क्रीन गिनी गई दर दिखाती है और उसका अर्थ नहीं बताती।"},"kn-IN":{"text":"60 ಸೆಕೆಂಡು ಎಣಿಸಿ ಸಂಖ್ಯೆಯನ್ನು ಓದಿ. ಈ ಪರದೆ ತಾನು ಎಣಿಸಿದ ಉಸಿರಾಟದ ವೇಗ ತೋರಿಸುತ್ತದೆ; ಅದರ ಅರ್ಥದ ಬಗ್ಗೆ ಏನೂ ಹೇಳುವುದಿಲ್ಲ."},"fr":{"text":"Comptez pendant 60 secondes et lisez le nombre. Cet écran affiche la fréquence comptée et ne dit rien de sa signification."},"rw-RW":{"text":"Bara amasegonda 60 hanyuma usome umubare. Uru rupapuro rwerekana inshuro yabazwe kandi nta cyo ruvuga ku cyo bivuze."}},"tx.triage.chrome.cancel":{"en":{"text":"Cancel"},"hi-IN":{"text":"रद्द करें"},"kn-IN":{"text":"ರದ್ದುಮಾಡಿ"},"fr":{"text":"Annuler"},"rw-RW":{"text":"Reka"}},"tx.triage.chrome.start_count":{"en":{"text":"Start 60-second count"},"hi-IN":{"text":"60 सेकंड की गिनती शुरू करें"},"kn-IN":{"text":"60 ಸೆಕೆಂಡುಗಳ ಎಣಿಕೆ ಆರಂಭಿಸಿ"},"fr":{"text":"Commencer le comptage de 60 secondes"},"rw-RW":{"text":"Tangira kubara amasegonda 60"}},"tx.triage.chrome.tap_button":{"en":{"text":"TAP"},"hi-IN":{"text":"टैप करें"},"kn-IN":{"text":"ಒತ್ತಿ"},"fr":{"text":"TOUCHEZ"},"rw-RW":{"text":"KANDA"}},"tx.triage.chrome.time_again":{"en":{"text":"Time again"},"hi-IN":{"text":"फिर से समय लें"},"kn-IN":{"text":"ಮತ್ತೆ ಸಮಯ ಹಿಡಿದು ಎಣಿಸಿ"},"fr":{"text":"Chronométrer à nouveau"},"rw-RW":{"text":"Ongera ubare igihe"}}}},"switches":{"designer":{"switches":{"phase":{"value":"prototype","allowed":["prototype","pilot","field"],"setBy":"David Levine","setOn":"2026-08-15","about":"What the project is currently for. This replaces every calendar deadline that previously governed the same question. It has no expiry: it changes when the owner changes it."}}},"deployer":{"switches":{"activeLocales":{"value":["en"],"about":"Locales this deployment serves. English remains the fallback. A locale may be listed only when its phrase-bank entries exist."}}}}}};
(function () {
var __defs = {}, __cache = {};
function __require(id) { if (__cache[id]) return __cache[id]; if (!__defs[id]) throw new Error('slice bundle: no module ' + id); return (__cache[id] = __defs[id]()); }
__defs["apps/rr-slice/app.js"] = function () {
"use strict";
const { mountRrSlice } = __require("apps/rr-slice/ui.js");

const SLICE_SLUG = /["'](tx\.[A-Za-z0-9_.]+[A-Za-z0-9_])["']/g;

/** The languages offered: the manifest's list, cut to locales the bank and the build carry, and
 *  outside the prototype phase to the deployment's activeLocales (the deployer tier may only narrow). */
function offeredLanguages(manifest, switches, bankLocales) {
  const designer = (switches && switches.designer && switches.designer.switches) || {};
  const deployer = (switches && switches.deployer && switches.deployer.switches) || {};
  const prototype = !!designer.phase && designer.phase.value === "prototype";
  const defaultLocale = manifest.languages.default;
  const active = (deployer.activeLocales && deployer.activeLocales.value) || [];
  return manifest.languages.offered
    .filter((l) => (bankLocales || []).includes(l.locale) && manifest.locales.includes(l.locale))
    .filter((l) => prototype || l.locale === defaultLocale || active.includes(l.locale));
}

async function loadSliceData() {
  const embedded = typeof window !== "undefined" && window.__RR_SLICE__;
  if (embedded) return { manifest: embedded.manifest, files: embedded.files };
  const grab = async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(url + " -> " + res.status);
    return res.json();
  };
  const manifest = await grab("./slice.manifest.json");
  const files = {};
  for (const [name, path] of Object.entries(manifest.files)) files[name] = await grab("../../" + path);
  return { manifest, files };
}

if (typeof document !== "undefined" && document.getElementById("screen")) {
  (async function boot() {
    const screen = document.getElementById("screen");
    try {
      const { manifest, files } = await loadSliceData();
      const bank = files.phraseBank;
      const languages = offeredLanguages(manifest, files.switches, bank.locales);
      const isLanguage = (locale) => languages.some((l) => l.locale === locale);
      let address;
      try { address = new URLSearchParams(window.location.search); } catch (err) { address = new URLSearchParams(""); }
      let locale = isLanguage(address.get("lang")) ? address.get("lang") : manifest.languages.default;
      const tx = (slug, fallback, vars) => {
        const phrase = bank.phrases[slug];
        let text = (phrase && phrase[locale] && phrase[locale].text) || (phrase && phrase.en && phrase.en.text) || fallback || slug;
        if (vars) for (const key of Object.keys(vars)) text = text.split("{" + key + "}").join(String(vars[key]));
        return text;
      };
      const setLocale = (next) => {
        if (!isLanguage(next)) return;
        locale = next;
        document.documentElement.lang = locale;
        try {
          const params = new URLSearchParams(window.location.search);
          if (locale === manifest.languages.default) params.delete("lang"); else params.set("lang", locale);
          const query = params.toString();
          window.history.replaceState(null, "", window.location.pathname + (query ? "?" + query : "") + window.location.hash);
        } catch (err) { /* the choice still applies */ }
      };
      document.documentElement.lang = locale;
      mountRrSlice({
        root: screen,
        bannerLine: document.getElementById("bannerline"),
        tx,
        languages,
        activeLocale: () => locale,
        setLocale,
        windowOverride: () => window.__MAMMA_RR_TIMER_SECONDS,
      });
    } catch (err) {
      screen.textContent = "The breathing counter could not start: " + (err && err.message ? err.message : String(err));
    }
  })();
}

return { SLICE_SLUG: SLICE_SLUG, offeredLanguages: offeredLanguages };
};
__defs["apps/rr-slice/ui.js"] = function () {
"use strict";
const { countWindowSeconds, breathsPerMinute, percentLeft } = __require("packages/core/src/breathCounter.js");

const HOWTO_STEPS = [
  "tx.rr.howto.calm",
  "tx.rr.howto.look",
  "tx.rr.howto.tap",
  "tx.rr.howto.time",
  "tx.rr.howto.interrupt",
  "tx.rr.howto.result",
];

const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/**
 * @param {object} o
 * @param {HTMLElement} o.root           where the screen is drawn
 * @param {HTMLElement} o.bannerLine     the line under UNREVIEWED PROTOTYPE
 * @param {(slug:string, fallback?:string, vars?:object)=>string} o.tx  phrase lookup for the active language
 * @param {{locale:string,name:string}[]} o.languages   what the language switch offers
 * @param {()=>string} o.activeLocale
 * @param {(locale:string)=>void} o.setLocale
 * @param {()=>any} [o.windowOverride]   the test hook (window.__MAMMA_RR_TIMER_SECONDS)
 */
function mountRrSlice(o) {
  const { root, bannerLine, tx, languages, activeLocale, setLocale } = o;
  const windowOverride = o.windowOverride || (() => undefined);
  let state = "idle";
  let taps = 0;
  let windowSeconds = countWindowSeconds();
  let secondsLeft = windowSeconds;
  let rate = null;
  let previous = null;
  let message = "";
  let timer = null;

  const stopTimer = () => { if (timer) clearInterval(timer); timer = null; };

  function languageSwitch() {
    if (languages.length < 2) return "";
    const options = languages.map((l) => '<option value="' + esc(l.locale) + '"' + (l.locale === activeLocale() ? " selected" : "") + ">" + esc(l.name) + "</option>").join("");
    return '<div class="lang"><label for="rrlang">' + esc(tx("tx.prefs.language")) + '</label><select id="rrlang">' + options + "</select></div>";
  }

  function howto() {
    return '<div class="howto" id="rrhowto"><p>' + esc(tx("tx.rr.howto.heading")) + "</p><ol>" +
      HOWTO_STEPS.map((slug) => '<li data-slug="' + slug + '">' + esc(tx(slug)) + "</li>").join("") + "</ol></div>";
  }

  function countingPanel() {
    const left = Math.max(0, Math.round(secondsLeft));
    return '<div class="count-panel">' +
      '<div class="clock" id="rrclock" aria-hidden="true">' + left + "s</div>" +
      '<div class="progress" id="rrprogress" role="progressbar" aria-label="' + esc(tx("tx.rr.progress_aria")) + '" aria-valuemin="0" aria-valuemax="' + windowSeconds + '" aria-valuenow="' + left + '"><span id="rrbar" style="width:' + percentLeft(left, windowSeconds) + '%"></span></div>' +
      '<p class="status" id="rrleft">' + esc(tx("tx.rr.counting_left", null, { seconds: left })) + "</p></div>" +
      '<button class="tap" id="rrtapbtn" type="button">' + esc(tx("tx.triage.chrome.tap_button")) + '<small id="tapnum">' + esc(tx("tx.rr.breath_count", null, { count: taps })) + "</small></button>" +
      '<div class="row"><button id="rrundo" type="button"' + (taps <= 0 ? " disabled" : "") + ">" + esc(tx("tx.rr.undo")) + '</button><button id="rrstop" type="button">' + esc(tx("tx.rr.stop")) + "</button></div>";
  }

  function render() {
    bannerLine.textContent = tx("tx.shell.prototype_banner");
    let html = languageSwitch() + "<h1>" + esc(tx("tx.feature_respiratory_timer")) + "</h1>";
    if (state === "counting") {
      html += countingPanel();
    } else if (state === "measured") {
      html += '<p class="result" id="rrout" tabindex="-1">' + esc(tx("tx.rr.measured", null, { rate })) + "</p>" +
        '<button class="primary" id="rragain" type="button">' + esc(tx("tx.triage.chrome.time_again")) + "</button>" +
        '<p class="muted">' + esc(tx("tx.tool_respiratory_timer_body")) + "</p>";
    } else {
      html += howto() +
        '<button class="primary" id="rrstart" type="button">' + esc(tx("tx.triage.chrome.start_count")) + "</button>" +
        (previous != null ? '<div class="row"><button id="rrcancel" type="button">' + esc(tx("tx.triage.chrome.cancel")) + "</button></div>" : "") +
        '<p class="status" id="rrout">' + esc(message || tx("tx.rr.not_measured")) + "</p>";
    }
    root.innerHTML = html;
    wire();
  }

  function updateCounting() {
    const left = Math.max(0, Math.round(secondsLeft));
    const q = (id) => root.querySelector("#" + id);
    if (q("rrclock")) q("rrclock").textContent = left + "s";
    if (q("rrbar")) q("rrbar").style.width = percentLeft(left, windowSeconds) + "%";
    if (q("rrprogress")) q("rrprogress").setAttribute("aria-valuenow", String(left));
    if (q("rrleft")) q("rrleft").textContent = tx("tx.rr.counting_left", null, { seconds: left });
    if (q("tapnum")) q("tapnum").textContent = tx("tx.rr.breath_count", null, { count: taps });
    if (q("rrundo")) q("rrundo").disabled = taps <= 0;
  }

  function finish() {
    stopTimer();
    const counted = breathsPerMinute(taps, windowSeconds);
    if (!isFinite(counted)) { state = "idle"; rate = null; message = tx("tx.rr.stopped"); render(); return; }
    rate = counted;
    previous = null;
    state = "measured";
    render();
    const out = root.querySelector("#rrout");
    if (out && out.focus) out.focus();
  }

  function start() {
    stopTimer();
    taps = 0;
    windowSeconds = countWindowSeconds(windowOverride());
    secondsLeft = Math.round(windowSeconds);
    state = "counting";
    render();
    timer = setInterval(() => {
      secondsLeft -= 1;
      updateCounting();
      if (secondsLeft <= 0) finish();
    }, 1000);
  }

  function wire() {
    const on = (id, fn) => { const el = root.querySelector("#" + id); if (el) el.addEventListener("click", fn); };
    const lang = root.querySelector("#rrlang");
    if (lang) lang.addEventListener("change", () => { setLocale(lang.value); render(); });
    on("rrstart", start);
    on("rrtapbtn", () => { if (state !== "counting") return; taps += 1; updateCounting(); });
    on("rrundo", () => { if (state !== "counting" || taps <= 0) return; taps -= 1; updateCounting(); });
    on("rrstop", () => { stopTimer(); state = "idle"; rate = null; previous = null; message = tx("tx.rr.stopped"); render(); });
    on("rragain", () => { previous = rate; state = "idle"; message = tx("tx.rr.ready_again", null, { rate: previous }); render(); });
    on("rrcancel", () => { rate = previous; previous = null; message = ""; state = "measured"; render(); });
  }

  render();
  return { render, state: () => ({ state, taps, rate, windowSeconds }) };
}

return { mountRrSlice: mountRrSlice };
};
__defs["packages/core/src/breathCounter.js"] = function () {
"use strict";

const RR_COUNT_WINDOW_SECONDS = 60;

function countWindowSeconds(override) {
  const seconds = Number(override);
  return override != null && isFinite(seconds) && seconds > 0 ? seconds : RR_COUNT_WINDOW_SECONDS;
}

function breathsPerMinute(taps, windowSeconds) {
  const n = Number(taps);
  const w = Number(windowSeconds);
  if (!isFinite(n) || n < 0 || !isFinite(w) || w <= 0) return NaN;
  return Math.round((n * 60) / w);
}

function percentLeft(secondsLeft, windowSeconds) {
  const left = Math.max(0, Math.round(Number(secondsLeft) || 0));
  const w = Number(windowSeconds);
  return w > 0 ? Math.max(0, Math.min(100, (left / w) * 100)) : 0;
}

return { RR_COUNT_WINDOW_SECONDS: RR_COUNT_WINDOW_SECONDS, countWindowSeconds: countWindowSeconds, breathsPerMinute: breathsPerMinute, percentLeft: percentLeft };
};
__require("apps/rr-slice/app.js");
})();
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) { navigator.serviceWorker.register('./sw.js').catch(function (err) { if (window.console) console.warn('rr-slice: offline copy not available: ' + (err && err.message)); }); }