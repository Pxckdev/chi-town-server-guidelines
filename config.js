// =====================================================================
//  CHICAGO ROLEPLAY - SERVER GUIDELINES
//  Edit everything on the page here. Save, then refresh the page.
// =====================================================================
//
//  HOW IT WORKS
//  - Each section in "sections" is one big card on the page (01, 02, 03...).
//    Add, remove or move a section and the numbers and "Jump to" menu update by themselves.
//  - A section has a "title", optional "content" and optional "subsections".
//  - A subsection has a "title", an optional "badge" (small tag next to the title) and "content".
//
//  WHAT CAN GO IN "content" (in any order):
//    "Some text"                                   -> a paragraph
//    { rules: ["Rule one", "Rule two"] }           -> a list of rules
//    { rules: [{ text: "Rule", sub: ["a", "b"] }] } -> a rule with smaller points under it
//    { note: "Examples", rules: ["...", "..."] }   -> a grey box with a label and a list
//    { note: "Restriction", text: "...", warn: true } -> a highlighted warning box
//    { jumpLinks: true }                           -> buttons that jump to this section's subsections
//    { badges: ["24-hour deadline"] }              -> small tags
//
//  TEXT TIPS
//  - Put **double stars** around words to make them bold.
//  - Links: [text to show](https://example.com)
//  - Every piece of text needs "quotes" around it and a comma after it.
//    If your text has a " inside it, write it as \"  (example: "Using \"Hands up!\" as a command")
// =====================================================================

