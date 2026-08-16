import React, { useEffect, useMemo, useState } from 'react';
import { ResourceData } from '../../types';
import { api } from '../../services/api';
import { Backpack, FileBadge2, HelpCircle, Mountain, MapPin, ChevronDown, Shield, Leaf, Recycle, Headset, ArrowRight } from 'lucide-react';

type ResourceView = 'hub' | 'gear' | 'permits' | 'faq';
type FaqCategory = 'General' | 'Gear' | 'Permits' | 'Guides' | 'Altitude';

const RESTRICTED_PERMITS = [
  { name: 'Upper Mustang', fee: 'USD 50 per person / Day', remarks: 'Lomanthang Rural Municipality (Ward 1-5), Lo-Ghekar Damodarkunda (Ward 1-5), Baragung Muktichetra (Ward 3 & Satang Village of Ward 5)' },
  { name: 'Upper Dolpa', fee: 'USD 50 per person / Day', remarks: 'Dolpo Buddha (Ward 4-6), Shey Phoksundo (Ward 1-7), Charka Tangsong (Ward 1-6)' },
  { name: 'Gorkha Manaslu Area', fee: 'Sept-Nov: USD 100/wk (+USD 15/day extra) | Dec-Aug: USD 75/wk (+USD 10/day extra)', remarks: 'Chumnubri Rural Municipality (Ward 1, 2, 3 and 4)' },
  { name: 'Humla', fee: 'USD 50/wk (+USD 10/day extra)', remarks: 'Simikot (Ward 1, 6, 7), Namkha (Ward 1-6), Changkheli (Ward 3-5)' },
  { name: 'Taplejung', fee: 'USD 20/wk (1st 4 weeks) | USD 25/wk (beyond 4 weeks)', remarks: 'Phantanglung (Ward 6, 7), Mikwakhola (Ward 5), Sirijunga (Ward 8)' },
  { name: 'Lower Dolpa Area', fee: 'USD 20/wk | USD 5/wk (beyond 1 week)', remarks: 'Thulibheri, Tripurasundari, Dolpo Buddha (Ward 1-3), Shey Phoksundo (Ward 8, 9), Jagdulla, Mudkechula, Kaike' },
  { name: 'Dolakha', fee: 'USD 20/wk', remarks: 'Gaurishankhar (Ward 9), Bighu (Ward 1)' },
  { name: 'Gorkha Tsum Valley', fee: 'Sept-Nov: USD 40/wk | Dec-Aug: USD 30/wk (+USD 7/day extra)', remarks: 'Sirdibas-Lokpa-Chumling-Chekampar-Nile-Chule, Chumnubri (Ward 3, 6 and 7)' },
  { name: 'Sankhuwasabha', fee: 'USD 20/wk (1st 4 weeks) | USD 25/wk (beyond 4 weeks)', remarks: 'Bhotkhola (Ward 1-5), Makalu (Ward 4)' },
  { name: 'Solukhumbu', fee: 'USD 20/wk (1st 4 weeks) | USD 25/wk (beyond 4 weeks)', remarks: 'Khumbu Pasang Lahmu (Ward 5)' },
  { name: 'Rasuwa', fee: 'USD 20/wk', remarks: 'Gosaikunda (Ward 1 and some of Ward 2)' },
  { name: 'Manang', fee: 'Sept-Nov: USD 100/wk | Dec-Aug: USD 75/wk (+USD 15/day extra)', remarks: 'Narpa (Ward 1-5), Nasho (Ward 6, 7)' },
  { name: 'Bajhang', fee: 'USD 90/wk (1st week) | USD 15/day (beyond 1 week)', remarks: 'Saipal Rural Municipality (Ward 1-5)' },
  { name: 'Mugu', fee: 'USD 100/wk | USD 15/day (beyond 1 week)', remarks: 'Mugumakarmarong Rural Municipality (Ward 1-9)' },
  { name: 'Darchula', fee: 'USD 90/wk | USD 15/day (beyond 1 week)', remarks: 'Vyas Rural Municipality (Ward 1)' }
];

