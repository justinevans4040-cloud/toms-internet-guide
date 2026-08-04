export const lessons = [
  {
    id: 1,
    title: 'Why Apps Ask for Accounts',
    short: 'Understand what an account is and why it matters.',
    minutes: 12,
    category: 'Accounts',
    color: 'purple',
    sections: [
      {
        heading: 'An account is your digital identity card',
        paragraphs: [
          'An account gives a website or app a reliable way to recognize you when you return. It connects your activity to you: your messages, purchases, saved settings, appointments, photographs, and subscriptions.',
          'Without an account, the service may have to treat you like a stranger each time. That works for reading a public article, but it does not work for private services such as banking, email, medical records, shopping history, or cloud storage.'
        ]
      },
      {
        heading: 'Why some features stay locked until you sign in',
        paragraphs: [
          'A store cannot show your order history until it knows which customer is asking. A medical portal cannot display records to an unidentified visitor. A streaming service needs to know whether the person using it has paid.',
          'Sometimes an account is required because the feature is personal or private. Other times the company wants to measure usage, advertise, or encourage you to return. Both can be true at the same time.'
        ]
      },
      {
        heading: 'The useful question to ask',
        paragraphs: [
          'Do not assume every account request is good or bad. Ask: Who is requesting this, what service am I receiving, and does the requested information make sense for that service?'
        ]
      }
    ],
    takeaway: 'An account identifies you, protects what belongs to you, and remembers your activity. It may also help a company market to you.',
    quiz: {
      question: 'What is the best plain-language description of an online account?',
      options: [
        'A digital identity card and storage locker for your activity',
        'A guarantee that every website is trustworthy',
        'A way to make your phone run faster',
        'A replacement for your legal identification'
      ],
      answer: 0,
      explanation: 'An account helps a service recognize you and connect you with your own messages, settings, purchases, records, or files. It does not guarantee that the company is trustworthy.'
    }
  },
  {
    id: 2,
    title: 'Email and Phone Numbers',
    short: 'Why companies ask for contact details and verification codes.',
    minutes: 14,
    category: 'Identity',
    color: 'blue',
    sections: [
      {
        heading: 'Your email address often becomes your username',
        paragraphs: [
          'An email address is unique enough to identify your account and useful enough for receipts, appointment confirmations, password resets, and security warnings.',
          'Companies may also use it for advertising. Boxes such as “send me offers” or “keep me informed” are usually optional. Read them before accepting.'
        ]
      },
      {
        heading: 'A phone number can prove you have the phone',
        paragraphs: [
          'A temporary code sent by text can help confirm that the person signing in possesses the phone tied to the account. This is commonly called verification or two-factor authentication.',
          'The code is a one-time key. A legitimate employee should not ask you to read that code aloud. If someone asks for it, stop.'
        ]
      },
      {
        heading: 'Not every app deserves both',
        paragraphs: [
          'A bank, airline, or medical provider may have a strong reason to verify you. A flashlight, wallpaper, or simple calculator app usually does not need your phone number.'
        ]
      }
    ],
    takeaway: 'Email and phone numbers can protect and recover accounts, but they can also be used for marketing. The request should match the service.',
    quiz: {
      question: 'Why might a legitimate service send a code to your phone?',
      options: [
        'To prove you possess the phone connected to the account',
        'To let a stranger reset your password',
        'To speed up your internet service',
        'To give the company access to every text message'
      ],
      answer: 0,
      explanation: 'A one-time code helps verify that you have the registered phone. Never give that code to an unexpected caller or message sender.'
    }
  },
  {
    id: 3,
    title: 'What Information Do They Need?',
    short: 'Separate reasonable requests from unnecessary collection.',
    minutes: 15,
    category: 'Privacy',
    color: 'green',
    sections: [
      {
        heading: 'The information should fit the job',
        paragraphs: [
          'A delivery service needs a delivery address. A bank needs strong proof of identity. An airline needs your legal name. A navigation app needs location while providing directions.',
          'The central rule is proportionality: the information requested should be reasonably connected to the service you asked for.'
        ]
      },
      {
        heading: 'Sensitive information deserves extra caution',
        paragraphs: [
          'Social Security numbers, banking credentials, government identification, medical information, and precise location history can cause serious harm if misused.',
          'Before providing sensitive information, confirm that you are using the official app or website and that the service truly requires it.'
        ]
      },
      {
        heading: 'Optional is not the same as required',
        paragraphs: [
          'Profiles often ask for birthdays, interests, photographs, contacts, or demographic details. Some of these fields may be optional even when the screen makes them look important. Look for “skip,” “not now,” or an optional label.'
        ]
      }
    ],
    takeaway: 'Provide the minimum information reasonably needed for the service. Skip optional details when they do not benefit you.',
    quiz: {
      question: 'Which request most clearly matches the service being provided?',
      options: [
        'A delivery app asking where to deliver your order',
        'A flashlight app asking for your Social Security number',
        'A calculator app asking to read your contacts',
        'A wallpaper app asking for your banking password'
      ],
      answer: 0,
      explanation: 'A delivery address is directly related to delivering an order. The other requests do not reasonably fit the services described.'
    }
  },
  {
    id: 4,
    title: 'Permissions: What Apps Want',
    short: 'Camera, microphone, location, contacts, files, and notifications.',
    minutes: 16,
    category: 'Permissions',
    color: 'orange',
    sections: [
      {
        heading: 'Permissions open specific doors on your device',
        paragraphs: [
          'A permission is different from account information. It allows an app to use a part of your phone, such as the camera, microphone, location, contacts, photographs, files, or notifications.',
          'A video-calling app needs the camera and microphone during a call. A map needs location while navigating. A photo editor needs access to the photographs you choose.'
        ]
      },
      {
        heading: 'Use the narrowest permission that works',
        paragraphs: [
          'Modern phones may offer choices such as “allow once,” “allow while using the app,” or “selected photos only.” These options limit unnecessary access without breaking the feature you actually want.',
          'Permanent access should be reserved for services that genuinely need to work in the background.'
        ]
      },
      {
        heading: 'You can change your mind',
        paragraphs: [
          'Permissions can usually be reviewed in the phone settings. Removing a permission may disable a feature, but it does not normally delete the entire app or account.'
        ]
      }
    ],
    takeaway: 'Grant only the access needed for the feature you are using, and prefer one-time or while-in-use access.',
    quiz: {
      question: 'What is usually the safest useful choice for a map app you use occasionally?',
      options: [
        'Allow location while using the app',
        'Allow every permission forever',
        'Give the app your email password',
        'Turn off the phone lock screen'
      ],
      answer: 0,
      explanation: 'While-in-use location usually lets navigation work without allowing continuous background access.'
    }
  },
  {
    id: 5,
    title: 'Passwords and Two-Factor Safety',
    short: 'Protect the keys to your accounts.',
    minutes: 18,
    category: 'Security',
    color: 'pink',
    sections: [
      {
        heading: 'One reused password can unlock many doors',
        paragraphs: [
          'When a small website is breached, criminals often try the stolen email and password at banks, stores, social networks, and email providers. This is why important accounts should not share passwords.',
          'Length matters more than clever substitutions. A long, unique passphrase is usually stronger and easier to manage than a short password filled with symbols.'
        ]
      },
      {
        heading: 'Your email account is the master key',
        paragraphs: [
          'Most password resets are sent to email. Anyone who controls your email may be able to reset many other accounts. Give your email a unique password and two-factor authentication.'
        ]
      },
      {
        heading: 'Use a password manager or a secure written record',
        paragraphs: [
          'A password manager can create and store unique passwords behind one master password or your device lock. A securely stored paper notebook at home can also be safer than reusing one simple password everywhere.',
          'Never store passwords in an unprotected note labeled “Passwords” on a device that other people can open.'
        ]
      }
    ],
    takeaway: 'Use unique passwords for important accounts, protect email first, and turn on two-factor authentication.',
    quiz: {
      question: 'Why is reusing one password dangerous?',
      options: [
        'A breach at one service may expose accounts at many other services',
        'It makes the phone battery drain faster',
        'It prevents websites from sending receipts',
        'It automatically shares your contact list'
      ],
      answer: 0,
      explanation: 'Criminals routinely test stolen credentials on other services. Unique passwords limit the damage from one breach.'
    }
  },
  {
    id: 6,
    title: 'Bots, Scammers, and Verification',
    short: 'Why websites test whether you are real—and how scammers imitate them.',
    minutes: 16,
    category: 'Scams',
    color: 'teal',
    sections: [
      {
        heading: 'Bots can create large-scale abuse',
        paragraphs: [
          'Automated programs can create thousands of fake accounts, send spam, guess passwords, post fake reviews, or buy limited products faster than people can. Captchas, email confirmation, and phone verification help reduce that abuse.'
        ]
      },
      {
        heading: 'Verification does not prove the company is honest',
        paragraphs: [
          'A scam website can also ask you to create an account or enter a code. Security steps prove something about you; they do not automatically prove the service itself is legitimate.'
        ]
      },
      {
        heading: 'Urgency is a warning sign',
        paragraphs: [
          'Scammers often claim that your account will close, police are coming, a family member is in danger, or a payment must happen immediately. Stop, open the official app yourself, and contact the organization through a known number.'
        ]
      }
    ],
    takeaway: 'Verification can stop bots, but you must still verify the company. Unexpected urgency is a reason to slow down.',
    quiz: {
      question: 'A text says your bank account is locked and includes a link. What should you do first?',
      options: [
        'Open the official bank app or call the number on your card',
        'Tap the link immediately',
        'Reply with your password',
        'Send the message your verification code'
      ],
      answer: 0,
      explanation: 'Use a trusted route you control. Do not rely on an unexpected link or phone number supplied by the message.'
    }
  },
  {
    id: 7,
    title: 'Cookies, Tracking, and Advertising',
    short: 'What websites remember and how free services earn money.',
    minutes: 17,
    category: 'Tracking',
    color: 'blue',
    sections: [
      {
        heading: 'Cookies help websites remember',
        paragraphs: [
          'A cookie is a small piece of data stored by your browser. It can keep you signed in, preserve a shopping cart, remember language settings, or record which pages you visited.',
          'Some cookies are necessary for the service. Others are used for advertising, measurement, or tracking activity across sites.'
        ]
      },
      {
        heading: '“Free” services still need a business model',
        paragraphs: [
          'A service may earn money from advertising, subscriptions, commissions, paid upgrades, or analysis of how people use the product. You may be paying with attention and activity rather than cash.'
        ]
      },
      {
        heading: 'Cookie choices matter',
        paragraphs: [
          'When offered a choice, “reject nonessential” or “manage preferences” can reduce advertising-related tracking while preserving the parts needed for the site to work.'
        ]
      }
    ],
    takeaway: 'Some cookies make websites function; others support tracking and advertising. Reject nonessential tracking when practical.',
    quiz: {
      question: 'Which cookie is most likely necessary?',
      options: [
        'One that keeps your shopping cart from disappearing',
        'One that follows you across unrelated websites for ads',
        'One that sells your browsing history',
        'One that asks for your banking password'
      ],
      answer: 0,
      explanation: 'A cart cookie supports the service you are actively using. Cross-site advertising cookies are typically nonessential.'
    }
  },
  {
    id: 8,
    title: 'Subscriptions and Free Trials',
    short: 'Understand renewals, billing, cancellation, and app-store charges.',
    minutes: 14,
    category: 'Money',
    color: 'green',
    sections: [
      {
        heading: 'A free trial may be a delayed paid agreement',
        paragraphs: [
          'Many trials require a payment method and automatically begin charging when the trial ends. The important details are the price, billing date, monthly or annual term, and cancellation method.'
        ]
      },
      {
        heading: 'Annual prices can be easy to miss',
        paragraphs: [
          'A screen may emphasize a small weekly or monthly equivalent while charging the full annual amount at once. Read the exact charge shown beside the final purchase button.'
        ]
      },
      {
        heading: 'Cancel through the place that billed you',
        paragraphs: [
          'Subscriptions started through Apple or Google are often managed in the device subscription settings. Others are managed on the company website. Deleting the app usually does not cancel billing.'
        ]
      }
    ],
    takeaway: 'Before a trial, record the renewal date and exact price. Deleting an app does not necessarily stop the subscription.',
    quiz: {
      question: 'What should you verify before starting a free trial?',
      options: [
        'The renewal date, price, billing period, and cancellation method',
        'Only the color of the app icon',
        'Whether the app has many advertisements',
        'Whether a friend has the same phone'
      ],
      answer: 0,
      explanation: 'Those four details determine when and how much you will be charged and how to stop it.'
    }
  },
  {
    id: 9,
    title: 'Red Flags and Account Recovery',
    short: 'Spot pressure tactics and recover safely after a mistake.',
    minutes: 18,
    category: 'Recovery',
    color: 'orange',
    sections: [
      {
        heading: 'Common red flags',
        paragraphs: [
          'Unexpected payment demands, gift cards, cryptocurrency, remote-control software, secret instructions, threats of arrest, and requests for verification codes are strong warning signs.',
          'Poor spelling can be a clue, but polished messages can also be scams. Judge the request, not merely the appearance.'
        ]
      },
      {
        heading: 'If you clicked or shared something',
        paragraphs: [
          'Do not hide the mistake. Disconnect from the caller, change the affected password from a trusted device, contact the real organization, and review recent transactions or account activity.',
          'If remote-control software was installed, disconnect the device from the internet and get trusted technical help before using it for banking.'
        ]
      },
      {
        heading: 'Recovery information should be current',
        paragraphs: [
          'A current recovery phone number and backup email can help you regain access. Old numbers or inaccessible email accounts can make recovery much harder.'
        ]
      }
    ],
    takeaway: 'Slow down, use official contact routes, and act quickly after a mistake. Shame helps scammers; reporting helps you.',
    quiz: {
      question: 'Which payment demand is a major scam warning sign?',
      options: [
        'A government agency demanding gift cards immediately',
        'A store showing the total before checkout',
        'A restaurant accepting a normal credit card',
        'A utility posting its published payment methods'
      ],
      answer: 0,
      explanation: 'Government agencies and legitimate utilities do not require gift cards as emergency payment.'
    }
  },
  {
    id: 10,
    title: 'Confident Everyday Internet Use',
    short: 'A practical routine for making good online decisions.',
    minutes: 15,
    category: 'Confidence',
    color: 'purple',
    sections: [
      {
        heading: 'Use a repeatable five-question routine',
        paragraphs: [
          'Ask: Who is requesting this? What exactly do they want? Why is it needed? What happens if I say no? Is there a safer official route?',
          'This routine is more reliable than trying to memorize every scam or every app.'
        ]
      },
      {
        heading: 'Control the pace',
        paragraphs: [
          'You are allowed to stop, close the screen, write down the company name, and return later. Legitimate services can usually tolerate careful decisions. Scammers depend on momentum and confusion.'
        ]
      },
      {
        heading: 'Use trusted help without surrendering control',
        paragraphs: [
          'A trusted friend can explain a screen, but you should still know what is being approved. Never let an unexpected stranger take control of your device or accounts.'
        ]
      }
    ],
    takeaway: 'The goal is not fear. It is informed control: understand the request, use official routes, and move at your own pace.',
    quiz: {
      question: 'Which habit is most useful across many different online situations?',
      options: [
        'Pause and ask who wants what, why, and whether the route is official',
        'Approve every request so the app works',
        'Avoid every account and every website',
        'Use the same password so it is easy to remember'
      ],
      answer: 0,
      explanation: 'A calm decision routine works across new apps, messages, websites, and scams without requiring technical expertise.'
    }
  }
];

