/* ==========================================================================
   YOUTH IGNITE 2026 — DELEGATES-ONLY SCHEDULE
   Clean delegate-facing schedule: no staff assignments or crew call times,
   keeping only pastors, bishops, ministers, and official session speakers.
   ========================================================================== */

const SCHEDULE_DAYS = [
  {
    id: 'day1',
    dayNumber: 'DAY 01',
    dateISO: '2026-12-28',
    dateHeading: 'December 28 · Monday',
    dayTheme: 'Arrival · Empowerment 1 · Unstoppable Love',
    items: [
      {
        id: 'd1-reg',
        time: '8:00 – 9:30 AM',
        startHour: 8,
        endHour: 9.5,
        title: 'Registration',
        subtitle: 'ID claiming, room assignment, and delegate check-in.',
        categories: ['meals'],
        badge: { text: 'Check-In', style: 'cyan' },
        accent: 'default',
      },
      {
        id: 'd1-opening',
        time: '10:00 AM – 12:30 PM',
        startHour: 10,
        endHour: 12.5,
        title: 'Opening Session & Walk Thru The Camp: "UNSTOPPABLE GOD"',
        subtitle: 'Official camp kick-off with Opening Worship, Praise & Worship, camp orientation, and Small Group check-in.',
        speakerLabel: 'Speaker',
        speaker: 'Pastor Joanne T. Valenzuela',
        categories: ['session', 'worship'],
        badge: { text: 'Opening Session', style: 'ember' },
        accent: 'ember',
        callout: { text: 'Includes Small Group Time: Group Name & Check-in', tone: 'cyan' },
        details: [
          {
            heading: 'Opening Flow',
            items: [
              'Camp Welcome & Orientation Video',
              'Opening Worship: "The Apostle\'s Creed"',
              'Response: "King of Kings" with "O Come Let Us Adore Him"',
              'Camp KickStart',
            ],
          },
          {
            heading: 'Praise & Worship Setlist',
            items: [
              'Tribes — Victory Worship',
              'The King is in the Room — Phil Wickham',
              'Thank God I Am Free — Elevation Rhythm',
              'Lion and the Lamb — Worship Initiative, Shane & Shane',
            ],
          },
          {
            heading: 'Camp Orientation & Small Groups',
            items: [
              'Walk Thru The Camp: "UNSTOPPABLE GOD" — Pastor Joanne T. Valenzuela',
              'Small Group Time: Name & Check-in',
            ],
          },
        ],
      },
      {
        id: 'd1-lunch',
        time: '12:30 – 1:30 PM',
        startHour: 12.5,
        endHour: 13.5,
        title: 'Lunch',
        subtitle: 'Fellowship meal at the dining hall.',
        categories: ['meals', 'prayer'],
        badge: { text: 'Meal', style: 'neutral' },
        accent: 'default',
        callout: { text: 'Individual Schedule: Prayer Room Open', tone: 'orange' },
      },
      {
        id: 'd1-checkin',
        time: '2:00 PM',
        startHour: 14,
        endHour: 14.5,
        title: 'Room Check-In',
        subtitle: 'Settle into your assigned rooms and drop off luggage before Empowerment 1.',
        categories: ['meals'],
        badge: { text: 'Accommodations', style: 'neutral' },
        accent: 'default',
      },
      {
        id: 'd1-e1',
        time: '2:30 – 5:30 PM',
        startHour: 14.5,
        endHour: 17.5,
        title: 'EMPOWERMENT 1 (E1)',
        subtitle: 'Foundational afternoon equipping session with interactive small group discussions.',
        speakerLabel: 'Speaker',
        speaker: 'Bishop Luther',
        categories: ['session'],
        badge: { text: 'Empowerment', style: 'cyan' },
        accent: 'cyan',
        callout: { text: 'Includes Small Group Discussion in between', tone: 'orange' },
      },
      {
        id: 'd1-soaking',
        time: '5:30 – 6:00 PM',
        startHour: 17.5,
        endHour: 18,
        title: 'Soaking Worship',
        subtitle: 'Intimate acoustic worship and quiet reflection before dinner.',
        categories: ['worship'],
        badge: { text: 'Worship', style: 'cyan' },
        accent: 'default',
      },
      {
        id: 'd1-dinner',
        time: '6:00 – 7:00 PM',
        startHour: 18,
        endHour: 19,
        title: 'Dinner',
        subtitle: 'Evening meal and freshen-up break ahead of Night 1 Rally.',
        categories: ['meals'],
        badge: { text: 'Meal', style: 'neutral' },
        accent: 'default',
      },
      {
        id: 'd1-night',
        time: '7:30 – 9:30 PM',
        startHour: 19.5,
        endHour: 21.5,
        title: 'Night 1 Rally: "UNSTOPPABLE LOVE"',
        subtitle: 'Evening celebration featuring special video, testimony, prayer of declaration, praise & worship, and the Word.',
        speakerLabel: 'Speaker',
        speaker: 'CS Roberto Parcasio',
        categories: ['session', 'worship'],
        badge: { text: 'Evening Rally', style: 'ember' },
        accent: 'ember',
        details: [
          {
            heading: 'Rally Program',
            items: [
              'Special Video: "FATHER"',
              'Youth Testimony',
              'Worship Song: "MERCY"',
              'Prayer of Declaration',
              'Praise Songs: "Glorious / The Joy", "The Perfect Love of Jesus"',
              'Word: "UNSTOPPABLE LOVE" — CS Roberto Parcasio',
            ],
          },
          {
            heading: 'Closing Worship',
            items: [
              'Closing Song: "All Because of Jesus" — Charity Gayle',
              'Song after Benediction: "You Make Everything Beautiful" — Rebecca St. James',
            ],
          },
        ],
      },
      {
        id: 'd1-photo',
        time: '9:30 PM',
        startHour: 21.5,
        endHour: 22,
        title: 'Picture Taking',
        subtitle: 'Official Day 1 camp group photo before heading back to rooms.',
        categories: ['meals'],
        badge: { text: 'Community', style: 'neutral' },
        accent: 'default',
      },
    ],
  },
  {
    id: 'day2',
    dayNumber: 'DAY 02',
    dateISO: '2026-12-29',
    dateHeading: 'December 29 · Tuesday',
    dayTheme: 'Empowerment 2 & 3 · Prophetic Arts · Unstoppable Power',
    items: [
      {
        id: 'd2-prayer',
        time: '5:00 – 7:00 AM',
        startHour: 5,
        endHour: 7,
        title: 'Individual Prayer Room Schedule',
        subtitle: 'Early morning individual prayer room slots (5:00–7:00 AM). Anyone not scheduled in the Prayer Room can already have breakfast starting at 6:00 AM.',
        categories: ['prayer'],
        badge: { text: 'Prayer Room', style: 'prayer' },
        accent: 'ember',
      },
      {
        id: 'd2-breakfast',
        time: '6:00 – 8:15 AM',
        startHour: 6,
        endHour: 8.25,
        title: 'Breakfast (Starts 6:00 AM)',
        subtitle: 'Breakfast opens at 6:00 AM at the dining hall. Anyone not scheduled in the Prayer Room (5:00–7:00 AM) may already eat starting at 6:00 AM.',
        categories: ['meals', 'prayer'],
        badge: { text: 'Meal', style: 'neutral' },
        accent: 'default',
        callout: { text: 'Starts 6:00 AM for anyone not scheduled in Prayer Room (5:00–7:00 AM)', tone: 'orange' },
      },
      {
        id: 'd2-morning-worship',
        time: '8:15 – 9:15 AM',
        startHour: 8.25,
        endHour: 9.25,
        title: 'Morning Worship & Morning Talk',
        subtitle: 'Story Behind a Hymn & congregational hymn singing, followed by Morning Talk and Morning Prayer.',
        categories: ['worship', 'prayer'],
        badge: { text: 'Morning Devotion', style: 'cyan' },
        accent: 'cyan',
        details: [
          {
            heading: 'Morning Flow',
            items: [
              'Story Behind a Hymn & Hymn Singing',
              'Morning Talk & Morning Prayer',
            ],
          },
        ],
      },
      {
        id: 'd2-e2',
        time: '9:15 AM – 12:15 PM',
        startHour: 9.25,
        endHour: 12.25,
        title: 'EMPOWERMENT 2 (E2)',
        subtitle: 'Deepening discipleship and biblical equipping with small group processing.',
        speakerLabel: 'Speaker',
        speaker: 'Bishop Luther',
        categories: ['session'],
        badge: { text: 'Empowerment', style: 'cyan' },
        accent: 'cyan',
        callout: { text: 'Includes Small Group Discussion in between', tone: 'cyan' },
      },
      {
        id: 'd2-lunch',
        time: '12:15 – 1:30 PM',
        startHour: 12.25,
        endHour: 13.5,
        title: 'Lunch',
        subtitle: 'Midday meal and rest break.',
        categories: ['meals', 'prayer'],
        badge: { text: 'Meal', style: 'neutral' },
        accent: 'default',
        callout: { text: 'Prayer Room Individual Schedule', tone: 'orange' },
      },
      {
        id: 'd2-dance',
        time: '1:30 – 1:45 PM',
        startHour: 13.5,
        endHour: 13.75,
        title: 'Camp Dance: "CELEBRATION"',
        subtitle: 'High-energy camp dance warm-up to kick off the afternoon!',
        categories: ['worship'],
        badge: { text: 'Camp Activity', style: 'ember' },
        accent: 'default',
      },
      {
        id: 'd2-e3',
        time: '1:45 – 4:45 PM',
        startHour: 13.75,
        endHour: 16.75,
        title: 'EMPOWERMENT 3 (E3)',
        subtitle: 'Third empowerment equipping session paired with guided small group discussions.',
        speakerLabel: 'Speaker',
        speaker: 'Bishop Luther',
        categories: ['session'],
        badge: { text: 'Empowerment', style: 'cyan' },
        accent: 'cyan',
        callout: { text: 'Includes Small Group Discussion in between', tone: 'orange' },
      },
      {
        id: 'd2-prophetic',
        time: '4:45 – 6:15 PM',
        startHour: 16.75,
        endHour: 18.25,
        title: 'Soaking Worship, Prophetic Arts & Resting in the Lord',
        subtitle: 'Creative worship encounter combining soaking worship, prophetic arts expression, and quiet rest in God\'s presence.',
        speakerLabel: 'Speaker',
        speaker: 'Pastor Vida Mei P. Rivera',
        categories: ['worship', 'prayer'],
        badge: { text: 'Worship & Arts', style: 'cyan' },
        accent: 'cyan',
      },
      {
        id: 'd2-dinner',
        time: '6:15 – 7:30 PM',
        startHour: 18.25,
        endHour: 19.5,
        title: 'Dinner',
        subtitle: 'Evening meal ahead of Night 2 Rally.',
        categories: ['meals', 'prayer'],
        badge: { text: 'Meal', style: 'neutral' },
        accent: 'default',
        callout: { text: 'Prayer Room Individual Schedule', tone: 'orange' },
      },
      {
        id: 'd2-night',
        time: '7:30 – 9:30 PM',
        startHour: 19.5,
        endHour: 21.5,
        title: 'Night 2 Rally: "UNSTOPPABLE POWER"',
        subtitle: 'Dynamic second night of worship, youth stories, and empowering ministry of the Word.',
        speakerLabel: 'Speakers',
        speaker: 'Pastor Girlie & Gian',
        categories: ['session', 'worship'],
        badge: { text: 'Evening Rally', style: 'ember' },
        accent: 'ember',
        details: [
          {
            heading: 'Rally Program',
            items: [
              'Special Video: "UNSTOPPABLE"',
              'Youth Testimony',
              'Special Song: "All Because of Jesus" — Charity Gayle',
              'Youth KickStart',
              'Praise Songs: "Goodbye Yesterday" with "Washed", "Thank God I Am Free"',
              'Worship Song: "All Because of Jesus" — Charity Gayle',
              'Word: "UNSTOPPABLE POWER" — Pastor Girlie & Gian',
            ],
          },
          {
            heading: 'Closing Worship',
            items: [
              'Closing Song: "All Because of Jesus"',
              'Song after Benediction: "You Make Everything Beautiful"',
            ],
          },
        ],
      },
      {
        id: 'd2-photo',
        time: '9:30 PM',
        startHour: 21.5,
        endHour: 22,
        title: 'Picture Taking',
        subtitle: 'Official Night 2 camp photo session.',
        categories: ['meals'],
        badge: { text: 'Community', style: 'neutral' },
        accent: 'default',
      },
    ],
  },
  {
    id: 'day3',
    dayNumber: 'DAY 03',
    dateISO: '2026-12-30',
    dateHeading: 'December 30 · Wednesday',
    dayTheme: 'Conversations · Why Jesus? · Water Baptism · Commissioning',
    items: [
      {
        id: 'd3-prayer',
        time: '5:00 – 6:30 AM',
        startHour: 5,
        endHour: 6.5,
        title: 'Prayer Room Individual Schedule',
        subtitle: 'Final morning individual prayer room slots (5:00–6:30 AM). Anyone not scheduled in the Prayer Room can already have breakfast starting at 6:00 AM.',
        categories: ['prayer'],
        badge: { text: 'Prayer Room', style: 'prayer' },
        accent: 'ember',
      },
      {
        id: 'd3-breakfast',
        time: '6:00 – 8:00 AM',
        startHour: 6,
        endHour: 8,
        title: 'Breakfast (Starts 6:00 AM)',
        subtitle: 'Breakfast opens at 6:00 AM at the dining hall. Anyone not scheduled in the Prayer Room (5:00–6:30 AM) may already eat starting at 6:00 AM.',
        categories: ['meals', 'prayer'],
        badge: { text: 'Meal', style: 'neutral' },
        accent: 'default',
        callout: { text: 'Starts 6:00 AM for anyone not scheduled in Prayer Room (5:00–6:30 AM)', tone: 'orange' },
      },
      {
        id: 'd3-conversations',
        time: '8:00 – 9:30 AM',
        startHour: 8,
        endHour: 9.5,
        title: 'Worship, Prayer Time & "CONVERSATIONS"',
        subtitle: 'Providing clear, biblical answers to honest questions about Christianity — interactive Q&A panel.',
        speakerLabel: 'Panelists',
        speaker: 'Bishop Luther, CS Robert, Pastor David, & Pastor Cookie',
        categories: ['session', 'worship', 'prayer'],
        badge: { text: 'Q&A Panel', style: 'cyan' },
        accent: 'cyan',
        callout: { text: 'Interactive Q&A Panel · Submit Live Questions via NGL App', tone: 'cyan' },
        details: [
          {
            heading: 'Worship & Song of Faith',
            items: [
              'Opening Worship: "10,000 Reasons (Reggae Version)" & Prayer Time',
              'Song of Faith: "I BELIEVE" — Charity Gayle',
            ],
          },
        ],
        questions: [
          'If God is good and powerful, why does He allow suffering, injustice, and unanswered prayer?',
          'Why should I believe Christianity is true when there are so many religions?',
          'Can the Bible really be trusted, or is it an ancient human book filled with contradictions?',
          'Does Christianity contradict science and reason?',
          'Why should I accept the Bible\'s morality when some passages seem harmful, unjust, or outdated? Is biblical morality genuinely good, and can I trust God when His commands conflict with my feelings or culture?',
          'If God truly loves me, why does He allow me to struggle with anxiety, depression, loneliness, or emotional pain, and where is He when I feel this way?',
        ],
      },
      {
        id: 'd3-why-jesus',
        time: '9:30 – 11:00 AM',
        startHour: 9.5,
        endHour: 11,
        title: '"WHY JESUS?" & Ministering Time',
        subtitle: 'Gospel response message followed by extended worship and personal ministry.',
        speakerLabel: 'Speaker & Worship',
        speaker: 'Pastor Cookie · Ministering Worship: Pastorney Charles Puno',
        categories: ['session', 'worship'],
        badge: { text: 'Word & Ministry', style: 'ember' },
        accent: 'ember',
      },
      {
        id: 'd3-baptism',
        time: '11:00 AM – 12:30 PM',
        startHour: 11,
        endHour: 12.5,
        title: 'Water Baptism',
        subtitle: 'Public declaration of faith and water baptism ritual.',
        speakerLabel: 'Officiated by',
        speaker: 'Pastor David',
        categories: ['session', 'worship'],
        badge: { text: 'Baptism', style: 'cyan' },
        accent: 'cyan',
      },
      {
        id: 'd3-checkout',
        time: '12:30 – 1:45 PM',
        startHour: 12.5,
        endHour: 13.75,
        title: 'Lunch & Room Check-Out',
        subtitle: 'Pack belongings, clear rooms, and enjoy final camp lunch together.',
        categories: ['meals'],
        badge: { text: 'Meal & Check-Out', style: 'neutral' },
        accent: 'default',
      },
      {
        id: 'd3-closing',
        time: '2:00 – 4:00 PM',
        startHour: 14,
        endHour: 16,
        title: 'Closing Commissioning: "MOMENTUM IN MOTION: UNSTOPPABLE"',
        subtitle: 'Grand finale commissioning message sending every delegate back in unstoppable momentum.',
        speakerLabel: 'Speaker',
        speaker: 'Rev. Criscelyn Navarro',
        categories: ['session'],
        badge: { text: 'Grand Finale', style: 'ember' },
        accent: 'ember',
      },
      {
        id: 'd3-photo',
        time: '4:00 PM',
        startHour: 16,
        endHour: 16.5,
        title: 'Picture Taking by Local Church',
        subtitle: 'Official closing group photos organized by local church delegation.',
        categories: ['meals'],
        badge: { text: 'Departure Photos', style: 'neutral' },
        accent: 'default',
      },
    ],
  },
];