const FAQS: Record<FaqCategory, Array<{ q: string; a: string }>> = {
  General: [
    { q: 'When is the best time to trek in Nepal?', a: 'Spring (March-May) and autumn (September-November) are the best seasons for clear mountain views and stable trail conditions.' },
    { q: 'Do I need to be physically fit to trek in Nepal?', a: 'Basic fitness is recommended for all treks. For high-altitude routes, do cardio and leg training for at least 4-6 weeks before your trip.' },
    { q: 'How do I get to the trek starting points?', a: 'Most routes begin with domestic flights or jeep/bus transfers from Kathmandu or Pokhara. Your guide/operator can arrange transport.' },
    { q: 'Is it safe to trek alone in Nepal?', a: 'Popular routes can be done solo, but guides improve safety, navigation, and local support, especially in remote or high-altitude regions.' }
  ],
  Gear: [
    { q: 'What are the most important items to pack for EBC trek?', a: 'Prioritize layering (base, mid, shell), insulated jacket, proper boots, warm gloves, hat, water purification, and a reliable sleeping bag.' },
    { q: 'Can I rent gear in Nepal?', a: 'Yes. You can rent jackets, sleeping bags, trekking poles, and duffels in Thamel (Kathmandu) and Lakeside (Pokhara).' },
    { q: 'Do I need a sleeping bag if teahouses provide blankets?', a: 'Yes, a warm sleeping bag is still recommended for hygiene and warmth during cold nights at high camps.' },
    { q: 'What type of boots should I get for trekking?', a: 'Use waterproof hiking boots with ankle support and already broken-in soles to avoid blisters during long trail days.' },
    { q: 'Are trekking poles necessary?', a: 'Not mandatory, but very useful. They reduce knee strain on descents and improve balance on uneven terrain.' }
  ],
  Permits: [
    { q: 'What permits do I need for Everest Base Camp?', a: 'You typically need Khumbu Pasang Lhamu permit and Sagarmatha National Park entry permit. TIMS may vary by route/operator.' },
    { q: 'What permits do I need for the Annapurna region?', a: 'Most trekkers require ACAP permit and, in some cases, TIMS depending on route and trekking mode.' },
    { q: 'How long does it take to get permits?', a: 'For common permits, processing is usually same-day if documents are complete. Restricted permits may take longer.' },
    { q: 'Can I get permits online in advance?', a: 'Some permits can be pre-arranged via agencies, but many still require in-person processing and passport verification.' },
    { q: "What happens if I don't have the right permits?", a: 'You may be denied access at checkpoints, fined, or required to return. Always carry original documents.' }
  ],
  Guides: [
    { q: 'Do I need a guide for every trek in Nepal?', a: 'Not for every route, but for restricted and remote regions a licensed guide is often mandatory and strongly recommended.' },
    { q: 'What is the difference between a guide and a porter?', a: 'A guide handles navigation, safety, permits, and coordination. A porter primarily carries load and supports logistics.' },
    { q: 'How much should I pay a trekking guide?', a: 'Rates vary by season/route. Typical licensed guide fees are around USD 25-40/day plus insurance, food, and lodging arrangements.' },
    { q: 'Can I book a guide last-minute?', a: 'Yes for popular routes in peak hubs, but booking in advance ensures better guide matching and permit planning.' }
  ],
  Altitude: [
    { q: 'What is altitude sickness and how do I prevent it?', a: 'Altitude sickness is the body’s response to reduced oxygen at high elevation. Ascend slowly, hydrate, and include acclimatization days.' },
    { q: 'At what altitude does AMS typically start?', a: 'Symptoms can begin above 2,500m, with risk increasing significantly above 3,000m depending on ascent rate and individual response.' },
    { q: 'What should I do if I have altitude sickness?', a: 'Stop ascending, rest, hydrate, and descend if symptoms worsen. Seek medical help immediately for severe symptoms.' },
    { q: 'How do I acclimatize properly on EBC trek?', a: 'Follow gradual ascent, “climb high sleep low” practice, and include scheduled rest days at Namche and Dingboche.' }
  ]
};