export const scenarios = [
  {
    id: 'flashlight',
    title: 'The Flashlight App',
    prompt: 'You download a flashlight app. It asks for contacts, microphone, and precise location. What should you do?',
    options: [
      'Deny those permissions and use a simpler flashlight app',
      'Allow everything because apps need permissions to work',
      'Give it your email password to unlock the features'
    ],
    answer: 0,
    explanation: 'A flashlight generally needs access only to the camera light. Contacts, microphone, and precise location do not fit the job.'
  },
  {
    id: 'bank-text',
    title: 'The Bank Text',
    prompt: 'A text says your bank account is locked and gives you a link. What should you do?',
    options: [
      'Open the official bank app or call the number printed on your card',
      'Tap the link before the deadline expires',
      'Reply with your account password'
    ],
    answer: 0,
    explanation: 'Use a trusted route you already know. An unexpected message should not choose the website or phone number for you.'
  },
  {
    id: 'free-trial',
    title: 'The Free Trial',
    prompt: 'A service offers seven free days and asks for a card. What information should you find before agreeing?',
    options: [
      'The renewal price, billing date, billing period, and cancellation steps',
      'Only whether the logo looks professional',
      'Whether the app has a dark mode'
    ],
    answer: 0,
    explanation: 'A free trial with a payment method can become a paid subscription automatically.'
  },
  {
    id: 'verification-code',
    title: 'The Verification Code',
    prompt: 'A caller claiming to be technical support asks you to read back a six-digit code that just arrived. What should you do?',
    options: [
      'Hang up and contact the company through its official app or website',
      'Read the code because they already know your name',
      'Send a photograph of the code instead'
    ],
    answer: 0,
    explanation: 'The code may authorize a password reset or sign-in. Never share an unexpected verification code.'
  },
  {
    id: 'sign-in-provider',
    title: 'Sign in with Google or Apple',
    prompt: 'An app offers “Sign in with Google” instead of creating a new password. What is true?',
    options: [
      'The provider confirms your identity; the app usually does not receive your provider password',
      'The app receives every password saved in your account',
      'The app becomes owned by Google or Apple'
    ],
    answer: 0,
    explanation: 'Federated sign-in can reduce password reuse, but it makes protection of the main Google or Apple account especially important.'
  }
];

