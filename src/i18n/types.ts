export interface Dictionary {
  nav: {
    home: string
    about: string
    reviews: string
    privacy: string
    contacts: string
  }
  home: {
    hero: {
      title: string
      subtitle: string
      description: string
      ctaPrimary: string
      ctaSecondary: string
      guarantees: string
    }
    about: {
      title: string
      subtitle: string
      stats: Array<{
        value: string
        label: string
      }>
    }
    features: {
      title: string
      subtitle: string
      items: Array<{
        title: string
        description: string
      }>
    }
    testimonials: {
      title: string
      subtitle: string
      items: Array<{
        name: string
        role: string
        quote: string
      }>
    }
    pricing: {
      title: string
      subtitle: string
      plans: Array<{
        name: string
        price: string
        period: string
        features: string[]
        popular?: boolean
      }>
    }
    faq: {
      title: string
      items: Array<{
        question: string
        answer: string
      }>
    }
    cta: {
      title: string
      subtitle: string
      button: string
      guarantees: string[]
    }
  }
  about: {
    title: string
    subtitle: string
    content: string
    mission: {
      title: string
      description: string
    }
    technology: {
      title: string
      description: string
      features: Array<{
        title: string
        description: string
      }>
    }
  }
  reviews: {
    title: string
    subtitle: string
    items: Array<{
      author: string
      role: string
      location: string
      text: string
      rating: number
    }>
  }
  contacts: {
    title: string
    subtitle: string
    form: {
      name: string
      email: string
      phone: string
      experience: string
      submit: string
      success: string
      error: string
    }
    info: {
      title: string
      address: string
      email: string
      phone: string
    }
  }
  footer: {
    description: string
    links: {
      company: string
      legal: string
      support: string
    }
    rights: string
  }
}
