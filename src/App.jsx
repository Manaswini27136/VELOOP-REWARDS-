import {
  createContext, useCallback, useContext, useEffect, useMemo, useState
} from 'react'
import {
  BrowserRouter, Link, Route, Routes, useLocation, useNavigate,
  useParams, useSearchParams
} from 'react-router-dom'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bell, Calendar, Check, ChevronDown,
  ChevronLeft, ChevronRight, Clock3, Crown, Gift, Hourglass, LogIn,
  Mail, Menu, Package, RotateCcw, ShieldCheck, Share2, SlidersHorizontal,
  Sparkles, Ticket, Trophy, Truck, UserPlus, Users, Wallet, X, Zap, Star,
  LockKeyhole, Play, AlertTriangle, Ban, ClipboardCheck, Coins, Eye,
  FileText, Headphones, Info, Scale
} from 'lucide-react'
import './App.css'
import './Lifecycle.css'
import './Features.css'

// ==========================================
// GIVEAWAY DATA (original cards - unchanged)
// ==========================================

const giveaways = [
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    category: 'TECHNOLOGY',
    description: 'A powerful everyday upgrade. Make this flagship yours.',
    fee: 250,
    currency: 'VEs',
    winners: 1,
    participants: 2300,
    capacity: 3000,
    startDate: '2026-12-01T10:00:00+05:30',
    endDate: '2026-12-05T23:59:59+05:30',
    value: '₹79,900',
    image: 'https://images.openai.com/static-rsc-4/xa-bEEn5bKWsDtZbVCKmM1up3Nim-06_eqo251XClscldGociyabJLls6PMJv-eA0TKdRMKafjCEqIj1OrDFUm1hHaBmU4Ae5NrtK_TPJNJ3keHt35mE-6Eymng2XTUuyGf8AzljnVuTFrMyJ7pxsHmE6CBhfqSg3TGvwx4hr9W4T2pRhsCnXdkC6xQYr7AG?purpose=fullsize',
    tag: 'FEATURED REWARD',
    prizeRank: '1ST PRIZE',
    accent: 'violet'
  },
  {
    id: 'apple-watch',
    name: 'Apple Watch',
    category: 'WEARABLES',
    description: 'A smarter way to stay connected, active and in control.',
    fee: 200,
    currency: 'VEs',
    winners: 3,
    participants: 1500,
    capacity: 2200,
    startDate: '2026-12-01T10:00:00+05:30',
    endDate: '2026-12-08T23:59:59+05:30',
    value: '₹44,900',
    image: 'https://images.openai.com/static-rsc-4/RtDB5AlEXrl4QVxvoyYODpDuMtQFwIq8DkgcM3JZDQWcqGjvZD8sRPQkwLmgKOXsqEGDBYoHw8IEpayBuBONhwUGWUB5gOgp6bpX5dyxNJFVSmWciGAp3ABOqsYngC_XWdvn6xvW1NatOylWwhHbFKdwuo3J2VMH4CSNjrEiMD8?purpose=inline',
    tag: '3 WINNERS',
    prizeRank: '2ND PRIZE',
    accent: 'blue'
  },
  {
    id: 'airpods',
    name: 'AirPods',
    category: 'AUDIO',
    description: 'Bring every playlist and conversation to life.',
    fee: 500,
    currency: 'SVEs',
    winners: 5,
    participants: 1800,
    capacity: 2600,
    startDate: '2026-12-01T10:00:00+05:30',
    endDate: '2026-12-10T23:59:59+05:30',
    value: '₹24,900',
    image: 'https://images.openai.com/static-rsc-4/6s2gscdKoUZhrykuEdvfLbP46SdLaDl9WhSygYHMzNOHbfDDd2eFgyFNMeX2E7jIWuTsggFtYv1sk__3ActCRylDtYHojfpSo44pnrR0tBf-v_Ki-i53H-j71OQUCmGDWR8MvXCeHT4p9dcfgYZfHttnaLpYg7OClehiQGLEYcpGkEywTv5kAdrJWqdpzbYO?purpose=fullsize',
    tag: 'AUDIO FAVOURITE',
    prizeRank: '3RD PRIZE',
    accent: 'cyan'
  },
  {
    id: 'amazon-2000',
    name: '₹2,000 Amazon Voucher',
    category: 'GIFT CARDS',
    description: 'A little something for whatever is on your wishlist.',
    fee: 500,
    currency: 'VEs',
    winners: 10,
    participants: 2500,
    capacity: 3500,
    startDate: '2026-12-01T10:00:00+05:30',
    endDate: '2026-12-12T23:59:59+05:30',
    value: '₹2,000',
    image: 'https://images.openai.com/static-rsc-4/sFDoH75UH1BQz4g4inZmocxCgif6kP9gdCd0ENAe7c-Lj9WcGI_qNvj5hIOSfQKXOfssbh7KCCz1FlBxJ3iMaPrh0YzjC-oO3lDCyCA0o1npjiewvBPXFqZGL8DIv1tKpny2zvgktoZhKdkGCA5Uy24CeDoU2mhPDzAuGqAS8sDuc1bXs8AwXdDQjIJP07Sa?purpose=fullsize',
    tag: '10 WINNERS',
    prizeRank: '4TH PRIZE',
    accent: 'orange'
  },
  {
    id: 'amazon-500',
    name: '₹500 Amazon Voucher',
    category: 'GIFT CARDS',
    description: 'Your next little treat could be on us.',
    fee: 300,
    currency: 'VEs',
    winners: 10,
    participants: 1200,
    capacity: 2000,
    startDate: '2026-12-01T10:00:00+05:30',
    endDate: '2026-12-15T23:59:59+05:30',
    value: '₹500',
    image: 'https://images.openai.com/static-rsc-4/7QlsJLZIzOCBZEsIlAGNQjLmB1y_JNt4Ax6jhlfOtLmdUsrX0xNt1_yTvumyg-ZsKnBKiCp28xLW_ZLr744taO3x0kdfLyBOJ37ip8_0a-E-tMYdsr6yJYLH_l9M30GzeoFx0zfFxJAPP-LvX13OxnUfnVPqDLYWR3cdoC0VP28?purpose=inline',
    tag: 'EASY ENTRY',
    prizeRank: '5TH PRIZE',
    accent: 'gold'
  },
  {
    id: 'voucher-20',
    name: '₹20 Voucher',
    category: 'INSTANT REWARDS',
    description: 'Small rewards. Big reasons to keep coming back.',
    fee: 2000,
    currency: 'Tokens',
    winners: 20,
    participants: 900,
    capacity: 1500,
    startDate: '2026-12-10T10:00:00+05:30',
    endDate: '2026-12-18T23:59:59+05:30',
    value: '₹20',
    image: 'https://tse3.mm.bing.net/th/id/OIP.QtuvDh0Z7594JED7XV1ziQHaDU?r=0&pid=Api&h=220&P=0',
    tag: 'COMING SOON',
    prizeRank: '6TH PRIZE',
    accent: 'green'
  }
]

// Reuse the exact same image links for the campaign prizes
const IMG = {
  iphone: giveaways[0].image,
  watch: giveaways[1].image,
  airpods: giveaways[2].image,
  gift: giveaways[3].image
}

const money = n => Number(n).toLocaleString('en-IN')

// ==========================================
// CONSTANTS & HELPERS
// ==========================================

const MIN = 60000
const HOUR = 3600000
const DAY = 86400000
const T0 = Date.now()
const iso = ms => new Date(ms).toISOString()

const PRIZE_TYPES = { PHYSICAL: 'PHYSICAL', GIFT_CARD: 'GIFT_CARD', DIGITAL: 'DIGITAL' }
const CLAIM_TYPES = { ADDRESS: 'ADDRESS', EMAIL: 'EMAIL' }

const PRIZE_TYPE_LABEL = {
  PHYSICAL: 'Physical prize',
  GIFT_CARD: 'Gift card',
  DIGITAL: 'Digital reward'
}

const CLAIM_WINDOW_DAYS = 7

// Reusable prize-type logic (no per-prize if/else scattered in components)
const PHYSICAL_META = {
  type: PRIZE_TYPES.PHYSICAL,
  claimType: CLAIM_TYPES.ADDRESS,
  claimInfo: 'Submit your full name, phone number and delivery address after winning.'
}

const CATEGORY_META = {
  TECHNOLOGY: PHYSICAL_META,
  WEARABLES: PHYSICAL_META,
  AUDIO: PHYSICAL_META,
  'GIFT CARDS': {
    type: PRIZE_TYPES.GIFT_CARD,
    claimType: CLAIM_TYPES.EMAIL,
    claimInfo: 'Submit an email address to receive your gift card after winning.'
  },
  'INSTANT REWARDS': {
    type: PRIZE_TYPES.DIGITAL,
    claimType: CLAIM_TYPES.EMAIL,
    claimInfo: 'Submit an email address to receive your reward after winning.'
  }
}

const getPrizeMeta = item => CATEGORY_META[item.category] || PHYSICAL_META

// Winner privacy: VE10025 -> VE****25
const maskId = id => (id ? `${id.slice(0, 2)}****${id.slice(-2)}` : '')

const fmtDate = ms =>
  new Date(ms).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric'
  })

const fmtDateTime = v =>
  new Date(v).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  })

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Chandigarh', 'Puducherry'
]

// ==========================================
// ENTRY SYSTEM CONFIG (dummy tasks)
// ==========================================

const BASE_ENTRIES = 4

const ENTRY_TASKS = [
  { id: 'checkin', label: 'Daily check-in', points: 2, icon: Calendar },
  { id: 'follow', label: 'Follow VELOOP on social', points: 5, icon: Users },
  { id: 'share', label: 'Share this giveaway', points: 3, icon: Share2 },
  { id: 'refer', label: 'Refer a friend', points: 10, icon: UserPlus }
]

const MAX_ENTRIES =
  BASE_ENTRIES + ENTRY_TASKS.reduce((sum, t) => sum + t.points, 0)

const entriesFor = (bucket, giveawayId, joined) => {
  if (!joined) return 0
  const done = bucket.tasks[giveawayId] || []
  return BASE_ENTRIES + ENTRY_TASKS
    .filter(t => done.includes(t.id))
    .reduce((sum, t) => sum + t.points, 0)
}

// ==========================================
// WALLET (mock balances, per demo account)
// ==========================================

const DEMO_BALANCES = {
  VE10025: { VEs: 850, SVEs: 1200, Tokens: 5000 },
  VE10031: { VEs: 350, SVEs: 300, Tokens: 1500 },
  VE10099: { VEs: 120, SVEs: 0, Tokens: 400 }
}

const DEFAULT_BALANCE = { VEs: 500, SVEs: 500, Tokens: 2500 }

// Demo "earn more" top-up amounts per currency
const EARN_BONUS = { VEs: 200, SVEs: 300, Tokens: 1000 }

const EARN_WAYS = [
  'Complete daily check-ins',
  'Refer friends to VELOOP',
  'Finish eligible partner tasks'
]

function getBalance(user, bucket, currency) {
  if (!user) return 0
  const base = (DEMO_BALANCES[user.id] || DEFAULT_BALANCE)[currency] ?? 0
  const bonus = bucket.bonus?.[currency] || 0
  const spent = bucket.spent?.[currency] || 0
  return Math.max(0, base + bonus - spent)
}

// ==========================================
// RULES / TERMS / FAQ CONTENT (placeholder wording)
// ==========================================

const GIVEAWAY_STEPS = [
  { title: 'Review the giveaway', text: 'See the prize, number of winners and duration.', icon: Eye },
  { title: 'Check your eligibility', text: 'Make sure your account meets the rules.', icon: ShieldCheck },
  { title: 'Pay the required entry amount', text: 'The exact amount and currency are shown upfront.', icon: Coins },
  { title: 'Your participation is recorded', text: 'You get an instant confirmation.', icon: ClipboardCheck },
  { title: 'Wait until the giveaway ends', text: 'Track the live countdown and earn extra entries.', icon: Hourglass },
  { title: 'Winner is selected', text: 'Winners are picked after the giveaway closes.', icon: Trophy },
  { title: 'Winner claims the prize', text: 'Submit your details within the claim window.', icon: Gift }
]

const GENERAL_RULES = [
  { title: 'Eligibility', text: 'Registered VELOOP Rewards users with a valid account can participate.', icon: Users },
  { title: 'Participation requirements', text: 'Login, sufficient balance in the required currency and acceptance of the terms.', icon: ClipboardCheck },
  { title: 'Entry rules', text: 'One participation per user per giveaway. Extra entries can be earned through eligible tasks.', icon: Ticket },
  { title: 'Winner selection', text: 'Winners are selected after the giveaway ends and announced in the Winners tab.', icon: Trophy },
  { title: 'Prize claim period', text: `Winners have ${CLAIM_WINDOW_DAYS} days to submit the details required to claim a prize.`, icon: Clock3 },
  { title: 'Disqualification', text: 'Suspicious, fraudulent or rule-breaking activity may lead to disqualification.', icon: Ban },
  { title: 'Fraud / abuse policy', text: 'Multiple accounts, automation or manipulation of entries is not permitted.', icon: ShieldCheck }
]

const TRUST_POINTS = [
  { title: 'Transparent', text: 'Giveaway rules are clearly displayed.', icon: Eye },
  { title: 'Secure', text: 'User information is handled responsibly.', icon: LockKeyhole },
  { title: 'Fair participation', text: 'Participation rules are clearly explained.', icon: Scale },
  { title: 'Reward transparency', text: 'Prize information is clearly displayed.', icon: Gift }
]

const FAQ_ITEMS = [
  {
    q: 'How do I enter a giveaway?',
    a: 'Choose an active reward, review its entry fee and details, then select the entry button. This demo stores your participation locally in this browser.'
  },
  {
    q: 'Can I enter more than one giveaway?',
    a: 'Yes. You can participate in different giveaways. In this demo, each reward can be entered once per browser.'
  },
  {
    q: 'How are winners announced?',
    a: 'Winners are published in the Winners tab only after a giveaway ends. Winner IDs are masked (for example VE****42) to protect privacy.'
  },
  {
    q: 'How are winners selected?',
    a: 'After a giveaway closes, winners are selected according to the platform rules. The exact selection method is placeholder wording in this demo and will be confirmed by VELOOP.'
  },
  {
    q: 'What happens if I win?',
    a: 'If your ID matches the winner list you will see a Congratulations section with a Claim Your Prize button. You have 7 days to submit only the details needed for delivery.'
  },
  {
    q: 'How do I claim my prize?',
    a: 'Open the Winners page and select Claim Your Prize. Physical prizes need your name, phone and delivery address. Gift cards need an email address.'
  },
  {
    q: 'What happens after a giveaway ends?',
    a: 'Entries close, winners are selected and announced, and the winners move to Previous Winners once the next giveaway starts.'
  },
  {
    q: 'Are the rewards and balances real?',
    a: 'This is a frontend demonstration using sample giveaway data and simulated balances. No real payment, wallet deduction or prize delivery takes place.'
  }
]