export const glossary = [
  ['Account', 'A record that lets a service recognize you and connect you to your own information and activity.'],
  ['Bot', 'A program that performs actions automatically. Bots can be helpful or abusive.'],
  ['Cookie', 'A small piece of website data stored in your browser to remember settings, sessions, carts, or activity.'],
  ['Permission', 'Approval for an app to use a part of your device, such as the camera, location, or contacts.'],
  ['Phishing', 'A fraudulent message or website designed to steal information or money.'],
  ['Two-factor authentication', 'A sign-in method that requires a second proof in addition to a password.'],
  ['Verification code', 'A temporary number used to approve a sign-in, recovery, or important action.'],
  ['Password manager', 'A protected tool that creates and stores unique passwords.']
];

export const helperKnowledge = [
  {
    keys: ['account', 'sign in', 'login', 'log in'],
    answer: 'An account lets the service recognize you, protect what belongs to you, and remember your activity. The account may also help the company market to you, so check whether the requested details make sense.'
  },
  {
    keys: ['phone', 'number', 'text code', 'verification'],
    answer: 'A phone number can help verify identity and recover a locked account. Never give an unexpected caller a code sent to your phone.'
  },
  {
    keys: ['email'],
    answer: 'Email often serves as your username and recovery channel. Protect it with a unique password and two-factor authentication because it can reset many other accounts.'
  },
  {
    keys: ['permission', 'camera', 'microphone', 'location', 'contacts'],
    answer: 'A permission should match the feature. Prefer “allow once” or “while using the app” when that is enough. A simple app should not need unrelated access.'
  },
  {
    keys: ['password', 'passcode'],
    answer: 'Use a unique password for every important account. Protect your email first, and use a password manager or secure written record rather than repeating one password.'
  },
  {
    keys: ['scam', 'fraud', 'gift card', 'urgent'],
    answer: 'Slow down. Do not use the link or number in an unexpected message. Open the official app or contact the organization through a known route. Never pay a government agency with gift cards.'
  },
  {
    keys: ['cookie', 'tracking', 'advertising'],
    answer: 'Some cookies are needed for sign-in or shopping carts. Others track activity for advertising. Reject nonessential cookies when the site gives you that choice.'
  },
  {
    keys: ['subscription', 'trial', 'charge', 'billing'],
    answer: 'Before a free trial, check the exact renewal price, billing date, billing period, and cancellation method. Deleting the app usually does not cancel billing.'
  }
];