window.ROE = {
  // ----- Background -----
  // The banner, blurred so you can't really tell what it is. Leave "" for plain black.
  backgroundImage: "banner.jpg",
  backgroundVideo: "",      // or put an .mp4 here (next to index.html) to use a video instead
  backgroundBlur: 22,       // how blurry: 0 = sharp, 20 = soft, 40 = very blurry
  backgroundDarkness: 0.6,  // how dark: 0 = full brightness, 0.6 = dim, 0.9 = almost black
  snow: true,               // slow falling snow: true or false

  // ----- Top of the page -----
  pageTitle: "Chicago Roleplay | Server Guidelines",
  kicker: "CHICAGO ROLEPLAY · SEASON 1",
  title: "Server Guidelines",
  tagline: "New Generation",
  subtitle: "Every player is expected to know these rules. \"I didn't know\" won't be accepted.",

  // Small facts under the title. The number of sections is added automatically.
  stats: [
    { value: "3s", label: "reaction rule" },
    { value: "3 min", label: "clip evidence" },
    { value: "30 min", label: "stay after a scene" },
  ],

  // ----- Bottom of the page -----
  footerNote: "Chicago Roleplay · New Generation · Season 1",
  footerLinks: [
    { label: "Faction ROE", url: "https://pxckdev.github.io/chicago-faction-roe/" },
  ],

  // ----- The rules -----
  sections: [
    {
      title: "Common Courtesy",
      content: [
        "All players must treat each other and staff with respect, dignity and patience. Toxicity, discrimination or OOC cruelty, especially over IC disputes, is strictly forbidden. Players must stay in character at all times and may not interfere with or void scenarios unless an administrator tells them to.",
        "If you leave the server during an active scene, you must wait for it to conclude and stay in-game for at least **30 minutes** afterwards. Following Twitch TOS and staff instructions across all platforms (Discord / TS) is mandatory.",
        "Evidence for reports must be **three-minute, uncropped clips with audio**, recorded with NVIDIA or AMD clipping software. You may not use \"reloadskin\" or commands to hide weapons during RP.",
        "**The 3-Second Rule:** you must give players at least 3 seconds to react to a verbal command (e.g. \"Hands up!\") before opening fire. \"Insta-tapping\", shooting immediately after a command, breaks server standards.",
        "Once an administrator has given a verdict, the OOC conversation is closed. Continuing to argue in /b, /report or Discord is **Staff Harassment** and will immediately extend your punishment.",
        {
          note: "Examples",
          rules: [
            "Insulting players through OOC channels or private messages.",
            "Going AFK during active roleplay or in public spaces.",
            "Failing to roleplay vehicle collisions (unless desync is agreed on).",
            "Ignoring an employee at a business to just use a script or menu.",
            "Making hoax 911 calls (e.g. bomb threats) without admin approval.",
            "Using /report to argue with a staff member's previous ruling or vent about a decision.",
            "\"Baiting\" OOC responses in local chat during an active scene to ruin immersion or stall for time.",
            "Soft-logging or \"crashing\" the moment you are handcuffed. If your game really crashes, you must post in the Discord crash-logs within 5 minutes.",
          ],
        },
      ],
    },
    {
      title: "Powergaming",
      content: [
        "Powergaming is acting in ways that are physically impossible, making up events to gain an advantage, or forcing roleplay on others without giving them a fair chance to respond. You must roleplay the realistic results of your actions (like falling from a height) and cannot use commands like /me to perform unrealistic feats. Your character's life and safety must always come before looting or \"winning\" a scenario.",
        "You may not \"scroll\" large weapons (rifles / shotguns) without proper RP or a visible bag. Deliberately driving into or entering water to escape during an active pursuit is powergaming, because the other party gets no fair chance to react.",
        "While **downed**, you cannot organize or give orders. You may only RP your injuries or interact with EMS / Police. Sprinting or fighting right after leaving the hospital is a violation.",
        "**Subpar RP** is not allowed: doing complex tasks (hotwiring, searching a trunk, medical surgery) with a one-word /me. Use descriptive, multi-stage roleplay. You may not use the hospital check-in script to self-revive if Medics are actively responding to you or you are in the middle of a police scene.",
        {
          note: "Examples",
          rules: [
            "Fleeing or drawing a weapon while a gun is already pointed at you.",
            "Looting a body before making sure the area is safe or before tending to wounds.",
            "Using GTA Online-style stunts or ignoring physics while driving.",
            "Pretending to pick up a vehicle or use a stash without proper RP.",
            "Driving at high speed on three or more popped tires as if the car still has full grip.",
            "Getting tased and immediately running because \"the prongs didn't hit me\" in your own story.",
            "Roleplaying \"bulletproof\" windows or reinforced doors that don't exist in the script to avoid a breach.",
          ],
        },
      ],
    },
    {
      title: "Metagaming",
      content: [
        "Metagaming is using out-of-character (OOC) information in an in-character (IC) situation. This includes using outside software like Discord or Skype to communicate while in-game. Information cannot be shared between different characters owned by the same player, and you may not use OOC methods to locate or identify others. **Stream sniping is strictly prohibited and results in a permanent ban.**",
        "Using a player's nametag to identify them while they are masked is metagaming. This includes **incidental metagaming**: using nametags \"popping\" through walls, bushes or tinted windows to decide where to look. Finding your associates in a huge city without a shared GPS location or a set, pre-established RP meet-up spot will be flagged as metagaming.",
        {
          note: "Examples",
          rules: [
            "Using a player's nametag to identify them while they're wearing a mask.",
            "Telling a friend on Discord that the police are outside their IC house.",
            "Using VoIP (Discord / TeamSpeak) to coordinate during a live car chase or shootout.",
            "Learning something on one character and using it on your second character.",
            "Using player ID lists or /factions commands to check if a rival faction leader is online before hitting their block.",
            "Identifying a masked player only by their voice or shoes when you have no real prior IC reason to know those details.",
            "Watching a rival's stream to see they are weak or low on ammo before pushing their turf.",
          ],
        },
      ],
    },
    {
      title: "Deathmatching",
      content: [
        "Deathmatching is killing or attacking a player without a valid, substantial roleplay reason. **Revenge killing**, where a player respawns and goes straight after the person who killed them, is also prohibited, as is provoking others just to start a shootout. Ramming a player with a vehicle is only allowed if your character's life is in immediate danger.",
        "You may only use lethal force on law enforcement if there is an active threat to life or undeniable evidence that the interaction will lead to serious, extended prison time. Shooting someone for \"calling the cops\" or petty insults is deathmatching.",
        "Every kill needs a clear **dialogue trail** of escalation. You can't jump from a verbal insult straight to a headshot. **Third-party intervention** is prohibited: you may not join a shootout between two other groups (Police vs. Gang or Gang vs. Gang) unless you have a direct, pre-established IC reason to be in that specific fight.",
        {
          note: "Examples",
          rules: [
            "Shooting a player for something minor, like a traffic report.",
            "Killing a player only because they broke into your car.",
            "Starting a shootout to \"win\" a simple fistfight.",
            "Committing \"terrorism\" or mass killing without deep RP justification.",
            "Third-party shooting: jumping into a shootout between two other groups without any prior IC involvement.",
            "Killing a player for \"looking at you wrong\" or other petty non-threats.",
          ],
        },
      ],
    },
    {
      title: "Character Rules",
      content: [
        "Characters must be realistic and fit the server. That means realistic names (no gag or celebrity names) and no glitched or invisible body parts. Characters must be at least **16 years old**. Clothing must suit the weather, and masks should only be worn when there's a logical IC reason to hide your identity.",
        "Continuity matters. If you're a high-ranking gang member on one character, your second character can't be a \"snitch\" who happens to know all the gang's secrets. **Dual-factioning is strictly prohibited**: you may not have characters in two rival factions.",
        "Male players using female models to get a smaller hitbox in shootouts is a **permanent ban**. Every character must have its own identity. \"Throwaway\" characters made just to commit a crime for your main character's benefit will get your account banned.",
        {
          note: "Examples",
          rules: [
            "Naming a character \"Ben Dover\" or using a famous person's name.",
            "Wearing full winter gear at the beach.",
            "Dressing a character as an alien or another non-human.",
            "Using a mask that doesn't actually cover the face just to trigger the /maskname script.",
            "Wearing a mask 24/7 in public places (like a bank or hospital) while no crime is happening.",
            "Having characters in two rival factions to feed information (metagaming / character breach).",
            "Making a \"snitch\" character who happens to know all the secrets of your main character's gang.",
          ],
        },
      ],
    },
    {
      title: "Robbing and Scamming",
      content: [
        "Robbing and scamming are allowed, but must be done with proper roleplay and within strict limits. Scams are capped at **$30,000**. Players can't be forced to withdraw money from ATMs or sell properties through a script. **Chain robbing** (more than two robberies in an hour) is strictly forbidden.",
        "**Pocket wiping**, taking every single item including food, water and tools, is griefing unless there's a deep IC reason to leave the victim stranded. You can't rob a player locked in a scripted animation (fishing, mining, repairing) where they can't move or type. Wait for them to finish so they get a fair chance to react. You may not scam or rob a player for their primary home or their only registered vehicle.",
        {
          note: "Examples",
          rules: [
            "Robbing members of the Police or Fire Departments (forbidden).",
            "Using a high-end supercar to commit a street robbery.",
            "Telling a player to put their hands up just to execute them, with no intent to rob.",
            "Police officers taking more than three bribes per week (Police ranks 1-3 only).",
            "\"Baiting\" robberies: standing in a high-crime area as a \"newbie\" just to kill whoever tries to rob you.",
            "Scamming someone out of their only vehicle or house (strictly protected assets).",
            "Pocket wiping: taking a player's phone, radio and all their food and water so they can't call for help or survive after the robbery (griefing).",
            "Robbing a brand-new \"Level 1\" player who clearly has nothing, just to ruin their first experience on the server.",
          ],
        },
      ],
    },
    {
      title: "Abuse of Game Physics",
      content: [
        "This rule stops non-roleplay movements that exploit GTA V's built-in physics. Anything that gives an unrealistic physical advantage is prohibited, to keep the world immersive.",
        "**Head-glitching** (positioning so only your forehead shows while you can fire freely) is a mechanical exploit. Driving luxury supercars (Ferraris / Lambos) up steep mountains or across sand dunes at 100 mph is powergaming. Unless the vehicle is built for off-road (trucks / SUVs), stick to paved or dirt roads.",
        {
          note: "Examples",
          rules: [
            "Bunnyhopping (jumping while sprinting to move faster).",
            "Combat rolling during a gunfight.",
            "\"Olympic swimming\": swimming long distances without any fatigue.",
            "Firing a weapon from the driver's seat of a moving vehicle.",
            "Using a sitting or laying emote to see through walls or over high cover without exposing your hitbox.",
            "Standing on top of a moving vehicle while shooting.",
          ],
        },
      ],
    },
    {
      title: "Third Party Modifications",
      content: [
        "Any software or client-side mod that gives a functional advantage over other players is banned. This includes visual aids, mechanical shortcuts and hardware advantages. Controllers are allowed for driving and flying, but **strictly prohibited for shooting** because of aim-assist.",
        "Any mod that changes tracers, kill effects or damage numbers is prohibited. If it looks like a competitive shooting server, it doesn't belong in an RP server. This includes **night-vision exploits**: using shaders (like ReShade) or monitor settings to make night look like day for a combat advantage.",
        {
          note: "Examples",
          rules: [
            "Using a monitor-based or software crosshair.",
            "Using widescreen fixes or FOV mods to see around corners or further than intended.",
            "Using macros or AutoHotkey to automate complex actions or speech.",
            "Using \"God Mode\" or spawning items through an external menu.",
            "Using \"no-prop\" mods to see through bushes or fences.",
            "Sound-boosting mods that make footsteps audible from unrealistic distances.",
          ],
        },
      ],
    },
    {
      title: "Anti-Crime Areas / Safe Zones",
      content: [
        "Safe zones are locations where criminal activity is prohibited so players can handle essential interactions. If a scene starts outside and moves into a safe zone, the roleplay may continue. Safe zones are **not safe havens** for criminals: if you commit a crime and run into one, you can be killed or arrested there, and you can't use them to \"reset\" a chase.",
        {
          note: "Safe zones",
          rules: [
            "**Emergency Services:** all Hospitals and Fire Stations.",
            "**Government Hubs:** Rehab, Police Stations (including lots), City Hall, Courthouses and the Prison.",
            "**Arrival Points:** LSIA Airport and all major Train Stations (protected for new players).",
            "**Financial & Luxury:** all Banks (unless admin-approved), the Diamond Casino and Dealerships.",
            "**Essential Shops (inside only):** Mechanic Shops, Clothing Stores and Barber Shops.",
            "**Social Landmarks:** Rockford Church, Cemeteries, and all vehicle Impound Lots and garages.",
          ],
        },
        "Players are strictly off-limits while **in a menu** (customizing a car, buying clothes, banking). Attacking a player locked in a UI screen is an **instant ban**. Waiting at the edge of a safe zone to ambush someone the moment they step out is **safe zone camping** and will result in Admin Jail. If you stand inside a safe zone to insult or provoke players outside, you give up your protection. Safe zones can't be used as a shield for toxic behavior.",
        {
          note: "Examples",
          rules: [
            "Committing a robbery inside a Hospital, Bank or Police Station.",
            "Attacking someone at a spawn location or a Mechanic Shop.",
            "Starting a fight inside a Clothing Store or Barber Shop.",
            "Starting an argument in a safe zone knowing the other person can't hit you.",
            "Selling illegal items inside a dealership or hospital.",
          ],
        },
      ],
    },
    {
      title: "Real World Trading / OOC Asset Transfers",
      content: [
        "Trading in-game items, money or properties for real-world money or OOC favors is strictly prohibited, including trading items for Discord Nitro or other OOC favors. You also can't transfer assets between your own characters.",
        "If you're planning to name-change or CK, you can't give away all your money and cars to your friends or your new character's associates. This is OOC asset transferring and results in a **full inventory wipe for both parties**. Asset dumping is tracked.",
        {
          note: "Examples",
          rules: [
            "Selling an in-game car to a friend for $20 in real life.",
            "Giving an OOC friend a \"deal\" on a house without an IC relationship.",
            "Transferring money from your criminal character to your civilian character.",
          ],
        },
      ],
    },
    {
      title: "Obscene Roleplay",
      content: [
        "Obscene roleplay (such as extreme gore or torture) requires **OOC consent** from everyone involved, given through local OOC chat, and must happen away from other players and areas they're likely to pass through. Any player can opt out at any time and void the scene. When anyone wants to stop, the scene ends immediately, no questions asked. **Failing to stop is an instant permanent ban.** You must also make sure offensive notes aren't left in public places where people could find them without OOC consent.",
        {
          note: "What counts as obscene roleplay",
          rules: [
            "Erotic or sexual roleplay.",
            "Torture-style roleplay.",
            "Roleplay scenes involving gore.",
          ],
        },
        {
          note: "Never roleplayed",
          warn: true,
          rules: [
            "Rape or nonconsensual touching. This is never allowed, even if both parties agree.",
            "Any obscene roleplay with characters or players who are not of age.",
            "Cannibalism, necrophilia, pedophilia or incest.",
          ],
        },
        {
          note: "Examples",
          rules: [
            "Roleplaying horrific, detailed injuries on a busy street.",
            "Forcing a player into a torture scene without OOC consent.",
            "Mentioning or engaging in any of the prohibited themes above.",
          ],
        },
      ],
    },
    {
      title: "Sexual Roleplay",
      content: [
        "Sexual roleplay (ERP) is only allowed for players and characters who are **18+**. Consent must be given OOC and can be withdrawn at any time, which leads to a **Fade to Black (F2B)**. Consent records are mandatory: all ERP must have logged consent before the scene begins. Public ERP, even \"hidden\" in a car, is strictly prohibited and results in a ban for indecency.",
        {
          note: "Examples",
          rules: [
            "Sexual dialogue over 911 lines or business hotlines.",
            "Failing to stop an ERP scene after the other player withdraws consent OOC.",
            "Any roleplay depicting non-consensual sexual acts.",
            "Sending unsolicited sexual /me commands to a player without prior OOC agreement.",
          ],
        },
      ],
    },
    {
      title: "Bug Abuse",
      content: [
        "Players must report any bugs or script errors they find. Intentionally using a bug to gain money, items or a mechanical advantage is an exploit and results in a **permanent ban**. Knowledge is guilt: if you know a script is broken and use it even once without reporting it, you are exploiting. This includes **animation canceling**, using keys to skip reload, eating or drinking animations to gain speed in a fight.",
        {
          note: "Examples",
          rules: [
            "Using a script error to duplicate (dupe) weapons or cash.",
            "Driving a dealership vehicle you haven't bought because its locks are bugged.",
            "Knowing about a money glitch and not reporting it to staff.",
          ],
        },
      ],
    },
    {
      title: "Valuing Life",
      content: [
        "Every player must act as if their character's life can't be replaced. You must comply with threats when outmatched (fear RP) and roleplay all injuries fully. If you die and respawn, you lose all memory of the events leading to your death and can't return to that location for **15 minutes**.",
        "Realistic fear applies even to \"hardened\" characters. If you're alone and confronted by two or more armed people, you must comply. Trying to draw a weapon in a 1v2 or 1v3 is failing to value your life.",
        {
          note: "Examples",
          rules: [
            "Refusing to put your hands up with a gun held to your head.",
            "Driving off a cliff and immediately getting out of the car to run.",
            "Going back to a shootout 5 minutes after respawning to get your gun back.",
            "Talking tough or insulting someone while you're at gunpoint.",
            "Choosing to die rather than hand over $500 (valuing pixels over your character's life).",
          ],
        },
      ],
    },
    {
      title: "Properties",
      content: [
        "Destroying property (demolishing houses or businesses) is a serious action that needs admin supervision and approval. Players may not abuse the furniture system for an advantage.",
        "Placing furniture so players are forced through a \"kill corridor\" or have to vault through a gap to reach you is playing to win. **Fort-building is prohibited.** You can't place furniture to create invisible barriers or one-way windows. Every entrance must be realistically reachable by law enforcement. Blocking a door with a wardrobe so the teleport entrance is camped is an exploit.",
        {
          note: "Examples",
          rules: [
            "Using furniture to block a doorway so other players can't get in.",
            "Making a \"secret room\" by glitching through a wall.",
            "Destroying another player's vehicle or home without a valid IC reason.",
            "Putting a safe inside a wall or under the floor where it can't be seen.",
            "Using a one-way window texture so you can see out but nobody can see in.",
          ],
        },
      ],
    },
    {
      title: "Multiple Characters in One Gang / Group",
      content: [
        "Having multiple characters (from the same player) in the same gang or group is not allowed. In general, avoid creating multiple characters involved in the same story who could use the same information to push their goals.",
        "If your character is CK'd in a faction and you still want to be part of that faction, your new character must start as a **Resident and/or Member** and work their way back up to Leader. This creates more roleplay, character development and backdooring opportunities for people who want that leadership role. Failing to do this will result in a punishment, which could be a faction strike or a ban. Your new character also **cannot be related** to your previous character. (This only applies in character.)",
      ],
    },
    {
      title: "Illegal Activities",
      content: [
        {
          rules: [
            "Criminal activities are limited to **4 players max** at a time.",
            "Dice games (\"shooting dice\") have limits: a maximum bet of **$20,000 per roll**, and cash only.",
            "Civilians with non-legal firearms may not attack others at will. If you have roleplay built up with someone (in a faction or not), you may use a non-registered firearm to attack them, and you must **pinpoint** the exact person you intend to attack. Civilians are put on an **8-hour cooldown** after attacking someone. The gun used cannot be registered or licensed to you, since those are for defensive use only (a stolen legal firearm can be used). You must also follow every robbery rule and respect the robbery cooldown. No faction members can be involved in an attack committed by civilians.",
            "Civilians may not be involved in an official faction attack. Read the Faction Rules of Engagement if you don't know what a faction attack is.",
            "Choosing shooters or grinders over roleplayers is not acceptable.",
            "Firing a weapon anywhere in the server automatically puts you on a universal **Player Cooldown**: you must wait **12 hours** before taking part in another shootout, unless you are on defense.",
          ],
        },
      ],
    },
    {
      title: "Corruption (IC)",
      content: [
        {
          rules: [
            "Giving guns from the Police or Fire Department to others in the server is corruption and results in a **ban, no warnings**.",
            "Taking a large amount of money, weapons or items from someone and not reporting it to staff.",
            "As a member of the Police or Fire Department, setting another player up to be killed is prohibited and will have consequences.",
            "You may only work **one government career** (Medical Services or Police Department). Police may not also work for EMS, and EMS may not also work for the Police. This keeps numbers, activity and queue priority balanced in each department.",
            "Members of a legal faction (Fire Department / Police Department / Department of Justice) may not be in an illegal faction at the same time.",
            "Applying for and getting a legal firearm license to distribute weapons and/or ammunition.",
          ],
        },
      ],
    },
    {
      title: "Refunds",
      content: [
        "There is a strict **no refund policy** on any donation made to the server. Donations keep the server running and in good condition for the community. This includes whitelist applications, instant whitelist and any in-game assets granted (if the server includes and/or allows them).",
      ],
    },
    {
      title: "Enforcement",
      content: [
        {
          note: "Punishments",
          warn: true,
          rules: [
            "Breaking these rules may result in a **Warning**, **Temporary Suspension** or **Permanent Ban**, depending on how serious it is and your history.",
            "Administrators reserve the right to edit or delete any content at their discretion.",
          ],
        },
      ],
    },
  ],
};
