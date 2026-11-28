export const services = {
  'business-consultation': {
    slug: 'business-consultation',
    title: 'Business Consulting',
    shortDescription: 'Build a practical plan for sustainable growth, stronger operations, and your next business move.',
    overview: 'Get clear, practical guidance for the decisions that move your business forward. We help you shape growth strategies, plan your next steps, navigate business setup, develop opportunities, and strengthen day-to-day operations.',
    highlights: [
      'Create business growth strategies grounded in your goals and market.',
      'Develop a clear business plan and practical priorities.',
      'Get guidance on business setup, development opportunities, and operations.',
      'Leave with actionable recommendations and defined next steps.',
    ],
    bestFor: 'Founders and growing businesses looking for expert direction, a stronger plan, or practical support with business operations.',
  },
  'complete-business-solutions': {
    slug: 'complete-business-solutions',
    title: 'Complete Business Solutions',
    shortDescription: 'Bring your online presence, marketing, and business setup together.',
    overview: 'Coordinate the digital essentials your business needs with one practical partner. We help you understand which pieces matter now, connect the right services, and keep the work aligned with your goals.',
    highlights: [
      'Map the digital services that fit your business stage and goals.',
      'Coordinate website, marketing, e-commerce, and B2B support.',
      'Prioritise a clear, manageable plan rather than disconnected tasks.',
    ],
    bestFor: 'New and growing businesses that want joined-up help across several online business needs.',
  },
  'b2b-business-setup': {
    slug: 'b2b-business-setup',
    title: 'B2B Business Setup',
    shortDescription: 'Set up and manage your presence on B2B platforms such as IndiaMART.',
    overview: 'Make it easier for business buyers to discover and enquire about your products or services. We can guide your B2B platform setup and help organise your business profile and catalogue information.',
    highlights: [
      'Plan the business information and product details for your profile.',
      'Get guidance with account setup on suitable B2B platforms.',
      'Improve how your catalogue and business offering are presented.',
    ],
    bestFor: 'Manufacturers, wholesalers, suppliers, and service providers who want to reach more business buyers online.',
  },
  'digital-marketing': {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortDescription: 'Reach the right people with focused digital marketing support.',
    overview: 'Build a marketing approach around your audience, goals, and available resources. We help you make sense of the digital channels and plan activity that supports awareness and enquiries.',
    highlights: [
      'Clarify your audience, message, and marketing objectives.',
      'Explore suitable digital channels and campaign priorities.',
      'Create a practical plan for improving online visibility.',
    ],
    bestFor: 'Businesses that want a clearer online marketing direction and a more consistent way to reach customers.',
  },
  'social-media-management': {
    slug: 'social-media-management',
    title: 'Social Media Management',
    shortDescription: 'Build a consistent, professional presence across social platforms.',
    overview: 'Show up consistently where your customers spend time. We help your business plan a social presence that reflects your brand, communicates what you offer, and gives people a clear way to get in touch.',
    highlights: [
      'Align your social profiles with your business and brand.',
      'Plan useful, consistent content themes for your audience.',
      'Keep your online presence organised across social channels.',
    ],
    bestFor: 'Teams looking for a more consistent and considered approach to their social media presence.',
  },
  'website-development': {
    slug: 'website-development',
    title: 'Website Development',
    shortDescription: 'Build a responsive, polished website that represents your business and helps it grow.',
    overview: 'Create a website that gives customers a clear way to understand your business, explore what you offer, and take the next step. We develop responsive business, e-commerce, and custom websites, with ongoing maintenance and support when you need it.',
    highlights: [
      'Business Website Development: present your company, services, and contact details professionally.',
      'E-commerce Website Development: create an online shopping experience for your products.',
      'Custom Website Development: build tailored pages and features around your requirements.',
      'Website Maintenance and Support: keep your website updated, working smoothly, and supported.',
    ],
    bestFor: 'Businesses that need a new website or want to improve how their existing online presence works.',
  },
} as const

export type Service = (typeof services)[keyof typeof services]
export type ServiceSlug = keyof typeof services

export const serviceList = Object.values(services)
