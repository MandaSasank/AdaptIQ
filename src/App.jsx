
import { useEffect, useMemo, useState } from 'react'
import './App.css'

const customers = [
  {
    id: 'CUS-1001', name: 'Aarav Sharma', email: 'aarav.sharma@example.com',
    purchases: 12, spent: 18400, engagement: 'High', status: 'Active',
    joined: '12 Jan 2026', lastPurchase: '28 Nov 2026',
    orders: [
      ['ORD-501', 'Wireless Headphones', 2500, 'Delivered'],
      ['ORD-502', 'Smart Watch', 4900, 'Delivered'],
      ['ORD-503', 'Bluetooth Speaker', 1800, 'Delivered'],
    ]
  },
  {
    id: 'CUS-1002', name: 'Priya Reddy', email: 'priya.reddy@example.com',
    purchases: 8, spent: 12600, engagement: 'Medium', status: 'Active',
    joined: '04 Mar 2026', lastPurchase: '19 Nov 2026',
    orders: [
      ['ORD-504', 'Smart Watch', 3200, 'Delivered'],
      ['ORD-505', 'Travel Backpack', 1800, 'Delivered'],
    ]
  },
  {
    id: 'CUS-1003', name: 'Rahul Verma', email: 'rahul.verma@example.com',
    purchases: 2, spent: 2400, engagement: 'Low', status: 'Needs attention',
    joined: '18 Apr 2026', lastPurchase: '02 Sep 2026',
    orders: [
      ['ORD-506', 'Wireless Headphones', 1500, 'Delivered'],
      ['ORD-507', 'Phone Case', 900, 'Delivered'],
    ]
  },
  {
    id: 'CUS-1004', name: 'Ananya Iyer', email: 'ananya.iyer@example.com',
    purchases: 15, spent: 25800, engagement: 'High', status: 'Active',
    joined: '22 Feb 2026', lastPurchase: '30 Nov 2026',
    orders: [
      ['ORD-508', 'Laptop Stand', 2200, 'Delivered'],
      ['ORD-509', 'Wireless Keyboard', 1800, 'Delivered'],
      ['ORD-510', 'Monitor', 8500, 'Delivered'],
    ]
  },
  {
    id: 'CUS-1005', name: 'Vikram Patel', email: 'vikram.patel@example.com',
    purchases: 1, spent: 1200, engagement: 'Low', status: 'Inactive',
    joined: '09 May 2026', lastPurchase: '12 Jun 2026',
    orders: [
      ['ORD-511', 'Bluetooth Speaker', 1200, 'Delivered'],
    ]
  },
  {
    id: 'CUS-1006', name: 'Meera Nair', email: 'meera.nair@example.com',
    purchases: 6, spent: 9800, engagement: 'Medium', status: 'Active',
    joined: '15 Feb 2026', lastPurchase: '25 Nov 2026',
    orders: [
      ['ORD-512', 'Smart Watch', 3200, 'Delivered'],
      ['ORD-513', 'Travel Backpack', 1800, 'Delivered'],
    ]
  }
]

const transactions = [
  { id: 'TXN-1042', customer: 'Rahul Verma', amount: 2500, reason: 'Gateway timeout', status: 'Failed', date: '02 Dec 2026' },
  { id: 'TXN-1038', customer: 'Priya Reddy', amount: 1800, reason: 'Bank declined', status: 'Failed', date: '02 Dec 2026' },
  { id: 'TXN-1025', customer: 'Vikram Patel', amount: 950, reason: 'Insufficient funds', status: 'Review', date: '01 Dec 2026' },
  { id: 'TXN-1021', customer: 'Aarav Sharma', amount: 3200, reason: 'Gateway timeout', status: 'Failed', date: '01 Dec 2026' },
  { id: 'TXN-1018', customer: 'Ananya Iyer', amount: 1200, reason: 'Bank declined', status: 'Success', date: '30 Nov 2026' },
  { id: 'TXN-1012', customer: 'Meera Nair', amount: 2100, reason: 'Insufficient funds', status: 'Review', date: '29 Nov 2026' }
]

const revenue = [
  { month: 'Jan', amount: 45 },
  { month: 'Feb', amount: 58 },
  { month: 'Mar', amount: 52 },
  { month: 'Apr', amount: 72 },
  { month: 'May', amount: 63 },
  { month: 'Jun', amount: 85 },
  { month: 'Jul', amount: 76 },
  { month: 'Aug', amount: 95 },
  { month: 'Sep', amount: 82 },
  { month: 'Oct', amount: 100 },
  { month: 'Nov', amount: 91 },
  { month: 'Dec', amount: 108 }
]

