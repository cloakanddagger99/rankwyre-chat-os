'use client'

import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  MessageCircle, Mail, Phone, Users, Zap, Shield, TrendingUp, CheckCircle2,
  Sparkles, Globe, Briefcase, AtSign, Camera, DollarSign, HandshakeIcon,
  ArrowRight, Clock, Target, BarChart3, Headphones, Inbox, Bot, Heart,
} from 'lucide-react'

const BRAND = '#001F4D'
const BRAND_HOVER = '#0A2D66'

// ---------- Shared Nav ----------
function TopNav({ mode }: { mode: 'client' | 'agent' }) {
  const loc = useLocation()
  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to={mode === 'agent' ? '/agents' : '/'} className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: BRAND }}>
            <MessageCircle className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-lg leading-none" style={{ color: BRAND }}>Rankwyre Chat OS</div>
            {mode === 'agent' && <div className="text-xs text-gray-500 mt-0.5">Partner Portal</div>}
          </div>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          {mode === 'client' ? (
            <>
              <a href="#features" className="hover:text-gray-900">Features</a>
              <a href="#pricing" className="hover:text-gray-900">Pricing</a>
              <a href="#industries" className="hover:text-gray-900">Who It's For</a>
              <Link to="/agents" className="hover:text-gray-900">For Agents</Link>
            </>
          ) : (
            <>
              <a href="#commission" className="hover:text-gray-900">Commission</a>
              <a href="#playbook" className="hover:text-gray-900">Sales Playbook</a>
              <a href="#onboarding" className="hover:text-gray-900">Onboarding</a>
              <Link to="/" className="hover:text-gray-900">Client Site</Link>
            </>
          )}
        </div>
        <div className="flex items-center gap-3">
          {mode === 'client' ? (
            <>
              <Link to="/login"><Button variant="ghost">Sign In</Button></Link>
              <Link to="/signup"><Button style={{ backgroundColor: BRAND }}>Get Started</Button></Link>
            </>
          ) : (
            <>
              <Link to="/login"><Button variant="ghost">Agent Login</Button></Link>
              <Link to="/agents/apply"><Button style={{ backgroundColor: BRAND }}>Become a Partner</Button></Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

// ---------- CLIENT Landing ----------
function ClientLanding() {
  return (
    <div className="min-h-screen flex-1 bg-white">
      <TopNav mode="client" />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">
        <Badge className="mb-5" style={{ backgroundColor: '#E8EEF7', color: BRAND }}>
          The customer inbox for local businesses
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6" style={{ color: BRAND }}>
          Every Conversation.<br />One Inbox.
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Website chat, email, WhatsApp, Instagram DMs, and Facebook Messenger —
          all in one dashboard. Reply faster, never miss a lead.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/signup">
            <Button size="lg" className="text-base px-8" style={{ backgroundColor: BRAND }}>
              Start Free Trial
            </Button>
          </Link>
          <a href="#pricing">
            <Button size="lg" variant="outline" className="text-base px-8">See Pricing</Button>
          </a>
        </div>
        <p className="text-sm text-gray-500 mt-4">14 days free • Set up in 10 minutes • Cancel anytime</p>
      </section>

      {/* Channel strip */}
      <section className="border-y bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <p className="text-center text-sm text-gray-500 mb-6">All your customer channels, unified</p>
          <div className="flex flex-wrap items-center justify-center gap-10 text-gray-500">
            <div className="flex items-center gap-2"><MessageCircle className="w-6 h-6" /><span className="font-medium">Live Chat</span></div>
            <div className="flex items-center gap-2"><Mail className="w-6 h-6" /><span className="font-medium">Email</span></div>
            <div className="flex items-center gap-2"><Phone className="w-6 h-6" /><span className="font-medium">WhatsApp</span></div>
            <div className="flex items-center gap-2"><Camera className="w-6 h-6" /><span className="font-medium">Instagram</span></div>
            <div className="flex items-center gap-2"><Users className="w-6 h-6" /><span className="font-medium">Facebook</span></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-3" style={{ color: BRAND }}>Everything you need to talk to customers</h2>
          <p className="text-lg text-gray-600">Stop switching between six apps. Start closing more leads.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Inbox, title: 'Unified Inbox', desc: 'Every message from every channel lands in one place. Assign, tag, route.' },
            { icon: Bot, title: 'AI Auto-Replies', desc: 'Answer common questions instantly with AI that knows your business.' },
            { icon: Zap, title: 'Instant Setup', desc: 'Add live chat to your website with one line of code. WhatsApp in 5 minutes.' },
            { icon: Users, title: 'Team Collaboration', desc: 'Assign conversations, leave internal notes, @mention teammates.' },
            { icon: BarChart3, title: 'Response Analytics', desc: 'Track response time, CSAT, resolution rate. Know what\'s working.' },
            { icon: Shield, title: 'Own Your Data', desc: 'Your conversations stay on your dedicated instance. No third-party lock-in.' },
          ].map((f, i) => (
            <Card key={i} className="border-gray-200">
              <CardHeader>
                <div className="w-11 h-11 rounded-lg flex items-center justify-center mb-2" style={{ backgroundColor: '#E8EEF7' }}>
                  <f.icon className="w-5 h-5" style={{ color: BRAND }} />
                </div>
                <CardTitle className="text-lg">{f.title}</CardTitle>
                <CardDescription>{f.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-3" style={{ color: BRAND }}>Built for local businesses</h2>
            <p className="text-lg text-gray-600">Every business that talks to customers deserves better tools.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {[
              { icon: '🍽️', label: 'Restaurants' },
              { icon: '💈', label: 'Salons & Spas' },
              { icon: '🏋️', label: 'Gyms & Studios' },
              { icon: '🏠', label: 'Real Estate' },
              { icon: '🚗', label: 'Auto & Repair' },
              { icon: '🏥', label: 'Clinics & Dental' },
              { icon: '🛍️', label: 'Retail' },
              { icon: '💼', label: 'Professional Services' },
            ].map((it, i) => (
              <Card key={i} className="text-center border-gray-200">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-2">{it.icon}</div>
                  <p className="font-semibold text-sm" style={{ color: BRAND }}>{it.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3" style={{ color: BRAND }}>Simple, honest pricing</h2>
          <p className="text-lg text-gray-600">Up to 80% less than Intercom or Zendesk. No per-agent gotchas.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Starter</CardTitle>
              <CardDescription>For solo owners and new businesses</CardDescription>
              <div className="text-4xl font-bold mt-3" style={{ color: BRAND }}>$49<span className="text-base text-gray-500 font-normal">/mo</span></div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm mb-6">
                {['Up to 3 team members', 'Website live chat', 'Email inbox', '1,000 conversations/mo', 'Email support'].map((x, i) => (
                  <li key={i} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />{x}</li>
                ))}
              </ul>
              <a href="https://buy.stripe.com/3cI6oG1zveAR0ki8W83sI0l" target="_blank" rel="noopener noreferrer">
                <Button className="w-full" variant="outline">Start Free Trial</Button>
              </a>
            </CardContent>
          </Card>
          <Card className="border-2 relative" style={{ borderColor: BRAND }}>
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge style={{ backgroundColor: BRAND }}>Most Popular</Badge>
            </div>
            <CardHeader>
              <CardTitle>Pro</CardTitle>
              <CardDescription>For growing teams who need every channel</CardDescription>
              <div className="text-4xl font-bold mt-3" style={{ color: BRAND }}>$79<span className="text-base text-gray-500 font-normal">/mo</span></div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm mb-6">
                {[
                  'Up to 10 team members',
                  'Website chat + email',
                  'WhatsApp, Instagram, Facebook',
                  'Unlimited conversations',
                  'AI auto-replies',
                  'Response analytics',
                  'Priority support',
                ].map((x, i) => (
                  <li key={i} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />{x}</li>
                ))}
              </ul>
              <a href="https://buy.stripe.com/dRmdR8emh3Wdffcdco3sI0m" target="_blank" rel="noopener noreferrer">
                <Button className="w-full" style={{ backgroundColor: BRAND }}>Start Free Trial</Button>
              </a>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Business</CardTitle>
              <CardDescription>For multi-location and established brands</CardDescription>
              <div className="text-4xl font-bold mt-3" style={{ color: BRAND }}>$149<span className="text-base text-gray-500 font-normal">/mo</span></div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm mb-6">
                {[
                  'Unlimited team members',
                  'All Pro features',
                  'Multi-location inbox routing',
                  'Custom domain (chat.yourbrand.com)',
                  'Advanced automations',
                  'Dedicated success manager',
                  'Phone support',
                ].map((x, i) => (
                  <li key={i} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />{x}</li>
                ))}
              </ul>
              <a href="https://buy.stripe.com/bJe8wOdid2S98QOgoA3sI0n" target="_blank" rel="noopener noreferrer">
                <Button className="w-full" variant="outline">Start Free Trial</Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ backgroundColor: BRAND }}>
        <div className="max-w-3xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Stop losing leads to slow replies.</h2>
          <p className="text-lg text-white/80 mb-8">Set up in 10 minutes. Free for 14 days. No credit card required.</p>
          <Link to="/signup">
            <Button size="lg" variant="secondary" className="text-base px-8">Start Free Trial</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div>© 2026 Rankwyre. All rights reserved.</div>
          <div className="flex gap-4">
            <Link to="/agents" className="hover:text-gray-900">For Agents</Link>
            <a href="#" className="hover:text-gray-900">Privacy</a>
            <a href="#" className="hover:text-gray-900">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

// ---------- AGENT Landing ----------
function AgentLanding() {
  return (
    <div className="min-h-screen flex-1 bg-white">
      <TopNav mode="agent" />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-5" style={{ backgroundColor: '#E8EEF7', color: BRAND }}>
              For Rankwyre Partners & Agents
            </Badge>
            <h1 className="text-5xl font-bold tracking-tight mb-6" style={{ color: BRAND }}>
              Earn $40–$75/mo recurring<br />per client.
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Sell Rankwyre Chat OS to local businesses and earn 50% recurring commission.
              We handle deployment. You keep the relationship.
            </p>
            <div className="flex items-center gap-3">
              <Link to="/agents/apply">
                <Button size="lg" className="text-base px-8" style={{ backgroundColor: BRAND }}>
                  Become a Partner
                </Button>
              </Link>
              <a href="#commission">
                <Button size="lg" variant="outline" className="text-base px-8">See Commission</Button>
              </a>
            </div>
          </div>
          <div>
            <Card className="border-2" style={{ borderColor: BRAND }}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <DollarSign className="w-5 h-5" style={{ color: BRAND }} />
                  <span className="font-semibold">Your earnings calculator</span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span>10 clients × $79/mo</span><span className="font-bold">$790/mo</span></div>
                  <div className="flex justify-between"><span>Your 50% commission</span><span className="font-bold" style={{ color: BRAND }}>$395/mo</span></div>
                  <div className="border-t pt-3 flex justify-between"><span className="font-semibold">Annual recurring</span><span className="font-bold text-lg" style={{ color: BRAND }}>$4,740/yr</span></div>
                </div>
                <div className="mt-4 pt-4 border-t text-xs text-gray-500">
                  Scale to 50 clients → <span className="font-bold" style={{ color: BRAND }}>$23,700/yr recurring</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Commission */}
      <section id="commission" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-3" style={{ color: BRAND }}>How you get paid</h2>
            <p className="text-lg text-gray-600">Recurring commission, for as long as your client stays subscribed.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { tier: 'Starter', price: '$49/mo', commission: '$24.50/mo', color: '#6B7280' },
              { tier: 'Pro', price: '$79/mo', commission: '$39.50/mo', color: BRAND, popular: true },
              { tier: 'Business', price: '$149/mo', commission: '$74.50/mo', color: '#6B7280' },
            ].map((t, i) => (
              <Card key={i} className={t.popular ? 'border-2' : 'border-gray-200'} style={t.popular ? { borderColor: BRAND } : {}}>
                <CardHeader>
                  <CardTitle>{t.tier}</CardTitle>
                  <div className="text-sm text-gray-500">Client pays {t.price}</div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-2" style={{ color: BRAND }}>{t.commission}</div>
                  <div className="text-sm text-gray-600">50% recurring commission</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Playbook */}
      <section id="playbook" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-3" style={{ color: BRAND }}>The 3-step sales playbook</h2>
          <p className="text-lg text-gray-600">Proven script. Real deployments. Recurring revenue.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: '1', title: 'Find prospects', desc: 'Any local business with a website, Instagram, or Facebook page is a fit. Restaurants, gyms, salons, clinics, contractors.', icon: Target },
            { step: '2', title: 'Run the demo', desc: 'Show them the unified inbox handling a live chat, an email, and a WhatsApp message — all in one screen. They close themselves.', icon: MessageCircle },
            { step: '3', title: 'We deploy for them', desc: 'Submit the client details in your partner portal. Rankwyre spins up their dedicated instance in 15 minutes.', icon: Zap },
          ].map((s, i) => (
            <Card key={i} className="border-gray-200">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-white" style={{ backgroundColor: BRAND }}>
                    {s.step}
                  </div>
                  <s.icon className="w-5 h-5" style={{ color: BRAND }} />
                </div>
                <CardTitle className="text-lg">{s.title}</CardTitle>
                <CardDescription>{s.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Onboarding */}
      <section id="onboarding" className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-3" style={{ color: BRAND }}>What Rankwyre handles for you</h2>
            <p className="text-lg text-gray-600">You sell. We deploy. Everyone wins.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: Zap, label: 'Server provisioning & setup' },
              { icon: Shield, label: 'SSL certificates & security hardening' },
              { icon: Globe, label: 'Custom subdomain (chat.client.com)' },
              { icon: Bot, label: 'AI assistant training on their website' },
              { icon: Headphones, label: 'Tier-1 client support' },
              { icon: TrendingUp, label: 'Monthly performance reports' },
            ].map((x, i) => (
              <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-lg border">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: '#E8EEF7' }}>
                  <x.icon className="w-4 h-4" style={{ color: BRAND }} />
                </div>
                <span className="font-medium text-sm">{x.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ backgroundColor: BRAND }}>
        <div className="max-w-3xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Start earning recurring commission.</h2>
          <p className="text-lg text-white/80 mb-8">Become a Rankwyre partner today. Free to join.</p>
          <Link to="/agents/apply">
            <Button size="lg" variant="secondary" className="text-base px-8">Apply Now</Button>
          </Link>
        </div>
      </section>

      <footer className="border-t py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-500">
          © 2026 Rankwyre. Partner Portal. <Link to="/" className="hover:underline">View client site</Link>
        </div>
      </footer>
    </div>
  )
}

// ---------- Auth & simple stubs ----------
function AuthShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex-1 flex items-center justify-center bg-gray-50 py-12 px-6">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Link to="/" className="flex items-center justify-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: BRAND }}>
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg" style={{ color: BRAND }}>Rankwyre Chat OS</span>
          </Link>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  )
}

function LoginPage() {
  return (
    <AuthShell title="Welcome back">
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Once Chatwoot is deployed, this form will authenticate against your tenant.') }}>
        <div className="space-y-2"><Label>Email</Label><Input type="email" placeholder="you@business.com" /></div>
        <div className="space-y-2"><Label>Password</Label><Input type="password" /></div>
        <Button type="submit" className="w-full" style={{ backgroundColor: BRAND }}>Sign In</Button>
        <p className="text-center text-sm text-gray-600">
          Don&apos;t have an account? <Link to="/signup" className="font-semibold" style={{ color: BRAND }}>Start free trial</Link>
        </p>
      </form>
    </AuthShell>
  )
}

function SignupPage() {
  return (
    <AuthShell title="Start your free trial">
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Thanks! A Rankwyre partner will reach out within 1 business day to provision your dedicated Chat OS instance.') }}>
        <div className="space-y-2"><Label>Business Name</Label><Input placeholder="Your Business" /></div>
        <div className="space-y-2"><Label>Website</Label><Input placeholder="https://yourbusiness.com" /></div>
        <div className="space-y-2"><Label>Email</Label><Input type="email" placeholder="you@business.com" /></div>
        <div className="space-y-2"><Label>Phone</Label><Input type="tel" placeholder="(555) 123-4567" /></div>
        <Button type="submit" className="w-full" style={{ backgroundColor: BRAND }}>Request Free Trial</Button>
        <p className="text-xs text-center text-gray-500">14 days free. No credit card required.</p>
      </form>
    </AuthShell>
  )
}

function AgentApplyPage() {
  return (
    <AuthShell title="Become a Rankwyre Partner">
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Thanks! We\'ll review your application and respond within 2 business days.') }}>
        <div className="space-y-2"><Label>Your Name</Label><Input /></div>
        <div className="space-y-2"><Label>Email</Label><Input type="email" /></div>
        <div className="space-y-2"><Label>Phone</Label><Input type="tel" /></div>
        <div className="space-y-2"><Label>How many clients do you work with?</Label><Input placeholder="e.g. 15 local businesses" /></div>
        <Button type="submit" className="w-full" style={{ backgroundColor: BRAND }}>Submit Application</Button>
      </form>
    </AuthShell>
  )
}

// ---------- Root ----------
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ClientLanding />} />
        <Route path="/agents" element={<AgentLanding />} />
        <Route path="/agents/apply" element={<AgentApplyPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
    </BrowserRouter>
  )
}
