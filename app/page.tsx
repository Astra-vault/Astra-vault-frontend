  "use client"

import { Rocket, Lock, Zap, Globe, TrendingUp, Leaf, Plus, Minus, Mail, Wallet, Github, MessageCircle, ArrowRight, Star, Gauge, Zap as Lightning, Code, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [email, setEmail] = useState("")

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const faqs = [
    {
      question: "What is the X-Ray Protocol 25?",
      answer:
        "X-Ray Protocol 25 is our proprietary zero-knowledge privacy system using BN254 curves and Poseidon hashing. It enables confidential asset trades on Stellar while maintaining complete transaction privacy. All RWA details and transaction amounts remain hidden from other participants.",
    },
    {
      question: "How do I connect my Stellar wallet?",
      answer:
        "Click 'Connect Wallet' and select from supported wallets like Stellar Freighter. Our platform works on both testnet and mainnet. You'll be able to browse, tokenize, and trade RWAs immediately after connection.",
    },
    {
      question: "What types of assets can be tokenized?",
      answer:
        "You can tokenize space economy RWAs (satellite data, orbital compute, launch capacity) and climate assets (carbon credits, green bonds, ESG instruments). All assets are verified by our AI Oracle system before market listing.",
    },
    {
      question: "How does yield farming work on AstraVault?",
      answer:
        "Provide liquidity to asset pairs and earn rewards in AstroTokens. Yields vary by pair rarity and trading volume. Rewards are distributed weekly and can be staked for additional returns.",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Animated Background with Vault Image */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Vault Image Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(/vault-bg.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />

        {/* Animated Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-screen blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-cyan-500/10 rounded-full mix-blend-screen blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6 border-b border-border/50">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 ring-1 ring-primary/30 backdrop-blur rounded-full">
            <Rocket className="w-5 h-5 text-accent" />
            <span className="font-semibold text-balance text-lg">AstraVault</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {["Platform", "Assets", "Docs", "FAQ"].map((item) => (
              <a
                key={item}
                href="#"
                className="px-4 py-2 text-sm text-foreground/80 hover:text-foreground transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="px-4 py-2 text-sm text-foreground/70 hover:text-foreground transition-colors"
            >
              Docs
            </a>
            <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-6">Connect Wallet</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6 text-center py-20">
        {/* Badge */}
        <div className="mb-6 px-4 py-2 bg-primary/20 ring-1 ring-primary/50 backdrop-blur rounded-full inline-flex items-center gap-2">
          <Star className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium">Privacy-First RWA Platform</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance leading-tight">
          Tokenize the Stars,
          <br />
          <span className="bg-gradient-to-r from-secondary via-accent to-primary bg-clip-text text-transparent">Save the Planet</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mb-8 leading-relaxed text-pretty">
          Own fractional pieces of the future. Tokenize frontier real-world assets from the space economy (satellite data rights, orbital compute capacity, asteroid claims) and climate finance (carbon credits, reforestation bonds, green projects) with complete privacy.
        </p>

        {/* Performance Stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 mb-12 max-w-2xl text-center text-sm">
          <div>
            <div className="text-xl md:text-2xl font-bold text-secondary">Sub-5s</div>
            <div className="text-foreground/70 text-xs md:text-sm">Settlements</div>
          </div>
          <div className="hidden sm:block w-px bg-border/30" />
          <div>
            <div className="text-xl md:text-2xl font-bold text-accent">$0.00001</div>
            <div className="text-foreground/70 text-xs md:text-sm">Avg Fees</div>
          </div>
          <div className="hidden sm:block w-px bg-border/30" />
          <div>
            <div className="text-xl md:text-2xl font-bold text-primary">ZK Private</div>
            <div className="text-foreground/70 text-xs md:text-sm">X-Ray Protocol</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-8 py-4 text-base font-semibold">
            Connect Wallet
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-primary/20 border-primary/40 text-foreground hover:bg-primary/30 rounded-full px-8 py-4 text-base font-semibold"
          >
            Get Started on Testnet <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Additional Stats */}
        <div className="flex flex-col sm:flex-row gap-8 text-center text-sm">
          <div>
            <div className="text-2xl font-bold text-accent">$2.4B</div>
            <div className="text-foreground/70">Total Value Locked</div>
          </div>
          <div className="hidden sm:block w-px bg-border" />
          <div>
            <div className="text-2xl font-bold text-accent">450+</div>
            <div className="text-foreground/70">RWA Assets Live</div>
          </div>
          <div className="hidden sm:block w-px bg-border" />
          <div>
            <div className="text-2xl font-bold text-accent">15K+</div>
            <div className="text-foreground/70">Active Traders</div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Core Features</h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              Unlock the future of RWA tokenization with cutting-edge privacy and sustainability
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Asset Tokenization */}
            <div className="rounded-2xl bg-card/60 ring-1 ring-border backdrop-blur p-8 text-center hover:ring-accent/50 transition-all">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/20 ring-1 ring-accent/50 mb-6">
                <Rocket className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Native Stellar Issuance</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">Issue and trade RWAs directly on Stellar DEX. Instant fractionalization of space economy and climate assets with sub-5 second settlements.</p>
            </div>

            {/* Privacy-Enhanced Trading */}
            <div className="rounded-2xl bg-card/60 ring-1 ring-border backdrop-blur p-8 text-center hover:ring-secondary/50 transition-all">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-secondary/20 ring-1 ring-secondary/50 mb-6">
                <Lock className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold mb-3">X-Ray Protocol 25 ZK</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">BN254 curve zk-SNARKs with Poseidon hashing. Trade confidentially while maintaining complete transaction privacy and selective disclosure.</p>
            </div>

            {/* AI Oracle Verification */}
            <div className="rounded-2xl bg-card/60 ring-1 ring-border backdrop-blur p-8 text-center hover:ring-primary/50 transition-all">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/20 ring-1 ring-primary/50 mb-6">
                <Zap className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-3">AI Oracle Verified</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">Satellite data integration for carbon impact proofs. ML-validated RWA verification before market listing ensures real-world impact.</p>
            </div>

            {/* Yield Farming + UBI */}
            <div className="rounded-2xl bg-card/60 ring-1 ring-border backdrop-blur p-8 text-center hover:ring-accent/50 transition-all">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/20 ring-1 ring-accent/50 mb-6">
                <TrendingUp className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Yield + Community UBI</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">Earn APY from liquidity pools. Universal Basic Income distributions reward long-term holders and ecosystem participation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Stellar Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Why Stellar?</h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              Built on Stellar for speed, accessibility, and global asset settlement
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl bg-card/60 ring-1 ring-border backdrop-blur p-6 flex flex-col items-center text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-secondary/20 ring-1 ring-secondary/50 mb-4">
                <Lightning className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-base font-semibold mb-2">Low Fees</h3>
              <p className="text-foreground/70 text-sm">~$0.00001 per transaction. Microtransactions feasible at scale.</p>
            </div>
            <div className="rounded-2xl bg-card/60 ring-1 ring-border backdrop-blur p-6 flex flex-col items-center text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/20 ring-1 ring-accent/50 mb-4">
                <Gauge className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-base font-semibold mb-2">Sub-5s Settlements</h3>
              <p className="text-foreground/70 text-sm">Fast finality for trading. No block confirmation delays.</p>
            </div>
            <div className="rounded-2xl bg-card/60 ring-1 ring-border backdrop-blur p-6 flex flex-col items-center text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/20 ring-1 ring-primary/50 mb-4">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-base font-semibold mb-2">Global Anchors</h3>
              <p className="text-foreground/70 text-sm">Native bridges to real-world payment systems worldwide.</p>
            </div>
            <div className="rounded-2xl bg-card/60 ring-1 ring-border backdrop-blur p-6 flex flex-col items-center text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/20 ring-1 ring-accent/50 mb-4">
                <Lock className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-base font-semibold mb-2">Native ZK Support</h3>
              <p className="text-foreground/70 text-sm">Built-in cryptography for privacy protocols.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-card/40 ring-1 ring-border backdrop-blur p-12">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">How It Works</h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                From tokenization to impact: Four steps to transform real-world assets into liquid, privately traded instruments
              </p>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {/* Step 1 */}
              <div className="rounded-2xl bg-primary/15 ring-1 ring-primary/40 backdrop-blur p-8 relative">
                <div className="text-4xl font-bold text-primary/50 mb-4">01</div>
                <h3 className="text-lg font-semibold mb-3">Connect Freighter</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  Link your Stellar wallet via Freighter or Lobstr. Works on both testnet and mainnet. Your private keys stay secure.
                </p>
              </div>

              {/* Step 2 */}
              <div className="rounded-2xl bg-secondary/15 ring-1 ring-secondary/40 backdrop-blur p-8 relative">
                <div className="text-4xl font-bold text-secondary/50 mb-4">02</div>
                <h3 className="text-lg font-semibold mb-3">Tokenize & Verify</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  Upload RWA details (satellite data, carbon credits, etc.). AI oracles + satellite imaging verify impact in real-time.
                </p>
              </div>

              {/* Step 3 */}
              <div className="rounded-2xl bg-accent/15 ring-1 ring-accent/40 backdrop-blur p-8 relative">
                <div className="text-4xl font-bold text-accent/50 mb-4">03</div>
                <h3 className="text-lg font-semibold mb-3">Trade on DEX</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  X-Ray Protocol 25 secures trades. Zero-knowledge proofs hide amounts. Orders settle in under 5 seconds on Stellar.
                </p>
              </div>

              {/* Step 4 */}
              <div className="rounded-2xl bg-primary/15 ring-1 ring-primary/40 backdrop-blur p-8 relative">
                <div className="text-4xl font-bold text-primary/50 mb-4">04</div>
                <h3 className="text-lg font-semibold mb-3">Stake & Earn</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  Provide liquidity or stake. Weekly distributions in AstroTokens. UBI rewards to ecosystem holders compound.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-12 py-4 text-base font-semibold"
              >
                Get Started on Testnet
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-primary/20 border-primary/40 text-foreground hover:bg-primary/30 rounded-full px-12 py-4 text-base font-semibold"
              >
                View Docs
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Climate Impact Dashboard</h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              Track the environmental difference AstraVault is making
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-card/60 ring-1 ring-border backdrop-blur p-8 text-center">
              <div className="text-4xl font-bold text-accent mb-2">850K</div>
              <div className="text-foreground/70 text-sm">CO2 Tonnes Offset</div>
            </div>
            <div className="rounded-2xl bg-card/60 ring-1 ring-border backdrop-blur p-8 text-center">
              <div className="text-4xl font-bold text-secondary mb-2">$1.2B</div>
              <div className="text-foreground/70 text-sm">Green Bonds Issued</div>
            </div>
            <div className="rounded-2xl bg-card/60 ring-1 ring-border backdrop-blur p-8 text-center">
              <div className="text-4xl font-bold text-primary mb-2">340+</div>
              <div className="text-foreground/70 text-sm">Space Projects Funded</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-card/40 ring-1 ring-border backdrop-blur p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Left Column - Title and Description */}
              <div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">
                  Frequently Asked Questions
                </h2>
                <p className="text-lg text-foreground/70 leading-relaxed text-pretty">
                  Everything you need to know about AstraVault, from privacy protocols to yield farming and asset verification.
                </p>
              </div>

              {/* Right Column - FAQ Accordion */}
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="rounded-2xl bg-primary/10 ring-1 ring-border backdrop-blur overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-primary/15 transition-colors"
                    >
                      <h3 className="text-base font-semibold pr-4">{faq.question}</h3>
                      {openFaq === index ? (
                        <Minus className="w-5 h-5 flex-shrink-0 text-secondary" />
                      ) : (
                        <Plus className="w-5 h-5 flex-shrink-0 text-foreground/50" />
                      )}
                    </button>
                    {openFaq === index && (
                      <div className="px-6 pb-6 border-t border-border/50">
                        <p className="text-foreground/70 leading-relaxed text-sm">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-gradient-to-r from-primary/30 to-secondary/30 ring-1 ring-border backdrop-blur p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">Stay Updated</h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto mb-8">
              Get the latest updates on new asset listings, feature releases, and climate impact milestones
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full bg-background/80 border border-border focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
              />
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-6 py-3 font-semibold">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-16 px-6 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Rocket className="w-6 h-6 text-accent" />
                <span className="text-lg font-semibold">AstraVault</span>
              </div>
              <p className="text-foreground/70 text-sm leading-relaxed">
                Privacy-first RWA tokenization on Stellar. Fractional ownership of space and climate futures.
              </p>
              <p className="text-foreground/60 text-xs mt-4">Built in Abuja, Nigeria 🌍</p>
            </div>

            {/* Platform Links */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-foreground/90">Platform</h3>
              <ul className="space-y-3">
                {["Dashboard", "Marketplace", "Yield Farming", "Test Faucet"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-foreground/90">Resources</h3>
              <ul className="space-y-3">
                <li>
                  <a href="https://developers.stellar.org" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
                    Stellar Docs
                  </a>
                </li>
                <li>
                  <a href="#" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
                    API Docs
                  </a>
                </li>
                <li>
                  <a href="#" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
                    About
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-foreground/90">Community</h3>
              <div className="flex flex-col gap-3">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-foreground transition-colors text-sm flex items-center gap-2">
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a href="#" className="text-foreground/70 hover:text-foreground transition-colors text-sm flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Discord
                </a>
                <a href="https://stellar.org" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-foreground transition-colors text-sm flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Stellar.org
                </a>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-border/50 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-foreground/60">
            <p>&copy; 2025 AstraVault Labs. Privacy-first RWA tokenization on Stellar.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-foreground transition-colors">Risk Disclaimer</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