const FAQ_TABS: FaqCategory[] = ['General', 'Gear', 'Permits', 'Guides', 'Altitude'];

interface ResourcesProps {
  initialTab?: ResourceView;
}

const Resources: React.FC<ResourcesProps> = ({ initialTab = 'hub' }) => {
  const [resources, setResources] = useState<ResourceData | null>(null);
  const [view, setView] = useState<ResourceView>(initialTab);
  const [permitAudience, setPermitAudience] = useState<'foreigners' | 'nepali'>('foreigners');
  const [faqCategory, setFaqCategory] = useState<FaqCategory>('General');
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  useEffect(() => {
    setView(initialTab);
  }, [initialTab]);

  useEffect(() => {
    const loadResources = async () => {
      try {
        const data = await api.getResources();
        setResources(data);
      } catch (err) {
        console.error('❌ Error loading resources:', err);
      }
    };
    loadResources();
  }, []);

  const gearChecklist = useMemo(() => [
    { item: 'Base Layer (Moisture-wicking)', note: 'Merino wool or synthetic - avoid cotton', essential: true },
    { item: 'Mid Layer (Fleece Jacket)', note: 'Polar or 200/300 weight recommended', essential: true },
    { item: 'Outer Shell (Waterproof Jacket)', note: 'Windproof and rainproof', essential: true },
    { item: 'Down Jacket', note: 'Required above 4,000m', essential: true },
    { item: 'Trekking Pants', note: 'Convertible zip-off works best', essential: true },
    { item: 'Thermal Leggings', note: 'For cold nights at high camps', essential: false },
    { item: 'Gloves (inner + outer)', note: 'Layering helps flexibility', essential: true },
    { item: 'Sun Hat / Cap', note: 'UV protection at altitude', essential: true },
  ], []);

  const Footer = () => (
    <footer className="mt-14 bg-[#0B3A92] text-white">
      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="flex items-center font-black text-lg"><Mountain size={18} className="mr-2" /> TREKKO</div>
          <p className="text-white/70 mt-3 text-xs leading-relaxed">Nepal's smartest trekking companion - guide booking, permits, gear, and hidden gems in one place.</p>
        </div>
        <div>
          <p className="font-black text-xs uppercase tracking-widest mb-3">Navigate</p>
          <p className="text-white/80 text-xs mb-1">Explore Routes</p>
          <p className="text-white/80 text-xs mb-1">Trip Planner</p>
          <p className="text-white/80 text-xs">Hidden Gems</p>
        </div>
        <div>
          <p className="font-black text-xs uppercase tracking-widest mb-3">Services</p>
          <p className="text-white/80 text-xs mb-1">Guide Booking</p>
          <p className="text-white/80 text-xs mb-1">Hotel Booking</p>
          <p className="text-white/80 text-xs">Permit Info</p>
        </div>
        <div>
          <p className="font-black text-xs uppercase tracking-widest mb-3">Contact</p>
          <p className="text-white/80 text-xs mb-1 flex items-center"><MapPin size={12} className="mr-1.5" /> Thamel, Kathmandu, Nepal</p>
          <p className="text-white/80 text-xs mb-1">+977-1-4123456</p>
          <p className="text-white/80 text-xs">info@trekko.app</p>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen pt-20 bg-[#f7f9fc]">
      <div className="max-w-6xl mx-auto px-6 pb-8">
        {view === 'hub' && (
          <div className="py-12">
            <p className="text-center text-[11px] font-black uppercase tracking-widest text-nepalRed">Resources</p>
            <h1 className="text-center text-5xl font-black text-gray-900 mt-2">Trekking Resources</h1>
            <p className="text-center text-sm text-gray-500 mt-3">Everything you need to prepare for your Himalayan adventure</p>
            <div className="grid md:grid-cols-3 gap-4 mt-10">
              <button onClick={() => setView('gear')} className="bg-white border border-red-100 rounded-2xl p-6 text-left">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-nepalRed flex items-center justify-center"><Backpack size={18} /></div>
                <h3 className="text-3xl font-black text-gray-900 mt-4">Trek Gear Guide</h3>
                <p className="text-sm text-gray-500 mt-2">Complete packing checklist by route and altitude</p>
              </button>
              <button onClick={() => setView('permits')} className="bg-white border border-blue-100 rounded-2xl p-6 text-left">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-nepalBlue flex items-center justify-center"><FileBadge2 size={18} /></div>
                <h3 className="text-3xl font-black text-gray-900 mt-4">Permit Information</h3>
                <p className="text-sm text-gray-500 mt-2">Foreign & Nepali citizen permit requirements</p>
              </button>
              <button onClick={() => setView('faq')} className="bg-white border border-amber-100 rounded-2xl p-6 text-left">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center"><HelpCircle size={18} /></div>
                <h3 className="text-3xl font-black text-gray-900 mt-4">FAQ</h3>
                <p className="text-sm text-gray-500 mt-2">Common questions about trekking in Nepal</p>
              </button>
            </div>
          </div>
        )}

        {view !== 'hub' && (
          <div className="h-36 rounded-2xl bg-[#d8f4ff] mb-8" />
        )}

        {view === 'gear' && (
          <div>
            <button onClick={() => setView('hub')} className="text-xs font-black text-gray-500 mb-4">← Back to Resources</button>
            <div className="grid md:grid-cols-3 gap-3 mb-5">
              <div className="bg-white border border-red-100 rounded-xl p-4"><p className="font-black text-sm text-nepalRed mb-1 flex items-center"><Shield size={14} className="mr-2" /> Safety First</p><p className="text-xs text-gray-500">Prioritize essential safety gear above everything else.</p></div>
              <div className="bg-white border border-emerald-100 rounded-xl p-4"><p className="font-black text-sm text-emerald-700 mb-1 flex items-center"><Leaf size={14} className="mr-2" /> Eco Conscious</p><p className="text-xs text-gray-500">Prefer reusable bottles and minimal packaging.</p></div>
              <div className="bg-white border border-blue-100 rounded-xl p-4"><p className="font-black text-sm text-nepalBlue mb-1 flex items-center"><Recycle size={14} className="mr-2" /> Rent Locally</p><p className="text-xs text-gray-500">Many items can be rented cheaply in Kathmandu.</p></div>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-black text-2xl text-gray-900">Clothing</h3>
                <span className="text-[10px] px-2 py-1 rounded-full bg-gray-100 text-gray-500 font-bold">{gearChecklist.length} items</span>
              </div>
              {gearChecklist.map((g) => (
                <div key={g.item} className="px-5 py-4 border-b border-gray-50 last:border-0">
                  <p className="font-black text-sm text-gray-900">{g.item} {g.essential && <span className="text-[9px] px-2 py-0.5 rounded-full bg-red-50 text-nepalRed font-bold ml-2">Essential</span>}</p>
                  <p className="text-xs text-gray-500 mt-1">{g.note}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-900">
              <span className="font-black">Can't buy everything?</span> Most gear can be rented in Thamel (Kathmandu) or Lakeside (Pokhara).
            </div>
          </div>
        )}

        {view === 'permits' && (
          <div>
            <button onClick={() => setView('hub')} className="text-xs font-black text-gray-500 mb-4">← Back to Resources</button>
            <div className="inline-flex bg-gray-100 rounded-full p-1 mb-5">
              <button onClick={() => setPermitAudience('foreigners')} className={`px-5 py-2 rounded-full text-xs font-black ${permitAudience === 'foreigners' ? 'bg-nepalRed text-white' : 'text-gray-500'}`}>Foreign Citizens</button>
              <button onClick={() => setPermitAudience('nepali')} className={`px-5 py-2 rounded-full text-xs font-black ${permitAudience === 'nepali' ? 'bg-nepalRed text-white' : 'text-gray-500'}`}>Nepali Citizens</button>
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 text-xs text-amber-900 mb-4">
              Foreign trekkers must carry original permits at all checkpoints.
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4">
              Required Permits for {permitAudience === 'foreigners' ? 'Foreign Trekkers' : 'Nepali Trekkers'}
            </h3>
            <div className="space-y-3">
              {(permitAudience === 'foreigners' ? resources?.permits?.foreigners : resources?.permits?.nepali)?.map((permit: any) => (
                <div key={permit.name} className="bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-black text-sm text-gray-900">{permit.name}</p>
                    <p className="text-xs text-gray-500">{permit.requirement}</p>
                  </div>
                  <p className="text-xs font-black text-nepalRed">{permit.fee}</p>
                </div>
              ))}
            </div>

            {permitAudience === 'foreigners' && (
              <div className="mt-12">
                <h3 className="text-2xl font-black text-gray-900 mb-6">Restricted Area Permits (RAP)</h3>
                <div className="overflow-x-auto bg-white border border-gray-100 rounded-2xl shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-gray-400 border-b border-gray-100">Area Name</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-gray-400 border-b border-gray-100">Foreign Fee</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-gray-400 border-b border-gray-100">Remarks / Jurisdiction</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {RESTRICTED_PERMITS.map((item) => (
                        <tr key={item.name} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <p className="font-black text-sm text-gray-900">{item.name}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-xs text-nepalRed font-bold">{item.fee}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-[11px] text-gray-500 leading-relaxed max-w-sm">{item.remarks}</p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest text-right">
                  Source: Nepal Tourism Board
                </p>
              </div>
            )}
          </div>
        )}

        {view === 'faq' && (
          <div>
            <button onClick={() => setView('hub')} className="text-xs font-black text-gray-500 mb-4">← Back to Resources</button>
            <div className="flex flex-wrap gap-2 mb-4">
              {FAQ_TABS.map((tab) => (
                <button key={tab} onClick={() => setFaqCategory(tab)} className={`px-5 py-2 rounded-full text-sm font-black border ${faqCategory === tab ? 'bg-nepalRed text-white border-nepalRed' : 'bg-white text-gray-600 border-gray-200'}`}>
                  {tab}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {FAQS[faqCategory].map((item) => {
                const key = `${faqCategory}-${item.q}`;
                const isOpen = openFaq === key;
                return (
                  <div key={key} className="w-full bg-white border border-gray-100 rounded-xl px-5 py-4 text-left">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : key)}
                      className="w-full flex justify-between items-center"
                    >
                      <span className="font-black text-gray-900">{item.q}</span>
                      <ChevronDown size={14} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <p className="text-sm text-gray-600 mt-3 pr-8 leading-relaxed">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-8 bg-white border border-gray-100 rounded-2xl p-10 text-center">
              <div className="w-12 h-12 rounded-full bg-red-50 text-nepalRed flex items-center justify-center mx-auto"><Headset size={18} /></div>
              <h4 className="text-4xl font-black text-gray-900 mt-4">Still have questions?</h4>
              <p className="text-gray-500 text-sm mt-2">Our team is always ready to help you plan the perfect Nepal trek.</p>
              <div className="mt-4 flex items-center justify-center gap-3">
                <button className="px-6 py-2.5 rounded-full bg-nepalRed text-white font-black text-sm">Book a Guide</button>
                <button onClick={() => setView('permits')} className="px-6 py-2.5 rounded-full bg-nepalBlue text-white font-black text-sm">View Permits</button>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Resources;