/* ==========================================================================
   APP STATE & DOM REFERENCES
   ========================================================================== */
const state = {
  activeDay: 'day1',
  activeFilter: 'all',
  searchQuery: '',
  expandAll: false,
};

const feedEl = document.getElementById('schedule-feed');
const dayTabs = Array.from(document.querySelectorAll('.day-tab'));
const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
const searchInput = document.getElementById('schedule-search');
const toggleExpandBtn = document.getElementById('toggle-expand-btn');
const liveStatusText = document.getElementById('live-status-text');
const liveSpotlightEl = document.getElementById('live-spotlight');

/* ==========================================================================
   TIME-AWARE STATUS (Countdown Before Camp / Live Session During Camp)
   ========================================================================== */
function getCampLiveState(now = new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const todayISO = `${year}-${month}-${day}`;
  const currentDecimalHour = now.getHours() + now.getMinutes() / 60;

  const activeCampDay = SCHEDULE_DAYS.find((d) => d.dateISO === todayISO);

  if (activeCampDay) {
    const currentItem = activeCampDay.items.find(
      (item) => currentDecimalHour >= item.startHour && currentDecimalHour < item.endHour
    );
    const nextItem = activeCampDay.items.find((item) => item.startHour > currentDecimalHour);

    return {
      mode: 'live',
      day: activeCampDay,
      currentItem: currentItem || null,
      nextItem: nextItem || null,
    };
  }

  const campStart = new Date('2026-12-28T08:00:00+08:00');
  const campEnd = new Date('2026-12-30T17:00:00+08:00');

  if (now < campStart) {
    const diffMs = campStart - now;
    const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    return { mode: 'upcoming', daysLeft };
  }

  if (now > campEnd) {
    return { mode: 'completed' };
  }

  return { mode: 'upcoming', daysLeft: 0 };
}

