
import React, { useState } from 'react';
import { UserInfo, NumerologyResult, Milestone } from './types';
import { 
  reduceNumber, 
  calculateNameNumber, 
  getMissingNumbers, 
  getPassionNumbers,
  getBirthChart,
  getNameChart,
  getCombinedChart,
  pythagoreanTable,
  calculatePeaksAndChallenges,
  checkKarmicDebts
} from './utils/numerology';

const ResultCard: React.FC<{ 
  index: number; 
  label: string; 
  subLabel: string; 
  value: string; 
  active?: boolean;
  extra?: React.ReactNode;
}> = ({ index, label, subLabel, value, active, extra }) => {
  const isPersonal = index === 16 || index === 17 || index === 18;
  const isKarmicDebt = ['13', '14', '16', '19'].some(d => value.includes(d));

  let textColor = 'text-orange-600'; 
  
  if (isKarmicDebt) {
    textColor = 'text-red-600'; 
  } else if (isPersonal) {
    textColor = 'text-emerald-600'; 
  }

  return (
    <div className={`bg-white p-5 rounded-2xl shadow-sm border-2 ${active ? 'border-orange-400 ring-2 ring-orange-50/50' : 'border-slate-100'} flex flex-col items-center justify-center text-center transition-all h-full hover:shadow-md relative`}>
      <div className="mb-3">
        <span className="text-base font-black text-slate-800 block leading-tight">{index}. {label}</span>
        <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">{subLabel}</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className={`text-3xl font-black ${textColor} drop-shadow-sm`}>
          {value}
        </span>
        {extra}
      </div>
    </div>
  );
};