// Per-giveaway terms built from structured data (no hardcoded prize checks)
function buildTerms(item) {
  const meta = getPrizeMeta(item)

  return [
    { title: 'Eligibility', text: 'Registered VELOOP Rewards users with a valid account can participate.' },
    { title: 'Entry requirement', text: `${money(item.fee)} ${item.currency} is required to join this giveaway.` },
    { title: 'Participation', text: 'Login, review the details, confirm the entry fee and your participation is recorded.' },
    { title: 'Giveaway duration', text: `${fmtDateTime(item.startDate)} to ${fmtDateTime(item.endDate)}.` },
    { title: 'Winner selection', text: `${item.winners} ${item.winners === 1 ? 'winner is' : 'winners are'} selected after the giveaway ends (demo wording).` },
    { title: 'Winner announcement', text: 'Winners are published in the Winners tab after the giveaway ends.' },
    { title: 'Prize claim', text: meta.claimInfo },
    { title: 'Claim deadline', text: `Winners have ${CLAIM_WINDOW_DAYS} days after the announcement to submit their details.` },
    { title: 'Disqualification', text: 'Suspicious, fraudulent, abusive or rule-breaking activity may result in disqualification according to platform rules.' },
    { title: 'Refund / entry policy', text: 'PLACEHOLDER: the final refund and entry policy is yet to be confirmed by VELOOP.', placeholder: true }
  ]
}

// ==========================================
// MOCK API DATA (shaped like real API responses)
// ==========================================

const MOCK_PRIZES = [
  {
    id: 'PRIZE-001',
    name: 'iPhone 16',
    position: 1,
    positionLabel: '1ST PRIZE',
    image: IMG.iphone,
    description: 'A powerful everyday upgrade. Make this flagship yours.',
    winnerCount: 1,
    type: PRIZE_TYPES.PHYSICAL,
    claimType: CLAIM_TYPES.ADDRESS,
    category: 'TECHNOLOGY',
    value: '₹79,900'
  },
  {
    id: 'PRIZE-002',
    name: 'Apple Watch',
    position: 2,
    positionLabel: '2ND PRIZE',
    image: IMG.watch,
    description: 'A smarter way to stay connected, active and in control.',
    winnerCount: 3,
    type: PRIZE_TYPES.PHYSICAL,
    claimType: CLAIM_TYPES.ADDRESS,
    category: 'WEARABLES',
    value: '₹44,900'
  },
  {
    id: 'PRIZE-003',
    name: 'AirPods',
    position: 3,
    positionLabel: '3RD PRIZE',
    image: IMG.airpods,
    description: 'Bring every playlist and conversation to life.',
    winnerCount: 5,
    type: PRIZE_TYPES.PHYSICAL,
    claimType: CLAIM_TYPES.ADDRESS,
    category: 'AUDIO',
    value: '₹24,900'
  },
  {
    id: 'PRIZE-004',
    name: '₹2,000 Amazon Gift Card',
    position: 4,
    positionLabel: '4TH PRIZE',
    image: IMG.gift,
    description: 'A little something for whatever is on your wishlist.',
    winnerCount: 10,
    type: PRIZE_TYPES.GIFT_CARD,
    claimType: CLAIM_TYPES.EMAIL,
    category: 'GIFT CARDS',
    value: '₹2,000'
  }
]

const WINNER_IDS = {
  'PRIZE-001': ['VE10088'],
  'PRIZE-002': ['VE10025', 'VE10412', 'VE10733'],
  'PRIZE-003': ['VE10264', 'VE10519', 'VE10861', 'VE10347', 'VE10972'],
  'PRIZE-004': [
    'VE10031', 'VE10150', 'VE10208', 'VE10375', 'VE10446',
    'VE10590', 'VE10628', 'VE10794', 'VE10815', 'VE10903'
  ]
}

// Real API would return masked ids; userId is kept here only to demo matching.
const MOCK_WINNERS = MOCK_PRIZES.flatMap(p =>
  (WINNER_IDS[p.id] || []).map(userId => ({ userId, prizeId: p.id }))
)

const CURRENT_END = T0 + 9 * DAY

const MOCK_CURRENT = {
  id: 'GW-2026-12',
  title: 'December Rewards Giveaway',
  status: 'active',
  startDate: iso(T0 - 5 * DAY),
  endDate: iso(CURRENT_END),
  winnersAnnouncedAt: iso(CURRENT_END + 15000),
  claimWindowDays: CLAIM_WINDOW_DAYS,
  claimDeadline: iso(T0 + 7 * DAY),
  participants: 8500,
  prizes: MOCK_PRIZES,
  nextGiveaway: {
    id: 'GW-2027-01',
    title: 'New Year Rewards Giveaway',
    startDate: iso(T0 + 3 * DAY),
    endDate: iso(T0 + 17 * DAY)
  }
}

const MOCK_NEXT = {
  id: 'GW-2027-01',
  title: 'New Year Rewards Giveaway',
  status: 'active',
  startDate: iso(T0 - HOUR),
  endDate: iso(T0 + 14 * DAY),
  winnersAnnouncedAt: iso(T0 + 14 * DAY + 15000),
  claimWindowDays: CLAIM_WINDOW_DAYS,
  claimDeadline: iso(T0 + 21 * DAY),
  participants: 312,
  prizes: MOCK_PRIZES,
  nextGiveaway: null
}

const row = ([maskedId, prize, category, date, status]) => ({
  maskedId, prize, category, date, status
})

const PREVIOUS_GIVEAWAYS = [
  {
    id: 'GW-2026-11',
    title: 'November Reward Rush',
    endedOn: '28 Nov 2026',
    winners: [
      ['VE****14', 'iPhone 15', 'TECHNOLOGY', '28 Nov 2026', 'Prize delivered'],
      ['VE****63', 'Apple Watch SE', 'WEARABLES', '28 Nov 2026', 'Prize delivered'],
      ['VE****09', 'AirPods Pro', 'AUDIO', '28 Nov 2026', 'Processing'],
      ['VE****51', '₹2,000 Amazon Gift Card', 'GIFT CARDS', '28 Nov 2026', 'Prize delivered']
    ].map(row)
  },
  {
    id: 'GW-2026-10',
    title: 'Festive Rewards',
    endedOn: '30 Oct 2026',
    winners: [
      ['VE****37', 'iPhone 15 Pro', 'TECHNOLOGY', '30 Oct 2026', 'Prize delivered'],
      ['VE****88', 'Apple Watch Series 9', 'WEARABLES', '30 Oct 2026', 'Prize delivered'],
      ['VE****20', 'AirPods', 'AUDIO', '30 Oct 2026', 'Prize delivered'],
      ['VE****76', '₹500 Amazon Voucher', 'GIFT CARDS', '30 Oct 2026', 'Prize delivered']
    ].map(row)
  },
  {
    id: 'GW-2026-08B',
    title: 'Summer Rewards',
    endedOn: '06 Aug 2026',
    winners: [
      ['VE****42', 'Apple Watch Series 9', 'WEARABLES', '06 Aug 2026', 'Prize delivered'],
      ['VE****18', '₹2,000 Amazon Gift Card', 'GIFT CARDS', '06 Aug 2026', 'Prize delivered']
    ].map(row)
  },
  {
    id: 'GW-2026-08A',
    title: 'August Reward Rush',
    endedOn: '05 Aug 2026',
    winners: [
      ['VE****82', 'iPhone 15 Pro', 'TECHNOLOGY', '05 Aug 2026', 'Prize delivered'],
      ['VE****45', 'AirPods Pro', 'AUDIO', '05 Aug 2026', 'Prize delivered']
    ].map(row)
  }
]

// Winner carousel on the home page (masked – no personal information)
const winners = PREVIOUS_GIVEAWAYS[0].winners.slice(0, 3).map(w => ({
  name: w.maskedId,
  prize: w.prize,
  date: w.date,
  initials: 'VE',
  giveaway: PREVIOUS_GIVEAWAYS[0].title
}))

// ==========================================
// LOCAL "SERVER" STORE (per demo user)
// ==========================================

const STORE_KEY = 'veloop_demo_v2'
const SESSION_KEY = 'veloop_demo_session'

const emptyBucket = () => ({
  joined: [], tasks: {}, notify: [], claims: {}, bonus: {}, spent: {}
})

function readStore() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}')
    return s && typeof s === 'object' ? s : {}
  } catch {
    return {}
  }
}

function writeStore(s) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(s))
  } catch { /* ignore */ }
}

function readBucket(uid) {
  const b = readStore().users?.[uid || 'guest']
  return { ...emptyBucket(), ...(b || {}) }
}

function mutateBucket(uid, fn) {
  const s = readStore()
  const users = s.users || {}
  const key = uid || 'guest'
  const next = fn({ ...emptyBucket(), ...(users[key] || {}) })
  writeStore({ ...s, users: { ...users, [key]: next } })
  return next
}

function getSavedUser() {
  try {
    const s = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
    return s && s.id ? s : null
  } catch {
    return null
  }
}

const saveSession = u => {
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(u)) } catch { /* ignore */ }
}

const DEMO_ACCOUNTS = [
  { id: 'VE10025', name: 'Priya', label: 'VE10025 · Apple Watch winner' },
  { id: 'VE10031', name: 'Rahul', label: 'VE10031 · Gift card winner' },
  { id: 'VE10099', name: 'Guest', label: 'VE10099 · Did not win' }
]

// ==========================================
// API LAYER  (swap these for real fetch() calls later)
// ==========================================

const latency = (value, ms = 220) =>
  new Promise(resolve => setTimeout(() => resolve(value), ms))

const api = {
  // GET /giveaways/current
  getCurrent: ({ cycle = 'CURRENT' } = {}) =>
    latency(cycle === 'NEXT' ? MOCK_NEXT : MOCK_CURRENT),

  // GET /giveaways/:id
  getGiveaway: id =>
    latency(
      giveaways.find(g => g.id === id) ||
      [MOCK_CURRENT, MOCK_NEXT].find(g => g.id === id) ||
      null
    ),

  // GET /giveaways/:id/winners  (server must only publish after the giveaway ends)
  getWinners: id =>
    latency(
      id === MOCK_CURRENT.id
        ? { published: true, winners: MOCK_WINNERS }
        : { published: false, winners: [] }
    ),

  // GET /giveaways/previous
  getPrevious: ({ includeCurrent = false } = {}) => {
    const list = [...PREVIOUS_GIVEAWAYS]

    if (includeCurrent) {
      const date = fmtDate(T0)
      list.unshift({
        id: MOCK_CURRENT.id,
        title: MOCK_CURRENT.title,
        endedOn: date,
        winners: MOCK_WINNERS.map((w, i) => {
          const prize = MOCK_PRIZES.find(p => p.id === w.prizeId)
          return row([
            maskId(w.userId),
            prize.name,
            prize.category,
            date,
            i % 3 === 0 ? 'Processing' : 'Claim pending'
          ])
        })
      })
    }

    return latency(list)
  },

  // GET /giveaways/my-status
  getMyStatus: userId => latency(readBucket(userId), 120),

  // POST /giveaways/:id/join   (cost = { currency, fee } is deducted once)
  join: (id, userId, cost) =>
    latency(
      mutateBucket(userId, b => {
        const already = b.joined.includes(id)

        return {
          ...b,
          joined: [...new Set([...b.joined, id])],
          spent: cost && !already
            ? {
                ...b.spent,
                [cost.currency]: (b.spent?.[cost.currency] || 0) + cost.fee
              }
            : b.spent
        }
      }),
      160
    ),

  // POST /wallet/earn  (demo top-up so users can recover from "insufficient")
  addBonus: (userId, currency, amount) =>
    latency(
      mutateBucket(userId, b => ({
        ...b,
        bonus: { ...b.bonus, [currency]: (b.bonus?.[currency] || 0) + amount }
      })),
      140
    ),

  // POST /giveaways/:id/tasks/:taskId  (dummy entry earning)
  completeTask: (id, userId, taskId) =>
    latency(
      mutateBucket(userId, b => ({
        ...b,
        tasks: {
          ...b.tasks,
          [id]: [...new Set([...(b.tasks[id] || []), taskId])]
        }
      })),
      120
    ),

  // POST /giveaways/:id/notify
  notify: (id, userId) =>
    latency(
      mutateBucket(userId, b => ({
        ...b,
        notify: b.notify.includes(id)
          ? b.notify.filter(x => x !== id)
          : [...b.notify, id]
      })),
      120
    ),

  // POST /giveaways/:id/claim
  // Personal details are NOT persisted in the demo – only the claim state is.
  claim: (id, userId, payload) =>
    latency(
      mutateBucket(userId, b => ({
        ...b,
        claims: {
          ...b.claims,
          [id]: {
            status: 'SUBMITTED',
            method: payload.method,
            submittedAt: Date.now()
          }
        }
      })),
      700
    )
}

// ==========================================
// TIME HELPERS
// ==========================================

function useNow(interval = 1000) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), interval)
    return () => clearInterval(t)
  }, [interval])

  return now
}

function splitTime(ms) {
  const d = Math.max(0, ms)
  return {
    days: Math.floor(d / DAY),
    hours: Math.floor(d / HOUR) % 24,
    minutes: Math.floor(d / MIN) % 60,
    seconds: Math.floor(d / 1000) % 60,
    total: d
  }
}

// ==========================================
// GIVEAWAY STATUS (original cards)
// ==========================================

function getStaticStatus(item) {
  const now = Date.now()
  const start = item.startDate
    ? new Date(item.startDate).getTime()
    : null
  const end = new Date(item.endDate).getTime()

  if (start && now < start) return 'UPCOMING'
  if (!Number.isFinite(end) || now >= end) return 'ENDED'

  return 'ACTIVE'
}

function useGiveawayStatus(giveaway) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const start = giveaway.startDate
    ? new Date(giveaway.startDate).getTime()
    : null

  const end = new Date(giveaway.endDate).getTime()

  let status = 'ACTIVE'
  let target = end

  if (start && now < start) {
    status = 'UPCOMING'
    target = start
  } else if (!Number.isFinite(end) || now >= end) {
    status = 'ENDED'
  }

  const difference = Math.max(
    0,
    Number.isFinite(target) ? target - now : 0
  )

  return {
    status,
    days: Math.floor(difference / 86400000),
    hours: Math.floor(difference / 3600000) % 24,
    minutes: Math.floor(difference / 60000) % 60,
    seconds: Math.floor(difference / 1000) % 60
  }
}

// Campaign lifecycle: ACTIVE -> SELECTING -> ANNOUNCED
function resolveStage(campaign, now, override) {
  if (!campaign) return 'ACTIVE'
  if (override && override !== 'AUTO' && override !== 'NEXT') return override

  const end = new Date(campaign.endDate).getTime()
  const announced = new Date(campaign.winnersAnnouncedAt).getTime()

  if (now < end) return 'ACTIVE'
  if (now < announced) return 'SELECTING'
  return 'ANNOUNCED'
}

// ==========================================
// APP CONTEXT
// ==========================================

const AppContext = createContext(null)
const useApp = () => useContext(AppContext)

