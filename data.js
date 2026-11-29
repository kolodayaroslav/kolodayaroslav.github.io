// =====================================================================
//  ДАНІ САЙТУ. Щоб додати нове досягнення — скопіюй рядок і зміни значення.
//  Дати у форматі "РРРР-ММ-ДД".
// =====================================================================

const PROFILE = {
  name: "Ярослав Колода",
  nickname: "KolodaYaroslav",
  roles: ["Penetration Tester in progress", "CTF player", "Network & Security enthusiast", "HTB grinder"],
  about: "Вивчаю кібербезпеку та мережі: ламаю машини на Hack The Box, проходжу модулі HTB Academy та курси Cisco Networking Academy.",
  htbId: "4255063",
  links: {
    "Hack The Box": "https://profile.hackthebox.com/profile/01a20e98-6361-73f8-9a27-4092fa72bee5",
    "HTB Academy": "https://academy.hackthebox.com/",
    "GitHub": "https://github.com/kolodayaroslav",
    // "LinkedIn": "https://linkedin.com/in/...",
  }
};

const HTB = "https://labs.hackthebox.com/achievement";

// ---------- HTB Labs: машини ----------
// [назва, id машини, дата, XP]
const MACHINES = [
  ["Stream",       990,  "2026-11-29", 845],
  ["DanglingTree", 936,  "2026-11-29", 845],
  ["Touch",        987,  "2026-11-28", 585],
  ["Bedside",      927,  "2026-11-27", 845],
  ["Unclaimed",    1012, "2026-11-27", 845],
  ["Enigma",       915,  "2026-11-26", 585],
  ["Paperwork",    921,  "2026-11-26", 585],
  ["Connected",    906,  "2026-11-25", 585],
  ["Management",   981,  "2026-11-25", 585],
  ["Cohort",       933,  "2026-11-25", 585],
];

// ---------- HTB Labs: челенджі ----------
// [назва, id челенджу, дата, XP]
const CHALLENGES = [
  ["ShinyHunter",     701,  "2026-11-27", 260],
  ["Secure Server",   769,  "2026-11-27", 260],
  ["r0bob1rd",        837,  "2026-11-27", 260],
  ["Broken Shell",    883,  "2026-11-27", 260],
  ["Not Posixtive",   952,  "2026-11-27", 260],
  ["SokobanHTB",      1036, "2026-11-27", 260],
  ["Forklifts R Us",  1293, "2026-11-27", 260],
  ["Last Call",       1851, "2026-11-27", 260],
  ["CubeMadness1",    302,  "2026-11-27", 130],
  ["Lucky Dice",      1180, "2026-11-27", 130],
];