function updateLiveBanner() {
  const live = getCampLiveState();

  if (live.mode === 'upcoming') {
    const label =
      live.daysLeft === 1
        ? 'TOMORROW · DELEGATES SCHEDULE'
        : `${live.daysLeft} DAYS TO YOUTH IGNITE 2026`;
    liveStatusText.textContent = label;
    liveSpotlightEl.hidden = true;
    return null;
  }

  if (live.mode === 'completed') {
    liveStatusText.textContent = 'YOUTH IGNITE 2026 · DELEGATES SCHEDULE';
    liveSpotlightEl.hidden = true;
    return null;
  }

  liveStatusText.textContent = `LIVE NOW · ${live.day.dayNumber} (${live.day.dateHeading.toUpperCase()})`;

  if (live.currentItem || live.nextItem) {
    const target = live.currentItem || live.nextItem;
    const heading = live.currentItem ? 'HAPPENING NOW' : 'UP NEXT';
    liveSpotlightEl.hidden = false;
    liveSpotlightEl.innerHTML = `
      <div>
        <div class="spotlight-badge">
          <span class="status-dot" aria-hidden="true"></span>
          <span>${heading} · ${escapeHtml(target.time)}</span>
        </div>
        <h3 class="spotlight-title">${escapeHtml(target.title)}</h3>
        ${target.speaker ? `<div class="spotlight-meta">${escapeHtml(target.speakerLabel || 'Speaker')}: <strong>${escapeHtml(target.speaker)}</strong></div>` : ''}
      </div>
      ${
        live.currentItem && live.nextItem
          ? `<div class="spotlight-meta">Up Next: <strong>${escapeHtml(live.nextItem.title)}</strong> (${escapeHtml(live.nextItem.time)})</div>`
          : ''
      }
    `;
  } else {
    liveSpotlightEl.hidden = true;
  }

  return live.currentItem ? live.currentItem.id : null;
}

