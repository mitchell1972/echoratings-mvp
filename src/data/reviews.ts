export interface Review {
  id: string;
  platform: 'google' | 'yelp' | 'facebook' | 'tripadvisor' | 'trustpilot';
  author: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
  responded: boolean;
  aiResponse?: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  flagged: boolean;
}

export interface BusinessProfile {
  name: string;
  category: string;
  overallRating: number;
  totalReviews: number;
  platforms: PlatformStats[];
  plan: 'starter' | 'growth' | 'enterprise';
}

export interface PlatformStats {
  platform: string;
  icon: string;
  rating: number;
  reviews: number;
  connected: boolean;
  trend: number;
}

export interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  action: string;
  active: boolean;
  responses: number;
}

export const platformIcons: Record<string, string> = {
  google: '🔵',
  yelp: '🔴',
  facebook: '🟦',
  tripadvisor: '🟢',
  trustpilot: '⭐',
};

export const platformColors: Record<string, string> = {
  google: 'bg-blue-500',
  yelp: 'bg-red-500',
  facebook: 'bg-indigo-600',
  tripadvisor: 'bg-emerald-500',
  trustpilot: 'bg-green-600',
};

export const business: BusinessProfile = {
  name: 'Sunrise Dental Care',
  category: 'Healthcare / Dental',
  overallRating: 4.3,
  totalReviews: 347,
  plan: 'growth',
  platforms: [
    { platform: 'google', icon: '🔵', rating: 4.5, reviews: 189, connected: true, trend: 0.3 },
    { platform: 'yelp', icon: '🔴', rating: 3.8, reviews: 67, connected: true, trend: -0.1 },
    { platform: 'facebook', icon: '🟦', rating: 4.6, reviews: 54, connected: true, trend: 0.2 },
    { platform: 'tripadvisor', icon: '🟢', rating: 4.1, reviews: 23, connected: false, trend: 0 },
    { platform: 'trustpilot', icon: '⭐', rating: 4.4, reviews: 14, connected: false, trend: 0.5 },
  ],
};

export const reviews: Review[] = [
  { id: 'r1', platform: 'google', author: 'Sarah M.', avatar: '👩', rating: 5, text: 'Dr. Chen was amazing! Best dental experience I have ever had. The staff was incredibly welcoming and professional. Will definitely be coming back.', date: '2026-03-17', responded: false, sentiment: 'positive', flagged: false },
  { id: 'r2', platform: 'google', author: 'Mike T.', avatar: '👨', rating: 2, text: 'Waited over 45 minutes past my appointment time. When I finally got in, the procedure was rushed. Very disappointing experience.', date: '2026-03-16', responded: false, sentiment: 'negative', flagged: true, aiResponse: 'Hi Mike, thank you for sharing your feedback. We sincerely apologize for the extended wait time — this is not the standard of care we strive for. We are reviewing our scheduling process to prevent this in the future. We would love the opportunity to make this right. Please contact our office manager at (555) 123-4567 so we can discuss how to improve your next visit.' },
  { id: 'r3', platform: 'yelp', author: 'Jessica L.', avatar: '👩‍🦰', rating: 4, text: 'Good experience overall. The office is modern and clean. Only giving 4 stars because parking was difficult to find.', date: '2026-03-15', responded: true, sentiment: 'positive', flagged: false },
  { id: 'r4', platform: 'facebook', author: 'David K.', avatar: '👨‍🦱', rating: 5, text: 'My kids actually enjoy going to the dentist now! The pediatric team is wonderful. Highly recommend for families.', date: '2026-03-14', responded: true, sentiment: 'positive', flagged: false },
  { id: 'r5', platform: 'google', author: 'Emily R.', avatar: '👩‍💼', rating: 1, text: 'Charged me for services I did not receive. Tried calling multiple times but no one returns my calls. Extremely frustrated.', date: '2026-03-13', responded: false, sentiment: 'negative', flagged: true, aiResponse: 'Hi Emily, we are very sorry to hear about this billing issue. This is unacceptable and not how we operate. Our billing manager will personally reach out to you within 24 hours to review your account and resolve this immediately. If you prefer, please call us directly at (555) 123-4567 and ask for our office manager.' },
  { id: 'r6', platform: 'yelp', author: 'Robert A.', avatar: '👨‍🔬', rating: 3, text: 'The dentist was fine but the receptionist was rude on the phone when I called to reschedule. Mixed feelings about this place.', date: '2026-03-12', responded: false, sentiment: 'neutral', flagged: false, aiResponse: 'Hi Robert, thank you for your honest feedback. We are glad your experience with our dentist was positive, but we are disappointed to hear about the interaction with our front desk staff. We take customer service very seriously and will address this with our team. We hope to provide you with a better experience next time.' },
  { id: 'r7', platform: 'google', author: 'Maria G.', avatar: '👩‍🦳', rating: 5, text: 'Been coming here for 3 years and the quality has been consistently excellent. Love the online booking system too.', date: '2026-03-11', responded: true, sentiment: 'positive', flagged: false },
  { id: 'r8', platform: 'facebook', author: 'James W.', avatar: '👨‍💻', rating: 4, text: 'Professional team and reasonable prices. The whitening treatment worked great. Only took off one star because of the wait.', date: '2026-03-10', responded: true, sentiment: 'positive', flagged: false },
  { id: 'r9', platform: 'trustpilot', author: 'Anna P.', avatar: '👩‍🎨', rating: 5, text: 'Outstanding service from start to finish. The new patient onboarding was smooth and the cleaning was thorough.', date: '2026-03-09', responded: false, sentiment: 'positive', flagged: false },
  { id: 'r10', platform: 'google', author: 'Chris B.', avatar: '👨‍🎓', rating: 2, text: 'The office needs updating. Equipment looks outdated and the chairs are uncomfortable. Staff was nice though.', date: '2026-03-08', responded: false, sentiment: 'negative', flagged: false, aiResponse: 'Hi Chris, thank you for your feedback. We appreciate you pointing this out. We are actually in the process of upgrading our equipment and furniture over the next few months. We hope you will give us another chance to provide you with a much improved experience in our updated facility.' },
];

export const automationRules: AutomationRule[] = [
  { id: 'a1', name: 'Auto-respond to 5-star reviews', trigger: 'Rating = 5 stars', action: 'Send personalized thank you', active: true, responses: 42 },
  { id: 'a2', name: 'Flag negative reviews', trigger: 'Rating <= 2 stars', action: 'Alert + Generate AI response draft', active: true, responses: 18 },
  { id: 'a3', name: 'Request review after visit', trigger: '24 hours post-appointment', action: 'Send SMS/Email review request', active: true, responses: 156 },
  { id: 'a4', name: 'Escalate billing complaints', trigger: 'Keywords: billing, charge, refund', action: 'Notify office manager', active: false, responses: 7 },
  { id: 'a5', name: 'Weekly digest', trigger: 'Every Monday 9 AM', action: 'Email summary of new reviews', active: true, responses: 12 },
];

export const weeklyData = [
  { day: 'Mon', reviews: 4, rating: 4.2, responses: 3 },
  { day: 'Tue', reviews: 6, rating: 4.5, responses: 5 },
  { day: 'Wed', reviews: 3, rating: 3.8, responses: 3 },
  { day: 'Thu', reviews: 8, rating: 4.7, responses: 6 },
  { day: 'Fri', reviews: 5, rating: 4.1, responses: 4 },
  { day: 'Sat', reviews: 2, rating: 4.9, responses: 2 },
  { day: 'Sun', reviews: 1, rating: 5.0, responses: 1 },
];
