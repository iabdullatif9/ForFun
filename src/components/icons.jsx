export const Icon = ({ children, className = 'h-5 w-5', ...rest }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} {...rest}>
    {children}
  </svg>
)

export const StarIcon = ({ className = 'h-4 w-4', filled = true }) => (
  <svg viewBox="0 0 24 24" className={className} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.5}>
    <path d="M12 2.5l2.91 6.31 6.84.7-5.14 4.78 1.49 6.86L12 17.9l-6.1 3.25 1.49-6.86L2.25 9.5l6.84-.7L12 2.5z" strokeLinejoin="round" />
  </svg>
)

export const MenuIcon = (p) => <Icon {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>
export const CloseIcon = (p) => <Icon {...p}><path d="M6 6l12 12M18 6L6 18" /></Icon>
export const ChevronRight = (p) => <Icon {...p}><path d="M9 6l6 6-6 6" /></Icon>
export const ChevronLeft = (p) => <Icon {...p}><path d="M15 6l-6 6 6 6" /></Icon>
export const ChevronDown = (p) => <Icon {...p}><path d="M6 9l6 6 6-6" /></Icon>
export const PlaneIcon = (p) => <Icon {...p}><path d="M10.5 13.5L4 16l1-2.5L4 11l6.5 1.5M14 4l6 6-7 2-2 7-3-6-7-2 13-7z" /></Icon>
export const MapPinIcon = (p) => <Icon {...p}><path d="M12 21s7-7.2 7-12a7 7 0 10-14 0c0 4.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></Icon>
export const CalendarIcon = (p) => <Icon {...p}><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M8 3v4M16 3v4M3.5 10h17" /></Icon>
export const UsersIcon = (p) => <Icon {...p}><circle cx="9" cy="8" r="3" /><path d="M3.5 20c0-3.3 2.5-6 5.5-6s5.5 2.7 5.5 6M16 8.5a2.7 2.7 0 110 5.4M19.5 20c0-2.7-1.8-5-4.3-5.8" /></Icon>
export const SearchIcon = (p) => <Icon {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></Icon>
export const MailIcon = (p) => <Icon {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5L12 13l8.5-6.5" /></Icon>
export const PhoneIcon = (p) => <Icon {...p}><path d="M5 4h3.2l1.4 4.5L7.5 10a11 11 0 005.5 5.5l1.5-2.1 4.5 1.4V18a2 2 0 01-2 2C9.6 20 4 14.4 4 7a2 2 0 011-1z" /></Icon>
export const ArrowUpIcon = (p) => <Icon {...p}><path d="M12 19V5M5 12l7-7 7 7" /></Icon>
export const CheckIcon = (p) => <Icon {...p}><path d="M5 13l4 4L19 7" /></Icon>
export const ShieldIcon = (p) => <Icon {...p}><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" /></Icon>
export const HeadsetIcon = (p) => <Icon {...p}><path d="M4 13v-1a8 8 0 1116 0v1M4 13a2 2 0 012-2h1v5H6a2 2 0 01-2-2v-1zM20 13a2 2 0 00-2-2h-1v5h1a2 2 0 002-2v-1zM9 19h4" /></Icon>
export const TagIcon = (p) => <Icon {...p}><path d="M3 12.5L11.5 4H19a2 2 0 012 2v7.5L12.5 21a1 1 0 01-1.4 0L3 13.1a1 1 0 010-1.4z" /><circle cx="14.5" cy="8.5" r="1.2" fill="currentColor" /></Icon>
export const SparkleIcon = (p) => <Icon {...p}><path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3z" /></Icon>
export const CompassIcon = (p) => <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M14.5 9.5l-2 5-5 2 2-5 5-2z" /></Icon>
export const GlobeIcon = (p) => <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a13 13 0 010 18M12 3a13 13 0 000 18" /></Icon>
export const WalletIcon = (p) => <Icon {...p}><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M16 14.5h2" /></Icon>
export const LeafIcon = (p) => <Icon {...p}><path d="M5 19c8 0 13-5 14-14-9 1-14 6-14 14z" /><path d="M5 19c0-4 2-7 5-9" /></Icon>

export const FacebookIcon = (p) => <Icon {...p}><path d="M14 9h2.5V6.5H14c-1.7 0-3 1.3-3 3V12H9v2.5h2V21h2.5v-6.5H16l.5-2.5H13.5V10c0-.6.4-1 1-1z" /></Icon>
export const InstagramIcon = (p) => <Icon {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="3.5" /><circle cx="16.8" cy="7.2" r="0.6" fill="currentColor" /></Icon>
export const TwitterIcon = (p) => <Icon {...p}><path d="M21 5.5c-.7.4-1.5.7-2.3.8a3.5 3.5 0 00-6 3.2v.7c-2.6-.1-4.9-1.3-6.5-3.3 0 0-1.7 4 2 6-1 .1-1.7 0-2.5-.4 0 2.3 1.8 4 3.8 4.4-.7.2-1.5.2-2.2.1.6 1.9 2.3 3.1 4.4 3.2A8.7 8.7 0 013 19.4a12.3 12.3 0 006.7 2c8 0 12.4-6.8 12.4-12.7v-.6c.8-.6 1.5-1.3 2-2.1-.7.3-1.5.6-2.3.7z" /></Icon>
export const WhatsappIcon = (p) => <Icon {...p}><path d="M7 17l-3.2 1 1-3.1A8 8 0 1112 20a8 8 0 01-5-1.7L7 17z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.7 0 1-.7.6-1.3l-.7-1a.7.7 0 00-.9-.2l-.6.3a4 4 0 01-2.2-2.2l.3-.6a.7.7 0 00-.2-.9l-1-.7c-.6-.4-1.3 0-1.3.6z" /></Icon>
