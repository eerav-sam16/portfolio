import { useEffect, useRef } from 'react'

const EXPERIENCES = [
  {
    role:    'Senior Software Engineer',
    company: 'Comviva Technologies',
    period:  'Jan 2025 – Present',
    badge:   'Current',
    badgeClass: 'badge-cyan',
    bullets: [
      'Designed and built the payment gateway orchestration service for Mobiquity One, covering Card, UPI Intent, Net Banking and Mandate flows with PCI DSS compliant audit logging. Its pluggable design (Strategy, Template Method, Facade and Registry patterns) cut new gateway integrations from 3 weeks to 4 days without core changes.',
      'Architected a generic recurring payments flow for AutoPay mandates that works across all integrated gateways: fixed and variable amount rules, penny drop and non-penny drop registration, pre-debit notifications (PDN), and a gateway-specific Quartz scheduler for fixed and calendar-based debits.',
      'Built contextual retries for failed mandate debits based on the business failure reason, a key product differentiator.',
      'Added international payment methods: SEPA Instant and Open Banking (EU), and ACH (US).',
      'Built an idempotency layer on Redis distributed locks to prevent duplicate charges, plus smart polling that fetches final payment status when gateway webhooks are delayed or lost.',
      "Wrote the platform's HLD and LLD, adopted as the reference design by other teams. Mentor three junior engineers through code and design reviews.",
    ],
  },
  {
    role:    'Software Engineer',
    company: 'Comviva Technologies',
    period:  'Aug 2023 – Dec 2024',
    badge:   'Promoted ↑',
    badgeClass: 'badge-lilac',
    bullets: [
      'Built and owned core payment APIs for P2P, B2B, wallet-to-bank and bill payments on Mobiquity Pay, a digital payments platform with 10M+ users.',
      'Used WSO2 API Manager to publish, secure and throttle payment APIs, with OAuth2-based partner access.',
      'Made payments resilient to upstream partner failures with circuit breakers and fallbacks.',
      'Built a Kafka notification pipeline that sends real-time payment status to end customers.',
      'Led root cause analysis on high-severity incidents, shipping fixes that shortened recovery time, and enabled zero-downtime deployments in CI/CD.',
    ],
  },
  {
    role:    'Engineer Trainee',
    company: 'Comviva Technologies',
    period:  'Feb 2023 – Jul 2023',
    badge:   'Joined',
    badgeClass: 'badge-lilac',
    bullets: [],
  },
]

export default function Experience() {
  const itemRefs = useRef([])

  useEffect(() => {
    const observers = itemRefs.current.map((el, i) => {
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => el.classList.add('visible'), i * 140)
            obs.unobserve(el)
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-num">02</span>
          <h2 className="section-title">Experience</h2>
          <div className="section-line" />
        </div>

        <div className="timeline">
          {EXPERIENCES.map((exp, i) => (
            <div
              key={i}
              ref={el => (itemRefs.current[i] = el)}
              className="exp-item reveal"
            >
              <div className="exp-dot" />

              <div className="glass-card exp-card">
                <div className="exp-header">
                  <div>
                    <div className="exp-role">{exp.role}</div>
                    <div className="exp-company">{exp.company}</div>
                  </div>
                  <div className="exp-right">
                    <span className="exp-period">{exp.period}</span>
                    <span className={`exp-badge ${exp.badgeClass}`}>{exp.badge}</span>
                  </div>
                </div>

                {exp.bullets.length > 0 && (
                  <>
                    <div className="exp-divider" />

                    <ul className="exp-bullets">
                      {exp.bullets.map((b, j) => (
                        <li key={j} className="exp-bullet">
                          <span className="bullet-arr">▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
