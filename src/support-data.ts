export interface SupportArticle {
 id: string; question: string; category: string; platforms: string[]; answer: string; keywords: string; searchPhrases?: string[]; videoUrl: string | null;
}
// Search phrases reflect common support wording; keep these short and specific.
// Add a YouTube URL to videoUrl when a tutorial is ready.
export const articles: SupportArticle[] = [
  {
    "id": "start-script",
    "question": "How do I start a script?",
    "category": "Getting started",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<ol><li>Copy your script from anywhere: Notes, Google Docs, Word, an email, or any other app.</li><li>Open VoicePrompter and select <strong>Start from clipboard</strong>.</li><li>Choose Voice scrolling, start listening, and read your script aloud.</li></ol><p>Want to film yourself too? Switch to Video mode using the steps below.</p>",
    "keywords": "paste load upload text begin",
    "videoUrl": null
  },
  {
    "id": "video-mode",
    "question": "How do I switch to Video mode and record myself?",
    "category": "Getting started",
    "platforms": [
      "android",
      "iOS",
      "iPadOS"
    ],
    "answer": "<ol><li>Start your script in VoicePrompter.</li><li>Open Settings or the quick settings dock and change the <strong>prompter mode to Video</strong>.</li><li>Allow camera and microphone access if asked.</li><li>Choose Voice scrolling, then start recording and read your script.</li></ol><p>You can also use the floating window to read while recording in another camera app. Some Android devices have a microphone-sharing limitation - see the Android recording answer below.</p>",
    "keywords": "camera film selfie recording android iphone ipad",
    "videoUrl": null
  },
  {
    "id": "import-script",
    "question": "How do I import a script from a document or PDF?",
    "category": "Getting started",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<p>Copy the text from your document, then choose <strong>Start from clipboard</strong> in VoicePrompter.</p><p>For a PDF, you can use a tool such as <a href=\"https://www.ihatepdf.cv/extract-text\" target=\"_blank\" rel=\"noopener noreferrer\">ihatepdf Extract Text ↗</a>, copy the extracted text, and start it from your clipboard. Scanned PDFs may need text recognition (OCR) first.</p>",
    "keywords": "word google docs pdf import upload paste document",
    "videoUrl": null
  },
  {
    "id": "text-formatting",
    "question": "Can I use bold, colors, or other text formatting in my script?",
    "category": "Getting started",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<p>VoicePrompter currently uses <strong>plain text</strong>. You can use CAPITAL LETTERS, emojis, and other plain-text characters to emphasize something, and add cues in square brackets, such as <strong>[pause]</strong> or <strong>[smile]</strong>.</p><p>Rich text formatting, such as bold, italics, colors, or different font sizes within a script, is not supported yet. Different character widths and sizes can interfere with smooth scrolling. I’m looking for a solution that keeps the scrolling smooth.</p>",
    "keywords": "format formatting bold italic italics color colour highlight emphasis capitalization capitals uppercase emoji emojis brackets cues stage directions rich text markdown",
    "searchPhrases": ["format my script", "highlight important words", "add stage directions", "change text colors"],
    "videoUrl": null
  },
  {
    "id": "not-scrolling",
    "question": "Why aren’t the words scrolling with my voice?",
    "category": "Voice scrolling",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<p>First, make sure you selected <strong>Voice scrolling</strong> and started listening. Then check these common causes:</p><ul><li><strong>On iPhone, iPad, or Mac:</strong> enable Siri and Dictation in your system settings. Make sure the speech-recognition language you need is downloaded in Dictation settings where available.</li><li><strong>Check microphone access:</strong> allow VoicePrompter to use the mic and make sure the intended microphone is connected.</li><li><strong>Check your place in the script:</strong> if you scrolled manually, tap or click the word you want to read from. Moving the view alone can leave the active word much earlier in the script.</li><li><strong>Check the recognition language:</strong> it should match the language you are reading.</li></ul><p>If it still does not move, send me a short recording showing the script and what happens when you speak.</p>",
    "searchPhrases": ["voice scrolling doesn't work", "voice scrolling not working", "in voice it doesn't move", "stops following the script"],
    "keywords": "stuck frozen no movement siri dictation language permission active line listening",
    "videoUrl": null
  },
  {
    "id": "slow-scrolling",
    "question": "Voice scrolling isn’t keeping up. How can I make it faster?",
    "category": "Voice scrolling",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<p>Voice scrolling follows the words it recognizes, so the first thing to check is how clearly your device can hear you.</p><ul><li>Try reading with the device closer to you. If it keeps up, distance is likely part of the problem.</li><li>Reduce background noise. Strong accents can also make recognition take longer.</li><li>Enable <strong>Show recognized words</strong> to see what the app is hearing.</li><li>For recording at a distance, use an external microphone closer to you: a wired mic, a wireless mic with its receiver plugged into your device, or a Bluetooth mic.</li></ul><p>A fixed scrolling-speed control will not make speech recognition faster.</p>",
    "searchPhrases": ["voice scrolling can't keep up", "scrolling falls behind", "doesn't follow my reading speed", "speech recognition is too slow"],
    "keywords": "lag delay speed faster accent noise distance slow",
    "videoUrl": null
  },
  {
    "id": "external-microphone",
    "question": "Can I use an external microphone?",
    "category": "Voice scrolling",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<p>Yes. VoicePrompter works with <strong>wired microphones</strong>, <strong>wireless microphones</strong> with their receiver connected to your device (using a compatible adapter if needed), and <strong>Bluetooth microphones</strong>, including AirPods, on iPhone, iPad, Mac and Android.</p><p>Before a full recording, make a short test to check that the intended microphone is being used. On Mac, also check your selected audio input.</p>",
    "searchPhrases": ["bluetooth mic not working", "can I use AirPods", "connect a wireless microphone"],
    "keywords": "bluetooth usb usb-c lightning wireless rode dji receiver headset airpods audio input",
    "videoUrl": null
  },
  {
    "id": "floating-window",
    "question": "What is Picture in Picture, or the floating script window?",
    "category": "Floating window",
    "platforms": [
      "android",
      "iOS",
      "iPadOS"
    ],
    "answer": "<p><strong>Picture in Picture (PiP)</strong> is the small floating window that shows your script over another app. For example, you can read your text while filming with your phone’s Camera app.</p><p>If you think of it as a text box, script overlay, or floating teleprompter, this is the same feature. It is different from <strong>Video mode</strong>, where you record inside VoicePrompter.</p><p>On iPhone or iPad, if the floating text faces the wrong way when filming horizontally, see <a href=\"#rotate-pip\">how to rotate the floating script window</a>.</p>",
    "keywords": "pip picture in picture floating text script window overlay box bubble teleprompter another app camera",
    "searchPhrases": ["text over the camera", "script on top of another app", "small floating window"],
    "videoUrl": null
  },
  {
    "id": "rotate-pip",
    "question": "How do I rotate the floating script window for landscape recording on iPhone or iPad?",
    "category": "Floating window",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "answer": "<p>The small window that keeps your script visible over the Camera app is called <strong>Picture in Picture (PiP)</strong>. If you turn your iPhone or iPad sideways to film in landscape, the text in this window may stay in portrait.</p><ol><li>In <strong>VoicePrompter</strong>, open <strong>Settings</strong>, then <strong>Picture in Picture</strong>.</li><li>Scroll down past the preview to find <strong>Content Rotation</strong>.</li><li>Choose <strong>90°</strong> or <strong>-90°</strong> to turn the text sideways. If it faces the wrong way, choose the other value.</li><li>Return to the Camera app with your device held horizontally and check that the floating text is the right way up.</li></ol><p><strong>Content Rotation</strong> turns the text inside the floating window. You change this in VoicePrompter, not in the Camera app or the iPhone’s system settings.</p>",
    "searchPhrases": ["text is sideways", "floating text won't rotate", "floating window won't rotate", "turn text horizontal", "where is force rotate"],
    "keywords": "pip picture in picture floating text script window overlay box bubble sideways horizontal landscape portrait vertical native camera content rotation orientation rotate 90 degrees iphone ipad",
    "videoUrl": null
  },
  {
    "id": "resize-pip",
    "question": "How do I resize or move the floating script window on iPhone or iPad?",
    "category": "Floating window",
    "platforms": [
      "iOS",
      "iPadOS"
    ],
    "answer": "<p><strong>To change the size,</strong> pinch the floating window (Picture in Picture), just like you would zoom a photo. You can also double tap it to switch between sizes.</p><p><strong>To change the shape,</strong> open <strong>Settings</strong> in VoicePrompter, then <strong>Picture in Picture</strong>, and choose <strong>Landscape</strong>, <strong>Square</strong> or <strong>Portrait</strong> under <strong>Window Shape</strong>.</p><p><strong>The position can't be set freely.</strong> VoicePrompter uses Apple's system Picture in Picture, so iOS decides where the window can go. You can drag it around, but it snaps to the corners of the screen, and apps can't place it anywhere else, like right under the camera.</p>",
    "searchPhrases": ["make the floating window bigger", "pip window too small", "move pip under the camera", "custom pip size"],
    "keywords": "pip picture in picture floating window size bigger smaller resize pinch zoom double tap shape square portrait landscape position move corner drag center camera",
    "videoUrl": null
  },
  {
    "id": "transparent-pip",
    "question": "Can I make the floating script window transparent?",
    "category": "Floating window",
    "platforms": [
      "android",
      "iOS",
      "iPadOS"
    ],
    "answer": "<p>No. Making the floating script window (Picture in Picture) transparent is not technically supported on iOS or Android.</p><p>This is different from the script background inside VoicePrompter’s built-in Video mode. The background controls there do not make the external floating window transparent.</p>",
    "keywords": "opacity background see through bubble overlay transparent",
    "videoUrl": null
  },
  {
    "id": "android-recording",
    "question": "Why does voice scrolling stop when I start recording on Android?",
    "category": "Recording",
    "platforms": [
      "android"
    ],
    "answer": "<p>On some Android phones, the camera takes over the microphone when recording starts, so VoicePrompter stops hearing you. The latest version has an optional accessibility setting that can help keep scrolling while you record.</p><ol><li>In VoicePrompter, open <strong>Settings</strong>, then <strong>Voice scrolling</strong>.</li><li>If you record with another camera app, tap <strong>Configure Picture in Picture</strong>, then <strong>Enable accessibility</strong>.<br>If you record inside VoicePrompter, tap <strong>Configure Video recording</strong>, then <strong>Start recording test</strong>. If scrolling stops, choose <strong>I need help</strong>, then <strong>Enable accessibility</strong>.</li><li>Read the explanation and tap <strong>Agree and open settings</strong>. In Android's <strong>Accessibility</strong> settings, enable <strong>VoicePrompter PiP Voice Control</strong>.</li><li>Return to VoicePrompter and make a short test recording. Check that the text follows your voice and the saved video has clear sound.</li></ol><p>The service uses your microphone during prompting sessions you start. It cannot read your screen or tap other apps, and you can turn it off in Android settings anytime.</p><p><strong>Android 13 and newer:</strong> you can use built-in speech or a downloaded speech pack. <strong>Android 10-12:</strong> voice scrolling with accessibility also needs a downloaded speech pack; choose <strong>Choose speech pack</strong> when prompted. This accessibility option is unavailable on Android 8 or 9.</p><p>Some phones still limit microphone sharing. If it still stops, use <strong>Constant</strong> in the floating window's mode menu, or <strong>Switch to Constant scrolling</strong> during setup. It scrolls without using the microphone.</p>",
    "searchPhrases": ["voice scrolling doesn't work when recording", "voice scrolling stops when I record", "camera stops voice scrolling", "can't record and scroll at the same time"],
    "keywords": "samsung pixel microphone sharing simultaneous camera freeze accessibility",
    "videoUrl": null
  },
  {
    "id": "android-audio-combining",
    "question": "Why does my Android video need combining after recording, or save with delayed audio?",
    "category": "Recording",
    "platforms": [
      "android"
    ],
    "answer": "<p>On many Android phones, the camera and voice scrolling can’t use the microphone at the same time. So in Video mode, VoicePrompter records the sound separately and combines it with the video after you stop recording. On long recordings this step can take a while, and on some phones it can fail or leave the sound slightly out of sync.</p><p>You can skip combining completely by enabling accessibility:</p><ol><li>In VoicePrompter, open <strong>Settings</strong>, then <strong>Voice scrolling</strong>.</li><li>Tap <strong>Configure Picture in Picture</strong>, then <strong>Enable accessibility</strong>.</li><li>In Android’s <strong>Accessibility</strong> settings, enable <strong>VoicePrompter PiP Voice Control</strong>.</li><li>Back in <strong>Voice scrolling</strong>, make sure <strong>Record audio directly when voice control is enabled</strong> is checked under Video recording.</li></ol><p>Sound and video are then recorded together, so your video is ready right after you stop recording. Make a short test recording to check that scrolling and sound both work.</p><p><strong>If a save failed:</strong> your recording is not lost. Close and reopen VoicePrompter, then open <strong>Settings → Recording Storage</strong> and tap <strong>Save to Gallery</strong> to try again, or <strong>Export original</strong>. Unfinished recordings are kept for 30 days.</p><p>Accessibility needs Android 10 or newer. On Android 10-12, voice scrolling with accessibility also needs a downloaded speech pack.</p>",
    "searchPhrases": ["could not combine audio and video", "video save failed", "audio out of sync on android", "saving takes long after recording", "audio delay in my video"],
    "keywords": "combine combining merge mux audio video sync delay lag save failed recording storage accessibility direct audio pixel samsung",
    "videoUrl": null
  },
  {
    "id": "natural-reading",
    "question": "How can I look more natural while reading?",
    "category": "Recording",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<p>Keep your active reading line as close to the camera lens as possible, so your eyes do not keep looking away from it.</p><ul><li>Adjust <strong>Active line position</strong> to bring the line you are reading closer to the lens.</li><li>Adjust the margins and text size until you have a comfortable reading area near the camera. Reduce unnecessary space between the text and lens, and avoid lines so wide that your eyes travel across the screen.</li><li>Speak naturally and let Voice scrolling follow you.</li></ul><p>Record a short test and watch your eye movement before filming the full script.</p>",
    "keywords": "eye contact margins active line natural camera reading gaze",
    "videoUrl": null
  },
  {
    "id": "4k-recording",
    "question": "Does VoicePrompter support 4K recording?",
    "category": "Recording",
    "platforms": [
      "android",
      "iOS",
      "iPadOS"
    ],
    "answer": "<p>Yes. The native Android, iPhone, and iPad apps support recording <strong>up to 4K</strong>, depending on your device and selected camera.</p><p>Switch to Video mode and choose 4K in the recording-quality settings if your camera supports it. Available quality can differ between front and rear cameras.</p><p>The Mac app is a prompter for use alongside a separate recording app.</p>",
    "keywords": "resolution video quality hd uhd camera grainy",
    "videoUrl": null
  },
  {
    "id": "hidden-mac",
    "question": "How do I hide my script from screen sharing and recordings on Mac?",
    "category": "Mac setup",
    "platforms": [
      "macOS"
    ],
    "answer": "<p>Enable <strong>Hidden from screen sharing and recordings</strong> in VoicePrompter’s settings. You will still see your script while the window is excluded from screen capture.</p><p>Make a short test with your meeting or recording app before your session.</p><p>If you are sending me a screen recording to troubleshoot the prompter, temporarily turn this setting off so I can see the issue.</p>",
    "keywords": "invisible hidden zoom teams obs screen share capture",
    "videoUrl": null
  },
  {
    "id": "external-monitor",
    "question": "Why does the prompter disappear on my Elgato or external monitor?",
    "category": "Mac setup",
    "platforms": [
      "macOS"
    ],
    "answer": "<p>Some external-display setups can conflict with the setting that hides VoicePrompter from screen capture.</p><ol><li>Turn off <strong>Hidden from screen sharing and recordings</strong> in VoicePrompter’s settings.</li><li>Move the prompter to the external screen again.</li><li>If needed, check VoicePrompter’s permission under <strong>System Settings → Privacy &amp; Security → Screen &amp; System Audio Recording</strong>.</li></ol><p>Turning off the hiding setting can make your script visible in screen shares and recordings. Test your setup before going live.</p>",
    "searchPhrases": ["prompter disappeared on second screen", "Elgato screen is blank"],
    "keywords": "elgato display monitor disappears invisible screen permission",
    "videoUrl": null
  },
  {
    "id": "mac-app-store-stuck",
    "question": "The Mac App Store won’t download VoicePrompter. What should I do?",
    "category": "Mac setup",
    "platforms": [
      "macOS"
    ],
    "answer": "<p>A few Mac users have run into this: you click <strong>Get</strong> in the Mac App Store, a small App Store window opens, but the download never starts. It’s an App Store issue on the Mac, not something in VoicePrompter.</p><ol><li>Restart your Mac and click <strong>Get</strong> again.</li><li>In the App Store, choose <strong>Store → Sign Out</strong>, then sign back in. Accept new terms or verify your account if asked.</li><li>Check <strong>System Settings → Apple Account → Media &amp; Purchases</strong> for any warning.</li><li>Try downloading any other free app. If that one gets stuck too, the problem is the App Store on your Mac, not one app.</li><li>Start your Mac in <strong>Safe Mode</strong>, then restart normally and try again.<br><strong>Apple silicon:</strong> shut down, press and hold the power button until you see the startup options, select your startup disk, then hold <strong>Shift</strong> and click <strong>Continue in Safe Mode</strong>.<br><strong>Intel:</strong> restart and hold <strong>Shift</strong> until you see the login window.</li></ol><p>One user, Jean, had exactly this problem. Restarting and signing out didn’t help, and buying VoicePrompter on her iPhone first didn’t help either - it still wouldn’t download on her MacBook. Then she noticed she couldn’t download any free apps on her Mac, so she contacted Apple Support. They had her restart in Safe Mode, and that cleared it. After that VoicePrompter downloaded and she could finally try it.</p><p>If it’s still stuck after Safe Mode, contact Apple Support. They can check the App Store side of your Mac and account.</p><p>P.S. Thank you, Jean, for telling me what fixed it - it will help other people :)</p>",
    "searchPhrases": ["app store won't download", "stuck on get", "can't install on mac", "download never starts"],
    "keywords": "app store download install get button stuck hangs pending mac macbook safe mode apple support",
    "videoUrl": null
  },
  {
    "id": "android-purchase",
    "question": "My purchase isn’t syncing to another Android device. What should I do?",
    "category": "License & billing",
    "platforms": [
      "android"
    ],
    "answer": "<ol><li>Make sure Google Play uses the <strong>same Google account that made the purchase</strong> on both devices.</li><li><strong>More than one Google account on your device?</strong> VoicePrompter may be linked to the account it was first installed from. Copy any scripts you want to keep, uninstall VoicePrompter, switch the Play Store to the account that made the purchase, then install it again and tap <strong>Restore Purchases</strong>.</li><li>In Android Settings, open <strong>Apps → Google Play Store → Storage &amp; cache → Clear cache</strong>. If needed, do the same for Google Play services.</li><li>Choose <strong>Clear cache only</strong>, not Clear storage or Clear data.</li><li>Restart the device, open the Play Store, then return to VoicePrompter and tap <strong>Restore Purchases</strong>.</li></ol><p>Google Play sometimes takes time to recognize a purchase on another device. If it still does not appear, email me your Google receipt or order number and the models of both devices.</p>",
    "searchPhrases": ["unable to restore purchase", "paid but still says free", "can't get pro on my other device", "asking me to pay again"],
    "keywords": "restore purchases pro free paid tablet sync license google account multiple accounts wrong account reinstall",
    "videoUrl": null
  },
  {
    "id": "license-devices",
    "question": "Does one license cover all my devices?",
    "category": "License & billing",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<p><strong>Apple:</strong> one purchase works across your Mac, iPhone, and iPad when they use the same App Store account.</p><p><strong>Android:</strong> one purchase works across your Android phones and tablets using the same Google Play account.</p><p>Apple and Android licenses are separate. A purchase from one store cannot be restored through the other. VoicePrompter does not have a separate account to sign into.</p>",
    "searchPhrases": ["licence cover Mac and Android", "use on more than one device", "bought on my phone can I use my tablet"],
    "keywords": "cross platform transfer lifetime subscription account devices license",
    "videoUrl": null
  },
  {
    "id": "free-vs-pro",
    "question": "Your video showed a free app. Why am I being asked to pay?",
    "category": "License & billing",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<p>The <a href=\"/app/\">free web app</a> and the native apps downloaded from the App Store or Google Play are separate products.</p><p>The web app is free to use in your browser. The native apps are free to try with a demo and <strong>three custom scripts</strong>. A Pro license unlocks unlimited scripts.</p><p>If you watched my video about the free browser app, you can still <a href=\"/app/\">open and use it here</a>.</p>",
    "keywords": "youtube free paid paywall web browser video subscription",
    "videoUrl": null
  },
  {
    "id": "pro-benefits",
    "question": "What do I get with a Pro license?",
    "category": "License & billing",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<p>Pro unlocks <strong>unlimited scripts</strong>, including creating and editing scripts beyond the free allowance.</p><p>You can test the native app with the demo and three free custom scripts before purchasing. Those three scripts remain available to read; Pro is needed to keep adding or editing your content.</p><p>Pro does not use a different voice-scrolling engine. If scrolling is not working, check the troubleshooting answers above.</p>",
    "keywords": "benefits unlimited scripts premium paid features three limit",
    "videoUrl": null
  },
  {
    "id": "invoice",
    "question": "How can I get an invoice for my purchase?",
    "category": "License & billing",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<p><strong>Apple or Google sends your receipt or invoice. I don’t issue invoices for store purchases.</strong></p><ul><li><strong>iPhone, iPad, or Mac:</strong> Apple sends the receipt or invoice to the email associated with your purchase.</li><li><strong>Android:</strong> Google sends it to the Google account used for the purchase.</li></ul><p>Check that inbox and your spam folder. You can also check the purchase history in your Apple or Google account.</p>",
    "keywords": "receipt invoice billing tax payment order",
    "videoUrl": null,
    "searchPhrases": ["send me an invoice", "who sends the invoice"]
  },
  {
    "id": "local-app-support",
    "question": "Can you fix the app remotely or look up my personal information?",
    "category": "Privacy & support",
    "platforms": [
      "android",
      "iOS",
      "iPadOS",
      "macOS"
    ],
    "answer": "<p>VoicePrompter’s native apps run <strong>locally on your device</strong>. I can’t access your device or change its settings remotely, and I don’t have access to personal information such as your email address or order number unless you choose to share it with me.</p><p>I can help you troubleshoot by email. Please include your name, device model, OS and app version, what happened, and a screenshot or short recording of the issue. For a purchase issue, please attach your Apple or Google receipt so I can check the details you share.</p>",
    "keywords": "local privacy personal information data remote remotely access support account email address order number receipt troubleshoot developer",
    "searchPhrases": ["fix it remotely", "look up my purchase", "which account did I use", "access my information"],
    "videoUrl": null
  }
];