const ChartGrid: React.FC<{ title: string; chart: number[][] }> = ({ title, chart }) => {
  const numbers = [
    [3, 6, 9],
    [2, 5, 8],
    [1, 4, 7]
  ];

  return (
    <div className="flex flex-col w-full max-w-[280px]">
      <div className="bg-[#4d7c2c] text-white flex items-center overflow-hidden rounded-t-lg">
        <div className="bg-[#2d3748] p-3 flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>
        <h4 className="px-3 font-black text-xs uppercase leading-tight py-2">{title}</h4>
      </div>
      <div className="grid grid-cols-3 border-l-2 border-t-2 border-[#cbd5e0] bg-[#fdfcf0]">
        {numbers.map((row, rIdx) => 
          row.map((num, cIdx) => {
            const count = chart[rIdx][cIdx];
            const displayValue = count > 0 ? String(num).repeat(count) : "";
            return (
              <div 
                key={`${rIdx}-${cIdx}`} 
                className={`h-20 flex items-center justify-center border-r-2 border-b-2 border-[#cbd5e0] text-xl font-black text-slate-800 ${count === 0 ? 'bg-[#00ff00]' : ''}`}
              >
                {displayValue}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

const MilestoneChart: React.FC<{ milestones: Milestone[] }> = ({ milestones }) => {
  return (
    <div className="w-full bg-[#fdfcf0] rounded-xl border border-slate-100 overflow-hidden relative min-h-[420px] p-6 lg:p-10">
      <div className="relative w-full h-[320px]">
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <marker id="arrowhead" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1d4ed8" />
            </marker>
          </defs>
          {milestones.slice(0, 4).map((_, i) => {
            const startX = 10 + i * 20 + "%";
            const endX = 10 + (i + 1) * 20 + "%";
            const midX = 10 + i * 20 + 10 + "%";
            const startVal = 10 + i * 20;
            const endVal = 10 + (i + 1) * 20;
            const startX_offset = (startVal + 3.3) + "%";
            const endX_offset = (endVal - 3.4) + "%";
            return (
              <g key={i}>
                <line x1={startX} y1="50%" x2={midX} y2="25%" stroke="#cbd5e0" strokeWidth="1.5" />
                <line x1={endX} y1="50%" x2={midX} y2="25%" stroke="#cbd5e0" strokeWidth="1.5" />
                <line x1={startX} y1="50%" x2={midX} y2="75%" stroke="#cbd5e0" strokeWidth="1.5" />
                <line x1={endX} y1="50%" x2={midX} y2="75%" stroke="#cbd5e0" strokeWidth="1.5" />
                <line x1={startX_offset} y1="50%" x2={endX_offset} y2="50%" stroke="#1d4ed8" strokeWidth="3" markerEnd="url(#arrowhead)" />
              </g>
            );
          })}
        </svg>
        <div className="absolute inset-0">
          {milestones.map((m, idx) => (
            <div key={`age-${idx}`} className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center" style={{ left: 10 + idx * 20 + "%" }}>
              <span className="text-[10px] font-bold text-slate-500 mb-1">{m.year}</span>
              <div className="w-11 h-11 rounded-full border-2 border-[#fb923c] bg-white flex items-center justify-center shadow-sm z-10">
                <span className="text-xl font-black text-red-600">{m.age}</span>
              </div>
              <span className="text-[10px] font-bold text-blue-800 mt-1 uppercase">Tuổi</span>
            </div>
          ))}
          {milestones.slice(0, 4).map((m, idx) => (
            <div key={`peak-${idx}`} className="absolute top-[25%] -translate-y-1/2 -translate-x-1/2 flex flex-col items-center" style={{ left: 10 + idx * 20 + 10 + "%" }}>
              <div className="w-11 h-11 rounded-full border-2 border-red-400 bg-white flex items-center justify-center shadow-md z-10">
                <span className="text-xl font-black text-blue-900">{m.peak}</span>
              </div>
            </div>
          ))}
          {milestones.slice(0, 4).map((m, idx) => (
            <div key={`chal-${idx}`} className="absolute top-[75%] -translate-y-1/2 -translate-x-1/2 flex flex-col items-center" style={{ left: 10 + idx * 20 + 10 + "%" }}>
              <div className="w-11 h-11 rounded-full border-2 border-orange-200 bg-white flex items-center justify-center shadow-sm z-10">
                <span className="text-xl font-black text-slate-800">{m.challenge}</span>
              </div>
              <span className="text-[8px] font-black text-slate-400 uppercase mt-2 whitespace-nowrap">THÁCH THỨC {idx + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SineWave: React.FC<{ currentYear: number }> = ({ currentYear }) => {
  const points = [
    { x: 10, y: 80, val: 1 },
    { x: 30, y: 30, val: 2 },
    { x: 50, y: 60, val: 3 },
    { x: 70, y: 90, val: 4 },
    { x: 90, y: 65, val: 5 },
    { x: 110, y: 35, val: 6 },
    { x: 130, y: 65, val: 7 },
    { x: 150, y: 90, val: 8 },
    { x: 170, y: 25, val: 9 }
  ];

  return (
    <div className="w-full pt-6 flex flex-col items-center">
      <div className="relative w-full h-32">
        <svg viewBox="0 0 180 100" className="w-full h-full overflow-visible">
          <path 
            d="M 10 80 C 20 50, 25 30, 30 30 C 40 30, 45 50, 50 60 C 55 70, 65 90, 70 90 C 75 90, 85 75, 90 65 C 95 55, 105 35, 110 35 C 115 35, 125 55, 130 65 C 135 75, 145 90, 150 90 C 155 90, 165 50, 170 25" 
            stroke="#fb923c" 
            strokeWidth="1.2" 
            strokeDasharray="3 3" 
            fill="none" 
          />
          {points.map((p, i) => {
            const isActive = p.val === currentYear;
            return (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r={isActive ? 3.5 : 1.5} fill={isActive ? "#f97316" : "#cbd5e0"} />
                <text x={p.x} y={p.y - 8} textAnchor="middle" className={`text-[7px] font-black ${isActive ? 'fill-blue-900 text-[9px]' : 'fill-slate-400'}`}>
                  {p.val}
                </text>
                {isActive && <circle cx={p.x} cy={p.y} r="7" fill="none" stroke="#f97316" strokeWidth="0.5" className="animate-pulse" />}
              </g>
            );
          })}
        </svg>
      </div>
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">CHU KỲ VẬN TRÌNH 9 NĂM</span>
    </div>
  );
};

const App: React.FC = () => {
  const [userInfo, setUserInfo] = useState<UserInfo>({ fullName: '', dob: '' });
  const [result, setResult] = useState<NumerologyResult | null>(null);
  const [currentAge, setCurrentAge] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const calculateResults = () => {
    if (!userInfo.fullName || !userInfo.dob) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    setLoading(true);
    const dobParts = userInfo.dob.split('-').map(Number);
    const dobDate = new Date(dobParts[0], dobParts[1] - 1, dobParts[2]);
    const today = new Date();
    
    let age = today.getFullYear() - dobDate.getFullYear();
    const m = today.getMonth() - dobDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dobDate.getDate())) {
      age--;
    }
    setCurrentAge(age);

    const dobString = userInfo.dob.replace(/-/g, '');
    const [year, month, day] = dobParts;

    const lpRaw = dobString.split('').map(Number).reduce((a, b) => a + b, 0);
    const lifePath = reduceNumber(lpRaw, true);
    const missionRaw = calculateNameNumber(userInfo.fullName);
    const mission = reduceNumber(missionRaw, true);
    const soulUrgeRaw = calculateNameNumber(userInfo.fullName, 'vowels');
    const soulUrge = reduceNumber(soulUrgeRaw, true);
    const personalityRaw = calculateNameNumber(userInfo.fullName, 'consonants');
    const personality = reduceNumber(personalityRaw, true);
    const bday = day;
    const attitude = reduceNumber(day + month, true);
    const missing = getMissingNumbers(userInfo.fullName);
    const passion = getPassionNumbers(userInfo.fullName);
    const lpBase = parseInt(lifePath.split('/')[1] || lifePath);
    const msBase = parseInt(mission.split('/')[1] || mission);
    const maturity = reduceNumber(lpBase + msBase, true);
    const balanceRaw = userInfo.fullName.split(' ').reduce((acc, p) => acc + (pythagoreanTable[p[0]?.toLowerCase()] || 0), 0);
    const balance = reduceNumber(balanceRaw, false);

    const currentYearNum = today.getFullYear();
    const prevYearRed = parseInt(reduceNumber(currentYearNum - 1, false));
    const currYearRed = parseInt(reduceNumber(currentYearNum, false));

    const pyRawBefore = parseInt(reduceNumber(day, false)) + parseInt(reduceNumber(month, false)) + prevYearRed;
    const personalYearBefore = reduceNumber(pyRawBefore, false);

    const pyRawAfter = parseInt(reduceNumber(day, false)) + parseInt(reduceNumber(month, false)) + currYearRed;
    const personalYearAfter = reduceNumber(pyRawAfter, false);

    const isPastBirthday = today >= new Date(currentYearNum, month - 1, day);
    const activePersonalYear = isPastBirthday ? personalYearAfter : personalYearBefore;

    const personalMonth = reduceNumber(parseInt(activePersonalYear) + (today.getMonth() + 1), false);
    const personalDay = reduceNumber(parseInt(personalMonth) + today.getDate(), false);

    let foundDebts: number[] = [];
    if ([13, 14, 16, 19].includes(day)) foundDebts.push(day);
    foundDebts = [...foundDebts, ...checkKarmicDebts(lpRaw), ...checkKarmicDebts(missionRaw), ...checkKarmicDebts(soulUrgeRaw), ...checkKarmicDebts(personalityRaw)];
    const birthDay = reduceNumber(bday, true);
    const uniqueDebts = Array.from(new Set(foundDebts)).sort((a, b) => a - b);
    const karmicDebtCode = uniqueDebts.length > 0 ? uniqueDebts.join(', ') : "KHÔNG";

    const milestones = calculatePeaksAndChallenges(userInfo.dob, lifePath);

    setResult({
      lifePath, mission, soulUrge, personality, birthDay, attitude,
      missingNumbers: missing,
      passionNumbers: passion,
      maturity, balance, karmicDebtCode,
      karmicDebtStatus: [13, 14, 16, 19].map(d => ({ code: String(d), has: uniqueDebts.includes(d) })),
      subconscious: String(9 - missing.length),
      destinyCycles: `${reduceNumber(month)} - ${reduceNumber(day)} - ${reduceNumber(year)}`,
      peaks: milestones.slice(0, 4).map(m => m.peak).join(', '),
      challenges: milestones.slice(0, 4).map(m => m.challenge).join(', '),
      personalYear: String(personalYearBefore),
      personalYearNext: String(personalYearAfter),
      personalMonth, personalDay,
      birthChart: getBirthChart(userInfo.dob),
      nameChart: getNameChart(userInfo.fullName),
      combinedChart: getCombinedChart(userInfo.dob, userInfo.fullName),
      milestones
    });
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] pb-24 font-sans text-slate-900">
      <header className="bg-[#1a1c2e] text-white py-10 px-6 text-center border-b-[6px] border-orange-500 shadow-2xl relative overflow-hidden">
        <h1 className="text-6xl font-black mb-2 text-orange-400 uppercase tracking-tighter">Phong Tử Vi</h1>
        <div className="flex justify-center gap-6 text-sm font-black text-orange-200 uppercase tracking-widest opacity-80">
          <span>THẦN SỐ HỌC</span>
          <span>•</span>
          <span>KHAI PHÁ VẬN MỆNH</span>
          <span>•</span>
          <span>HOTLINE: 0359.024.580</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto mt-12 px-6 space-y-12">
        <div className="bg-white p-10 rounded-[2rem] shadow-xl border-2 border-slate-100 max-w-3xl mx-auto">
          <h2 className="text-2xl font-black text-slate-800 mb-8 text-center uppercase">Tra Cứu Bản Đồ Vận Mệnh</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-500 uppercase">Họ tên đầy đủ</label>
              <input type="text" placeholder="VÍ DỤ: NGUYỄN VĂN A" className="w-full px-6 py-4 rounded-xl border-2 border-slate-100 focus:border-orange-500 outline-none uppercase font-bold text-slate-800" value={userInfo.fullName} onChange={(e) => setUserInfo({ ...userInfo, fullName: e.target.value })} />
            </div>
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-500 uppercase">Ngày sinh dương lịch</label>
              <input type="date" className="w-full px-6 py-4 rounded-xl border-2 border-slate-100 focus:border-orange-500 outline-none font-bold text-slate-800" value={userInfo.dob} onChange={(e) => setUserInfo({ ...userInfo, dob: e.target.value })} />
            </div>
            <button onClick={calculateResults} disabled={loading} className="md:col-span-2 w-full py-5 rounded-xl bg-orange-600 text-white font-black text-xl shadow-lg hover:bg-orange-700 transition-all uppercase">{loading ? 'Đang Giải Mã...' : 'Xem Kết Quả'}</button>
          </div>
        </div>

        {result && (
          <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Birth Details Pill Section */}
            <div className="flex flex-wrap justify-center items-center gap-4 py-8">
              <div className="px-10 py-3 rounded-full border border-slate-200 bg-white shadow-sm min-w-[100px] text-center">
                <span className="text-xl font-bold text-slate-700">{userInfo.dob.split('-')[2]}</span>
              </div>
              <div className="px-10 py-3 rounded-full border border-slate-200 bg-white shadow-sm min-w-[100px] text-center">
                <span className="text-xl font-bold text-slate-700">{userInfo.dob.split('-')[1]}</span>
              </div>
              <div className="px-10 py-3 rounded-full border border-slate-200 bg-white shadow-sm min-w-[120px] text-center">
                <span className="text-xl font-bold text-slate-700">{userInfo.dob.split('-')[0]}</span>
              </div>
              <div className="px-10 py-3 rounded-full border border-slate-200 bg-white shadow-sm min-w-[140px] text-center">
                <span className="text-xl font-black text-blue-900">{currentAge} Tuổi</span>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] shadow-xl border-2 border-slate-50">
              <h3 className="text-2xl font-black text-[#1a1c2e] text-center uppercase tracking-widest mb-12 border-b-2 border-orange-100 pb-6">18 CHỈ SỐ PITAGO</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                <ResultCard index={1} label="Đường đời" subLabel="LIFE PATH" value={result.lifePath} active />
                <ResultCard index={2} label="Sứ mệnh" subLabel="MISSION" value={result.mission} />
                <ResultCard index={3} label="Linh hồn" subLabel="SOUL" value={result.soulUrge} />
                <ResultCard index={4} label="Nhân cách" subLabel="PERS." value={result.personality} />
                <ResultCard index={5} label="Ngày sinh" subLabel="BDAY" value={result.birthDay} />
                <ResultCard index={6} label="Thái độ" subLabel="ATT." value={result.attitude} />
                <ResultCard index={7} label="Số thiếu" subLabel="MISS" value={result.missingNumbers.join(', ') || '0'} />
                <ResultCard index={8} label="Đam mê" subLabel="PASSION" value={result.passionNumbers.join(' và ') || '0'} />
                <ResultCard index={9} label="Trưởng thành" subLabel="MAT." value={result.maturity} />
                <ResultCard index={10} label="Cân bằng" subLabel="BAL." value={result.balance} />
                <ResultCard index={11} label="Nợ nghiệp & bài học" subLabel="DEBT" value={result.karmicDebtCode} />
                <ResultCard index={12} label="Phản hồi tiềm thức" subLabel="SUB." value={result.subconscious} />
                <ResultCard index={13} label="Chu kỳ vòng đời" subLabel="CYC." value={result.destinyCycles} />
                <ResultCard index={14} label="Giai đoạn đỉnh cao đời người" subLabel="PEAK" value={result.peaks} />
                <ResultCard index={15} label="Các giai đoạn thử thách" subLabel="CHALL" value={result.challenges} />
                <ResultCard index={16} label="Năm cá nhân" subLabel="YEAR" value={result.personalYear} />
                <ResultCard index={17} label="Tháng cá nhân" subLabel="MONTH" value={result.personalMonth} />
                <ResultCard index={18} label="Ngày cá nhân" subLabel="DAY" value={result.personalDay} />
              </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] shadow-xl border-2 border-slate-50">
              <div className="flex flex-col lg:flex-row gap-12 items-start justify-center">
                <ChartGrid title="BIỂU ĐỒ NGÀY SINH" chart={result.birthChart} />
                <ChartGrid title="BIỂU ĐỒ HỌ TÊN" chart={result.nameChart} />
                <ChartGrid title="BIỂU ĐỒ KẾT HỢP" chart={result.combinedChart} />
                <div className="w-full max-w-[240px] border-2 border-[#cbd5e0] rounded-lg overflow-hidden bg-white self-stretch lg:self-start">
                  <div className="border-b-2 border-[#cbd5e0] p-3 text-center"><h4 className="text-red-600 font-black text-lg uppercase tracking-wider">NỢ NGHIỆP</h4></div>
                  <div className="p-4 space-y-4">
                    {result.karmicDebtStatus.map((debt, idx) => {
                      const labels: Record<string, string> = { '13': '13/4', '14': '14/5', '16': '16/7', '19': '19/1' };
                      const colors: Record<string, string> = { '13': 'text-blue-600', '14': 'text-emerald-600', '16': 'text-red-600', '19': 'text-orange-600' };
                      return (
                        <div key={idx} className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-0">
                          <span className={`font-black text-xl ${colors[debt.code]}`}>{labels[debt.code] || debt.code} :</span>
                          <span className={`font-black text-xl ${debt.has ? 'text-red-600' : 'text-slate-800'}`}>{debt.has ? 'CÓ' : 'KHÔNG'}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
               <div className="lg:col-span-3 bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
                  <div className="bg-[#4d7c2c] p-5 text-center"><h3 className="text-white font-black text-xl uppercase tracking-widest">4 VẬN TRÌNH - 27 NĂM ĐỈNH CAO</h3></div>
                  <div className="bg-[#5c8a3c] py-2.5 px-4 grid grid-cols-10 text-center border-t border-white/20">
                    <span className="col-span-3 text-white text-[10px] font-black uppercase tracking-widest border-r border-white/10 flex items-center justify-center">CHU KỲ NIÊN THIẾU</span>
                    <span className="col-span-5 text-white text-[10px] font-black uppercase tracking-widest border-r border-white/10 flex items-center justify-center">CHU KỲ TRƯỞNG THÀNH</span>
                    <span className="col-span-2 text-white text-[10px] font-black uppercase tracking-widest flex items-center justify-center">CHU KỲ HẬU VẬN</span>
                  </div>
                  <div className="p-2 lg:p-10"><MilestoneChart milestones={result.milestones} /></div>
               </div>
               <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden flex flex-col">
                  <div className="bg-[#4d7c2c] p-5 text-center"><h3 className="text-white font-black text-xl uppercase tracking-widest leading-tight">VẬN TRÌNH HIỆN TẠI</h3></div>
                  <div className="p-8 flex-1 space-y-10 flex flex-col items-center">
                    <div className="w-full p-8 border border-slate-200 rounded-[3rem] space-y-10 relative">
                       <div className="flex justify-between items-center border-b border-dashed border-slate-200 pb-8">
                          <div className="flex flex-col text-left"><span className="text-[12px] font-black text-blue-900 uppercase">NĂM CÁ NHÂN</span><span className="text-[11px] font-bold text-red-500 italic leading-none mt-1">(Trước Sinh Nhật)</span></div>
                          <span className="text-6xl font-black text-blue-900 leading-none">{result.personalYear}</span>
                       </div>
                       <div className="flex justify-between items-center pt-2">
                          <div className="flex flex-col text-left"><span className="text-[12px] font-black text-blue-900 uppercase">NĂM CÁ NHÂN</span><span className="text-[11px] font-bold text-red-500 italic leading-none mt-1">(Sau Sinh Nhật)</span></div>
                          <span className="text-6xl font-black text-blue-900 leading-none">{result.personalYearNext}</span>
                       </div>
                    </div>
                    {(() => {
                      if (!result || !userInfo.dob) return null;
                      const dobParts = userInfo.dob.split('-').map(Number);
                      const [, month, day] = dobParts;
                      const today = new Date();
                      const birthDateThisYear = new Date(today.getFullYear(), month - 1, day);
                      const isPastBirthday = today >= birthDateThisYear;
                      const activeYear = isPastBirthday ? parseInt(result.personalYearNext) : parseInt(result.personalYear);
                      return <SineWave currentYear={activeYear} />;
                    })()}
                  </div>
               </div>
            </div>
          </div>
        )}
      </main>
      <footer className="mt-24 py-12 text-center text-slate-400 font-bold border-t border-slate-200">
        <p>© 2025 PHONG TỬ VI - Hotline: 0359.024.580</p>
      </footer>
    </div>
  );
};

export default App;
