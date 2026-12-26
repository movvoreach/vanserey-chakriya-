// ព័ត៌មានទាំងអស់យកចេញពីធៀបការ — all wording and details come from the printed card.
export const wedding = {
  title: 'សិរីមង្គលអាពាហ៍ពិពាហ៍',
  groom: { short: 'វណ្ណសិរី', full: 'ថេង វណ្ណសិរី', en: 'Vannserry' },
  bride: { short: 'ចរិយា', full: 'ញឹម ចរិយា', en: 'Chakriya' },
  start: '2027-02-13T16:00:00+07:00',
  date: 'ថ្ងៃសៅរ៍ ទី១៣ ខែកុម្ភៈ ឆ្នាំ២០២៧',
  lunarDate: 'ថ្ងៃសៅរ៍ ៧កើត ខែមាឃ ឆ្នាំមមី អដ្ឋស័ក ព.ស. ២៥៧០',
  parts: { weekday: 'ថ្ងៃសៅរ៍', day: '១៣', month: 'កុម្ភៈ', year: '២០២៧', time: 'ម៉ោង ៤:០០ រសៀល' },
  time: 'វេលាម៉ោង ៤:០០ រសៀល',
  venue: 'គេហដ្ឋានខាងប្រុស',
  address: 'ភូមិកំប៉ោរ ឃុំបឹងត្រាញ់ខាងត្បូង ស្រុកសំរោង ខេត្តតាកែវ',
  mapUrl: 'https://maps.app.goo.gl/pSw4UaWVgNRJDbah6',
  mapPoint: '11.1039425,104.6992343', // the spot the card's QR code opens
  siteUrl: 'https://vanserey-chakriya-iop8.vercel.app', // used for guest links made on your own computer
  telegram: 'Rey266481', // receives the RSVP messages
  phones: ['012 477 719', '095 965 193', '098 627 199'],
}

export const parents = [
  { km: ['លោក សួន ញ៉ាញ់ (កើន)', 'អ្នកស្រី វូ សុខហេង'], en: ['Mr. SUON NHANH', 'Mrs. VOU SOKHENG'] },
  { km: ['លោក រស់ វុទ្ធី', 'អ្នកស្រី លី ហួរ'], en: ['Mr. ROS VUTHY', 'Mrs. LY HOUR'] },
]

export const program = [
  {
    title: 'កម្មវិធីទី១',
    date: 'ថ្ងៃសុក្រ ទី១២ ខែកុម្ភៈ ឆ្នាំ២០២៧',
    items: [
      ['០៣:០០ រសៀល', 'ពិធីសែនក្រុងពាលី'],
      ['០៤:០០ រសៀល', 'ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត'],
      ['០៥:០០ ល្ងាច', 'ពិធីជុំពេលា និងជាវខាន់ស្លា'],
      ['០៦:៣០ ល្ងាច', 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច'],
    ],
  },
  {
    title: 'កម្មវិធីទី២',
    date: 'ថ្ងៃសៅរ៍ ទី១៣ ខែកុម្ភៈ ឆ្នាំ២០២៧',
    items: [
      ['០៦:៣០ ព្រឹក', 'ជួបជុំភ្ញៀវកិត្តិយសដើម្បីរៀបចំហែរជំនូន'],
      ['០៧:០០ ព្រឹក', 'ពិធីហែរជំនូនកំណត់ចូលរោងជ័យ'],
      ['០៧:៣០ ព្រឹក', 'ពិធីចៅមហានិយាយជើងការ សែនព្រេន រៀបរាប់ផ្លែឈើ និងពិសាភោជនាហារពេលព្រឹក'],
      ['០៨:០០ ព្រឹក', 'ពិធីបំពាក់ចិញ្ចៀន'],
      ['០៩:០០ ព្រឹក', 'ពិធីកាត់សក់បង្កក់សិរី កូនប្រុស-កូនស្រី'],
      ['១១:០០ ព្រឹក', 'ពិធីសំពះផ្ទឹមចងដៃ បង្វិលពពិល និងព្រះថោងតោងស្បៃ'],
      ['១២:០០ ថ្ងៃត្រង់', 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារថ្ងៃត្រង់ បញ្ចប់កិច្ចអាពាហ៍ពិពាហ៍'],
      ['០៥:០០ ល្ងាច', 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាភោជនាហារ នៅគេហដ្ឋានខាងប្រុស ដោយមេត្រីភាព។ សូមអរគុណ!'],
    ],
  },
]

// បន្ថែមឈ្មោះភ្ញៀវក្នុង link៖ ?to=ឈ្មោះភ្ញៀវ
export const invitedName = new URLSearchParams(location.search).get('to')?.trim().slice(0, 80) ?? ''
export const guest = invitedName || 'ភ្ញៀវកិត្តិយស'

const stamp = new Date(wedding.start).toISOString().replace(/[-:]|\.\d+/g, '')
export const calendarUrl = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
  action: 'TEMPLATE',
  text: `${wedding.title} ${wedding.groom.short} និង ${wedding.bride.short}`,
  dates: `${stamp}/${stamp}`,
  location: `${wedding.venue} ${wedding.address}`,
  details: wedding.mapUrl,
})
