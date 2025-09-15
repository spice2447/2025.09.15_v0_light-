import type { Dictionary } from "../types"

export const dict: Dictionary = {
  nav: {
    home: "Platform Overview",
    about: "About",
    reviews: "Qezvoro Reviews",
    privacy: "Privacy",
    contacts: "Contact / Get Started",
  },
  home: {
    hero: {
      title: "Qezvoro Invest — Advanced AI Investment Platform",
      subtitle: "Revolutionary smart investment ecosystem for the modern world",
      description: "Discover new horizons of financial opportunities with advanced machine learning technologies.",
      ctaPrimary: "Activate AI Analysis",
      ctaSecondary: "Learn More",
      guarantees: "Free activation • Demo account for practice • No obligations",
    },
    about: {
      title: "Platform Achievements",
      subtitle: "Results in numbers",
      stats: [
        { value: "50,000+", label: "Active users" },
        { value: "$2.3B+", label: "Trading volume" },
        { value: "87%", label: "AI prediction accuracy" },
        { value: "24/7", label: "Continuous market analysis" },
        { value: "15+", label: "Integrated trading platforms" },
      ],
    },
    features: {
      title: "Qezvoro Invest Functional Ecosystem",
      subtitle: "Our technological architecture combines traditional and innovative financial instruments",
      items: [
        {
          title: "Multi-Asset Trading Environment",
          description:
            "Operations with international stocks, crypto assets, investment funds, commodity assets and currency pairs through a single interface.",
        },
        {
          title: "Intelligent Analytics and Predictions",
          description:
            "Personalized trading signals based on analysis of statistical data, technical patterns, fundamental indicators and market sentiment.",
        },
        {
          title: "Instant Transaction Execution",
          description:
            "Direct integration with leading international exchanges guarantees fast order execution with minimal spreads.",
        },
        {
          title: "Intuitive User Interface",
          description:
            "Professional functionality in an accessible shell with customizable dashboards and advanced graphical analytics.",
        },
      ],
    },
    testimonials: {
      title: "Real User Experience",
      subtitle: "What our clients say about Qezvoro Invest",
      items: [
        {
          name: "Alexey K.",
          role: "Entrepreneur",
          quote:
            "In 3 months with Qezvoro, my portfolio showed 23% returns while S&P 500 grew only 4%. AI signals really work.",
        },
        {
          name: "Maria S.",
          role: "Designer",
          quote:
            "Complete beginner in investing, but thanks to educational materials and AI assistant already earned $3,200 in 6 months.",
        },
        {
          name: "Dmitry V.",
          role: "Asset Manager",
          quote:
            "15 years of trading experience, and I can say: Qezvoro analytics surpasses Bloomberg in speed and accuracy.",
        },
      ],
    },
    pricing: {
      title: "Choose Your Optimal Plan",
      subtitle: "Transparent pricing without hidden fees",
      plans: [
        {
          name: "Starter",
          price: "$0",
          period: "/month",
          features: [
            "Demo account $100,000",
            "Basic AI signals",
            "5 assets in portfolio",
            "Educational content",
            "Email support",
          ],
        },
        {
          name: "Professional",
          price: "$29",
          period: "/month",
          popular: true,
          features: [
            "All Starter features",
            "Unlimited AI signals",
            "Up to 50 assets",
            "Personal risk manager",
            "Priority support",
            "Mobile application",
          ],
        },
        {
          name: "Expert",
          price: "$99",
          period: "/month",
          features: [
            "All Professional features",
            "Algorithmic trading",
            "API access",
            "Individual strategies",
            "Personal account manager",
            "VIP status",
          ],
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is Qezvoro Invest and how do you differ?",
          answer:
            "Qezvoro Invest is an innovative investment platform that combines traditional financial instruments with cryptocurrencies in a unified AI-managed ecosystem.",
        },
        {
          question: "How reliable is your AI?",
          answer:
            "Our AI is based on deep neural networks trained on 15 years of history from all major markets with 87% accuracy.",
        },
        {
          question: "Is it safe to place funds on the platform?",
          answer:
            "Security is our top priority. Licensed by regulators in 12 jurisdictions including SEC, FCA and CySEC.",
        },
        {
          question: "What is the minimum deposit?",
          answer: "Minimum deposit is $100, making professional investment tools accessible to everyone.",
        },
      ],
    },
    cta: {
      title: "Join the AI Investment Revolution",
      subtitle: "Over 50,000 investors already use Qezvoro Invest to generate stable profits",
      button: "Start AI Investing Now",
      guarantees: [
        "Free 2-minute registration",
        "Demo account $100,000 for practice",
        "First 30 days AI signals free",
        "24/7 support",
        "No obligations and hidden fees",
      ],
    },
  },
  about: {
    title: "About Qezvoro Invest",
    subtitle: "Advanced AI-powered investment platform",
    content:
      "Qezvoro Invest represents a complex of advanced machine learning algorithms that analyze market dynamics with speed and accuracy unattainable by humans.",
    mission: {
      title: "Our Mission",
      description:
        "We provide not just access to markets — we create personal competitive advantages for each user, regardless of experience and starting capital size.",
    },
    technology: {
      title: "AI Engine Technology Foundation",
      description: "Principles of our machine learning system operation",
      features: [
        {
          title: "Predictive Modeling",
          description:
            "Our neural networks process over 10,000 market parameters per second, identifying hidden correlations and predicting price movements with 87% accuracy.",
        },
        {
          title: "Automated Risk Management",
          description:
            "AI independently calculates optimal position sizes, sets adaptive stop-loss and take-profit levels, considering asset volatility and your personal risk profile.",
        },
        {
          title: "Portfolio Optimization",
          description:
            "Algorithms continuously monitor your portfolio structure and suggest asset reallocation to achieve maximum returns with controlled risk.",
        },
      ],
    },
  },
  reviews: {
    title: "Qezvoro Reviews",
    subtitle: "Real user experiences and success stories",
    items: [
      {
        author: "Alexey K.",
        role: "Entrepreneur",
        location: "Moscow",
        text: "In 3 months with Qezvoro, my portfolio showed 23% returns while S&P 500 grew only 4%. AI signals really work — caught Tesla's growth a week before official announcements.",
        rating: 5,
      },
      {
        author: "Maria S.",
        role: "Designer",
        location: "St. Petersburg",
        text: "Complete beginner in investing, but thanks to educational materials and AI assistant already earned $3,200 in 6 months. Especially value automatic stop-loss.",
        rating: 5,
      },
      {
        author: "Dmitry V.",
        role: "Asset Manager",
        location: "Moscow",
        text: "15 years of trading experience, and I can say: Qezvoro analytics surpasses Bloomberg in speed and accuracy of forecasts. Average returns grew from 12% to 34% annually.",
        rating: 5,
      },
    ],
  },
  contacts: {
    title: "Get Started with AI Investing",
    subtitle: "Launch AI investing in 3 simple steps",
    form: {
      name: "Full Name",
      email: "Email Address",
      phone: "Contact Phone",
      experience: "Investment Experience Level",
      submit: "Activate AI Analysis",
      success: "Thank you! We'll contact you shortly.",
      error: "Please fill in all required fields.",
    },
    info: {
      title: "Contact Information",
      address: "Global Operations Center",
      email: "support@qezvoro.com",
      phone: "+1 (555) 123-4567",
    },
  },
  footer: {
    description:
      "Advanced AI investment platform for modern investors. Join 50,000+ users generating stable profits with artificial intelligence.",
    links: {
      company: "Company",
      legal: "Legal",
      support: "Support",
    },
    rights: "© 2024 Qezvoro Invest. All rights reserved.",
  },
}