// ==========================================
// COUNTDOWN (original, for cards)
// ==========================================

function Countdown({ giveaway, compact = false }) {
  const timer = useGiveawayStatus(giveaway)

  const timeText = (
    <>
      {timer.days}d :{' '}
      {String(timer.hours).padStart(2, '0')}h :{' '}
      {String(timer.minutes).padStart(2, '0')}m :{' '}
      {String(timer.seconds).padStart(2, '0')}s
    </>
  )

  if (timer.status === 'ENDED') {
    return (
      <div className={`giveaway-countdown ended ${compact ? 'compact' : ''}`}>
        <span>GIVEAWAY ENDED</span>
        <strong>Winner announcement is now available.</strong>
      </div>
    )
  }

  if (timer.status === 'UPCOMING') {
    return (
      <div className={`giveaway-countdown upcoming ${compact ? 'compact' : ''}`}>
        <span>NEXT GIVEAWAY STARTS IN</span>
        <strong>{timeText}</strong>
        <small>Get ready for the next reward.</small>
      </div>
    )
  }

  return (
    <div className={`giveaway-countdown active ${compact ? 'compact' : ''}`}>
      <span>ENDS IN</span>
      <strong>{timeText}</strong>
    </div>
  )
}

// Big tile countdown used by the campaign sections
function CountdownBlocks({ target, label, tone = 'violet' }) {
  const now = useNow()
  const t = splitTime(new Date(target).getTime() - now)

  const cells = [
    ['Days', t.days],
    ['Hrs', t.hours],
    ['Min', t.minutes],
    ['Sec', t.seconds]
  ]

  return (
    <div className={`vx-countdown ${tone}`} role="timer" aria-label={label}>
      {cells.map(([l, v]) => (
        <div className="vx-cell" key={l}>
          <strong>{String(v).padStart(2, '0')}</strong>
          <span>{l}</span>
        </div>
      ))}
    </div>
  )
}

// ==========================================
// HEADER
// ==========================================