const products = [
  { name: 'Wireless Headphones', revenue: 480000, units: 320 },
  { name: 'Smart Watches', revenue: 320000, units: 210 },
  { name: 'Bluetooth Speakers', revenue: 210000, units: 180 },
  { name: 'Travel Accessories', revenue: 160000, units: 145 }
]

const tasks = {
  overview: {
    title: 'Business Overview',
    subtitle: 'Your business at a glance.',
    cards: [
      ['Total Revenue', '₹8,42,500', '+12.5%', '₹'],
      ['Transactions', '2,450', '+8.2%', '⇄'],
      ['Active Customers', '1,840', '+5.4%', '♙'],
      ['Failed Payments', '128', '-2.1%', '!']
    ],
    sections: [
      ['Revenue Overview', 'Monitor revenue and business growth.', 'chart', 2],
      ['Recent Activity', 'Review the latest business activities.', 'activity', 1],
      ['Business Performance', 'Understand overall business performance.', 'insight', 1]
    ]
  },
  transactions: {
    title: 'Transaction Investigation',
    subtitle: 'Investigate payment failures and identify possible causes.',
    cards: [
      ['Failed Transactions', '128', 'Today', '!'],
      ['Failed Amount', '₹42,500', 'Today', '₹'],
      ['Failure Rate', '5.2%', '-1.2%', '%'],
      ['Pending Reviews', '18', 'Needs attention', '◷']
    ],
    sections: [
      ['Critical Payment Alerts', 'Review transactions that need attention.', 'alerts', 3],
      ['Transaction Failures', 'Review unsuccessful payments and details.', 'failures', 3],
      ['Root Cause Analysis', 'Identify possible reasons behind failures.', 'causes', 2],
      ['Resolution Suggestions', 'Review recommended actions.', 'solutions', 2],
      ['Related Events', 'Explore related business events.', 'activity', 1]
    ]
  },
  revenue: {
    title: 'Revenue Analytics',
    subtitle: 'Explore revenue trends, growth and business performance.',
    cards: [
      ['Monthly Revenue', '₹24,80,000', '+18.4%', '₹'],
      ['Daily Revenue', '₹82,500', '+9.2%', '↗'],
      ['Average Order Value', '₹1,250', '+4.5%', '▤'],
      ['Growth Rate', '18.4%', '+3.1%', '%']
    ],
    sections: [
      ['Monthly Revenue', 'Compare monthly revenue performance.', 'chart', 3],
      ['Revenue Trends', 'Discover changes in revenue over time.', 'trends', 2],
      ['Top Performing Products', 'Identify products contributing the most revenue.', 'products', 2],
      ['Business Insights', 'Review important revenue observations.', 'insight', 1]
    ]
  },
  customers: {
    title: 'Customer Analytics',
    subtitle: 'Understand customer behaviour, engagement and retention.',
    cards: [
      ['Total Customers', '5,240', '+12%', '♙'],
      ['New Customers', '320', '+8.5%', '+'],
      ['Returning Customers', '2,840', '+6.2%', '↻'],
      ['Customer Retention', '86%', '+3.4%', '%']
    ],
    sections: [
      ['Customer Directory', 'Search customer profiles and purchase history.', 'directory', 3],
      ['Customer Activity', 'Monitor customer interactions and activity.', 'activity', 3],
      ['Customer Segments', 'Explore groups of customers with similar behaviour.', 'segments', 2],
      ['Engagement Analysis', 'Measure customer engagement and retention.', 'engagement', 2],
      ['Customer Insights', 'Review customer behaviour observations.', 'insight', 1]
    ]
  }
}

const suggestions = [
  'Investigate failed transactions',
  'Show monthly revenue',
  'Find customers with low engagement',
  'Compare revenue trends',
  'Give me a business overview'
]

function money(value) {
  return '₹' + Number(value).toLocaleString('en-IN')
}

