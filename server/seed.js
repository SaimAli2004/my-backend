const Stats = require('./models/Stats');
const Service = require('./models/Service');
const Portfolio = require('./models/Portfolio');

const defaultServices = [
  { title: 'Website Development', description: 'End-to-end development of custom websites built for speed, performance, and scalability.', price: 999, technologies: ['React / Next.js', 'Node.js / Python', 'Tailwind CSS'], image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600', order: 1 },
  { title: 'Custom Web Apps', description: 'Complex, data-driven web applications designed with sophisticated architectures to streamline your specific business processes.', price: 999, technologies: ['React / Next.js', 'Node.js / Python', 'Tailwind CSS'], image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600', order: 2 },
  { title: 'Admin Panels', description: 'Powerful and intuitive dashboard interfaces allowing you to manage users, content, and track real-time analytics seamlessly.', price: 999, technologies: ['React / Next.js', 'Node.js / Python', 'Tailwind CSS'], image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600', order: 3 },
  { title: 'Landing Pages', description: 'High-converting, visually stunning single-page sites optimized specifically for marketing campaigns and product launches.', price: 999, technologies: ['React / Next.js', 'Node.js / Python', 'Tailwind CSS'], image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&q=80&w=600', order: 4 },
  { title: 'Portfolio Websites', description: 'Elegant and professional showcases designed for creatives, agencies, and professionals to beautifully display their best work.', price: 999, technologies: ['React / Next.js', 'Node.js / Python', 'Tailwind CSS'], image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=600', order: 5 },
  { title: 'Business Websites', description: 'Corporate platforms designed to establish strong online presence, build trust, and communicate your brand\'s unique value.', price: 999, technologies: ['React / Next.js', 'Node.js / Python', 'Tailwind CSS'], image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600', order: 6 },
  { title: 'API Integration', description: 'Seamlessly connect your applications with third-party services, payment gateways, and external databases via robust APIs.', price: 999, technologies: ['React / Next.js', 'Node.js / Python', 'Tailwind CSS'], image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600', order: 7 },
  { title: 'Maintenance', description: 'Ongoing technical support, bug fixing, updates, and performance tuning to ensure your digital products run flawlessly 24/7.', price: 999, technologies: ['React / Next.js', 'Node.js / Python', 'Tailwind CSS'], image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600', order: 8 },
  { title: 'Hosting Support', description: 'Secure, reliable, and high-performance hosting configuration, deployment, and management across AWS, DigitalOcean, or Vercel.', price: 999, technologies: ['React / Next.js', 'Node.js / Python', 'Tailwind CSS'], image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600', order: 9 },
  { title: 'SEO Optimization', description: 'Advanced on-page and technical SEO strategies implemented directly into the codebase to maximize your search engine visibility.', price: 999, technologies: ['React / Next.js', 'Node.js / Python', 'Tailwind CSS'], image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=600', order: 10 },
];

const defaultPortfolio = [
  { title: 'Aura Shop Platform', category: 'ecommerce', description: 'Next.js, Node.js, PostgreSQL', technologies: ['Next.js', 'Node.js'], image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' },
  { title: 'DataViz Analytics', category: 'webapp', description: 'Vue.js, Python, MongoDB', technologies: ['Vue.js', 'Python'], image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&q=80&w=800' },
  { title: 'Nexus Creative', category: 'corporate', description: 'HTML5, CSS3, JavaScript', technologies: ['HTML5', 'JS'], image: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=800' },
  { title: 'SecurePay Portal', category: 'fintech', description: 'React, Spring Boot, MySQL', technologies: ['React', 'Spring Boot'], image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=800' },
  { title: 'UrbanHomes Listing', category: 'webapp', description: 'Laravel, Vue.js, Tailwind', technologies: ['Laravel', 'Vue.js'], image: 'https://images.unsplash.com/photo-1481481600673-c6be9c53e617?auto=format&fit=crop&q=80&w=800' },
  { title: 'CRM Pro Admin', category: 'webapp', description: 'Angular, Node.js, Firebase', technologies: ['Angular', 'Firebase'], image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800' },
];

async function seedDatabase() {
  const statsCount = await Stats.countDocuments();
  if (statsCount === 0) {
    await Stats.create({ projects: 0, clients: 0, countries: 0, years: 0 });
    console.log('✅ Stats seeded');
  }

  const serviceCount = await Service.countDocuments();
  if (serviceCount === 0) {
    await Service.insertMany(defaultServices);
    console.log('✅ Services seeded');
  }

  const portfolioCount = await Portfolio.countDocuments();
  if (portfolioCount === 0) {
    await Portfolio.insertMany(defaultPortfolio);
    console.log('✅ Portfolio seeded');
  }
}

module.exports = seedDatabase;