function Header({ onSignIn, user, onSignOut }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <Gift size={20} />
          </span>
          <span>
            VELOOP<span className="brand-light"> REWARDS</span>
          </span>
        </Link>

        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <a href="/#giveaways" onClick={() => setOpen(false)}>Giveaways</a>
          <a href="/#how-it-works" onClick={() => setOpen(false)}>How it works</a>
          <a href="/#rules" onClick={() => setOpen(false)}>Rules</a>
          <Link to="/winners" onClick={() => setOpen(false)}>Winners</Link>
          <a href="/#faq" onClick={() => setOpen(false)}>FAQ</a>
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <span className="user-pill">
                <span className="online-dot" />
                {user.name}
              </span>
              <button className="nav-signin ghost" onClick={onSignOut}>
                Sign out
              </button>
            </>
          ) : (
            <button className="nav-signin" onClick={onSignIn}>
              Sign in <ArrowUpRight size={15} />
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

// ==========================================
// MODAL  (closes on Escape, labelled for screen readers)
// ==========================================

function Modal({ title, subtitle, onClose, children, className = '' }) {
  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className={`modal-card ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={e => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={19} />
        </button>

        <div className="modal-kicker">
          <Sparkles size={14} /> VELOOP REWARDS
        </div>

        <h2>{title}</h2>

        {subtitle && <p className="modal-subtitle">{subtitle}</p>}

        {children}
      </section>
    </div>
  )
}

// ==========================================
// STATES: ERROR / EMPTY / ACCORDION
// ==========================================

function ErrorState({ onRetry, text = "We couldn't load the giveaway information." }) {
  return (
    <section className="vn-state vn-state--error" role="alert">
      <span className="vn-state-icon"><AlertTriangle size={26} /></span>
      <h3>{text}</h3>
      <p>Please check your connection and try again.</p>
      <button className="button-primary vx-cta" onClick={onRetry}>
        <RotateCcw size={16} /> Try Again
      </button>
    </section>
  )
}

function EmptyState({ icon: Icon = Info, title, text, action }) {
  return (
    <section className="vn-state">
      <span className="vn-state-icon"><Icon size={26} /></span>
      <h3>{title}</h3>
      <p>{text}</p>
      {action}
    </section>
  )
}

function Accordion({ items, defaultOpen = -1 }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="vn-acc">
      {items.map((it, i) => (
        <div
          key={it.q}
          className={open === i ? 'vn-acc-item open' : 'vn-acc-item'}
        >
          <button
            type="button"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span>{it.q}</span>
            <ChevronDown size={18} />
          </button>

          {open === i && <div className="vn-acc-body">{it.a}</div>}
        </div>
      ))}
    </div>
  )
}

// ==========================================
// LOGIN REQUIRED + EARN MORE MODALS
// ==========================================

function LoginRequiredModal({ onClose }) {
  const navigate = useNavigate()
  const location = useLocation()

  const go = mode =>
    navigate(mode === 'signup' ? '/login?mode=signup' : '/login', {
      state: { from: location.pathname }
    })

  return (
    <Modal
      title="Login Required"
      subtitle="Please login to your VELOOP Rewards account before participating in this giveaway."
      onClose={onClose}
    >
      <div className="vn-modal-actions">
        <button className="button-primary modal-action" onClick={() => go('login')}>
          <LogIn size={16} /> Login
        </button>

        <button className="vn-btn-ghost" onClick={() => go('signup')}>
          <UserPlus size={16} /> Create Account
        </button>
      </div>
    </Modal>
  )
}

function EarnModal({ currency, onClose }) {
  const { addBonus } = useApp()
  const [busy, setBusy] = useState(false)
  const bonus = EARN_BONUS[currency] || 100

  return (
    <Modal
      title={`Earn More ${currency}`}
      subtitle={`Top up your ${currency} balance to join this giveaway.`}
      onClose={onClose}
    >
      <ul className="vn-earn-list">
        {EARN_WAYS.map(w => (
          <li key={w}><Check size={14} /> {w}</li>
        ))}
      </ul>

      <button
        className="button-primary modal-action"
        disabled={busy}
        onClick={async () => {
          setBusy(true)
          await addBonus(currency)
          setBusy(false)
          onClose()
        }}
      >
        {busy
          ? <><span className="vx-spin" /> Adding…</>
          : <><Coins size={16} /> Claim demo bonus +{money(bonus)} {currency}</>}
      </button>

      <p className="demo-disclaimer">
        Demo only: this adds sample {currency} to your local balance.
      </p>
    </Modal>
  )
}

// ==========================================
// PARTICIPATION CTA  (feature 17)
// ==========================================

function ParticipationCTA({
  status, user, isJoined, notified, busy,
  onLogin, onJoin, onNotify, onViewWinners, className = ''
}) {
  if (status === 'ENDED') {
    return (
      <button
        className={`button-primary vx-cta ${className}`}
        onClick={onViewWinners}
      >
        View Winners <ArrowRight size={17} />
      </button>
    )
  }

  if (status === 'UPCOMING') {
    return (
      <button
        className={`button-primary vx-cta ${notified ? 'vx-cta--soft' : ''} ${className}`}
        onClick={onNotify}
      >
        {notified ? (
          <><Check size={17} /> You'll be notified</>
        ) : (
          <><Bell size={17} /> Notify Me</>
        )}
      </button>
    )
  }

  if (!user) {
    return (
      <button className={`button-primary vx-cta ${className}`} onClick={onLogin}>
        <LogIn size={17} /> Login to Participate
      </button>
    )
  }

  if (isJoined) {
    return (
      <button
        className={`button-primary joined-button vx-cta vx-cta--joined ${className}`}
        disabled
      >
        You're Participating ✓
      </button>
    )
  }

  return (
    <button
      className={`button-primary vx-cta ${className}`}
      onClick={onJoin}
      disabled={busy}
    >
      {busy ? (
        <><span className="vx-spin" /> Joining…</>
      ) : (
        <>Join Giveaway <ArrowUpRight size={17} /></>
      )}
    </button>
  )
}

// ==========================================
// ENTRY SYSTEM  (feature 16)
// ==========================================

function EntriesPanel({ giveawayId, enabled, joined }) {
  const { user, bucket, completeTask, openSignIn } = useApp()

  const done = bucket.tasks[giveawayId] || []

  const total = entriesFor(bucket, giveawayId, joined)
  const pct = Math.round((total / MAX_ENTRIES) * 100)

  return (
    <section className="vx-entries" id="entries" aria-label="Your entries">
      <div className="vx-entries-top">
        <div>
          <span className="vx-label">YOUR ENTRIES</span>
          <div className="vx-entries-count" key={total}>
            <strong>{total}</strong>
            <span>{total === 1 ? 'Entry' : 'Entries'}</span>
          </div>
        </div>

        <span className="vx-entries-icon">
          <Ticket size={22} />
        </span>
      </div>

      <div className="vx-meter" aria-hidden="true">
        <span style={{ width: `${pct}%` }} />
      </div>

      <p className="vx-entries-hint">
        {!user
          ? 'Login to Participate and start collecting entries.'
          : !joined
            ? 'Join this giveaway to unlock tasks and start earning entries.'
            : enabled
              ? 'Complete eligible tasks to earn more entries.'
              : 'This giveaway is closed. Your entries are locked in.'}
      </p>

      <ul className="vx-tasks">
        {ENTRY_TASKS.map(task => {
          const Icon = task.icon
          const isDone = done.includes(task.id)
          const locked = !user || !joined || !enabled

          return (
            <li key={task.id}>
              <button
                type="button"
                className={`vx-task ${isDone ? 'done' : ''}`}
                disabled={isDone || (user && locked)}
                onClick={() => {
                  if (!user) openSignIn()
                  else completeTask(giveawayId, task.id)
                }}
              >
                <span className="vx-task-icon">
                  {isDone ? <Check size={15} /> : <Icon size={15} />}
                </span>
                <span className="vx-task-label">{task.label}</span>
                <span className="vx-task-points">+{task.points}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

// ==========================================
// LIFECYCLE STEPPER  (feature 23)
// ==========================================

function LifecycleStepper({ stage, newCycle }) {
  const steps = [
    { key: 'ACTIVE', label: newCycle ? 'New giveaway live' : 'Giveaway live', icon: Zap },
    { key: 'SELECTING', label: 'Giveaway ended', icon: Hourglass },
    { key: 'ANNOUNCED', label: 'Winners announced', icon: Trophy },
    { key: 'NEXT', label: 'Next giveaway', icon: Calendar }
  ]

  const current = steps.findIndex(s => s.key === stage)

  return (
    <ol className="vx-stepper" aria-label="Giveaway lifecycle">
      {steps.map((s, i) => {
        const Icon = s.icon
        const state = i < current ? 'done' : i === current ? 'current' : 'todo'

        return (
          <li key={s.key} className={`vx-step ${state}`}>
            <span className="vx-step-dot">
              {state === 'done' ? <Check size={14} /> : <Icon size={14} />}
            </span>
            <span className="vx-step-label">{s.label}</span>
          </li>
        )
      })}
    </ol>
  )
}

// ==========================================
// PRIZE DISTRIBUTION  (feature 20)
// ==========================================

function PrizeDistribution({ prizes }) {
  return (
    <div className="vx-prizes">
      {prizes.map(p => (
        <article className="vx-prize" key={p.id}>
          <div className="vx-prize-img">
            <img src={p.image} alt={p.name} loading="lazy" />
            <span className="vx-prize-pos">{p.positionLabel}</span>
          </div>

          <div className="vx-prize-body">
            <h4>{p.name}</h4>

            <div className="vx-prize-row">
              <span className="vx-badge">
                <Trophy size={13} />
                {p.winnerCount} {p.winnerCount === 1 ? 'Winner' : 'Winners'}
              </span>
              <span className="vx-type">{PRIZE_TYPE_LABEL[p.type]}</span>
            </div>

            <small>
              {p.winnerCount === 1
                ? `Only one lucky winner · ${p.value}`
                : `${p.winnerCount} winners share this prize · ${p.value} each`}
            </small>
          </div>
        </article>
      ))}
    </div>
  )
}

// ==========================================
// WINNER ANNOUNCEMENT SLIDER  (features 18 & 19)
// ==========================================

function WinnerTicker() {
  const { previous } = useApp()
  const [paused, setPaused] = useState(false)

  const messages = useMemo(() => {
    const generic = [
      { pre: 'Another lucky participant won an ', strong: 'Apple Watch' },
      { pre: 'A participant won ', strong: 'AirPods Pro' },
      { pre: 'Someone won an ', strong: 'Amazon Gift Card' }
    ]

    const real = previous
      .flatMap(g => g.winners)
      .slice(0, 8)
      .map(w => ({ pre: 'User ', strong: w.maskedId, post: ` won ${w.prize}` }))

    const out = []
    const max = Math.max(real.length, generic.length)

    for (let i = 0; i < max; i++) {
      if (real[i]) out.push(real[i])
      if (generic[i]) out.push(generic[i])
    }

    return out
  }, [previous])

  const duration = `${Math.max(30, messages.length * 7)}s`

  const renderItems = hidden =>
    messages.map((m, i) => (
      <span className="vx-ticker-item" key={`${hidden ? 'b' : 'a'}${i}`}>
        <Trophy size={14} />
        <span>
          {m.pre}<b>{m.strong}</b>{m.post}
        </span>
      </span>
    ))

  return (
    <section className="vx-ticker" aria-label="Recent winner announcements (sample data)">
      <div className="vx-ticker-label">
        <span className="vx-pulse" />
        WINNERS
        <span className="vn-demo-tag">SAMPLE DATA</span>
      </div>

      <div
        className={`vx-ticker-viewport ${paused ? 'paused' : ''}`}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <div className="vx-ticker-track" style={{ animationDuration: duration }}>
          <div className="vx-ticker-set">{renderItems(false)}</div>
          <div className="vx-ticker-set" aria-hidden="true">{renderItems(true)}</div>
        </div>
      </div>

      <button
        className="vx-ticker-toggle"
        onClick={() => setPaused(p => !p)}
        aria-label={paused ? 'Resume winner slider' : 'Pause winner slider'}
      >
        {paused ? <Play size={13} /> : <span className="vx-pause-icon" />}
      </button>
    </section>
  )
}

// ==========================================
// NEXT GIVEAWAY CARD  (lifecycle stage 3)
// ==========================================

function NextGiveawayCard({ next }) {
  const now = useNow(60000)

  if (!next) return null

  const diff = new Date(next.startDate).getTime() - now
  const days = Math.ceil(diff / DAY)

  const headline = diff <= 0
    ? 'Starting now'
    : days >= 1
      ? `${days} ${days === 1 ? 'Day' : 'Days'}`
      : `${Math.max(1, Math.ceil(diff / HOUR))} Hours`

  return (
    <section className="vx-next">
      <div className="vx-next-copy">
        <span className="vx-label">NEXT GIVEAWAY STARTS IN</span>
        <h3>{headline}</h3>
        <p>
          {next.title} opens on {fmtDate(new Date(next.startDate).getTime())}.
          Get ready for another chance to win.
        </p>
      </div>

      <CountdownBlocks
        target={next.startDate}
        label="Time until the next giveaway"
        tone="cyan"
      />
    </section>
  )
}

// ==========================================
// WINNER BANNER (home) & CLAIM SECTION (winners page)
// ==========================================

function WinnerBanner() {
  const { campaign, myWin } = useApp()
  const navigate = useNavigate()

  if (!campaign || !myWin) return null

  const prize = campaign.prizes.find(p => p.id === myWin.prizeId)

  return (
    <div className="vx-banner">
      <span className="vx-banner-icon"><Crown size={22} /></span>

      <div className="vx-banner-copy">
        <strong>Congratulations! You won {prize.name}!</strong>
        <span>Claim your prize before the claim window closes.</span>
      </div>

      <button
        className="button-primary vx-cta"
        onClick={() => navigate('/winners')}
      >
        Claim Your Prize <ArrowRight size={16} />
      </button>
    </div>
  )
}

const CLAIM_STATES = {
  NOT_SUBMITTED: {
    title: 'Claim Your Prize',
    text: 'Submit your details before the claim window closes.',
    tone: 'violet',
    step: 0
  },
  SUBMITTED: {
    title: 'Claim Submitted ✓',
    text: 'Our team will process your prize.',
    tone: 'blue',
    step: 1
  },
  PROCESSING: {
    title: 'Prize Verification',
    text: 'In Progress',
    tone: 'orange',
    step: 2
  },
  COMPLETED: {
    title: 'Prize Delivered ✓',
    text: 'Your prize is on its way to you. Enjoy!',
    tone: 'green',
    step: 3
  },
  EXPIRED: {
    title: 'Claim Window Expired',
    text: 'The claim period for this prize has ended.',
    tone: 'red',
    step: -1
  }
}

const TRACKER_STEPS = ['Winner', 'Claim submitted', 'Verification', 'Delivered']

function WinnerClaimSection({ myWin }) {
  const { campaign, bucket, claimOverride, submitClaim } = useApp()
  const now = useNow()
  const [open, setOpen] = useState(false)

  const prize = campaign.prizes.find(p => p.id === myWin.prizeId)
  const record = bucket.claims[campaign.id]
  const deadline = new Date(campaign.claimDeadline).getTime()

  let status = claimOverride !== 'AUTO'
    ? claimOverride
    : record?.status || 'NOT_SUBMITTED'

  if (claimOverride === 'AUTO' && status === 'NOT_SUBMITTED' && now > deadline) {
    status = 'EXPIRED'
  }

  const cfg = CLAIM_STATES[status]
  const left = splitTime(deadline - now)
  const isAddress = prize.claimType === CLAIM_TYPES.ADDRESS

  const requiredInfo = isAddress
    ? 'Full name, phone number and complete delivery address'
    : 'Email address to receive your reward'

  return (
    <section className="vx-claim" id="claim">
      <div className="vx-congrats">
        <span className="vx-confetti c1">✦</span>
        <span className="vx-confetti c2">✳</span>
        <span className="vx-confetti c3">✦</span>

        <span className="vx-congrats-icon"><Crown size={30} /></span>
        <span className="vx-label">YOU'RE A WINNER</span>
        <h2>Congratulations!</h2>
        <p>You won <strong>{prize.name}</strong>!</p>

        <img src={prize.image} alt={prize.name} />
      </div>

      <div className="vx-verify">
        <h3><ShieldCheck size={18} /> Winner verification</h3>

        <dl>
          <div>
            <dt>Prize</dt>
            <dd>{prize.name}</dd>
          </div>
          <div>
            <dt>Giveaway</dt>
            <dd>{campaign.title}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd className="ok">Winner ✓</dd>
          </div>
          <div>
            <dt>Claim within</dt>
            <dd>
              {status === 'EXPIRED' || left.total === 0
                ? `${campaign.claimWindowDays} days (closed)`
                : `${campaign.claimWindowDays} days · ${left.days}d ${left.hours}h ${String(left.minutes).padStart(2, '0')}m left`}
            </dd>
          </div>
          <div>
            <dt>Required information</dt>
            <dd>{requiredInfo}</dd>
          </div>
        </dl>
      </div>

      <div className={`vx-claim-state ${cfg.tone}`}>
        <ol className="vx-tracker">
          {TRACKER_STEPS.map((label, i) => (
            <li
              key={label}
              className={
                status === 'EXPIRED'
                  ? (i === 0 ? 'done' : 'todo')
                  : i < cfg.step ? 'done' : i === cfg.step ? 'current' : 'todo'
              }
            >
              <span>{i < cfg.step ? <Check size={13} /> : i + 1}</span>
              {label}
            </li>
          ))}
        </ol>

        <div className="vx-claim-body">
          <div>
            <h3>{cfg.title}</h3>
            <p>{cfg.text}</p>
          </div>

          {status === 'NOT_SUBMITTED' && (
            <button
              className="button-primary vx-cta"
              onClick={() => setOpen(true)}
            >
              {isAddress ? <Package size={17} /> : <Mail size={17} />}
              Claim Your Prize
            </button>
          )}

          {status === 'PROCESSING' && <span className="vx-spin big" />}
          {status === 'SUBMITTED' && <span className="vx-state-icon"><Check size={22} /></span>}
          {status === 'COMPLETED' && <span className="vx-state-icon"><Truck size={22} /></span>}
        </div>
      </div>

      {open && (
        <ClaimModal
          prize={prize}
          onClose={() => setOpen(false)}
          onSubmit={payload => submitClaim(campaign.id, payload)}
        />
      )}
    </section>
  )
}

// ==========================================
// CLAIM MODAL  (features 28-31)
// ==========================================

// Defined at module level so inputs keep focus while typing
function Field({ id, label, error, children }) {
  return (
    <label className={`vx-field ${error ? 'has-error' : ''}`} htmlFor={id}>
      <span>{label}</span>
      {children}
      {error && <em>{error}</em>}
    </label>
  )
}

function ClaimModal({ prize, onClose, onSubmit }) {
  const isAddress = prize.claimType === CLAIM_TYPES.ADDRESS
  const isGift = prize.type === PRIZE_TYPES.GIFT_CARD

  const [form, setForm] = useState({
    fullName: '', phone: '', address: '', city: '', state: '', pin: '', email: ''
  })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const err = {}

    if (isAddress) {
      if (form.fullName.trim().length < 2) err.fullName = 'Enter your full name.'
      if (!/^[6-9]\d{9}$/.test(form.phone.replace(/[\s+-]|^91/g, '')))
        err.phone = 'Enter a valid 10-digit mobile number.'
      if (form.address.trim().length < 8) err.address = 'Enter your complete address.'
      if (!form.city.trim()) err.city = 'Enter your city.'
      if (!form.state) err.state = 'Select your state.'
      if (!/^\d{6}$/.test(form.pin.trim())) err.pin = 'Enter a 6-digit PIN code.'
    } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      err.email = 'Enter a valid email address.'
    }

    return err
  }

  const submit = async e => {
    e.preventDefault()

    const err = validate()
    setErrors(err)
    if (Object.keys(err).length) return

    setBusy(true)
    await onSubmit({ method: prize.claimType, details: form })
    setBusy(false)
    setDone(true)
  }

  const title = isAddress
    ? 'Claim Your Prize'
    : isGift ? 'Claim Gift Card' : 'Claim Your Reward'

  if (done) {
    return (
      <Modal
        title="Claim Submitted ✓"
        subtitle="Our team will process your prize."
        onClose={onClose}
      >
        <div className="success-mark"><Check size={30} /></div>
        <button className="button-primary modal-action" onClick={onClose}>
          Done <ArrowRight size={16} />
        </button>
      </Modal>
    )
  }

  return (
    <Modal
      className="vx-claim-modal"
      title={title}
      subtitle={`You won ${prize.name}`}
      onClose={onClose}
    >
      <form onSubmit={submit} noValidate className="vx-claim-form">
        {isAddress ? (
          <>
            <Field id="cl-name" label="Full Name" error={errors.fullName}>
              <input id="cl-name" autoComplete="name" value={form.fullName}
                onChange={set('fullName')} placeholder="As on your ID" />
            </Field>

            <Field id="cl-phone" label="Phone Number" error={errors.phone}>
              <input id="cl-phone" type="tel" autoComplete="tel" inputMode="numeric"
                value={form.phone} onChange={set('phone')} placeholder="10-digit mobile number" />
            </Field>

            <Field id="cl-addr" label="Complete Address" error={errors.address}>
              <textarea id="cl-addr" rows={2} autoComplete="street-address"
                value={form.address} onChange={set('address')}
                placeholder="House no., street, area, landmark" />
            </Field>

            <div className="vx-form-grid">
              <Field id="cl-city" label="City" error={errors.city}>
                <input id="cl-city" autoComplete="address-level2"
                  value={form.city} onChange={set('city')} />
              </Field>

              <Field id="cl-state" label="State" error={errors.state}>
                <select id="cl-state" value={form.state} onChange={set('state')}>
                  <option value="">Select state</option>
                  {INDIAN_STATES.map(s => <option key={s}>{s}</option>)}
                </select>
              </Field>

              <Field id="cl-pin" label="PIN Code" error={errors.pin}>
                <input id="cl-pin" inputMode="numeric" maxLength={6}
                  autoComplete="postal-code" value={form.pin} onChange={set('pin')} />
              </Field>
            </div>
          </>
        ) : (
          <Field
            id="cl-email"
            label="Email Address"
            error={errors.email}
          >
            <input id="cl-email" type="email" autoComplete="email" value={form.email}
              onChange={set('email')} placeholder="you@example.com" />
            <small className="vx-field-hint">
              {isGift
                ? 'Enter email where you want to receive your gift card.'
                : 'Enter email where you want to receive your reward.'}
            </small>
          </Field>
        )}

        <button className="button-primary modal-action" type="submit" disabled={busy}>
          {busy ? <><span className="vx-spin" /> Submitting…</> : <>Submit Claim <ArrowRight size={16} /></>}
        </button>

        <p className="form-footnote">
          <LockKeyhole size={12} /> We only collect what is needed to fulfil your prize.
          Demo only: nothing is stored or sent.
        </p>
      </form>
    </Modal>
  )
}

// ==========================================
// CAMPAIGN SPOTLIGHT (home) – current giveaway
// ==========================================

const STAGE_CHIP = {
  ACTIVE: { text: 'LIVE', tone: 'green' },
  SELECTING: { text: 'ENDED · SELECTING WINNERS', tone: 'orange' },
  ANNOUNCED: { text: 'ENDED · WINNERS ANNOUNCED', tone: 'violet' }
}

function CampaignSpotlight() {
  const {
    campaign, stage, user, bucket, openSignIn, joinGiveaway,
    toggleNotify, stageOverride, loadError, reload
  } = useApp()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)

  if (loadError) {
    return (
      <section className="vx-section" id="current">
        <ErrorState onRetry={reload} />
      </section>
    )
  }

  if (!campaign) {
    return (
      <section className="vx-section" id="current" aria-busy="true">
        <div className="vx-skel tall" />
      </section>
    )
  }

  const chip = STAGE_CHIP[stage]
  const isJoined = bucket.joined.includes(campaign.id)
  const newCycle = stageOverride === 'NEXT'

  const ctaStatus = stage === 'ACTIVE' ? 'ACTIVE' : 'ENDED'

  const handleJoin = async () => {
    setBusy(true)
    await joinGiveaway(campaign.id)
    setBusy(false)
  }

  return (
    <section className="vx-section vx-spotlight" id="current">
      <WinnerBanner />

      <div className="vx-section-head">
        <div>
          <div className="vx-kicker">
            {newCycle ? 'A NEW GIVEAWAY IS LIVE' : 'CURRENT GIVEAWAY'}
          </div>
          <h2>
            {campaign.title.split(' ').slice(0, -1).join(' ')}{' '}
            <em>{campaign.title.split(' ').slice(-1)}</em>
          </h2>
        </div>

        <span className={`vx-chip ${chip.tone}`}>
          <i /> {chip.text}
        </span>
      </div>

      <LifecycleStepper stage={stage} newCycle={newCycle} />

      <div className="vx-spot-grid">
        <div className="vx-card vx-spot-main">
          <div className="vx-meta-row">
            <span><Users size={15} /> {money(campaign.participants)} participants</span>
            <span><Calendar size={15} /> Ends {fmtDate(new Date(campaign.endDate).getTime())}</span>
            <span><Trophy size={15} /> {campaign.prizes.reduce((n, p) => n + p.winnerCount, 0)} winners</span>
          </div>

          {stage === 'ACTIVE' && (
            <>
              <span className="vx-label">GIVEAWAY ENDS IN</span>
              <CountdownBlocks target={campaign.endDate} label="Time left to enter" />
              <p className="vx-note">
                Winners have not been selected yet. They'll be announced after the giveaway ends.
              </p>
            </>
          )}

          {stage === 'SELECTING' && (
            <div className="vx-selecting-inline">
              <span className="vx-spin big" />
              <div>
                <strong>Giveaway ended</strong>
                <p>We're selecting the winners. Check back in a moment.</p>
              </div>
            </div>
          )}

          {stage === 'ANNOUNCED' && (
            <>
              <span className="vx-label">NEXT GIVEAWAY STARTS IN</span>
              <CountdownBlocks
                target={campaign.nextGiveaway?.startDate || iso(T0 + 3 * DAY)}
                label="Time until the next giveaway"
                tone="cyan"
              />
              <p className="vx-note">The winners are live. See who took home the rewards.</p>
            </>
          )}

          <ParticipationCTA
            status={ctaStatus}
            user={user}
            isJoined={isJoined}
            busy={busy}
            onLogin={openSignIn}
            onJoin={handleJoin}
            onNotify={() => (user ? toggleNotify(campaign.id) : openSignIn())}
            onViewWinners={() => navigate('/winners')}
          />
        </div>

        <EntriesPanel
          giveawayId={campaign.id}
          enabled={stage === 'ACTIVE'}
          joined={isJoined}
        />
      </div>

      <div className="vx-subhead">
        <h3>Prize distribution</h3>
        <span>Winner counts are configurable per giveaway</span>
      </div>

      <PrizeDistribution prizes={campaign.prizes} />
    </section>
  )
}

// ==========================================
// PRIZE CARD
// ==========================================

function PrizeCard({ item, onOpen, onViewWinners, joined }) {
  const progress = Math.min(
    100,
    (item.participants / item.capacity) * 100
  )

  const timer = useGiveawayStatus(item)

  return (
    <article className="prize-card">
      <button
        className="prize-image-wrap"
        onClick={() => onOpen(item)}
        aria-label={`View ${item.name}`}
      >
        <img src={item.image} alt={item.name} loading="lazy" />
        <span className="image-shade" />
        <span className="category-pill">{item.category}</span>

        {item.tag && (
          <span className="prize-tag">
            <Sparkles size={12} />
            {item.tag}
          </span>
        )}

        <span className="image-arrow">
          <ArrowUpRight size={18} />
        </span>
      </button>

      <div className="prize-body">
        <div className="card-title-row">
          <div>
            <span className="prize-rank">{item.prizeRank}</span>
            <h3>{item.name}</h3>
          </div>

          <span className={`live-label ${timer.status.toLowerCase()}-label`}>
            <i />
            {timer.status}
          </span>
        </div>

        <p className="prize-description">{item.description}</p>

        <div className="prize-value-row">
          <span>PRIZE VALUE</span>
          <strong>{item.value}</strong>
        </div>

        <div className="entry-meta">
          <div>
            <span>ENTRY FEE</span>
            <strong>
              <Ticket size={14} />
              {money(item.fee)} {item.currency}
            </strong>
          </div>

          <div>
            <span>WINNERS</span>
            <strong>
              <Trophy size={14} />
              {item.winners}
            </strong>
          </div>
        </div>

        <div className="progress-block">
          <div className="progress-label">
            <span>Participants</span>
            <strong>
              {money(item.participants)}
              <small> / {money(item.capacity)} spots</small>
            </strong>
          </div>

          <div className="progress-track">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <Countdown giveaway={item} compact />

        <div className="card-footer">
          <span className="card-time">
            <Clock3 size={14} />
            {timer.status === 'ACTIVE'
              ? `${timer.days}d ${timer.hours}h left`
              : timer.status === 'UPCOMING'
                ? 'Coming soon'
                : 'Ended'}
          </span>

          {timer.status === 'ENDED' ? (
            <button className="text-link" onClick={onViewWinners}>
              View winners <ArrowRight size={16} />
            </button>
          ) : (
            <button className="text-link" onClick={() => onOpen(item)}>
              {timer.status === 'UPCOMING' ? 'View preview' : 'Join Now'}
              <ArrowRight size={16} />
            </button>
          )}
        </div>

        {joined && (
          <div className="joined-note">
            <Check size={13} />
            You're participating
          </div>
        )}
      </div>
    </article>
  )
}

// ==========================================
// USER STATE CARD (visitor / participant / winner / non-winner / upcoming)
// ==========================================

function UserStateCard() {
  const { user, bucket, campaign, stage, myWin } = useApp()
  const navigate = useNavigate()

  if (!campaign) return null

  const joined = bucket.joined.includes(campaign.id)
  const entries = entriesFor(bucket, campaign.id, joined)
  const prize = myWin
    ? campaign.prizes.find(p => p.id === myWin.prizeId)
    : null

  const goCurrent = () =>
    document.getElementById('current')?.scrollIntoView({ behavior: 'smooth' })

  let tone = 'violet'
  let kicker = 'VISITOR'
  let title = 'Login / Signup to Participate'
  let text = 'Create a free VELOOP Rewards account to start collecting entries.'
  let action = (
    <button className="button-primary vx-cta" onClick={() => navigate('/login')}>
      <LogIn size={16} /> Login / Signup
    </button>
  )

  if (user && stage === 'ACTIVE' && !joined) {
    kicker = 'LOGGED IN'
    title = `Welcome, ${user.name}`
    text = 'You are not participating in the current giveaway yet.'
    action = (
      <button className="button-primary vx-cta" onClick={goCurrent}>
        View current giveaway <ArrowRight size={16} />
      </button>
    )
  } else if (user && stage === 'ACTIVE' && joined) {
    tone = 'green'
    kicker = 'PARTICIPANT'
    title = "You're Participating ✓"
    text = `Your Entries: ${entries}`
    action = (
      <button className="button-primary vx-cta" onClick={goCurrent}>
        Earn More Entries <ArrowRight size={16} />
      </button>
    )
  } else if (user && stage === 'SELECTING') {
    tone = 'orange'
    kicker = 'GIVEAWAY ENDED'
    title = 'Selecting winners…'
    text = 'Entries are closed. Winners will be announced shortly.'
    action = null
  } else if (user && stage === 'ANNOUNCED' && prize) {
    tone = 'gold'
    kicker = 'WINNER'
    title = 'Congratulations!'
    text = `You won: ${prize.name}`
    action = (
      <button className="button-primary vx-cta" onClick={() => navigate('/winners')}>
        Claim Your Prize <ArrowRight size={16} />
      </button>
    )
  } else if (user && stage === 'ANNOUNCED') {
    tone = 'blue'
    kicker = 'NON-WINNER'
    title = 'Thanks for participating!'
    text = 'Winners have been announced. Better luck next time!'
    action = (
      <button className="button-primary vx-cta" onClick={() => navigate('/winners')}>
        View Winners <ArrowRight size={16} />
      </button>
    )
  }

  return (
    <section className="vn-userstate-wrap" aria-label="Your participation status">
      <div className={`vn-userstate ${tone}`}>
        <div className="vn-userstate-copy">
          <span className="vx-label">{kicker}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>

        {action}
      </div>

      {stage === 'ANNOUNCED' && campaign.nextGiveaway && (
        <div className="vn-userstate upcoming">
          <div className="vn-userstate-copy">
            <span className="vx-label">NEXT GIVEAWAY</span>
            <h3>
              Starts in{' '}
              {Math.max(1, Math.ceil(
                (new Date(campaign.nextGiveaway.startDate).getTime() - Date.now()) / DAY
              ))}{' '}
              Days
            </h3>
            <p>Get ready for another chance to win.</p>
          </div>

          <a className="button-secondary" href="#giveaways">
            Explore Rewards
          </a>
        </div>
      )}
    </section>
  )
}

// ==========================================
// GIVEAWAY RULES + TRUST GRID (home)
// ==========================================

function GiveawayRules() {
  return (
    <section className="section vn-rules-section" id="rules">
      <div className="section-heading">
        <div>
          <div className="section-kicker">PLAY FAIR</div>
          <h2>
            Giveaway rules<br />
            <em>&amp; guidelines.</em>
          </h2>
        </div>

        <p>
          Clear rules, shown upfront. This is example wording for the demo and
          will be replaced with VELOOP's official rules.
        </p>
      </div>

      <div className="vn-rules-grid">
        {GENERAL_RULES.map((r, i) => {
          const Icon = r.icon

          return (
            <article className="vn-rule-card" key={r.title} tabIndex={0}>
              <span className="vn-rule-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="vn-rule-icon"><Icon size={20} /></span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function TrustGrid() {
  return (
    <section className="section vn-trust" aria-label="Why you can trust VELOOP Rewards">
      <div className="vn-trust-grid">
        {TRUST_POINTS.map(t => {
          const Icon = t.icon

          return (
            <article className="vn-trust-card" key={t.title}>
              <span className="vn-rule-icon"><Icon size={20} /></span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

// ==========================================
// HOME PAGE
// ==========================================

function Home({ joined }) {
  const navigate = useNavigate()

  const openGiveaway = item => navigate(`/giveaway/${item.id}`)

  const viewWinners = () => navigate('/winners')

  const [filter, setFilter] = useState('ALL')
  const [winnerIndex, setWinnerIndex] = useState(0)
  const [faqOpen, setFaqOpen] = useState(0)

  // State for clickable participation steps
  const [activeParticipationStep, setActiveParticipationStep] = useState(null)

  const filters = [
    'ALL',
    'TECHNOLOGY',
    'WEARABLES',
    'AUDIO',
    'GIFT CARDS',
    'INSTANT REWARDS'
  ]

  const visible = useMemo(
    () => filter === 'ALL'
      ? giveaways
      : giveaways.filter(g => g.category === filter),
    [filter]
  )

  const liveCount = giveaways.filter(
    item => getStaticStatus(item) === 'ACTIVE'
  ).length

  const totalParticipants = giveaways.reduce(
    (total, item) => total + item.participants,
    0
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setWinnerIndex(v => (v + 1) % winners.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const participationSteps = [
    {
      number: '01',
      title: 'Sign Up / Login',
      description: 'Create your VELOOP account or log in to explore exclusive giveaways.',
      more: 'Join the VELOOP community and access exciting rewards and exclusive giveaway opportunities.',
      icon: <Users size={26} />
    },
    {
      number: '02',
      title: 'Complete Tasks',
      description: 'Complete the eligible activities listed in your selected giveaway.',
      more: 'Explore the available activities and complete the tasks required to qualify for participation.',
      icon: <Check size={26} />
    },
    {
      number: '03',
      title: 'Earn Entries',
      description: 'Collect entries by completing tasks and increase your chance of winning.',
      more: 'Your completed eligible activities help you collect giveaway entries. Check your entry progress.',
      icon: <Ticket size={26} />
    },
    {
      number: '04',
      title: 'Win Rewards',
      description: 'Participate in the giveaway and look out for the winner announcement.',
      more: 'Once the giveaway ends, the winner is selected and announced. Keep checking for exciting updates!',
      icon: <Trophy size={26} />
    }
  ]

  return (
    <main>
      {/* HERO */}

      <section className="hero-section">
        <div className="hero-grid" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            THE REWARD EXPERIENCE
            <span className="eyebrow-line" />
          </div>

          <h1>
            Good things<br />
            <em>come to those</em><br />
            who <span className="gradient-text">enter.</span>
          </h1>

          <p className="hero-copy">
            Your next favourite thing is closer than you think.
            Explore exclusive giveaways, earn your chance,
            and make every entry count.
          </p>

          <div className="hero-ctas">
            <a className="button-primary" href="#giveaways">
              Explore giveaways <ArrowUpRight size={17} />
            </a>

            <a className="button-secondary" href="#how-it-works">
              <Play size={14} /> How it works
            </a>
          </div>

          <div className="hero-proof">
            <div className="avatar-stack">
              <span>AM</span>
              <span>PS</span>
              <span>RK</span>
              <span>+</span>
            </div>

            <div>
              <strong>Real rewards. Real winners.</strong>
              <small>Join a community that celebrates every win.</small>
            </div>

            <div className="proof-divider" />

            <div className="rating">
              <Star size={15} fill="currentColor" />
              <strong>4.9</strong>
              <small>Community rating</small>
            </div>
          </div>
        </div>

        {/* HERO ART */}

        <div
          className="hero-art"
          onPointerMove={e => {
            if (e.pointerType === 'touch') return

            const rect = e.currentTarget.getBoundingClientRect()
            const x = (e.clientX - rect.left) / rect.width - 0.5
            const y = (e.clientY - rect.top) / rect.height - 0.5

            e.currentTarget.style.setProperty('--parallax-far-x', `${x * 8}px`)
            e.currentTarget.style.setProperty('--parallax-far-y', `${y * 8}px`)
            e.currentTarget.style.setProperty('--parallax-near-x', `${x * -14}px`)
            e.currentTarget.style.setProperty('--parallax-near-y', `${y * -14}px`)
          }}
          onPointerLeave={e => {
            e.currentTarget.style.setProperty('--parallax-far-x', '0px')
            e.currentTarget.style.setProperty('--parallax-far-y', '0px')
            e.currentTarget.style.setProperty('--parallax-near-x', '0px')
            e.currentTarget.style.setProperty('--parallax-near-y', '0px')
          }}
        >
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-glow" />

          <span className="hero-particle particle-one" />
          <span className="hero-particle particle-two" />
          <span className="hero-particle particle-three" />
          <span className="hero-particle particle-four" />
          <span className="hero-particle particle-five" />
          <span className="hero-particle particle-six" />

          <div className="hero-product-parallax">
            <div className="hero-product">
              <img src={giveaways[0].image} alt="iPhone 16 featured reward" />
            </div>
          </div>

          <div className="floating-card float-top">
            <span className="float-icon"><Trophy size={17} /></span>
            <div>
              <small>FEATURED REWARD</small>
              <strong>iPhone 16</strong>
            </div>
            <span className="float-live">LIVE</span>
          </div>

          <div className="floating-card float-bottom">
            <span className="float-spark"><Sparkles size={18} /></span>
            <div>
              <small>YOUR NEXT WIN</small>
              <strong>Starts here.</strong>
            </div>
          </div>

          <div className="hero-stamp">
            <span>THE</span>
            <strong>GOOD<br />STUFF</strong>
            <span>AWAITS YOU</span>
          </div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO DISCOVER</span>
          <span className="scroll-line" />
        </div>
      </section>

      {/* WINNER ANNOUNCEMENT SLIDER */}

      <WinnerTicker />

      {/* STATISTICS */}

      <section className="stats-strip">
        <div className="stat-item">
          <span className="stat-icon"><Gift /></span>
          <div>
            <strong>{String(liveCount).padStart(2, '0')}</strong>
            <small>Live rewards</small>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon"><Users /></span>
          <div>
            <strong>{(totalParticipants / 1000).toFixed(1)}K+</strong>
            <small>Entries so far</small>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon"><Trophy /></span>
          <div>
            <strong>49</strong>
            <small>Happy winners</small>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon"><ShieldCheck /></span>
          <div>
            <strong>100%</strong>
            <small>Transparent process</small>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-icon"><Clock3 /></span>
          <div>
            <strong>LIVE</strong>
            <small>Countdown updates every second</small>
          </div>
        </div>
      </section>

      <p className="vn-stats-note">
        Sample development data (e.g. 24 giveaways · 8,500+ participants · 1,200+ prizes won).
        These are not real VELOOP statistics.
      </p>

      {/* PERSONALISED STATE (visitor / participant / winner / non-winner) */}

      <UserStateCard />

      {/* CURRENT GIVEAWAY (lifecycle, entries, CTA, winner distribution) */}

      <CampaignSpotlight />

      {/* GIVEAWAYS */}

      <section className="section giveaways-section" id="giveaways">
        <div className="section-heading">
          <div>
            <div className="section-kicker">THE GOOD STUFF</div>
            <h2>
              Rewards worth<br />
              <em>showing up for.</em>
            </h2>
          </div>

          <p>
            From everyday upgrades to big-ticket favourites,
            there's something here with your name on it.
          </p>
        </div>

        <div className="filter-row">
          {filters.map(f => (
            <button
              key={f}
              className={filter === f ? 'filter-chip active' : 'filter-chip'}
              onClick={() => setFilter(f)}
            >
              {f === 'ALL'
                ? 'All rewards'
                : f.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())}
            </button>
          ))}
        </div>

        <div className="prize-grid">
          {visible.map(item => (
            <PrizeCard
              key={item.id}
              item={item}
              onOpen={openGiveaway}
              onViewWinners={viewWinners}
              joined={joined.includes(item.id)}
            />
          ))}
        </div>

        <div className="section-endnote">
          <span className="endnote-star">✳</span>
          New rewards drop regularly. Keep an eye out.
        </div>
      </section>

      {/* CLICKABLE HOW TO PARTICIPATE SECTION */}

      <section className="participate-section" id="how-it-works">
        <div className="participate-container">

          <div className="section-kicker">
            YOUR JOURNEY TO REWARDS
          </div>

          <h2>
            How to <em>Participate?</em>
          </h2>

          <p className="participate-intro">
            Getting started is simple. Follow these four steps
            and take your chance to win exciting rewards.
          </p>

          <div className="participate-timeline">

            {participationSteps.map((step, index) => (
              <div key={step.number} className="participate-item">

                <button
                  type="button"
                  className={`participate-step ${
                    activeParticipationStep === index ? 'active' : ''
                  }`}
                  onClick={() =>
                    setActiveParticipationStep(
                      activeParticipationStep === index ? null : index
                    )
                  }
                  aria-expanded={activeParticipationStep === index}
                >
                  <div className="participate-number">
                    {step.number}
                  </div>

                  <div className="participate-icon">
                    {step.icon}
                  </div>

                  <div className="participate-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>

                    {activeParticipationStep === index && (
                      <div className="participate-more">
                        {step.more}
                      </div>
                    )}
                  </div>

                  <div className="participate-toggle">
                    <ChevronDown
                      size={20}
                      className={
                        activeParticipationStep === index ? 'rotated' : ''
                      }
                    />
                  </div>
                </button>

                {index !== 3 && (
                  <div className="timeline-arrow">
                    <ArrowDown size={22} />
                  </div>
                )}

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* GIVEAWAY RULES & GUIDELINES */}

      <GiveawayRules />

      {/* WINNERS */}

      <section className="winners-section section" id="winners">
        <div className="winner-copy">
          <div className="section-kicker">THEY MADE THE LIST</div>

          <h2>
            Real people.<br />
            <em>Really good days.</em>
          </h2>

          <p>
            Every reward has a story. Here's a little love
            for some of our recent winners.
          </p>

          <div className="winner-controls">
            <button
              onClick={() => setWinnerIndex(
                v => (v + winners.length - 1) % winners.length
              )}
              aria-label="Previous winner"
            >
              <ChevronLeft />
            </button>

            <button
              onClick={() => setWinnerIndex(v => (v + 1) % winners.length)}
              aria-label="Next winner"
            >
              <ChevronRight />
            </button>

            <span>0{winnerIndex + 1} <i>/ 03</i></span>
          </div>

          <Link to="/winners?tab=previous" className="vx-inline-link">
            See all previous winners <ArrowRight size={15} />
          </Link>
        </div>

        <div className="winner-feature">
          <div className="winner-confetti">✦</div>
          <div className="winner-medal"><Trophy size={24} /></div>
          <div className="winner-label">RECENT WINNER</div>
          <div className="winner-avatar">{winners[winnerIndex].initials}</div>
          <h3>{winners[winnerIndex].name}</h3>
          <p>{winners[winnerIndex].giveaway}</p>

          <div className="winner-prize">
            <span>WON</span>
            <strong>{winners[winnerIndex].prize}</strong>
          </div>

          <small className="winner-date">
            Announced {winners[winnerIndex].date}
          </small>
        </div>
      </section>

      {/* TRUST SECTION */}

      <section className="trust-band">
        <div className="trust-item">
          <ShieldCheck />
          <div>
            <strong>Clear & transparent</strong>
            <span>Entry details up front</span>
          </div>
        </div>

        <div className="trust-item">
          <LockKeyhole />
          <div>
            <strong>Your details stay yours</strong>
            <span>Privacy comes first</span>
          </div>
        </div>

        <div className="trust-item">
          <Zap />
          <div>
            <strong>Made to feel rewarding</strong>
            <span>A better way to discover</span>
          </div>
        </div>
      </section>

      <TrustGrid />

      {/* FAQ */}

      <section className="faq-section section" id="faq">
        <div className="faq-heading">
          <div className="section-kicker">GOOD TO KNOW</div>

          <h2>
            A few things<br />
            <em>you might wonder.</em>
          </h2>

          <p>Still curious? Here's the quick version.</p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, i) => (
            <div
              className={faqOpen === i ? 'faq-item expanded' : 'faq-item'}
              key={item.q}
            >
              <button
                aria-expanded={faqOpen === i}
                onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}
              >
                <span>{item.q}</span>
                <ChevronDown size={18} />
              </button>

              {faqOpen === i && <p>{item.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CLOSING CTA */}

      <section className="closing-cta">
        <div className="closing-orb" />
        <div className="section-kicker">YOUR NEXT CHAPTER COULD BE A GOOD ONE</div>

        <h2>
          Ready when<br />
          <em>you are.</em>
        </h2>

        <p>
          Take a look around. Your next favourite reward
          might be one entry away.
        </p>

        <a className="button-primary" href="#giveaways">
          Find your reward <ArrowUpRight size={17} />
        </a>
      </section>

      {/* FOOTER */}

      <footer className="site-footer">
        <div className="footer-main">
          <Link to="/" className="brand">
            <span className="brand-mark"><Gift size={20} /></span>
            <span>VELOOP<span className="brand-light"> REWARDS</span></span>
          </Link>

          <p>A little more joy in the everyday.</p>

          <div className="footer-links">
            <a href="#giveaways">Giveaways</a>
            <Link to="/winners">Winners</Link>
            <a href="#rules">Rules</a>
            <a href="#faq">FAQs</a>
            <a href="#how-it-works">How it works</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 VELOOP Rewards. All rights reserved.</span>
          <span>Frontend demonstration · Sample data only</span>
        </div>
      </footer>
    </main>
  )
}

// ==========================================
// GIVEAWAY DETAIL PAGE
// ==========================================

function Detail({ onSignIn, user, joined, onJoin }) {
  const { id } = useParams()
  const item = giveaways.find(g => g.id === id)

  if (!item) {
    return (
      <div className="not-found">
        <h2>Reward not found</h2>
        <Link to="/">Back to rewards</Link>
      </div>
    )
  }

  return (
    <DetailInner
      key={item.id}
      item={item}
      onSignIn={onSignIn}
      user={user}
      joined={joined}
      onJoin={onJoin}
    />
  )
}

// ---- cost + balance + join CTA (reusable for every giveaway) ----

function JoinPanel({
  item, status, user, bucket, isJoined, notified,
  onLogin, onJoin, onEarn, onNotify, onViewWinners, onViewStatus
}) {
  const balance = getBalance(user, bucket, item.currency)
  const enough = balance >= item.fee
  const short = Math.max(0, item.fee - balance)
  const fee = `${money(item.fee)} ${item.currency}`
  const active = status === 'ACTIVE'

  let cta

  if (status === 'ENDED' || status === 'UPCOMING') {
    cta = (
      <ParticipationCTA
        status={status}
        user={user}
        isJoined={isJoined}
        notified={notified}
        className="detail-join"
        onLogin={onLogin}
        onJoin={onJoin}
        onNotify={onNotify}
        onViewWinners={onViewWinners}
      />
    )
  } else if (!user) {
    cta = (
      <button className="button-primary vx-cta detail-join" onClick={onLogin}>
        <LogIn size={17} /> Login / Signup to Participate
      </button>
    )
  } else if (isJoined) {
    cta = (
      <div className="vn-already" role="status">
        <strong><Check size={16} /> You're Already Participating</strong>
        <span>Your entry has already been recorded.</span>

        <div className="vn-already-actions">
          <button className="button-primary vx-cta" onClick={onViewStatus}>
            View Giveaway Status <ArrowRight size={16} />
          </button>
          <button className="vn-btn-ghost" onClick={onViewStatus}>
            Earn More Entries <ArrowRight size={16} />
          </button>
        </div>
      </div>
    )
  } else if (!enough) {
    cta = (
      <button className="button-primary vx-cta detail-join vn-cta-earn" onClick={onEarn}>
        Earn More {item.currency} <ArrowRight size={17} />
      </button>
    )
  } else {
    cta = (
      <button className="button-primary vx-cta detail-join" onClick={onJoin}>
        Join for {fee} <ArrowUpRight size={17} />
      </button>
    )
  }

  return (
    <section className="vn-join" aria-label="Entry fee and participation">
      <div className="vn-cost">
        <div>
          <span className="vx-label">ENTRY FEE</span>
          <strong className="vn-fee"><Coins size={20} /> {fee}</strong>
          <small>Required balance: {fee}</small>
        </div>

        {user && active && (
          <div className="vn-balance-box">
            <span className="vx-label">YOUR BALANCE</span>
            <strong>{money(balance)} {item.currency}</strong>
            {!isJoined && <small>After joining: {money(Math.max(0, balance - item.fee))} {item.currency}</small>}
          </div>
        )}
      </div>

      {user && active && !isJoined && (
        enough ? (
          <p className="vn-balance ok"><Check size={15} /> You have enough {item.currency}</p>
        ) : (
          <p className="vn-balance low">
            <AlertTriangle size={15} />
            Insufficient {item.currency}. You need {money(short)} more {item.currency} to participate.
          </p>
        )
      )}

      {!user && active && (
        <p className="vn-balance info">
          <Info size={15} /> Login to check your {item.currency} balance before joining.
        </p>
      )}

      {cta}
    </section>
  )
}

function PrizeAbout({ item, timer }) {
  const meta = getPrizeMeta(item)

  return (
    <section className="vn-about" aria-labelledby="about-prize">
      <div className="vn-about-img">
        <img src={item.image} alt={item.name} loading="lazy" />
      </div>

      <div className="vn-about-body">
        <span className="vx-label">ABOUT THE PRIZE</span>
        <h2 id="about-prize">{item.name}</h2>
        <p>{item.description}</p>

        <dl className="vn-about-facts">
          <div><dt>Prize value</dt><dd>{item.value}</dd></div>
          <div><dt>Winners</dt><dd>{item.winners}</dd></div>
          <div><dt>Participants</dt><dd>{money(item.participants)}+</dd></div>
          <div>
            <dt>{timer.status === 'ENDED' ? 'Status' : 'Ends in'}</dt>
            <dd>{timer.status === 'ENDED' ? 'Ended' : `${timer.days}d ${timer.hours}h`}</dd>
          </div>
          <div><dt>Prize type</dt><dd>{PRIZE_TYPE_LABEL[meta.type]}</dd></div>
          <div className="wide"><dt>Delivery / claim</dt><dd>{meta.claimInfo}</dd></div>
        </dl>
      </div>
    </section>
  )
}

function GiveawayTimeline() {
  return (
    <section className="vn-block" aria-labelledby="how-gw-works">
      <div className="vn-block-head">
        <span className="vx-label">STEP BY STEP</span>
        <h2 id="how-gw-works">How This Giveaway Works</h2>
      </div>

      <ol className="vn-timeline">
        {GIVEAWAY_STEPS.map((s, i) => {
          const Icon = s.icon

          return (
            <li key={s.title}>
              <span className="vn-tl-dot"><Icon size={18} /></span>
              <div>
                <small>{String(i + 1).padStart(2, '0')}</small>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function ParticipationRules({ item }) {
  const rules = [
    { label: 'One participation per user', ok: true },
    { label: 'Multiple entries', ok: false, note: 'Not allowed (demo wording)' },
    { label: 'Re-entry after joining', ok: false, note: 'Not allowed (demo wording)' },
    { label: 'Additional entries through tasks', ok: true, note: 'Allowed after joining' }
  ]

  return (
    <section className="vn-block" aria-labelledby="part-rules">
      <div className="vn-block-head">
        <span className="vx-label">PARTICIPATION</span>
        <h2 id="part-rules">Giveaway Participation Rules</h2>
        <p>
          Mock/demo wording for {item.name}. Final rules will be inserted once VELOOP confirms them.
        </p>
      </div>

      <ul className="vn-checks">
        {rules.map(r => (
          <li key={r.label} className={r.ok ? 'yes' : 'no'}>
            <span>{r.ok ? <Check size={14} /> : <X size={14} />}</span>
            <strong>{r.label}</strong>
            {r.note && <small>{r.note}</small>}
          </li>
        ))}
      </ul>
    </section>
  )
}

function TermsSection({ item }) {
  const terms = buildTerms(item)

  return (
    <section className="vn-block" id="terms" aria-labelledby="terms-title">
      <div className="vn-block-head">
        <span className="vx-label">PLEASE READ</span>
        <h2 id="terms-title">Important Terms &amp; Conditions</h2>
      </div>

      <div className="vn-terms">
        {terms.map(t => (
          <article key={t.title} className={t.placeholder ? 'vn-term placeholder' : 'vn-term'}>
            <h3><FileText size={15} /> {t.title}</h3>
            <p>{t.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function ImportantInfo({ item }) {
  const meta = getPrizeMeta(item)

  const rows = [
    ['Entry currency', item.currency],
    ['Entry amount', `${money(item.fee)} ${item.currency}`],
    ['Giveaway duration', `${fmtDate(new Date(item.startDate).getTime())} – ${fmtDate(new Date(item.endDate).getTime())}`],
    ['Number of winners', item.winners],
    ['Prize details', `${item.name} · ${item.value}`],
    ['Winner selection', 'After the giveaway ends, per platform rules'],
    ['Claim requirements', meta.claimInfo],
    ['Account eligibility', 'Registered account with sufficient balance'],
    ['Fraud prevention', 'Suspicious activity may be disqualified'],
    ['Platform rules', 'VELOOP Rewards platform rules apply']
  ]

  return (
    <section className="vn-block" aria-label="Important information">
      <Accordion
        items={[{
          q: 'Important Information',
          a: (
            <>
              <p>
                Please review the giveaway rules and participation requirements carefully before joining.
              </p>

              <dl className="vn-info-list">
                {rows.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </>
          )
        }]}
      />
    </section>
  )
}

function DetailFooter() {
  return (
    <footer className="vn-detail-footer" id="support">
      <div className="vn-df-top">
        <Link to="/" className="brand">
          <span className="brand-mark"><Gift size={18} /></span>
          <span>VELOOP<span className="brand-light"> REWARDS</span></span>
        </Link>

        <nav aria-label="Giveaway footer links">
          <Link to="/">Giveaway Home</Link>
          <a href="/#rules">Rules</a>
          <a href="#terms">Terms</a>
          <a href="#terms">Privacy</a>
          <a href="#support">Support</a>
        </nav>
      </div>

      <p className="vn-df-help">
        <Headphones size={15} /> Have questions? Contact VELOOP Rewards support.
      </p>

      <small>© 2026 VELOOP Rewards · Frontend demonstration · Sample data only</small>
    </footer>
  )
}

function DetailInner({ item, onSignIn, user, joined, onJoin }) {
  const navigate = useNavigate()
  const { bucket, toggleNotify } = useApp()

  const [confirm, setConfirm] = useState(false)
  const [success, setSuccess] = useState(false)
  const [loginReq, setLoginReq] = useState(false)
  const [earn, setEarn] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  const timer = useGiveawayStatus(item)
  const isJoined = joined.includes(item.id)

  const balance = getBalance(user, bucket, item.currency)
  const fee = `${money(item.fee)} ${item.currency}`
  const cost = { currency: item.currency, fee: item.fee }

  const scrollEntries = () =>
    document.getElementById('entries')?.scrollIntoView({ behavior: 'smooth' })

  const closeSuccess = () => {
    setSuccess(false)
    setTimeout(scrollEntries, 80)
  }

  return (
    <main className="detail-page">
      <div className="detail-wrap">
        <Link to="/" className="back-link vn-back">
          <ChevronLeft size={17} />
          <span className="vn-back-full">Giveaway Home</span>
          <span className="vn-back-short">Giveaway</span>
        </Link>

        <div className="detail-grid">
          <div className="detail-visual">
            <span className="vn-coin c1" aria-hidden="true" />
            <span className="vn-coin c2" aria-hidden="true" />
            <span className="vn-coin c3" aria-hidden="true" />
            <span className="vn-glow" aria-hidden="true" />

            <img src={item.image} alt={item.name} />

            <span className="detail-image-tag">
              <Sparkles size={14} />
              EXCLUSIVE GIVEAWAY
            </span>
          </div>

          <div className="detail-info">
            <div className="section-kicker">
              {item.category} · VELOOP EXCLUSIVE
            </div>

            <div className={`detail-status ${timer.status.toLowerCase()}-label`}>
              <i />
              {timer.status === 'ACTIVE'
                ? 'GIVEAWAY LIVE'
                : timer.status === 'UPCOMING'
                  ? 'UPCOMING GIVEAWAY'
                  : 'GIVEAWAY ENDED'}
            </div>

            <h1>{item.name}</h1>

            <p>
              {item.description} Join this exclusive giveaway for a chance to win {item.name}.
            </p>

            <div className="detail-value">
              <span>PRIZE VALUE</span>
              <strong>{item.value}</strong>
            </div>

            <div className="detail-countdown">
              <div>
                <Clock3 size={16} />
                {timer.status === 'ACTIVE'
                  ? 'TIME LEFT TO ENTER'
                  : timer.status === 'UPCOMING'
                    ? 'GIVEAWAY STARTS IN'
                    : 'GIVEAWAY STATUS'}
              </div>

              <Countdown giveaway={item} />
            </div>

            <div className="detail-facts">
              <div>
                <span>ENTRY FEE</span>
                <strong>{fee}</strong>
              </div>

              <div>
                <span>NUMBER OF WINNERS</span>
                <strong>{item.winners}</strong>
              </div>

              <div>
                <span>ENTRIES SO FAR</span>
                <strong>{money(item.participants)}</strong>
              </div>
            </div>

            <div className="detail-progress">
              <div>
                <span>Participation progress</span>
                <strong>
                  {Math.round(Math.min(
                    100,
                    item.participants / item.capacity * 100
                  ))}%
                </strong>
              </div>

              <div className="progress-track">
                <span
                  style={{
                    width: `${Math.min(
                      100,
                      item.participants / item.capacity * 100
                    )}%`
                  }}
                />
              </div>
            </div>

            <JoinPanel
              item={item}
              status={timer.status}
              user={user}
              bucket={bucket}
              isJoined={isJoined}
              notified={bucket.notify.includes(item.id)}
              onLogin={() => setLoginReq(true)}
              onJoin={() => setConfirm(true)}
              onEarn={() => setEarn(true)}
              onNotify={() => (user ? toggleNotify(item.id) : setLoginReq(true))}
              onViewWinners={() => navigate('/winners')}
              onViewStatus={scrollEntries}
            />

            {timer.status !== 'ENDED' && (
              <EntriesPanel
                giveawayId={item.id}
                enabled={timer.status === 'ACTIVE'}
                joined={isJoined}
              />
            )}

            <div className="detail-note">
              <ShieldCheck size={15} />
              Review the entry details before confirming.
              Demo participation is stored only in this browser.
            </div>
          </div>
        </div>

        {/* PRIZE DETAILS, HOW IT WORKS, RULES, TERMS */}

        <PrizeAbout item={item} timer={timer} />
        <GiveawayTimeline />
        <ParticipationRules item={item} />
        <TermsSection item={item} />
        <ImportantInfo item={item} />

        {/* DETAIL RULES */}

        <div className="detail-rules">
          <div>
            <ShieldCheck />
            <strong>Fair participation</strong>
            <span>One demo entry per reward, per browser.</span>
          </div>

          <div>
            <Wallet />
            <strong>Entry details</strong>
            <span>{money(item.fee)} {item.currency} sample entry fee.</span>
          </div>

          <div>
            <Trophy />
            <strong>Winner announcement</strong>
            <span>Check the Winners tab once the giveaway ends.</span>
          </div>
        </div>

        <DetailFooter />
      </div>

      {/* LOGIN REQUIRED MODAL */}

      {loginReq && (
        <LoginRequiredModal onClose={() => setLoginReq(false)} />
      )}

      {/* EARN MORE MODAL */}

      {earn && (
        <EarnModal currency={item.currency} onClose={() => setEarn(false)} />
      )}

      {/* CONFIRMATION MODAL */}

      {confirm && (
        <Modal
          title="Confirm Participation"
          subtitle={`Confirm your sample entry for ${item.name}.`}
          onClose={() => setConfirm(false)}
        >
          <div className="confirm-summary">
            <img src={item.image} alt={item.name} />

            <div>
              <strong>{item.name}</strong>
              <span>Entry fee · {fee}</span>
            </div>
          </div>

          <dl className="vn-confirm-rows">
            <div><dt>Entry Fee</dt><dd>{fee}</dd></div>
            <div><dt>Your Balance</dt><dd>{money(balance)} {item.currency}</dd></div>
            <div className="strong">
              <dt>Balance After Joining</dt>
              <dd>{money(Math.max(0, balance - item.fee))} {item.currency}</dd>
            </div>
          </dl>

          <p className="demo-disclaimer">
            By continuing, you confirm that you have reviewed the giveaway rules and terms.
            Demo only: no real currency is charged and no actual entry is submitted.
          </p>

          {failed && (
            <p className="form-error">
              We couldn't record your entry. Check your balance and try again.
            </p>
          )}

          <div className="vn-modal-actions row">
            <button className="vn-btn-ghost" onClick={() => setConfirm(false)}>
              Cancel
            </button>

            <button
              className="button-primary modal-action"
              disabled={busy}
              onClick={async () => {
                setBusy(true)
                setFailed(false)
                const ok = await onJoin(item.id, cost)
                setBusy(false)

                if (ok) {
                  setConfirm(false)
                  setSuccess(true)
                } else {
                  setFailed(true)
                }
              }}
            >
              {busy
                ? <><span className="vx-spin" /> Joining…</>
                : <>Confirm &amp; Join <ArrowRight size={16} /></>}
            </button>
          </div>
        </Modal>
      )}

      {/* SUCCESS MODAL */}

      {success && (
        <Modal
          title="You're In!"
          subtitle={`Your participation for the ${item.name} giveaway has been successfully recorded.`}
          onClose={closeSuccess}
          className="vn-success-modal"
        >
          <div className="success-mark">
            <Check size={30} />
          </div>

          <p className="vn-success-fee">
            Entry Fee: <strong>{fee}</strong>
          </p>
          <p className="vn-success-luck">Good luck! 🍀</p>

          <button className="button-primary modal-action" onClick={closeSuccess}>
            View Giveaway <ArrowRight size={16} />
          </button>
        </Modal>
      )}
    </main>
  )
}

// ==========================================
// WINNERS PAGE  (features 21, 22, 24, 25, 26, 33)
// ==========================================

function WinnersGrid({ prizes, winnerList, myId }) {
  return (
    <div className="vx-wgroups">
      {prizes.map(p => {
        const list = winnerList.filter(w => w.prizeId === p.id)

        return (
          <section className="vx-wgroup" key={p.id}>
            <header>
              <img src={p.image} alt="" loading="lazy" />
              <div>
                <span className="vx-label">{p.positionLabel}</span>
                <h4>{p.name}</h4>
              </div>
              <span className="vx-badge">
                <Trophy size={13} />
                {p.winnerCount} {p.winnerCount === 1 ? 'Winner' : 'Winners'}
              </span>
            </header>

            <div className="vx-wchips">
              {list.map(w => (
                <span
                  key={w.userId}
                  className={`vx-wchip ${w.userId === myId ? 'me' : ''}`}
                >
                  <i>VE</i>
                  {maskId(w.userId)}
                  {w.userId === myId && <em>You</em>}
                </span>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

// Polished, controlled reveal of the top prize winner
function WinnerReveal({ campaign, winnerList, myId }) {
  const prize = campaign.prizes[0]
  const list = prize ? winnerList.filter(w => w.prizeId === prize.id) : []

  if (!prize || !list.length) return null

  return (
    <section className="vn-reveal" aria-label="Winner revealed">
      <div className="vn-reveal-img">
        <img src={prize.image} alt={prize.name} />
      </div>

      <div className="vn-reveal-copy">
        <span className="vx-label"><Sparkles size={13} /> WINNER REVEALED</span>
        <h3>{prize.name} winner</h3>

        <div className="vn-reveal-ids">
          {list.map(w => (
            <span key={w.userId}>
              {maskId(w.userId)}
              {w.userId === myId && <em>You</em>}
            </span>
          ))}
        </div>

        <p>Selected after the giveaway closed. Winner IDs are masked to protect privacy.</p>
      </div>
    </section>
  )
}

function CurrentWinnersTab({ onShowPrevious }) {
  const {
    campaign, stage, user, winnersData, myWin, openSignIn,
    stageOverride, bucket, joinGiveaway, toggleNotify, loadError, reload
  } = useApp()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)

  if (loadError) return <ErrorState onRetry={reload} />

  if (!campaign) return <div className="vx-skel tall" aria-busy="true" />

  const newCycle = stageOverride === 'NEXT'
  const isJoined = bucket.joined.includes(campaign.id)

  // ---------- ACTIVE: never show winners ----------
  if (stage === 'ACTIVE') {
    return (
      <div className="vx-stack">
        <section className="vx-card vx-live-notice">
          <span className="vx-chip green"><i /> LIVE</span>
          <h3>{newCycle ? 'A new giveaway is live' : 'Giveaway is still live'}</h3>
          <p>Winners will be announced after the giveaway ends.</p>

          <dl className="vx-status-list">
            <div>
              <dt>Current Giveaway</dt>
              <dd>{campaign.title}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className="live"><i /> LIVE</dd>
            </div>
            <div>
              <dt>Winner announcement</dt>
              <dd>Coming after the giveaway ends.</dd>
            </div>
          </dl>

          <span className="vx-label">GIVEAWAY ENDS IN</span>
          <CountdownBlocks target={campaign.endDate} label="Time until giveaway ends" />

          <ParticipationCTA
            status="ACTIVE"
            user={user}
            isJoined={isJoined}
            busy={busy}
            onLogin={openSignIn}
            onJoin={async () => {
              setBusy(true)
              await joinGiveaway(campaign.id)
              setBusy(false)
            }}
            onNotify={() => toggleNotify(campaign.id)}
            onViewWinners={() => {}}
          />

          {newCycle && (
            <button className="vx-inline-link as-button" onClick={onShowPrevious}>
              Looking for last giveaway's winners? Open Previous Winners <ArrowRight size={15} />
            </button>
          )}
        </section>

        <div className="vx-subhead">
          <h3>How winners will be distributed</h3>
          <span>Configured per giveaway</span>
        </div>

        <PrizeDistribution prizes={campaign.prizes} />
      </div>
    )
  }

  // ---------- SELECTING ----------
  if (stage === 'SELECTING') {
    return (
      <div className="vx-stack">
        <section className="vx-card vx-selecting">
          <span className="vx-spin huge" />
          <span className="vx-chip orange"><i /> ENDED</span>
          <h3>Giveaway ended — selecting winners</h3>
          <p>
            Entries are closed. We're verifying and drawing the winners now.
            This page will update automatically.
          </p>
        </section>

        <NextGiveawayCard next={campaign.nextGiveaway} />
      </div>
    )
  }

  // ---------- ANNOUNCED ----------
  return (
    <div className="vx-stack">
      {myWin && <WinnerClaimSection myWin={myWin} />}

      {!myWin && user && (
        <section className="vx-nowin">
          <div>
            <h3>Thanks for participating!</h3>
            <p>Winners have been announced. Better luck next time — keep participating for the next giveaway.</p>
          </div>

          <button
            className="button-primary vx-cta"
            onClick={() => navigate('/#giveaways')}
          >
            Explore Next Giveaway <ArrowRight size={16} />
          </button>
        </section>
      )}

      {!user && (
        <section className="vx-nowin">
          <div>
            <h3>Think you won?</h3>
            <p>Login to check your winner status and claim your prize.</p>
          </div>

          <button className="button-primary vx-cta" onClick={openSignIn}>
            <LogIn size={16} /> Login to Participate
          </button>
        </section>
      )}

      <WinnerReveal
        campaign={campaign}
        winnerList={winnersData.winners}
        myId={user?.id}
      />

      <div className="vx-subhead">
        <h3>{campaign.title} — winners</h3>
        <span>
          {winnersData.winners.length} winners · IDs are masked for privacy
        </span>
      </div>

      <WinnersGrid
        prizes={campaign.prizes}
        winnerList={winnersData.winners}
        myId={user?.id}
      />

      <NextGiveawayCard next={campaign.nextGiveaway} />
    </div>
  )
}

const STATUS_TONE = {
  'Prize delivered': 'green',
  Processing: 'orange',
  'Claim pending': 'violet'
}

function PreviousWinnersTab() {
  const { previous, previousLoaded, loadError, reload } = useApp()
  const [cat, setCat] = useState('ALL')

  const categories = useMemo(
    () => ['ALL', ...new Set(previous.flatMap(g => g.winners.map(w => w.category)))],
    [previous]
  )

  if (loadError) return <ErrorState onRetry={reload} />

  if (!previousLoaded) return <div className="vx-skel tall" aria-busy="true" />

  if (!previous.length) {
    return (
      <EmptyState
        icon={Trophy}
        title="No Previous Winners"
        text="Previous winners will appear here after a giveaway is completed."
      />
    )
  }

  return (
    <div className="vx-stack">
      <div className="vx-filters">
        {categories.map(c => (
          <button
            key={c}
            className={cat === c ? 'vx-fchip active' : 'vx-fchip'}
            onClick={() => setCat(c)}
          >
            {c === 'ALL' ? 'All categories' : c.toLowerCase().replace(/\b\w/g, m => m.toUpperCase())}
          </button>
        ))}
      </div>

      {previous.map(g => {
        const rows = g.winners.filter(w => cat === 'ALL' || w.category === cat)
        if (!rows.length) return null

        return (
          <section className="vx-hgroup" key={g.id}>
            <header>
              <div>
                <span className="vx-label">PREVIOUS GIVEAWAY</span>
                <h3>{g.title}</h3>
              </div>
              <span className="vx-date"><Calendar size={14} /> {g.endedOn}</span>
            </header>

            <div className="vx-hrows">
              {rows.map((w, i) => (
                <article className="vx-hrow" key={`${g.id}-${i}`}>
                  <span className="vx-avatar">VE</span>

                  <div className="vx-hcell id">
                    <small>Winner</small>
                    <strong>{w.maskedId}</strong>
                  </div>

                  <div className="vx-hcell">
                    <small>Won</small>
                    <strong>{w.prize}</strong>
                  </div>

                  <div className="vx-hcell">
                    <small>Category</small>
                    <span className="vx-type">{w.category}</span>
                  </div>

                  <div className="vx-hcell">
                    <small>Date</small>
                    <strong>{w.date}</strong>
                  </div>

                  <span className={`vx-status ${STATUS_TONE[w.status] || 'violet'}`}>
                    {w.status}
                  </span>
                </article>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

function WinnersPage() {
  const { stage, stageOverride } = useApp()
  const [params, setParams] = useSearchParams()

  const tab = params.get('tab') === 'previous' ? 'previous' : 'current'
  const setTab = t => setParams(t === 'previous' ? { tab: 'previous' } : {})

  return (
    <main className="vx-page">
      <div className="vx-page-hero">
        <div className="vx-kicker">THEY MADE THE LIST</div>
        <h1>
          Winners <em>&amp; celebrations</em>
        </h1>
        <p>
          Every giveaway follows the same clear journey — from the live countdown
          to the winner announcement.
        </p>
      </div>

      <LifecycleStepper stage={stage} newCycle={stageOverride === 'NEXT'} />

      <div className="vx-tabs" role="tablist">
        <button
          role="tab"
          aria-selected={tab === 'current'}
          className={tab === 'current' ? 'vx-tab active' : 'vx-tab'}
          onClick={() => setTab('current')}
        >
          <Trophy size={16} /> Winners
        </button>

        <button
          role="tab"
          aria-selected={tab === 'previous'}
          className={tab === 'previous' ? 'vx-tab active' : 'vx-tab'}
          onClick={() => setTab('previous')}
        >
          <Clock3 size={16} /> Previous Winners
        </button>
      </div>

      <div className="vx-tabpanel" role="tabpanel" key={tab}>
        {tab === 'current'
          ? <CurrentWinnersTab onShowPrevious={() => setTab('previous')} />
          : <PreviousWinnersTab />}
      </div>
    </main>
  )
}

// ==========================================
// LOGIN / SIGN-UP PAGE  (/login)
// ==========================================

function LoginPage() {
  const { user, signInWith } = useApp()
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()

  const signup = params.get('mode') === 'signup'
  const from = location.state?.from || '/'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [accountId, setAccountId] = useState(DEMO_ACCOUNTS[0].id)
  const [error, setError] = useState('')

  const bal = DEMO_BALANCES[accountId] || DEFAULT_BALANCE

  const submit = e => {
    e.preventDefault()

    if (signup && name.trim().length < 2) {
      setError('Enter your name.')
      return
    }

    const err = signInWith({ name, email, accountId })

    if (err) {
      setError(err)
      return
    }

    navigate(from, { replace: true })
  }

  return (
    <main className="vn-login-page">
      <section className="vn-login-card">
        <div className="modal-kicker">
          <Sparkles size={14} /> VELOOP REWARDS
        </div>

        <h1>{signup ? 'Create your account' : 'Welcome back'}</h1>

        <p className="modal-subtitle">
          {signup
            ? 'Create a demo account to participate in giveaways.'
            : 'Login to participate, earn entries and claim prizes.'}
        </p>

        {user && (
          <p className="vn-login-already">
            <Check size={14} /> You're signed in as {user.name}.{' '}
            <Link to={from}>Continue</Link>
          </p>
        )}

        <form className="signin-form" onSubmit={submit} noValidate>
          {signup && (
            <label>
              Your name
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="How should we call you?"
                autoComplete="name"
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>

          <label>
            Demo account
            <select value={accountId} onChange={e => setAccountId(e.target.value)}>
              {DEMO_ACCOUNTS.map(a => (
                <option key={a.id} value={a.id}>{a.label}</option>
              ))}
            </select>
          </label>

          <p className="vn-login-balance">
            <Wallet size={14} /> Demo balance:{' '}
            {money(bal.VEs)} VEs · {money(bal.SVEs)} SVEs · {money(bal.Tokens)} Tokens
          </p>

          {error && <p className="form-error" role="alert">{error}</p>}

          <button className="button-primary modal-action" type="submit">
            {signup ? 'Create Account' : 'Login'} <ArrowRight size={16} />
          </button>

          <p className="form-footnote">
            Demo sign-in only. No account is created and no password is collected.
          </p>
        </form>

        <button
          type="button"
          className="vn-login-switch"
          onClick={() => setParams(signup ? {} : { mode: 'signup' }, { state: location.state })}
        >
          {signup ? 'Already have an account? Login' : 'New here? Create an account'}
        </button>

        <Link to="/" className="vn-login-back"><ChevronLeft size={15} /> Giveaway Home</Link>
      </section>
    </main>
  )
}

// ==========================================
// DEMO CONTROLS (simulate lifecycle, users, claim states)
// ==========================================

const STAGE_OPTIONS = [
  ['AUTO', 'Auto'],
  ['ACTIVE', 'Live'],
  ['SELECTING', 'Selecting'],
  ['ANNOUNCED', 'Winners'],
  ['NEXT', 'New giveaway']
]

const CLAIM_OPTIONS = [
  ['AUTO', 'Auto'],
  ['NOT_SUBMITTED', 'Not submitted'],
  ['SUBMITTED', 'Submitted'],
  ['PROCESSING', 'Processing'],
  ['COMPLETED', 'Delivered'],
  ['EXPIRED', 'Expired']
]

function DemoPanel() {
  const {
    user, setDemoUser, stageOverride, setStageOverride,
    claimOverride, setClaimOverride, resetDemo
  } = useApp()
  const [open, setOpen] = useState(false)

  return (
    <aside className={`vx-demo ${open ? 'open' : ''}`}>
      <button
        className="vx-demo-toggle"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-label="Toggle demo controls"
      >
        <SlidersHorizontal size={18} />
        <span>Demo controls</span>
      </button>

      {open && (
        <div className="vx-demo-body">
          <div className="vx-demo-group">
            <span>Giveaway stage</span>
            <div className="vx-seg">
              {STAGE_OPTIONS.map(([v, l]) => (
                <button
                  key={v}
                  className={stageOverride === v ? 'active' : ''}
                  onClick={() => setStageOverride(v)}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div className="vx-demo-group">
            <span>Logged-in user</span>
            <select
              value={user?.id || ''}
              onChange={e => setDemoUser(e.target.value || null)}
            >
              <option value="">Logged out</option>
              {DEMO_ACCOUNTS.map(a => (
                <option key={a.id} value={a.id}>{a.label}</option>
              ))}
            </select>
          </div>

          <div className="vx-demo-group">
            <span>Winner claim state</span>
            <div className="vx-seg">
              {CLAIM_OPTIONS.map(([v, l]) => (
                <button
                  key={v}
                  className={claimOverride === v ? 'active' : ''}
                  onClick={() => setClaimOverride(v)}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <button className="vx-demo-reset" onClick={resetDemo}>
            <RotateCcw size={14} /> Reset demo data
          </button>
        </div>
      )}
    </aside>
  )
}

// ==========================================
// SCROLL MANAGER
// ==========================================

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))

      if (el) {
        const t = setTimeout(
          () => el.scrollIntoView({ behavior: 'smooth' }),
          80
        )
        return () => clearTimeout(t)
      }
    }

    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

// ==========================================
// MAIN APP SHELL
// ==========================================

function AppShell() {
  const [user, setUser] = useState(getSavedUser)
  const [bucket, setBucket] = useState(() => readBucket(getSavedUser()?.id))
  const [modal, setModal] = useState(false)

  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [accountId, setAccountId] = useState(DEMO_ACCOUNTS[0].id)
  const [error, setError] = useState('')

  const [stageOverride, setStageOverride] = useState('AUTO')
  const [claimOverride, setClaimOverride] = useState('AUTO')

  const [campaign, setCampaign] = useState(null)
  const [stage, setStage] = useState('ACTIVE')
  const [winnersData, setWinnersData] = useState({ published: false, winners: [] })
  const [previous, setPrevious] = useState([])
  const [previousLoaded, setPreviousLoaded] = useState(false)

  // Friendly load error + retry (never show raw API errors)
  const [loadError, setLoadError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  const reload = useCallback(() => {
    setLoadError(false)
    setReloadKey(k => k + 1)
  }, [])

  // GET /giveaways/current
  useEffect(() => {
    let alive = true
    api.getCurrent({ cycle: stageOverride === 'NEXT' ? 'NEXT' : 'CURRENT' })
      .then(c => alive && setCampaign(c))
      .catch(() => alive && setLoadError(true))
    return () => { alive = false }
  }, [stageOverride, reloadKey])

  // GET /giveaways/:id/winners
  useEffect(() => {
    if (!campaign) return undefined
    let alive = true
    api.getWinners(campaign.id)
      .then(w => alive && setWinnersData(w))
      .catch(() => alive && setLoadError(true))
    return () => { alive = false }
  }, [campaign])

  // GET /giveaways/previous
  useEffect(() => {
    let alive = true
    api.getPrevious({ includeCurrent: stageOverride === 'NEXT' })
      .then(p => {
        if (!alive) return
        setPrevious(p)
        setPreviousLoaded(true)
      })
      .catch(() => alive && setLoadError(true))
    return () => { alive = false }
  }, [stageOverride, reloadKey])

  // GET /giveaways/my-status
  useEffect(() => {
    let alive = true
    api.getMyStatus(user?.id).then(b => alive && setBucket(b))
    return () => { alive = false }
  }, [user?.id])

  // Lifecycle stage ticker (only re-renders when the stage string changes)
  useEffect(() => {
    if (!campaign) return undefined

    const compute = () =>
      setStage(resolveStage(campaign, Date.now(), stageOverride))

    compute()
    const t = setInterval(compute, 1000)
    return () => clearInterval(t)
  }, [campaign, stageOverride])

  // Never expose winners unless the giveaway has actually announced them
  const publishedWinners = useMemo(
    () => (stage === 'ANNOUNCED' && winnersData.published
      ? winnersData
      : { published: false, winners: [] }),
    [stage, winnersData]
  )

  // currentUserId === winner.userId
  const myWin = useMemo(
    () => (user
      ? publishedWinners.winners.find(w => w.userId === user.id) || null
      : null),
    [user, publishedWinners]
  )

  // SIGN OUT

  const signOut = useCallback(() => {
    try { localStorage.removeItem(SESSION_KEY) } catch { /* ignore */ }
    setUser(null)
  }, [])

  const setDemoUser = useCallback(id => {
    if (!id) {
      signOut()
      return
    }

    const acc = DEMO_ACCOUNTS.find(a => a.id === id)
    const next = { id, name: acc?.name || id }
    saveSession(next)
    setUser(next)
  }, [signOut])

  // SIGN IN (modal)

  const signIn = e => {
    e.preventDefault()

    if (!email.includes('@') || !email.includes('.')) {
      setError('Enter a valid email address.')
      return
    }

    const display = name.trim() || email.split('@')[0]
    const next = { id: accountId, name: display }

    saveSession(next)
    setUser(next)
    setModal(false)
    setError('')
  }

  // SIGN IN (/login page) – returns an error string or ''

  const signInWith = useCallback(({ name: n, email: em, accountId: id }) => {
    if (!em.includes('@') || !em.includes('.')) return 'Enter a valid email address.'

    const next = { id, name: n.trim() || em.split('@')[0] }
    saveSession(next)
    setUser(next)
    return ''
  }, [])

  // POST /giveaways/:id/join   (optional cost = { currency, fee })

  const join = useCallback(async (id, cost) => {
    const item = giveaways.find(g => g.id === id)

    // Only validate original cards; campaign access is gated by the CTA/stage
    if (item && getStaticStatus(item) !== 'ACTIVE') return false

    // Currency-specific balance validation (VEs / SVEs / Tokens)
    if (cost) {
      if (!user) return false
      if (getBalance(user, readBucket(user.id), cost.currency) < cost.fee) return false
    }

    setBucket(await api.join(id, user?.id, cost))
    return true
  }, [user])

  // POST /wallet/earn (demo top-up)

  const addBonus = useCallback(async currency => {
    setBucket(await api.addBonus(user?.id, currency, EARN_BONUS[currency] || 100))
  }, [user?.id])

  const completeTask = useCallback(async (id, taskId) => {
    setBucket(await api.completeTask(id, user?.id, taskId))
  }, [user?.id])

  const toggleNotify = useCallback(async id => {
    setBucket(await api.notify(id, user?.id))
  }, [user?.id])

  // POST /giveaways/:id/claim

  const submitClaim = useCallback(async (id, payload) => {
    const next = await api.claim(id, user?.id, payload)
    setClaimOverride('AUTO')
    setBucket(next)
  }, [user?.id])

  const resetDemo = useCallback(() => {
    try { localStorage.removeItem(STORE_KEY) } catch { /* ignore */ }
    setBucket(emptyBucket())
    setStageOverride('AUTO')
    setClaimOverride('AUTO')
  }, [])

  const ctx = useMemo(() => ({
    user, bucket, campaign, stage, winnersData: publishedWinners, previous,
    previousLoaded, loadError, reload, myWin, stageOverride, setStageOverride,
    claimOverride, setClaimOverride,
    openSignIn: () => setModal(true),
    signOut, setDemoUser, signInWith, joinGiveaway: join, addBonus,
    completeTask, toggleNotify, submitClaim, resetDemo
  }), [
    user, bucket, campaign, stage, publishedWinners, previous, previousLoaded,
    loadError, reload, myWin, stageOverride, claimOverride, signOut,
    setDemoUser, signInWith, join, addBonus, completeTask, toggleNotify,
    submitClaim, resetDemo
  ])

  return (
    <AppContext.Provider value={ctx}>
      <ScrollManager />

      <Header
        user={user}
        onSignIn={() => setModal(true)}
        onSignOut={signOut}
      />

      <Routes>
        <Route
          path="/"
          element={<Home joined={bucket.joined} />}
        />

        <Route
          path="/giveaway/:id"
          element={
            <Detail
              user={user}
              onSignIn={() => setModal(true)}
              joined={bucket.joined}
              onJoin={join}
            />
          }
        />

        <Route path="/winners" element={<WinnersPage />} />

        <Route path="/login" element={<LoginPage />} />
      </Routes>

      <DemoPanel />

      {/* SIGN IN MODAL */}

      {modal && (
        <Modal
          title="Welcome to the good stuff."
          subtitle="Enter your details to continue with this local demo."
          onClose={() => setModal(false)}
        >
          <form className="signin-form" onSubmit={signIn}>
            <label>
              Your name
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="How should we call you?"
              />
            </label>

            <label>
              Email address
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>

            <label>
              Demo account
              <select
                value={accountId}
                onChange={e => setAccountId(e.target.value)}
              >
                {DEMO_ACCOUNTS.map(a => (
                  <option key={a.id} value={a.id}>{a.label}</option>
                ))}
              </select>
            </label>

            {error && <p className="form-error">{error}</p>}

            <button className="button-primary modal-action" type="submit">
              Continue <ArrowRight size={16} />
            </button>

            <p className="form-footnote">
              Demo sign-in only. No account is created
              and no password is collected. The demo account decides
              whether you appear on the winner list.
            </p>
          </form>
        </Modal>
      )}
    </AppContext.Provider>
  )
}

// ==========================================
// APP ENTRY
// ==========================================

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