/* ==========================================================================
   RENDERING SCHEDULE CARDS
   ========================================================================== */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function itemMatchesSearch(item, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  const haystack = [
    item.time,
    item.title,
    item.subtitle,
    item.speaker || '',
    item.badge?.text || '',
    item.callout?.text || '',
    ...(item.details ? item.details.flatMap((d) => [d.heading, ...d.items]) : []),
    ...(item.questions || []),
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(q);
}

function itemMatchesFilter(item, filter) {
  if (filter === 'all') return true;
  return item.categories.includes(filter);
}

function renderCard(item, liveItemId) {
  const isNow = liveItemId && item.id === liveItemId;
  const accentClass =
    item.accent === 'ember'
      ? 'timeline-card--ember'
      : item.accent === 'cyan'
        ? 'timeline-card--cyan'
        : '';

  const hasExpandable = Boolean((item.details && item.details.length) || (item.questions && item.questions.length));
  const summaryLabel = item.questions
    ? 'View Worship & 6 Panel Questions'
    : 'View Program & Worship Lineup';

  const detailsMarkup = hasExpandable
    ? `
      <details class="program-details" ${state.expandAll || state.searchQuery ? 'open' : ''}>
        <summary>
          <span>${summaryLabel}</span>
          <svg class="summary-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </summary>
        <div class="details-content">
          ${
            item.details
              ? item.details
                  .map(
                    (group) => `
                <div>
                  <h4 class="detail-group-title">${escapeHtml(group.heading)}</h4>
                  <ul class="detail-list">
                    ${group.items.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
                  </ul>
                </div>
              `
                  )
                  .join('')
              : ''
          }
          ${
            item.questions
              ? `
                <div>
                  <h4 class="detail-group-title">6 Honest Questions to Be Answered</h4>
                  <ol class="questions-list">
                    ${item.questions
                      .map(
                        (q, idx) => `
                      <li>
                        <span class="q-num">${idx + 1}</span>
                        <span>“${escapeHtml(q)}”</span>
                      </li>
                    `
                      )
                      .join('')}
                  </ol>
                </div>
              `
              : ''
          }
        </div>
      </details>
    `
    : '';

  return `
    <article class="timeline-card ${accentClass} ${isNow ? 'timeline-card--now' : ''}" id="${escapeHtml(item.id)}">
      <div class="card-time-col">
        <span class="time-label">${escapeHtml(item.time)}</span>
        <div class="badge-row">
          ${isNow ? '<span class="tag tag--live">NOW</span>' : ''}
          ${
            item.badge
              ? `<span class="tag tag--${escapeHtml(item.badge.style)}">${escapeHtml(item.badge.text)}</span>`
              : ''
          }
        </div>
      </div>

      <div class="card-body">
        <div class="card-title-row">
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
        </div>
        ${item.subtitle ? `<p class="card-subtitle">${escapeHtml(item.subtitle)}</p>` : ''}
        ${
          item.speaker
            ? `
            <div class="speaker-chip">
              <span class="speaker-label">${escapeHtml(item.speakerLabel || 'Speaker')}</span>
              <strong>${escapeHtml(item.speaker)}</strong>
            </div>
          `
            : ''
        }
        ${
          item.callout
            ? `<div class="card-callout ${item.callout.tone === 'cyan' ? 'card-callout--cyan' : ''}">${escapeHtml(item.callout.text)}</div>`
            : ''
        }
        ${detailsMarkup}
      </div>
    </article>
  `;
}

function renderSchedule() {
  const liveItemId = updateLiveBanner();

  const daysToRender =
    state.activeDay === 'all' || state.searchQuery.length > 0
      ? SCHEDULE_DAYS
      : SCHEDULE_DAYS.filter((day) => day.id === state.activeDay);

  let totalVisible = 0;

  const html = daysToRender
    .map((day) => {
      const visibleItems = day.items.filter(
        (item) =>
          itemMatchesFilter(item, state.activeFilter) &&
          itemMatchesSearch(item, state.searchQuery)
      );

      totalVisible += visibleItems.length;

      if (visibleItems.length === 0) {
        return '';
      }

      return `
        <section class="day-block" aria-labelledby="heading-${day.id}">
          <div class="day-header">
            <div class="day-header-left">
              <span class="day-number-badge">${escapeHtml(day.dayNumber)}</span>
              <h2 class="day-title" id="heading-${day.id}">${escapeHtml(day.dateHeading)}</h2>
            </div>
            <span class="day-theme-tag">${escapeHtml(day.dayTheme)}</span>
          </div>
          <div class="timeline">
            ${visibleItems.map((item) => renderCard(item, liveItemId)).join('')}
          </div>
        </section>
      `;
    })
    .join('');

  if (totalVisible === 0) {
    feedEl.innerHTML = `
      <div class="empty-state">
        <h3>No matching schedule items</h3>
        <p>Try switching to <strong>All Days</strong> or clearing your search and category filter.</p>
        <button type="button" class="btn-secondary" id="reset-filters-btn">Reset Filters</button>
      </div>
    `;
    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', resetFilters);
    }
  } else {
    feedEl.innerHTML = html;
  }

  feedEl.setAttribute('aria-labelledby', `tab-${state.activeDay}`);
}

/* ==========================================================================
   INTERACTIONS & ACCESSIBLE CONTROLS
   ========================================================================== */
function setActiveDay(dayId) {
  state.activeDay = dayId;
  dayTabs.forEach((tab) => {
    const isSelected = tab.dataset.day === dayId;
    tab.classList.toggle('is-active', isSelected);
    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
  });
  renderSchedule();
}

function setActiveFilter(filterId) {
  state.activeFilter = filterId;
  filterPills.forEach((pill) => {
    pill.classList.toggle('is-active', pill.dataset.filter === filterId);
  });
  renderSchedule();
}

function resetFilters() {
  state.activeFilter = 'all';
  state.searchQuery = '';
  searchInput.value = '';
  setActiveFilter('all');
  setActiveDay('all');
}

dayTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => setActiveDay(tab.dataset.day));

  tab.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx =
        e.key === 'ArrowRight'
          ? (idx + 1) % dayTabs.length
          : (idx - 1 + dayTabs.length) % dayTabs.length;
      dayTabs[nextIdx].focus();
      setActiveDay(dayTabs[nextIdx].dataset.day);
    }
  });
});

