// Policy text mirrored verbatim from the original stormxr.tech pages.
// App Store, Google Play and Meta Quest listings link to these URLs.

export type PolicyBlock = string | string[]

export type PrivacyPolicy = {
  slug: string
  name: string
  effectiveDate: string
  sections: { heading: string; blocks: PolicyBlock[] }[]
}

export const privacyPolicies: PrivacyPolicy[] = [
  {
    slug: "list-it-do-it",
    name: "List It, Do It",
    effectiveDate: "July 12, 2026",
    sections: [
      {
        heading: "Introduction",
        blocks: [
          "StormXR, LLC ('we', 'our', or 'us') respects your privacy. This Privacy Policy explains how List It, Do It collects, uses, and protects information when you use our application.",
          "By using List It, Do It, you agree to the practices described in this Privacy Policy.",
        ],
      },
      {
        heading: "Information We Collect",
        blocks: [
          "List It, Do It is designed to collect as little personal information as possible.",
          [
            "We do not collect your name.",
            "We do not collect your email address.",
            "We do not collect your phone number.",
            "We do not collect your date of birth.",
            "We do not collect your address.",
            "We do not collect payment information.",
            "We do not collect device identifiers.",
            "We do not collect IP addresses.",
            "We do not collect analytics data.",
            "We do not collect crash reports.",
            "We do not collect diagnostic information.",
            "We do not collect advertising identifiers.",
            "We do not collect location information.",
          ],
        ],
      },
      {
        heading: "iCloud Synchronization",
        blocks: [
          "List It, Do It uses Apple's CloudKit to synchronize your app data across your Apple devices.",
          "Your synchronized data is stored in your personal iCloud account and managed by Apple. StormXR, LLC does not access, sell, or otherwise use this data except as necessary to provide synchronization functionality.",
          "Use of iCloud services is subject to Apple's Privacy Policy.",
        ],
      },
      {
        heading: "Photo Library Access",
        blocks: [
          "List It, Do It may request permission to access your Photo Library.",
          "This permission is used only when you choose to select or import an image within the app.",
          "Photos are never accessed without your permission, and StormXR, LLC does not collect or store your photo library.",
        ],
      },
      {
        heading: "Notifications",
        blocks: [
          "If you choose to enable notifications, List It, Do It may send notifications related to the app.",
          "You can disable notifications at any time through your device settings.",
        ],
      },
      {
        heading: "Data Sharing",
        blocks: [
          "StormXR, LLC does not sell your personal information.",
          "StormXR, LLC does not share personal information with advertisers or marketing companies.",
          "The only third-party service used by the app is Apple's CloudKit service for optional iCloud synchronization.",
        ],
      },
      {
        heading: "International Users",
        blocks: [
          "List It, Do It is available worldwide.",
          "By using the app, you understand that your information may be processed in accordance with the laws of the United States.",
        ],
      },
      {
        heading: "Security",
        blocks: [
          "We take reasonable measures to protect information handled by the application. However, no method of electronic storage or transmission is completely secure.",
        ],
      },
      {
        heading: "Children's Privacy",
        blocks: [
          "List It, Do It is not specifically directed toward children and does not knowingly collect personal information from children.",
        ],
      },
      {
        heading: "Changes to This Privacy Policy",
        blocks: [
          "We may update this Privacy Policy from time to time.",
          "Changes become effective when the updated Privacy Policy is published.",
          "The Effective Date at the top of this policy indicates the latest revision.",
        ],
      },
      {
        heading: "Contact Us",
        blocks: [
          "Company: StormXR, LLC",
          "Website: https://www.stormxr.tech",
          "Email: craigstorm@stormxr.tech",
        ],
      },
    ],
  },
  {
    slug: "seek-bound",
    name: "SeekBound",
    effectiveDate: "September 16, 2026",
    sections: [
      {
        heading: "Introduction",
        blocks: [
          "StormXR, LLC ('we', 'our', or 'us') respects your privacy. This Privacy Policy explains how SeekBound collects, uses, shares, and protects information when you use our application on iOS and Android.",
          "SeekBound is a hide-and-seek style game you play with friends. To make the game work, the app shares certain information, such as your location during a game, with the other players in your game session.",
          "By using SeekBound, you agree to the practices described in this Privacy Policy.",
        ],
      },
      {
        heading: "Information We Collect",
        blocks: [
          "SeekBound collects only the information needed to create your account and run a game with your friends.",
          [
            "Account information: when you sign in with Apple or Google, we receive a unique account identifier and your display name. Depending on your settings with Apple or Google, we may also receive your email address.",
            'Location information: while you have the app open and are participating in a game, we collect your device\'s location so it can be shared with the other players in your game session. If you choose to grant "Always" (background) location permission, the app can also collect your location while it is not in the foreground, for as long as you are participating in an active game.',
            "Photos and camera content: when you choose to take a photo or select one from your photo library within the app, that photo is uploaded to our servers and shared with the players in your game.",
            "Gameplay data: information about your games, such as game sessions you create or join, your role in a game, scores, and results.",
            "Friend connections: the friends you add and the game invitations you send or accept.",
          ],
        ],
      },
      {
        heading: "How We Use Information",
        blocks: [
          "We use the information we collect to:",
          [
            "Create and maintain your account.",
            "Run live games, including showing your location and shared photos to the other players in your game session.",
            "Let you find friends, send and accept game invitations, and play together.",
            "Maintain the security and integrity of the service and troubleshoot problems.",
          ],
        ],
      },
      {
        heading: "Location Information",
        blocks: [
          "By default, SeekBound collects your location only while the app is open and in the foreground and you are participating in a game.",
          'You may optionally enable background location by granting "Always" location permission on your device. If you choose to do this, the app can also collect your location while it is running in the background, but only while you are actively participating in a game. This is not required to play, and exists to keep gameplay working smoothly if you switch apps or lock your device mid-game.',
          "During an active game, your location is stored on our servers and shared in real time with the other players in that game session. This is a core part of how the hide-and-seek gameplay works.",
          'You can stop sharing your location at any time by leaving a game, closing the app, or changing the app\'s location permission (including switching from "Always" back to "While Using" or "Never") in your device settings. Disabling location will prevent you from playing.',
        ],
      },
      {
        heading: "Photos and Camera Access",
        blocks: [
          "SeekBound may request permission to access your camera and photo library.",
          "These permissions are used only when you choose to take or select a photo within the app. Photos you add are uploaded to our servers and shared with the other players in your game session.",
          "StormXR, LLC does not access your camera or photo library without your action, and does not scan or catalog your photo library.",
        ],
      },
      {
        heading: "Sign-In Providers",
        blocks: [
          "SeekBound uses Sign in with Apple and Google Sign-In for authentication. We do not collect or store your password.",
          "When you sign in, the provider shares a unique identifier and your display name with us, and may share your email address depending on your choices. Your use of these sign-in services is subject to Apple's and Google's respective privacy policies.",
        ],
      },
      {
        heading: "Sharing With Other Players",
        blocks: [
          "When you join or create a game, the following information is visible to the other players in that game session: your display name, your location while the game is active, any photos you share in the game, and your gameplay status and results.",
          "Only join games with people you trust. Information shared during a game may be seen, and potentially saved or captured, by the other players in that game.",
        ],
      },
      {
        heading: "Service Providers",
        blocks: [
          "We use a small number of third-party providers to operate the app:",
          [
            "Convex: provides our backend database and real-time synchronization infrastructure. Account, location, photo, and gameplay data are stored and processed through Convex on our behalf.",
            "Apple and Google: provide authentication (Sign in with Apple, Google Sign-In) and app distribution through the App Store and Google Play.",
          ],
        ],
      },
      {
        heading: "Data Sharing",
        blocks: [
          "StormXR, LLC does not sell your personal information.",
          "StormXR, LLC does not share your personal information with advertisers or marketing companies.",
          "We share information only with the other players in your game sessions (as described above) and with the service providers that help us operate the app.",
        ],
      },
      {
        heading: "Data Retention",
        blocks: [
          "We keep your account information for as long as your account is active.",
          "Location data is retained only as needed to operate active and recent games and is not kept as a long-term location history.",
          "Photos you share in a game are retained while that game is active and for a limited period afterward, then deleted.",
          "You can delete your account at any time from within the app or by contacting us. When you delete your account, we delete your account information, shared photos, and associated gameplay data, except where we are required to retain certain information by law.",
        ],
      },
      {
        heading: "Your Choices",
        blocks: [
          "You can control your information in the following ways:",
          [
            'Manage location and camera permissions at any time in your device settings, including choosing between "Always" (background), "While Using," or "Never" for location.',
            "Remove friends and decline or leave games at any time.",
            "Delete your account, which removes your associated data as described in Data Retention.",
            "Contact us to request access to or deletion of your personal information.",
          ],
        ],
      },
      {
        heading: "International Users",
        blocks: [
          "SeekBound is available worldwide.",
          "By using the app, you understand that your information may be processed in the United States and other countries where we or our service providers operate, which may have different data protection laws than your country.",
        ],
      },
      {
        heading: "Security",
        blocks: [
          "We take reasonable measures to protect information handled by the application, including encryption of data in transit. However, no method of electronic storage or transmission is completely secure.",
        ],
      },
      {
        heading: "Children's Privacy",
        blocks: [
          "SeekBound is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us and we will delete it.",
        ],
      },
      {
        heading: "Changes to This Privacy Policy",
        blocks: [
          "We may update this Privacy Policy from time to time.",
          "Changes become effective when the updated Privacy Policy is published.",
          "The Effective Date at the top of this policy indicates the latest revision.",
        ],
      },
      {
        heading: "Contact Us",
        blocks: [
          "Company: StormXR, LLC",
          "Website: https://www.stormxr.tech",
          "Email: craigstorm@stormxr.tech",
        ],
      },
    ],
  },

  {
    slug: "whack-a-pc",
    name: "Whack-A-PC",
    effectiveDate: "July 12, 2026",
    sections: [
      {
        heading: "Introduction",
        blocks: [
          "StormXR, LLC ('we', 'our', or 'us') respects your privacy. This Privacy Policy explains how StormXR, LLC collects, uses, and protects information when you use our application.",
          "By using StormXR, LLC, you agree to the practices described in this Privacy Policy.",
        ],
      },
      {
        heading: "Information We Collect",
        blocks: [
          "StormXR, LLC is designed to collect as little personal information as possible.",
          [
            "We do not collect your name.",
            "We do not collect your email address.",
            "We do not collect your phone number.",
            "We do not collect your date of birth.",
            "We do not collect your address.",
            "We do not collect payment information.",
            "We do not collect device identifiers.",
            "We do not collect IP addresses.",
            "We do not collect analytics data.",
            "We do not collect crash reports.",
            "We do not collect diagnostic information.",
            "We do not collect advertising identifiers.",
            "We do not collect location information.",
          ],
        ],
      },
      {
        heading: "International Users",
        blocks: [
          "StormXR, LLC is available worldwide.",
          "By using the app, you understand that your information may be processed in accordance with the laws of the United States.",
        ],
      },
      {
        heading: "Security",
        blocks: [
          "We take reasonable measures to protect information handled by the application. However, no method of electronic storage or transmission is completely secure.",
        ],
      },
      {
        heading: "Children's Privacy",
        blocks: [
          "StormXR, LLC is not specifically directed toward children and does not knowingly collect personal information from children.",
        ],
      },
      {
        heading: "Changes to This Privacy Policy",
        blocks: [
          "We may update this Privacy Policy from time to time.",
          "Changes become effective when the updated Privacy Policy is published.",
          "The Effective Date at the top of this policy indicates the latest revision.",
        ],
      },
      {
        heading: "Contact Us",
        blocks: [
          "Company: StormXR, LLC",
          "Website: https://www.stormxr.tech",
          "Email: craigstorm@stormxr.tech",
        ],
      },
    ],
  },
  {
    slug: "punchable-face",
    name: "Punchable Face",
    effectiveDate: "September 9, 2026",
    sections: [
      {
        heading: "Introduction",
        blocks: [
          "StormXR, LLC ('we', 'our', or 'us') respects your privacy. This Privacy Policy explains how Punchable Face handles information when you use our virtual reality game on the Meta Quest platform.",
          "Punchable Face is a single-player VR game. It is designed to run entirely on your device and does not collect, transmit, or store personal information on our servers.",
          "By using Punchable Face, you agree to the practices described in this Privacy Policy.",
        ],
      },
      {
        heading: "Information We Collect",
        blocks: [
          "Punchable Face is designed to collect as little information as possible. We do not operate accounts, servers, or analytics for the game.",
          [
            "We do not collect your name.",
            "We do not collect your email address.",
            "We do not collect your Meta account information.",
            "We do not collect your phone number.",
            "We do not collect your date of birth.",
            "We do not collect your address.",
            "We do not collect payment information.",
            "We do not collect device identifiers.",
            "We do not collect IP addresses.",
            "We do not collect analytics or usage data.",
            "We do not collect crash reports or diagnostic information.",
            "We do not collect advertising identifiers.",
            "We do not collect location information.",
            "We do not collect voice or microphone data.",
          ],
        ],
      },
      {
        heading: "Motion and Hardware Data",
        blocks: [
          "Punchable Face uses headset and controller position, orientation, and hand-tracking data provided by the Meta Quest system in order to render the game and respond to your movements.",
          "This motion data is processed on your device in real time to run the game. It is not recorded, stored, or transmitted to us or any third party.",
        ],
      },
      {
        heading: "Camera and Passthrough",
        blocks: [
          "Any passthrough or camera-based features on the Meta Quest headset are handled by the Meta Quest operating system. Raw camera images from the headset are not made available to the game, and we do not access, store, or transmit them.",
        ],
      },
      {
        heading: "Local Game Data",
        blocks: [
          "Punchable Face may store game progress and settings, such as high scores and preferences, locally on your device.",
          "This data stays on your device and is removed if you uninstall the game. We do not have access to it.",
        ],
      },
      {
        heading: "Platform Services",
        blocks: [
          "Punchable Face is distributed through the Meta Quest Store. Meta may collect information when you purchase, download, or run the game in accordance with Meta's own policies.",
          "Your use of the Meta Quest hardware and store is subject to Meta's Privacy Policy and Terms of Service. We do not control and are not responsible for Meta's data practices.",
        ],
      },
      {
        heading: "Data Sharing",
        blocks: [
          "StormXR, LLC does not sell your personal information.",
          "StormXR, LLC does not share personal information with advertisers or marketing companies.",
          "Because the game does not collect personal information, we have no personal information to share.",
        ],
      },
      {
        heading: "International Users",
        blocks: [
          "Punchable Face is available worldwide.",
          "Because the game does not collect or transmit personal information, no cross-border transfer of your personal information by us takes place.",
        ],
      },
      {
        heading: "Security",
        blocks: [
          "We take reasonable measures to protect information handled by the game. Because the game runs locally and does not transmit personal information, the primary safeguards for your data are those provided by your device and the Meta Quest platform.",
        ],
      },
      {
        heading: "Children's Privacy",
        blocks: [
          "The Meta Quest platform requires users to be at least 13 years old to have an account. Punchable Face is not directed to children under 13, and we do not knowingly collect personal information from children.",
        ],
      },
      {
        heading: "Changes to This Privacy Policy",
        blocks: [
          "We may update this Privacy Policy from time to time.",
          "Changes become effective when the updated Privacy Policy is published.",
          "The Effective Date at the top of this policy indicates the latest revision.",
        ],
      },
      {
        heading: "Contact Us",
        blocks: [
          "Company: StormXR, LLC",
          "Website: https://www.stormxr.tech",
          "Email: craigstorm@stormxr.tech",
        ],
      },
    ],
  },
  {
    slug: "catch-with-dad",
    name: "Catch With Dad",
    effectiveDate: "October 17, 2026",
    sections: [
      {
        heading: "Introduction",
        blocks: [
          "StormXR, LLC ('we', 'our', or 'us') respects your privacy. This Privacy Policy explains how Catch With Dad handles information when you use our virtual reality experience on the Meta Quest platform.",
          "Catch With Dad is a single-player VR experience. It is designed to run entirely on your device and does not collect, transmit, or store personal information on our servers.",
          "By using Catch With Dad, you agree to the practices described in this Privacy Policy.",
        ],
      },
      {
        heading: "Information We Collect",
        blocks: [
          "Catch With Dad is designed to collect as little information as possible. We do not operate accounts, servers, or analytics for the app.",
          [
            "We do not collect your name.",
            "We do not collect your email address.",
            "We do not collect your Meta account information.",
            "We do not collect your phone number.",
            "We do not collect your date of birth.",
            "We do not collect your address.",
            "We do not collect payment information.",
            "We do not collect device identifiers.",
            "We do not collect IP addresses.",
            "We do not collect analytics or usage data.",
            "We do not collect crash reports or diagnostic information.",
            "We do not collect advertising identifiers.",
            "We do not collect location information.",
            "We do not collect voice or microphone data.",
          ],
        ],
      },
      {
        heading: "Motion and Hardware Data",
        blocks: [
          "Catch With Dad uses headset and controller position, orientation, and hand-tracking data provided by the Meta Quest system in order to render the experience and respond to your throws and catches.",
          "This motion data is processed on your device in real time. It is not recorded, stored, or transmitted to us or any third party.",
        ],
      },
      {
        heading: "Local Game Data",
        blocks: [
          "Catch With Dad saves your game preferences locally on your device. These include your selected sport, play mode, music setting, and skin tone choices.",
          "We do not receive these settings or store them on our servers. This data stays on your device and is removed if you uninstall the app.",
        ],
      },
      {
        heading: "Platform Services",
        blocks: [
          "Catch With Dad is distributed through the Meta Quest Store. Meta may collect information when you purchase, download, or run the app in accordance with Meta's own policies.",
          "Your use of the Meta Quest hardware and store is subject to Meta's Privacy Policy and Terms of Service. We do not control and are not responsible for Meta's data practices.",
        ],
      },
      {
        heading: "Data Sharing",
        blocks: [
          "StormXR, LLC does not sell your personal information.",
          "StormXR, LLC does not share personal information with advertisers or marketing companies.",
          "Because the app does not collect personal information, we have no personal information to share.",
        ],
      },
      {
        heading: "International Users",
        blocks: [
          "Catch With Dad is available worldwide.",
          "Because the app does not collect or transmit personal information, no cross-border transfer of your personal information by us takes place.",
        ],
      },
      {
        heading: "Security",
        blocks: [
          "We take reasonable measures to protect information handled by the app. Because the app runs locally and does not transmit personal information, the primary safeguards for your data are those provided by your device and the Meta Quest platform.",
        ],
      },
      {
        heading: "Children's Privacy",
        blocks: [
          "The Meta Quest platform requires users to be at least 13 years old to have an account. Catch With Dad is not directed to children under 13, and we do not knowingly collect personal information from children.",
        ],
      },
      {
        heading: "Changes to This Privacy Policy",
        blocks: [
          "We may update this Privacy Policy from time to time.",
          "Changes become effective when the updated Privacy Policy is published.",
          "The Effective Date at the top of this policy indicates the latest revision.",
        ],
      },
      {
        heading: "Contact Us",
        blocks: [
          "Company: StormXR, LLC",
          "Website: https://www.stormxr.tech",
          "Email: craigstorm@stormxr.tech",
        ],
      },
    ],
  },
  {
    slug: "forkshuffle",
    name: "ForkShuffle",
    effectiveDate: "November 5, 2026",
    sections: [
      {
        heading: "Introduction",
        blocks: [
          "StormXR, LLC ('we', 'our', or 'us') respects your privacy. This Privacy Policy explains how ForkShuffle handles information when you use our application on iOS and Android.",
          "ForkShuffle saves your favorite restaurants and picks where to eat when you can't decide. The app stores your restaurants on your device and does not collect, transmit, or store personal information on our servers.",
          "By using ForkShuffle, you agree to the practices described in this Privacy Policy.",
        ],
      },
      {
        heading: "Information We Collect",
        blocks: [
          "ForkShuffle is designed to collect as little information as possible. We do not operate accounts, servers, or analytics for the app.",
          [
            "We do not collect your name.",
            "We do not collect your email address.",
            "We do not collect your phone number.",
            "We do not collect your date of birth.",
            "We do not collect your address.",
            "We do not collect payment information.",
            "We do not collect device identifiers.",
            "We do not collect IP addresses.",
            "We do not collect analytics or usage data.",
            "We do not collect crash reports or diagnostic information.",
            "We do not collect advertising identifiers.",
            "We do not collect your location history.",
          ],
        ],
      },
      {
        heading: "Restaurant Data",
        blocks: [
          "The restaurants you save, including their names, addresses or locations, photos, and any other details you enter, are stored locally on your device.",
          "This data is not sent to us or to any third party. It stays on your device and is removed if you uninstall the app.",
        ],
      },
      {
        heading: "Location Information",
        blocks: [
          "ForkShuffle may request permission to access your device's location.",
          "Location is used only when you tap the button to use your current location for a restaurant you are saving. Your location is read once at that moment, while the app is open, and saved with that restaurant on your device.",
          "ForkShuffle does not access your location in the background, does not track your location over time, and does not send your location to us or any third party.",
          "You can also enter an address manually instead of granting location permission. You can change or revoke location permission at any time in your device settings.",
        ],
      },
      {
        heading: "Photos and Camera Access",
        blocks: [
          "ForkShuffle may request permission to access your camera and photo library.",
          "These permissions are used only when you choose to take or select a photo within the app. Photos you add are stored locally on your device with your saved restaurants and are not uploaded to us or any third party.",
          "StormXR, LLC does not access your camera or photo library without your action, and does not scan or catalog your photo library.",
        ],
      },
      {
        heading: "Maps and Directions",
        blocks: [
          "When you choose to get directions to a restaurant, ForkShuffle opens the restaurant's address or location in a maps app on your device, such as Apple Maps or Google Maps.",
          "Once the maps app is open, your use of it is subject to that provider's privacy policy. We do not control and are not responsible for the data practices of those providers.",
        ],
      },
      {
        heading: "Platform Services",
        blocks: [
          "ForkShuffle is distributed through the Apple App Store and Google Play. Apple and Google may collect information when you download or use the app in accordance with their own policies.",
          "Your use of these stores and your device is subject to Apple's and Google's respective privacy policies.",
        ],
      },
      {
        heading: "Data Sharing",
        blocks: [
          "StormXR, LLC does not sell your personal information.",
          "StormXR, LLC does not share personal information with advertisers or marketing companies.",
          "Because the app does not collect personal information, we have no personal information to share.",
        ],
      },
      {
        heading: "International Users",
        blocks: [
          "ForkShuffle is available worldwide.",
          "Because the app does not collect or transmit personal information, no cross-border transfer of your personal information by us takes place.",
        ],
      },
      {
        heading: "Security",
        blocks: [
          "We take reasonable measures to protect information handled by the app. Because your data is stored locally and is not transmitted to us, the primary safeguards for your data are those provided by your device and its operating system.",
        ],
      },
      {
        heading: "Children's Privacy",
        blocks: [
          "ForkShuffle is not specifically directed toward children and does not knowingly collect personal information from children.",
        ],
      },
      {
        heading: "Changes to This Privacy Policy",
        blocks: [
          "We may update this Privacy Policy from time to time.",
          "Changes become effective when the updated Privacy Policy is published.",
          "The Effective Date at the top of this policy indicates the latest revision.",
        ],
      },
      {
        heading: "Contact Us",
        blocks: [
          "Company: StormXR, LLC",
          "Website: https://www.stormxr.tech",
          "Email: craigstorm@stormxr.tech",
        ],
      },
    ],
  },
  {
    slug: "xr-feed",
    name: "XR Feed",
    effectiveDate: "November 15, 2026",
    sections: [
      {
        heading: "Introduction",
        blocks: [
          "StormXR, LLC ('we', 'our', or 'us') respects your privacy. This Privacy Policy explains how XR Feed handles information when you use our application on iOS and Android.",
          "XR Feed brings the latest virtual, augmented, and mixed reality news together in one place. The app does not require an account and does not collect, sell, or store personal information on our servers.",
          "By using XR Feed, you agree to the practices described in this Privacy Policy.",
        ],
      },
      {
        heading: "Information We Collect",
        blocks: [
          "XR Feed is designed to collect as little information as possible. We do not operate user accounts or analytics for the app.",
          [
            "We do not collect your name.",
            "We do not collect your email address.",
            "We do not collect your phone number.",
            "We do not collect your date of birth.",
            "We do not collect your address.",
            "We do not collect payment information.",
            "We do not collect device identifiers.",
            "We do not collect analytics or usage data.",
            "We do not collect crash reports or diagnostic information.",
            "We do not collect advertising identifiers.",
            "We do not collect location information.",
            "We do not track the articles you read.",
          ],
        ],
      },
      {
        heading: "About XR Feed Content",
        blocks: [
          "XR Feed aggregates news from independent publications covering virtual reality, augmented reality, and mixed reality. All articles link directly to their original publishers, who retain ownership of their content.",
          "XR Feed is an independent news aggregation service and is not affiliated with or endorsed by the publications featured.",
        ],
      },
      {
        heading: "News Content",
        blocks: [
          "To show you the latest stories, XR Feed downloads publicly available news feeds and article content over the internet from third-party publishers.",
          "As with any internet request, the servers that deliver this content may receive standard technical information such as your IP address, device type, and the time of the request. We do not use this information to identify you, and we do not combine it with any other data.",
          "Articles, images, and videos shown in XR Feed are provided by their respective publishers. StormXR, LLC does not control and is not responsible for third-party content.",
        ],
      },
      {
        heading: "Local App Data",
        blocks: [
          "Your preferences and any articles you save or bookmark are stored locally on your device.",
          "This data is not sent to us or to any third party. It stays on your device and is removed if you uninstall the app.",
        ],
      },
      {
        heading: "Third-Party Websites",
        blocks: [
          "When you open an article or video, XR Feed may display it in an in-app browser or open it in your device's web browser or another app, such as YouTube.",
          "Those websites and services may collect information in accordance with their own privacy policies. We do not control and are not responsible for the data practices of third-party websites or services.",
        ],
      },
      {
        heading: "Platform Services",
        blocks: [
          "XR Feed is distributed through the Apple App Store and Google Play. Apple and Google may collect information when you download or use the app in accordance with their own policies.",
          "Your use of these stores and your device is subject to Apple's and Google's respective privacy policies.",
        ],
      },
      {
        heading: "Data Sharing",
        blocks: [
          "StormXR, LLC does not sell your personal information.",
          "StormXR, LLC does not share personal information with advertisers or marketing companies.",
          "Because the app does not collect personal information, we have no personal information to share.",
        ],
      },
      {
        heading: "International Users",
        blocks: [
          "XR Feed is available worldwide.",
          "Because the app does not collect personal information, no cross-border transfer of your personal information by us takes place.",
        ],
      },
      {
        heading: "Security",
        blocks: [
          "We take reasonable measures to protect information handled by the app. Content is retrieved over secure connections where supported by the publisher, and your saved data is protected by the safeguards provided by your device and its operating system.",
        ],
      },
      {
        heading: "Children's Privacy",
        blocks: [
          "XR Feed is not specifically directed toward children and does not knowingly collect personal information from children.",
        ],
      },
      {
        heading: "Changes to This Privacy Policy",
        blocks: [
          "We may update this Privacy Policy from time to time.",
          "Changes become effective when the updated Privacy Policy is published.",
          "The Effective Date at the top of this policy indicates the latest revision.",
        ],
      },
      {
        heading: "Contact Us",
        blocks: [
          "Company: StormXR, LLC",
          "Website: https://www.stormxr.tech",
          "Email: craigstorm@stormxr.tech",
        ],
      },
    ],
  },
  {
    slug: "turbocharged",
    name: "TurboCharged",
    effectiveDate: "November 25, 2026",
    sections: [
      {
        heading: "Introduction",
        blocks: [
          "StormXR, LLC ('we', 'our', or 'us') respects your privacy. This Privacy Policy explains how TurboCharged collects, uses, and protects information when you use our application on iOS and Android.",
          "TurboCharged helps you keep track of your vehicles, their mileage, and their service history, and lets you share a garage with family and friends through groups.",
          "By using TurboCharged, you agree to the practices described in this Privacy Policy.",
        ],
      },
      {
        heading: "Information We Collect",
        blocks: [
          "To provide the app's features, TurboCharged collects the following information when you create an account and use the app:",
          [
            "Account information: the account identifier, name, and email address provided by Sign in with Apple or Google Sign-In. If you use Apple's Hide My Email option, we receive a private relay address instead of your email address. We do not receive or store your Apple or Google password.",
            "Profile information: the display name you choose and your preferred currency.",
            "Vehicle information: vehicle type, year, make, model, trim, color, nickname, mileage, photos, and a VIN or other identification number if you choose to add one.",
            "Service records: service type, title, date, cost, mileage, notes, and receipt photos you choose to add.",
            "Group information: group names, group photos, members, and their roles.",
          ],
          "Vehicle registration and insurance photos are not collected by us. They are stored only on your device, as described in the Registration and Insurance Documents section below.",
          "We do not collect your location, contacts, advertising identifiers, or browsing history, and we do not use third-party analytics or advertising in the app.",
        ],
      },
      {
        heading: "How We Use Information",
        blocks: [
          "We use the information we collect only to operate and improve TurboCharged, including to:",
          [
            "Create and secure your account and sign you in.",
            "Store and sync your vehicles, mileage, and service history across your devices.",
            "Share vehicles and service records with the members of groups you create or join.",
            "Provide and restore premium features you purchase.",
            "Respond to support requests.",
          ],
        ],
      },
      {
        heading: "Groups and Sharing",
        blocks: [
          "When you create or join a group, other members of that group can see your display name and the vehicles, photos, mileage, and service records stored in that group. Only share an invite link or QR code with people you trust.",
          "Group owners can manage vehicles and members in their group. If you leave a group, content you added to it may remain with that group.",
        ],
      },
      {
        heading: "Registration and Insurance Documents",
        blocks: [
          "TurboCharged lets you save photos of your vehicle registration and insurance documents. These photos are stored only on your device, at all times.",
          [
            "They are never uploaded to our servers or to any of our service providers.",
            "They are never shared with your groups or visible to other group members, even when the vehicle is shared with a group.",
            "They are not synced between your devices and are not available to us, so we cannot view, recover, or restore them.",
          ],
          "Because these photos exist only on your device, they may be permanently lost if you delete them, uninstall the app, or lose, reset, or replace your device. You are responsible for keeping your own copies of these documents. StormXR, LLC is not responsible for the loss of, or for any inability to access, documents stored locally on your device.",
          "Your device's operating system may include app data in device backups, such as iCloud or Google backups, depending on your device settings. Those backups are controlled by you and by Apple or Google under their own privacy policies, not by StormXR, LLC.",
          "You are responsible for securing your device, for example with a passcode, and for deciding who has physical access to it. TurboCharged is a convenience tool and is not a replacement for carrying official documents required by law.",
        ],
      },
      {
        heading: "Camera and Photos",
        blocks: [
          "With your permission, TurboCharged uses your camera to scan group invite QR codes, scan vehicle VIN barcodes, and take photos of your vehicles, receipts, and registration and insurance documents.",
          "With your permission, TurboCharged accesses your photo library only to let you choose group, vehicle, receipt, registration, and insurance pictures. Only the group, vehicle, and receipt photos you select are uploaded. Registration and insurance photos stay on your device.",
          "You can change these permissions at any time in your device settings.",
        ],
      },
      {
        heading: "VIN Lookup",
        blocks: [
          "When you choose to look up a vehicle by its VIN, the app sends only the VIN to the U.S. National Highway Traffic Safety Administration's public vPIC service to retrieve the vehicle's year, make, model, and trim. No other information about you is sent.",
        ],
      },
      {
        heading: "Service Providers",
        blocks: [
          "We rely on a small number of trusted service providers to operate TurboCharged. They process information on our behalf and only as needed to provide their services:",
          [
            "Supabase: authentication, database, and file storage for your account, vehicles, service records, and group, vehicle, and receipt photos. Registration and insurance photos are never sent to Supabase.",
            "Apple and Google: Sign in with Apple and Google Sign-In, which are used to create your account and sign you in.",
            "RevenueCat: processing and restoring in-app purchases. RevenueCat receives your account identifier, your email address, and your purchase history. Payments are handled by the App Store or Google Play; we never receive your payment card details.",
            "NHTSA vPIC: decoding a VIN you choose to look up, as described above.",
          ],
        ],
      },
      {
        heading: "In-App Purchases",
        blocks: [
          "TurboCharged may offer optional premium features through in-app purchases or subscriptions. Purchases are processed by Apple or Google under their own terms and privacy policies.",
          "You can manage or cancel subscriptions in your App Store or Google Play account settings.",
          "A \"Lifetime\" purchase gives you access to the included premium features for the lifetime of the TurboCharged app, meaning for as long as StormXR, LLC continues to offer, operate, and support TurboCharged. It does not refer to the lifetime of the purchaser. If TurboCharged is discontinued, Lifetime access ends with it, and no refund is owed except where required by law or by Apple's or Google's refund policies.",
          "Premium features included in a purchase may change over time as the app is updated.",
        ],
      },
      {
        heading: "Local App Data",
        blocks: [
          "TurboCharged stores some data on your device, such as your sign-in session and cached copies of your garage, so the app loads quickly. This data is removed when you sign out or uninstall the app.",
          "Registration and insurance photos are also stored only on your device. Uninstalling the app permanently deletes them.",
        ],
      },
      {
        heading: "Platform Services",
        blocks: [
          "TurboCharged is distributed through the Apple App Store and Google Play. Apple and Google may collect information when you download or use the app in accordance with their own policies.",
          "Your use of these stores and your device is subject to Apple's and Google's respective privacy policies.",
        ],
      },
      {
        heading: "Data Sharing",
        blocks: [
          "StormXR, LLC does not sell your personal information.",
          "StormXR, LLC does not share personal information with advertisers or marketing companies.",
          "We share information only with the members of groups you choose to join, with the service providers listed above, or when required by law.",
          "Registration and insurance photos are never shared with anyone, including your groups, because they never leave your device.",
        ],
      },
      {
        heading: "Data Retention and Account Deletion",
        blocks: [
          "We keep your information for as long as your account is active.",
          "You can delete your account at any time from the Settings screen in the app. Deleting your account permanently removes your profile, your sign-in information, every group you own (including its vehicles, service records, invites, and photos), and your memberships in other groups.",
          "Vehicles and service records you added to groups owned by other people stay with those groups, but are no longer linked to your account.",
          "Because registration and insurance photos are stored only on your device, we cannot delete them for you. Delete them in the app or uninstall the app to remove them.",
          "You can also request deletion by contacting us at the email address below. Step-by-step instructions are at https://www.stormxr.tech/delete-account/turbocharged",
        ],
      },
      {
        heading: "International Users",
        blocks: [
          "TurboCharged is available worldwide.",
          "Your information may be stored and processed in the United States or other countries where our service providers operate. By using the app, you consent to this transfer.",
        ],
      },
      {
        heading: "Security",
        blocks: [
          "We take reasonable measures to protect your information. Data is transmitted over encrypted connections, access to your groups and photos is restricted to you and the members of your groups, and photos are kept in private storage.",
          "No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
        ],
      },
      {
        heading: "Children's Privacy",
        blocks: [
          "TurboCharged is not directed toward children under 13 and we do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us and we will delete it.",
        ],
      },
      {
        heading: "Changes to This Privacy Policy",
        blocks: [
          "We may update this Privacy Policy from time to time.",
          "Changes become effective when the updated Privacy Policy is published.",
          "The Effective Date at the top of this policy indicates the latest revision.",
        ],
      },
      {
        heading: "Contact Us",
        blocks: [
          "Company: StormXR, LLC",
          "Website: https://www.stormxr.tech",
          "Email: craigstorm@stormxr.tech",
        ],
      },
    ],
  },
  {
    slug: "bendwell",
    name: "Bendwell",
    effectiveDate: "December 26, 2026",
    sections: [
      {
        heading: "Introduction",
        blocks: [
          "StormXR, LLC ('we', 'our', or 'us') respects your privacy. This Privacy Policy explains how Bendwell handles information when you use our application on iOS (including iPad and Apple Watch) and Android.",
          "Bendwell is a habit tracker for building good habits and cutting back on or quitting others. It is for people aged 13 and older.",
          "Bendwell has no accounts, no ads, and no third-party analytics. Your habit data is not stored on any StormXR server.",
          "Bendwell for Android has not been released yet. What this policy says about Android, Google Play, Health Connect, and Google Drive applies once it launches. What it says about Apple services, such as Apple Health, iCloud, Siri, and Apple Watch, applies only to Bendwell on Apple devices.",
          "By using Bendwell, you agree to the practices described in this Privacy Policy.",
        ],
      },
      {
        heading: "Information on Your Device",
        blocks: [
          "Bendwell stores the following information on your device:",
          [
            "Habits: names, icons, goals, units, schedules, notes, reminders, and routines.",
            "History: daily amounts, streaks, skipped days, cravings resisted, reasons for missed days (tired, busy, away, sick, or forgot), and graduated habits.",
            "Daily energy answers: low, okay, or good.",
            "Weekly letters and app settings.",
            "Purchase status: whether you have Bendwell Pro.",
            "Age range: on Apple devices, the answer described in the Age Range section below, where the law requires it.",
          ],
          "Habits can reveal sensitive things about you, such as smoking or drinking. We cannot see any of this information unless you send it to us, for example in a support email.",
        ],
      },
      {
        heading: "Apple Health",
        blocks: [
          "On Apple devices, connecting Apple Health is optional. With your permission, Bendwell reads only the following, and only for the features you turn on:",
          [
            "Steps",
            "Exercise",
            "Workouts",
            "Mindful minutes",
            "Sleep",
            "Water",
          ],
          "Bendwell uses this information to fill in the habits you link to Apple Health, to suggest a low-energy day after a short night, and to find patterns. Bendwell never writes to Apple Health.",
          "Information from Apple Health is never used for advertising, never sold, and never shared with StormXR, LLC or RevenueCat.",
          "Amounts that came from Apple Health are left out of iCloud sync. They are included in a file you choose to export.",
          "You can change Bendwell's access at any time in the Health app or in iPhone Settings.",
        ],
      },
      {
        heading: "Health Connect",
        blocks: [
          "This section applies to Bendwell on Android once it launches.",
          "Connecting Health Connect is optional and part of Bendwell Pro. You link a habit and grant permission, and Bendwell then reads only the following:",
          [
            "Steps",
            "Exercise and workouts",
            "Mindful minutes",
            "Sleep",
            "Hydration",
          ],
          "Bendwell uses this information only to fill in the habits you link, to suggest a low-energy day after a short night if you turn that on, and to inform your weekly letter. Bendwell never writes to Health Connect.",
          "Information from Health Connect is never sold, never used for advertising, and never sent to StormXR, LLC or RevenueCat.",
          "Amounts that came from Health Connect are not included in Google Drive sync. They are included in a file you choose to export.",
          "You can change Bendwell's access at any time in Health Connect's settings.",
        ],
      },
      {
        heading: "iCloud Sync",
        blocks: [
          "iCloud sync is an optional Bendwell Pro feature on Apple devices. When it is on, your habits, history, energy answers, and some settings sync through your own iCloud. We have no access to your iCloud data.",
          "Weekly letters and amounts from Apple Health are not synced.",
          "Turning sync off stops syncing, but it does not delete files already in iCloud. You can delete those in your device's iCloud storage settings.",
        ],
      },
      {
        heading: "Google Drive Sync",
        blocks: [
          "This section applies to Bendwell on Android once it launches.",
          "Google Drive sync is optional and part of Bendwell Pro. To use it, you connect a Google account. Google sign-in is used only to connect Drive. It does not create a Bendwell account, and Bendwell does not send your name or email address to us.",
          "The only Drive access Bendwell has is to a hidden folder for its own data. It cannot see your other Drive files.",
          "When sync is on, your habits, history, reminders, energy answers, and some settings sync through your own Google Drive. We have no access to this data. Weekly letters and amounts from Health Connect are not synced.",
          "Turning sync off stops syncing, but it leaves the files in your Drive. You can delete Bendwell's hidden app data in Google Drive's settings, under Manage apps.",
          "iCloud and Google Drive do not sync with each other. To move between an Apple device and an Android device, export your data to a file and import it on the other device.",
        ],
      },
      {
        heading: "Weekly Letters",
        blocks: [
          "Bendwell can write you a weekly letter about your habits. Letters are always written on your device. Supported Apple devices use Apple's on-device model. Other Apple devices, and Android devices, use built-in sentence templates with no AI.",
          "Nothing used to write your letters is sent to us or to an outside AI service.",
        ],
      },
      {
        heading: "Purchases and RevenueCat",
        blocks: [
          "Bendwell offers optional Pro features through in-app purchases. Payments are processed by Apple on iOS and, once Bendwell launches there, by Google on Android. We never receive your payment card details.",
          "We use RevenueCat to manage and verify purchases. RevenueCat receives:",
          [
            "A random app user ID.",
            "Your purchase history.",
            "Basic device and app information.",
            "A country estimated from your IP address.",
          ],
          "Bendwell does not send RevenueCat your name, email address, habit data, Apple Health or Health Connect data, or age range.",
          "RevenueCat's privacy policy is at https://www.revenuecat.com/privacy",
        ],
      },
      {
        heading: "Age Range",
        blocks: [
          "This section applies only to Bendwell on Apple devices. Where the law requires it, such as under California's Digital Age Assurance Act, Bendwell asks Apple for your age group: under 13, 13-15, 16-17, or 18 and older. Bendwell never receives your birth date.",
          "Depending on the law, Apple may share your age group automatically or ask you first.",
          "The answer stays on your device. It is not synced, exported, sold, or shared, and it is used only to stop children under 13 from using the app.",
        ],
      },
      {
        heading: "Notifications, Widgets, Apple Watch and Siri",
        blocks: [
          "Some Bendwell features show or use your habit information outside the main app:",
          [
            "Reminders are local notifications, created on your device.",
            "Widgets show habit data on your own devices where they are available. On Apple devices, so do Live Activities, Control Center, and the Apple Watch app. This includes the Lock Screen if you turn that on, where other people may be able to see it.",
            "On Apple devices, Siri and Shortcuts can use your habit names and progress. Apple handles this under its own privacy policy.",
            "NFC tags can be used to log a habit.",
          ],
        ],
      },
      {
        heading: "Export and Import",
        blocks: [
          "You can export your Bendwell data to a file, choose where that file goes, and import it again later. An exported file includes amounts that came from Apple Health or Health Connect.",
          "You are responsible for keeping exported files safe. Anyone who can open the file may be able to read what is in it.",
        ],
      },
      {
        heading: "What We Don't Collect",
        blocks: [
          "Bendwell does not collect:",
          [
            "Your precise location.",
            "Your contacts.",
            "Your photos.",
            "Audio from your microphone.",
            "Advertising identifiers.",
          ],
        ],
      },
      {
        heading: "How We Use Information",
        blocks: [
          "Bendwell uses the information on your device to run the app's features, such as tracking habits, sending reminders, finding patterns, and writing weekly letters.",
          "Purchase information is used to provide, verify, and restore Bendwell Pro.",
          "If you contact us for support, we receive your email address and whatever you choose to include in your message. We use it only to reply to you and to fix problems. Habit and health details can be sensitive, so please share only what we need to help you.",
        ],
      },
      {
        heading: "Service Providers",
        blocks: [
          "Bendwell relies on a small number of other companies:",
          [
            "Apple: payments on iOS, age range requests where the law requires them, and the optional Apple Health, iCloud, and Siri features described above, under Apple's own terms and privacy policy.",
            "Google: once Bendwell launches on Android, payments and the optional Health Connect and Google Drive features described above, under Google's own terms and privacy policy.",
            "RevenueCat: managing and verifying purchases, as described above.",
            "Zoho: hosting our support email. Zoho processes the messages you send us.",
          ],
        ],
      },
      {
        heading: "Data Sharing",
        blocks: [
          "StormXR, LLC does not sell your personal information.",
          "StormXR, LLC does not share personal information with advertisers or marketing companies, and Bendwell contains no advertising.",
          "We share information only with the service providers listed above, as described in this policy, or when required by law.",
        ],
      },
      {
        heading: "Keeping and Deleting Data",
        blocks: [
          "Your data stays on your device until you delete it. You can remove it in these ways:",
          [
            "Delete All Habits, in Bendwell's Settings, removes your habits, history, energy answers, and weekly letters. If sync is on, it also removes synced data from iCloud or clears your habit data from the files in Google Drive, and removes it from your other synced devices as they sync.",
            "If sync is off, Delete All Habits does not remove older files already in iCloud or Google Drive. You must delete those in your device's iCloud storage settings, or in Google Drive's settings under Manage apps.",
            "Deleting the app removes its data from that device. It does not delete iCloud or Google Drive files, files you exported, or device backups.",
          ],
          "Bendwell stores amounts from Apple Health, and your weekly letters, separately from your other data and marks them to be left out of iPhone, iPad and Apple Watch backups, including iCloud Backup. Your other Bendwell data, such as habits, amounts you enter yourself and energy check-ins, may be included in your device backups. After you restore a device, Bendwell can read recent amounts from Apple Health again if you allow it. Files you choose to export do include amounts from Apple Health.",
          "You control device backups in your device settings.",
          "Bendwell has no accounts, so there is no account to delete.",
          "RevenueCat keeps purchase records under its own policy. You can email us to ask for deletion.",
          "We keep support emails for up to 2 years after the last message, unless the law requires us to keep them longer or you ask us to delete them sooner.",
        ],
      },
      {
        heading: "Your Privacy Rights",
        blocks: [
          "Depending on where you live, including in California, you may have the right to ask what personal information we have about you, to get a copy of it, to correct it, or to have it deleted. We will not treat you differently for using these rights.",
          "Because your habit data stays on your devices and in your own iCloud or Google Drive, we cannot look it up, correct, or delete it for you. You can do that yourself in the app, and you can get a copy by exporting it.",
          "For support messages or purchase records, email us at the address below. We may need to ask for details that help us find your records.",
          "We do not sell your personal information or share it for targeted advertising.",
          "You can withdraw permission at any time:",
          [
            "Apple Health: change access in the Health app or iPhone Settings.",
            "Health Connect (Android): change access in Health Connect's settings.",
            "iCloud or Google Drive sync: turn it off in Bendwell.",
            "Notifications: turn them off in your device settings.",
          ],
        ],
      },
      {
        heading: "Children's Privacy",
        blocks: [
          "Bendwell is not intended for children under 13, and they may not use it.",
          "On Apple devices, where the law requires it, Apple may tell the app that someone is under 13. That answer stays on the device and is not sent to StormXR, LLC.",
          "If we learn that a child under 13 has sent us personal information, such as in a support email, we will delete it. Parents and guardians can contact us at the email address below.",
        ],
      },
      {
        heading: "International Users",
        blocks: [
          "Your habit data stays on your devices and, if you turn on sync, in your own iCloud or Google Drive. Where that synced data is stored is up to Apple or Google.",
          "Support messages and purchase information may be stored and processed in the United States or other countries where we or our service providers operate. These countries may have different data protection laws than yours.",
        ],
      },
      {
        heading: "Security",
        blocks: [
          "Keeping your habit data off our servers is the main way we protect it. You can help by using a passcode on your devices, securing your Apple or Google account, and choosing carefully what appears on your Lock Screen.",
          "No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
        ],
      },
      {
        heading: "Changes to This Privacy Policy",
        blocks: [
          "We may update this Privacy Policy from time to time.",
          "Changes become effective when the updated Privacy Policy is published.",
          "The Effective Date at the top of this policy indicates the latest revision.",
        ],
      },
      {
        heading: "Contact Us",
        blocks: [
          "Company: StormXR, LLC",
          "Website: https://www.stormxr.tech",
          "Email: craigstorm@stormxr.tech",
        ],
      },
    ],
  },
]