// ---------- HTB Academy: модулі + бейджі ----------
const ACADEMY = [
  {
    module: "Setting Up", date: "2026-11-28",
    moduleLink: "https://academy.hackthebox.com/achievement/3027018/87",
    logo: "https://cdn.services-k8s.prod.aws.htb.systems/content/modules/logo/9e65e8b3-4d4f-48e3-92b7-0f6960b05f44.png",
    badge: "Start building your arsenal",
    badgeImg: "https://static.hackthebox.com/academy/badges/start-building-your-arsenal.png",
    badgeLink: "https://academy.hackthebox.com/achievement/badge/efa42fa5-eb30-11f1-8591-0affe7dfeb45"
  },
  {
    module: "Linux Fundamentals", date: "2026-11-28",
    moduleLink: "https://academy.hackthebox.com/achievement/3027018/18",
    logo: "https://cdn.services-k8s.prod.aws.htb.systems/content/modules/logo/9e65e8b2-0cdb-4d14-8327-32b04a235731.png",
    badge: "Our favorite seabird",
    badgeImg: "https://static.hackthebox.com/academy/badges/our-favorite-seabird.png",
    badgeLink: "https://academy.hackthebox.com/achievement/badge/01581353-eb4a-11f1-8591-0affe7dfeb45"
  },
  {
    module: "Windows Fundamentals", date: "2026-11-28",
    moduleLink: "https://academy.hackthebox.com/achievement/3027018/49",
    logo: "https://cdn.services-k8s.prod.aws.htb.systems/content/modules/logo/9e65e8b2-8a54-4ce5-ba30-40a8d77966dd.png",
    badge: "Crawl, walk, run",
    badgeImg: "https://static.hackthebox.com/academy/badges/crawl-walk-run.png",
    badgeLink: "https://academy.hackthebox.com/achievement/badge/2e8291c5-eb4e-11f1-8591-0affe7dfeb45"
  },
  {
    module: "MacOS Fundamentals", date: "2026-11-28",
    moduleLink: "https://academy.hackthebox.com/achievement/3027018/157",
    logo: "https://cdn.services-k8s.prod.aws.htb.systems/content/modules/logo/9e65e8b5-40a5-4fa4-a6ba-3657ddbdb6f3.png",
    badge: "An apple a day...",
    badgeImg: "https://static.hackthebox.com/academy/badges/an-apple-a-day.png",
    badgeLink: "https://academy.hackthebox.com/achievement/badge/75e57286-eb4f-11f1-8591-0affe7dfeb45"
  },
  {
    module: "Introduction to Networking", date: "2026-11-28",
    moduleLink: "https://academy.hackthebox.com/achievement/3027018/34",
    logo: "https://cdn.services-k8s.prod.aws.htb.systems/content/modules/logo/9e65e8b2-57e7-4393-8bac-c0a5ef21369e.png",
    badge: "Everything is connected",
    badgeImg: "https://static.hackthebox.com/academy/badges/everything-is-connected.png",
    badgeLink: "https://academy.hackthebox.com/achievement/badge/2e93391d-eb50-11f1-8591-0affe7dfeb45"
  },
  {
    module: "Intro to Network Traffic Analysis", date: "2026-11-28",
    moduleLink: "https://academy.hackthebox.com/achievement/3027018/81",
    logo: "https://cdn.services-k8s.prod.aws.htb.systems/content/modules/logo/9e65e8b3-2ed6-424f-886c-a033dd6ab114.png",
    badge: "Lurk in the packets",
    badgeImg: "https://static.hackthebox.com/academy/badges/lurk-in-the-packets.png",
    badgeLink: "https://academy.hackthebox.com/achievement/badge/203597aa-eb55-11f1-8591-0affe7dfeb45"
  },
];

// ---------- Cisco Networking Academy ----------
// Картинки cisco-XX.jpg лежать поруч з index.html. track — напрямок, у якому показується сертифікат.
const CISCO_TRACKS = {
  sec: { name: "Кібербезпека",       desc: "Захист, загрози та етичний хакінг" },
  net: { name: "Мережі",             desc: "Від основ до налаштування та траблшутингу" },
  iot: { name: "Інтернет речей",     desc: "IoT та цифрова трансформація" },
  it:  { name: "IT-основи",          desc: "Залізо та операційні системи" },
};

const CISCO = [
  { title: "Ethical Hacker",                                  track: "sec", date: "2026-09-29", img: "cisco-12.jpg" },
  { title: "Introduction to Cybersecurity",                   track: "sec", date: "2026-03-29", img: "cisco-11.jpg" },
  { title: "Network Defense",                                 track: "sec", date: "2026-10-29", img: "cisco-13.jpg" },
  { title: "Cyber Threat Management",                         track: "sec", date: "2026-10-29", img: "cisco-14.jpg" },
  { title: "Endpoint Security",                               track: "sec", date: "2026-10-29", img: "cisco-15.jpg" },
  { title: "Networking Basics",                               track: "net", date: "2026-10-26", img: "cisco-03.jpg" },
  { title: "Networking Devices and Initial Configuration",    track: "net", date: "2026-10-21", img: "cisco-04.jpg" },
  { title: "Network Addressing and Basic Troubleshooting",    track: "net", date: "2026-10-28", img: "cisco-05.jpg" },
  { title: "Network Support and Security",                    track: "net", date: "2026-10-28", img: "cisco-06.jpg" },
  { title: "Getting Started with Cisco Packet Tracer",        track: "net", date: "2026-09-30", img: "cisco-07.jpg" },
  { title: "Exploring Networking with Cisco Packet Tracer",   track: "net", date: "2026-10-28", img: "cisco-08.jpg" },
  { title: "Introduction to IoT and Digital Transformation",  track: "iot", date: "2026-10-29", img: "cisco-09.jpg" },
  { title: "Exploring IoT with Cisco Packet Tracer",          track: "iot", date: "2026-10-29", img: "cisco-10.jpg" },
  { title: "Computer Hardware Basics",                        track: "it",  date: "2026-10-25", img: "cisco-01.jpg" },
  { title: "Operating Systems Basics",                        track: "it",  date: "2026-10-26", img: "cisco-02.jpg" },
];