document.querySelectorAll('[data-jump-day]').forEach((link) => {
  link.addEventListener('click', () => {
    setActiveDay(link.dataset.jumpDay);
  });
});

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => setActiveFilter(pill.dataset.filter));
});

searchInput.addEventListener('input', (e) => {
  state.searchQuery = e.target.value.trim();
  renderSchedule();
});

toggleExpandBtn.addEventListener('click', () => {
  state.expandAll = !state.expandAll;
  toggleExpandBtn.setAttribute('aria-pressed', String(state.expandAll));
  toggleExpandBtn.textContent = state.expandAll ? 'Collapse Details' : 'Expand Details';
  renderSchedule();
});

const printBtn = document.getElementById('print-schedule-btn');
if (printBtn) {
  printBtn.addEventListener('click', () => {
    const prevDay = state.activeDay;
    const prevExpand = state.expandAll;
    state.activeDay = 'all';
    state.expandAll = true;
    renderSchedule();
    window.print();
    state.activeDay = prevDay;
    state.expandAll = prevExpand;
    renderSchedule();
  });
}

function bindDialog(triggerId, dialogId) {
  const trigger = document.getElementById(triggerId);
  const dialog = document.getElementById(dialogId);
  if (!trigger || !dialog) return;

  trigger.addEventListener('click', () => {
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  });

  dialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => dialog.close());
  });

  dialog.addEventListener('click', (e) => {
    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (clickedOutside) {
      dialog.close();
    }
  });
}

bindDialog('open-poster-btn', 'poster-dialog');
bindDialog('open-scripture-btn', 'scripture-dialog');

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
(function init() {
  const live = getCampLiveState();
  if (live.mode === 'live' && live.day) {
    setActiveDay(live.day.id);
  } else {
    renderSchedule();
  }

  setInterval(updateLiveBanner, 60000);

  // Activate preloaded Google Fonts without blocking initial render
  const gf = document.getElementById('gfonts');
  if (gf && gf.rel !== 'stylesheet') {
    gf.rel = 'stylesheet';
  }

  // Register offline-first Service Worker for instant 0ms repeat opens
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