function App() {
  const [activeTask, setActiveTask] = useState('overview')
  const [command, setCommand] = useState('')
  const [isAdapting, setIsAdapting] = useState(false)
  const [error, setError] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [compare, setCompare] = useState(false)
  const [aiTitle, setAiTitle] = useState('')
  const [aiSubtitle, setAiSubtitle] = useState('')
  const [aiReason, setAiReason] = useState('')
  const [lastRequest, setLastRequest] = useState('Your workspace is ready.')
  const [showWhy, setShowWhy] = useState(false)

  const [customerSearch, setCustomerSearch] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [transactionFilter, setTransactionFilter] = useState('All')
  const [transactionSearch, setTransactionSearch] = useState('')
  const [sectionSearch, setSectionSearch] = useState('')
  const [selectedDetail, setSelectedDetail] = useState(null)

  const [showSettings, setShowSettings] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [history, setHistory] = useState(['Workspace initialized'])

  // Stores layout feedback per workspace so future visits can use it.
  const [feedbackLearning, setFeedbackLearning] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('adaptiq-feedback-learning')) || {}
    } catch {
      return {}
    }
  })

  const [compact, setCompact] = useState(() => localStorage.getItem('adaptiq-compact') === 'true')
  const [light, setLight] = useState(() => localStorage.getItem('adaptiq-light') === 'true')

  const [fontSize, setFontSize] = useState(() => {
    const savedSize = localStorage.getItem('adaptiq-font-size')
    if (savedSize) return savedSize
    return localStorage.getItem('adaptiq-large-text') === 'true' ? 'large' : 'normal'
  })

  const [reducedMotion, setReducedMotion] = useState(() => localStorage.getItem('adaptiq-motion') === 'true')
  const [screenType, setScreenType] = useState('desktop')

  const [usage, setUsage] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('adaptiq-usage')) || {}
    } catch {
      return {}
    }
  })

  const current = tasks[activeTask]

  useEffect(() => {
    const update = () => {
      setScreenType(window.innerWidth < 600 ? 'mobile' : window.innerWidth < 1000 ? 'tablet' : 'desktop')
    }

    update()
    window.addEventListener('resize', update)

    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    localStorage.setItem('adaptiq-compact', compact)
    localStorage.setItem('adaptiq-light', light)
    localStorage.setItem('adaptiq-font-size', fontSize)
    localStorage.setItem('adaptiq-motion', reducedMotion)
    localStorage.setItem('adaptiq-usage', JSON.stringify(usage))
    localStorage.setItem('adaptiq-feedback-learning', JSON.stringify(feedbackLearning))
  }, [compact, light, fontSize, reducedMotion, usage, feedbackLearning])

  function logActivity(message) {
    setHistory(old => [message, ...old].slice(0, 20))
  }

  function handleFeedback(choice) {
    const currentSections = sections.map(section => section.name)
    const previous = feedbackLearning[activeTask] || { positive: 0, negative: 0 }

    if (choice === 'yes') {
      setFeedbackLearning(old => ({
        ...old,
        [activeTask]: {
          ...previous,
          positive: (previous.positive || 0) + 1,
          negative: previous.negative || 0,
          mode: 'liked',
          preferredOrder: currentSections,
          avoidSection: ''
        }
      }))
      setFeedback('yes')
      logActivity(`Liked ${current.title} layout — preference saved`)
    } else {
      setFeedbackLearning(old => ({
        ...old,
        [activeTask]: {
          ...previous,
          positive: previous.positive || 0,
          negative: (previous.negative || 0) + 1,
          mode: 'disliked',
          preferredOrder: previous.preferredOrder || [],
          avoidSection: currentSections[0] || ''
        }
      }))
      setFeedback('no')
      logActivity(`Requested a different ${current.title} layout — preference saved`)
    }
  }

  function adapt(task, request, result = null) {
    setActiveTask(task)
    setUrgent(result?.priority === 'high')
    setCompare(/compare|comparison|versus|\bvs\b/i.test(request))
    setLastRequest(request)
    setAiTitle(result?.title || '')
    setAiSubtitle(result?.subtitle || '')
    setAiReason(result?.reason || '')
    setSelectedCustomer(null)
    setSelectedDetail(null)
    setShowWhy(false)
    setFeedback('')
    setCustomerSearch('')
    setTransactionSearch('')
    setSectionSearch('')
    setUsage(old => ({ ...old, [task]: (old[task] || 0) + 1 }))
    logActivity(`Workspace adapted: ${tasks[task].title}`)
  }

  async function processCommand(value) {
    if (!value.trim() || isAdapting) return

    setIsAdapting(true)
    setError('')

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

      const response = await fetch(`${API_URL}/api/adapt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: value.trim() })
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Unable to adapt your workspace.')
      }

      if (!tasks[result.task]) {
        throw new Error('The AI returned an unsupported workspace task.')
      }

      adapt(result.task, value.trim(), result)
    } catch (err) {
      setError(
        err.message.includes('Failed to fetch')
          ? 'Cannot connect to the backend. Make sure the backend server is running.'
          : err.message
      )
    } finally {
      setIsAdapting(false)
    }
  }

  function submitCommand(event) {
    event.preventDefault()
    processCommand(command)
  }

  function resetWorkspace() {
    setCommand('')
    setError('')
    adapt('overview', 'Workspace reset to overview')
  }

  const filteredCustomers = useMemo(() => customers.filter(customer =>
    `${customer.name} ${customer.id} ${customer.email} ${customer.engagement} ${customer.status}`
      .toLowerCase().includes(customerSearch.toLowerCase())
  ), [customerSearch])

  const filteredTransactions = useMemo(() => transactions.filter(item => {
    const matchesFilter = transactionFilter === 'All' || item.status === transactionFilter
    const matchesSearch = `${item.id} ${item.customer} ${item.reason}`
      .toLowerCase().includes(transactionSearch.toLowerCase())

    return matchesFilter && matchesSearch
  }), [transactionFilter, transactionSearch])

  const sections = useMemo(() => {
    let list = current.sections.map(([name, description, type, priority]) => ({
      name, description, type, priority
    }))

    if (urgent || (usage[activeTask] || 0) > 1) {
      list.sort((a, b) => b.priority - a.priority)
    }

    if (compare) {
      list.sort((a, b) => a.type === 'chart' ? -1 : b.type === 'chart' ? 1 : b.priority - a.priority)
    }

    // Apply the user's saved feedback the next time this workspace is opened.
    const learned = feedbackLearning[activeTask]
    if (learned?.mode === 'liked' && learned.preferredOrder?.length) {
      const preferredIndex = new Map(
        learned.preferredOrder.map((name, index) => [name, index])
      )
      list.sort((a, b) => {
        const aIndex = preferredIndex.has(a.name) ? preferredIndex.get(a.name) : 999
        const bIndex = preferredIndex.has(b.name) ? preferredIndex.get(b.name) : 999
        return aIndex - bIndex
      })
    } else if (learned?.mode === 'disliked' && learned.avoidSection) {
      list.sort((a, b) => {
        if (a.name === learned.avoidSection) return 1
        if (b.name === learned.avoidSection) return -1
        return 0
      })
    }

    return list.filter(item =>
      `${item.name} ${item.description}`.toLowerCase().includes(sectionSearch.toLowerCase())
    )
  }, [current, urgent, compare, usage, activeTask, sectionSearch, feedbackLearning])

  function renderSection(section) {
    if (section.type === 'directory') {
      return (
        <div className="directory">
          <div className="directory-toolbar">
            <input
              value={customerSearch}
              onChange={e => setCustomerSearch(e.target.value)}
              placeholder="Search customer name, ID or email..."
            />
            <span>{filteredCustomers.length} customers</span>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Purchases</th>
                  <th>Engagement</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map(customer => (
                  <tr
                    key={customer.id}
                    onClick={() => setSelectedCustomer(customer)}
                    className="clickable-row"
                  >
                    <td>
                      <strong>{customer.name}</strong>
                      <small>{customer.id} · {customer.email}</small>
                    </td>
                    <td>{customer.purchases}</td>
                    <td>
                      <span className={`pill ${customer.engagement.toLowerCase()}`}>
                        {customer.engagement}
                      </span>
                    </td>
                    <td>{customer.status}</td>
                  </tr>
                ))}

                {!filteredCustomers.length && (
                  <tr>
                    <td colSpan="4" className="empty-cell">No customers found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <small className="sample-note">
            Fictional demo records — not real customer information.
          </small>
        </div>
      )
    }

    if (section.type === 'chart' || section.type === 'trends') {
      return (
        <div className="chart-area">
          <div className="chart-summary">
            <div>
              <small>Total revenue</small>
              <strong>₹24.8L</strong>
            </div>
            <span className="positive">↗ 18.4%</span>
          </div>

          <div className="bars">
            {revenue.map(item => (
              <div className="bar-column" key={item.month}>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ height: `${Math.min(item.amount / 1.1, 100)}%` }}
                  />
                </div>
                <small>{item.month}</small>
              </div>
            ))}
          </div>

          <small className="sample-note">Illustrative monthly data · Sample dataset</small>
        </div>
      )
    }

    if (section.type === 'products') {
      return (
        <div className="product-list">
          {products.map((product, index) => (
            <div className="product-row" key={product.name}>
              <span className="rank-number">0{index + 1}</span>
              <div className="product-info">
                <strong>{product.name}</strong>
                <small>{product.units} units sold</small>
              </div>
              <b>{money(product.revenue)}</b>
            </div>
          ))}

          <small className="sample-note">Illustrative product performance.</small>
        </div>
      )
    }

    if (section.type === 'alerts') {
      return (
        <div className="alert-list">
          <div>
            <span className="alert-icon">!</span>
            <div><strong>18 transactions need review</strong><small>Pending investigation</small></div>
            <b>High</b>
          </div>
          <div>
            <span className="alert-icon">!</span>
            <div><strong>Gateway timeout detected</strong><small>Possible gateway issue</small></div>
            <b>High</b>
          </div>
        </div>
      )
    }

    if (section.type === 'failures') {
      return (
        <div className="transaction-content">
          <div className="filter-row">
            <input
              value={transactionSearch}
              onChange={e => setTransactionSearch(e.target.value)}
              placeholder="Search transaction..."
            />
            <select
              value={transactionFilter}
              onChange={e => setTransactionFilter(e.target.value)}
            >
              <option>All</option>
              <option>Failed</option>
              <option>Review</option>
              <option>Success</option>
            </select>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Transaction</th>
                  <th>Customer</th>
                  <th>Reason</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(item => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedDetail(item)}
                    className="clickable-row"
                  >
                    <td>{item.id}</td>
                    <td>{item.customer}</td>
                    <td>{item.reason}</td>
                    <td>{money(item.amount)}</td>
                    <td>
                      <span className={`pill ${item.status.toLowerCase()}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {!filteredTransactions.length && (
                  <tr>
                    <td colSpan="5" className="empty-cell">No transactions found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )
    }

    if (section.type === 'causes') {
      const causes = [
        ['Gateway timeout', 42],
        ['Bank declined', 31],
        ['Insufficient funds', 18],
        ['Other issues', 9]
      ]

      return (
        <div className="cause-list">
          {causes.map(([label, value]) => (
            <div key={label}>
              <div><span>{label}</span><strong>{value}%</strong></div>
              <div className="progress"><i style={{ width: `${value}%` }} /></div>
            </div>
          ))}

          <small className="sample-note">Illustrative failure distribution.</small>
        </div>
      )
    }

    if (section.type === 'solutions') {
      return (
        <ul className="solution-list">
          <li>
            <strong>Gateway timeout</strong>
            <span>Check gateway response times and service availability.</span>
          </li>
          <li>
            <strong>Bank declined</strong>
            <span>Review decline codes and bank response details.</span>
          </li>
          <li>
            <strong>Insufficient funds</strong>
            <span>Notify customers and offer another payment method.</span>
          </li>
        </ul>
      )
    }

    if (section.type === 'segments') {
      return (
        <div className="segment-grid">
          <div><strong>54%</strong><span>Returning</span></div>
          <div><strong>26%</strong><span>New</span></div>
          <div><strong>20%</strong><span>Inactive</span></div>
        </div>
      )
    }

    if (section.type === 'engagement') {
      return (
        <div className="insight-box">
          <strong>86% customer retention</strong>
          <p>Retention increased by 3.4% in this illustrative dataset.</p>
          <div className="progress"><i style={{ width: '86%' }} /></div>
        </div>
      )
    }

    return (
      <div className="activity-list">
        <div>
          <i className="dot blue" />
          <p><strong>New activity recorded</strong><small>Business activity updated · Just now</small></p>
        </div>
        <div>
          <i className="dot green" />
          <p><strong>Performance data refreshed</strong><small>Analytics workspace · 15 minutes ago</small></p>
        </div>
        <div>
          <i className="dot purple" />
          <p><strong>Customer insights updated</strong><small>Workspace · 1 hour ago</small></p>
        </div>
      </div>
    )
  }

  const displayTitle = aiTitle || current.title
  const displaySubtitle = aiSubtitle || current.subtitle

  return (
    <div
      className={`app-container ${light ? 'light-mode' : ''} ${compact ? 'compact-mode' : ''} ${reducedMotion ? 'reduced-motion' : ''} ${urgent ? 'urgent-mode' : ''}`}
      data-font-size={fontSize}
    >
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">A</div>
          <div><strong>AdaptIQ</strong><small>INTELLIGENT WORKSPACE</small></div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        {Object.entries(tasks).map(([key, task]) => (
          <button
            key={key}
            className={`nav-item ${activeTask === key ? 'active' : ''}`}
            onClick={() => adapt(key, `Opened ${task.title}`)}
          >
            <span>
              {key === 'overview' ? '◫' : key === 'transactions' ? '⇄' : key === 'revenue' ? '◈' : '♙'}
            </span>
            {key === 'overview' ? 'Overview' : task.title.replace(' Analytics', '').replace(' Investigation', '')}
            {activeTask === key && <i />}
          </button>
        ))}

        <div className="sidebar-divider" />
        <div className="sidebar-label">PERSONALIZATION</div>

        <button className="nav-item" onClick={() => setShowHistory(true)}>
          <span>◷</span>Activity history
        </button>
        <button className="nav-item" onClick={() => setShowSettings(true)}>
          <span>⚙</span>Preferences
        </button>

        <div className="sidebar-bottom">
          <div className="user-avatar">M</div>
          <div><strong>Manda Sasank</strong><small>Administrator</small></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>Workspace / {current.title}</span>
          <div className="topbar-right">
            <span className="online"><i /> AI Connected</span>
            <span className="device-label">{screenType.toUpperCase()} VIEW</span>
            <button onClick={() => setShowSettings(true)}>M</button>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-section">
            <div>
              <div className="eyebrow">✦ YOUR ADAPTIVE WORKSPACE</div>
              <h1>Your workspace,<br /><span>your way.</span></h1>
              <p>Tell AdaptIQ what you want to accomplish. Your workspace reorganizes around your intent.</p>
            </div>
            <div className="welcome-visual">
              <div className="orbit" />
              <div className="visual-center">A</div>
              <span>↗</span>
            </div>
          </section>

          <section className="command-section">
            <div className="command-label">✦ COMMAND YOUR WORKSPACE</div>
            <form className="command-form" onSubmit={submitCommand}>
              <span>⌕</span>
              <input
                value={command}
                onChange={e => setCommand(e.target.value)}
                placeholder="What would you like to accomplish today?"
                disabled={isAdapting}
              />
              <button type="submit" disabled={isAdapting || !command.trim()}>
                {isAdapting ? 'Understanding...' : 'Adapt workspace →'}
              </button>
            </form>

            {error && <div className="error-message">{error}</div>}

            <div className="suggestions">
              <span>Try:</span>
              {suggestions.slice(0, 3).map(item => (
                <button
                  key={item}
                  onClick={() => { setCommand(item); processCommand(item) }}
                  disabled={isAdapting}
                >
                  {item}
                </button>
              ))}
            </div>
          </section>

          <section className="dashboard-section">
            <div className="section-heading">
              <div>
                <div className="eyebrow">ADAPTIVE DASHBOARD <i className="live-dot" /></div>
                <h2>{urgent ? '⚡ ' : ''}{displayTitle}</h2>
                <p>{displaySubtitle}</p>
              </div>
              <div className="dashboard-actions">
                <button onClick={() => setShowWhy(!showWhy)}>ⓘ Why this layout?</button>
                <button onClick={resetWorkspace}>↻ Reset</button>
              </div>
            </div>

            {urgent && (
              <div className="urgent-banner">
                <strong>⚠ Urgent task detected</strong>
                <span>Critical information has been prioritized.</span>
              </div>
            )}

            {compare && (
              <div className="info-banner">
                Comparison mode is active. Analytical components are prioritized.
              </div>
            )}

            {showWhy && (
              <div className="why-panel">
                <strong>Why this layout?</strong>
                <p>{aiReason || 'The workspace is arranged according to your selected task and preferences.'}</p>
                <small>Intent: {current.title} · Urgency: {urgent ? 'High' : 'Normal'} · Device: {screenType}</small>
              </div>
            )}

            <div className="stats-grid">
              {current.cards.map(([label, value, change, icon], index) => (
                <button
                  className={`stat-card ${index === 0 ? 'stat-priority' : ''}`}
                  key={label}
                  onClick={() => setSelectedDetail({ name: label, amount: value, reason: change, status: 'Sample metric' })}
                >
                  <div className="stat-top"><span>{label}</span><i>{icon}</i></div>
                  <strong>{value}</strong>
                  <small>{change}</small>
                </button>
              ))}
            </div>

            <div className="content-toolbar">
              <div>
                <div className="eyebrow">YOUR WORKSPACE COMPONENTS</div>
                <h3>Prioritized for your task</h3>
              </div>
              <input
                value={sectionSearch}
                onChange={e => setSectionSearch(e.target.value)}
                placeholder="⌕ Find a section..."
              />
            </div>

            <div className="details-grid">
              {sections.map((section, index) => (
                <article
                  key={section.name}
                  className={`detail-card ${index === 0 ? 'priority-high' : section.priority === 3 ? 'priority-high' : section.priority === 2 ? 'priority-medium' : 'priority-low'}`}
                >
                  <div className="detail-top">
                    <span className="detail-icon">
                      {section.type === 'chart' ? '▥' : section.type === 'alerts' ? '!' : '✦'}
                    </span>
                    <span className="priority-label">
                      {urgent && section.priority === 3 ? 'URGENT PRIORITY' : section.priority === 3 ? 'HIGH PRIORITY' : section.priority === 2 ? 'MEDIUM PRIORITY' : 'SUPPORTING'}
                    </span>
                  </div>
                  <h3>{section.name}</h3>
                  <p>{section.description}</p>
                  {renderSection(section)}
                  <button className="explore-link" onClick={() => setSelectedDetail(section)}>
                    Explore details →
                  </button>
                </article>
              ))}

              {!sections.length && <div className="empty-state">No matching sections found.</div>}
            </div>

            <div className="adaptation-footer">
              <div>
                <span>✦</span>
                <div><strong>Workspace adapted to your intent</strong><p>{lastRequest}</p></div>
              </div>
              <small>● Active</small>
            </div>

            <div className="feedback-section">
              <div>
                <strong>Was this workspace useful?</strong>
                <p>Your feedback helps personalize future layouts.</p>
              </div>
              <div>
                <button
                  className={feedback === 'yes' ? 'chosen' : ''}
                  onClick={() => handleFeedback('yes')}
                >
                  👍 Yes
                </button>
                <button
                  className={feedback === 'no' ? 'chosen' : ''}
                  onClick={() => handleFeedback('no')}
                >
                  👎 No
                </button>
              </div>
              {feedback && (
                <small>
                  {feedback === 'yes'
                    ? 'Thanks! AdaptIQ saved this layout preference for future visits.'
                    : 'Thanks! AdaptIQ will try a different component priority next time.'}
                </small>
              )}
              {!feedback && feedbackLearning[activeTask] && (
                <small>
                  Saved preference: {feedbackLearning[activeTask].mode === 'liked'
                    ? 'Your previously liked layout will be prioritized.'
                    : 'A different component order will be tried next time.'}
                </small>
              )}
            </div>
          </section>

          <footer className="app-footer">
            <span>AdaptIQ © 2026</span>
            <span>Intelligent · Adaptive · Personalized</span>
            <span>WebMorph Challenge</span>
          </footer>
        </div>
      </main>

      {selectedCustomer && (
        <div className="overlay" onClick={() => setSelectedCustomer(null)}>
          <div className="profile-modal" onClick={e => e.stopPropagation()}>
            <div className="panel-heading">
              <div>
                <div className="eyebrow">CUSTOMER PROFILE</div>
                <h2>{selectedCustomer.name}</h2>
              </div>
              <button onClick={() => setSelectedCustomer(null)}>×</button>
            </div>

            <div className="profile-identity">
              <div className="profile-avatar">{selectedCustomer.name.charAt(0)}</div>
              <div>
                <strong>{selectedCustomer.email}</strong>
                <small>{selectedCustomer.id} · Demo profile</small>
              </div>
            </div>

            <div className="profile-stats">
              <div><small>Total purchases</small><strong>{selectedCustomer.purchases}</strong></div>
              <div><small>Total spent</small><strong>{money(selectedCustomer.spent)}</strong></div>
              <div><small>Engagement</small><strong>{selectedCustomer.engagement}</strong></div>
            </div>

            <div className="profile-details">
              <div><span>Account status</span><strong>{selectedCustomer.status}</strong></div>
              <div><span>Customer since</span><strong>{selectedCustomer.joined}</strong></div>
              <div><span>Last purchase</span><strong>{selectedCustomer.lastPurchase}</strong></div>
            </div>

            <h3>Purchase history</h3>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr><th>Order ID</th><th>Product</th><th>Amount</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {selectedCustomer.orders.map(order => (
                    <tr key={order[0]}>
                      <td>{order[0]}</td>
                      <td>{order[1]}</td>
                      <td>{money(order[2])}</td>
                      <td><span className="pill success">{order[3]}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <small className="sample-note">Fictional demo profile and purchase records.</small>
            <button className="panel-reset" onClick={() => setSelectedCustomer(null)}>Close profile</button>
          </div>
        </div>
      )}

      {selectedDetail && (
        <div className="overlay" onClick={() => setSelectedDetail(null)}>
          <div className="detail-modal" onClick={e => e.stopPropagation()}>
            <div className="panel-heading">
              <h2>{selectedDetail.name || selectedDetail.id}</h2>
              <button onClick={() => setSelectedDetail(null)}>×</button>
            </div>

            {selectedDetail.amount && <div className="detail-value">{selectedDetail.amount}</div>}
            {selectedDetail.reason && <p>{selectedDetail.reason}</p>}

            {selectedDetail.customer && (
              <div className="profile-details">
                <div><span>Customer</span><strong>{selectedDetail.customer}</strong></div>
                <div><span>Amount</span><strong>{money(selectedDetail.amount)}</strong></div>
                <div><span>Reason</span><strong>{selectedDetail.reason}</strong></div>
                <div><span>Status</span><strong>{selectedDetail.status}</strong></div>
                <div><span>Date</span><strong>{selectedDetail.date}</strong></div>
              </div>
            )}

            <div className="modal-info">This is illustrative sample information, not live business data.</div>
            <button className="panel-reset" onClick={() => setSelectedDetail(null)}>Close</button>
          </div>
        </div>
      )}

      {showSettings && (
        <div className="overlay" onClick={() => setShowSettings(false)}>
          <aside className="side-panel" onClick={e => e.stopPropagation()}>
            <div className="panel-heading">
              <h2>Workspace preferences</h2>
              <button onClick={() => setShowSettings(false)}>×</button>
            </div>

            <p>Personalize your workspace experience.</p>

            {[
              ['Compact layout', compact, setCompact, 'Reduce spacing between components.'],
              ['Light appearance', light, setLight, 'Use a light colour theme.'],
              ['Reduced motion', reducedMotion, setReducedMotion, 'Reduce interface animations.']
            ].map(([label, value, setter, description]) => (
              <label className="setting-row" key={label}>
                <div><strong>{label}</strong><small>{description}</small></div>
                <input
                  type="checkbox"
                  checked={value}
                  onChange={e => setter(e.target.checked)}
                />
              </label>
            ))}

            <label className="setting-row font-setting">
              <div>
                <strong>Text size</strong>
                <small>Choose a comfortable reading size.</small>
              </div>
              <select value={fontSize} onChange={e => setFontSize(e.target.value)}>
                <option value="small">Small</option>
                <option value="normal">Normal</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
                <option value="extra-large">Extra Large</option>
              </select>
            </label>

            <button
              className="panel-reset"
              onClick={() => {
                setCompact(false)
                setLight(false)
                setFontSize('normal')
                setReducedMotion(false)
              }}
            >
              Reset preferences
            </button>
          </aside>
        </div>
      )}

      {showHistory && (
        <div className="overlay" onClick={() => setShowHistory(false)}>
          <aside className="side-panel" onClick={e => e.stopPropagation()}>
            <div className="panel-heading">
              <h2>Activity history</h2>
              <button onClick={() => setShowHistory(false)}>×</button>
            </div>

            <p>Recent workspace actions.</p>

            <div className="history-list">
              {history.map((item, index) => (
                <div key={`${item}-${index}`}>
                  <i className="dot blue" />
                  <span>{item}</span>
                </div>
              ))}
              {!history.length && <p>No activity recorded yet.</p>}
            </div>

            <button className="panel-reset" onClick={() => setHistory([])}>Clear history</button>
          </aside>
        </div>
      )}
    </div>
  )
}

export default App
