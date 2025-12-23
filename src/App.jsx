import React, { useState, useEffect } from 'react';

// --- BỘ ICON TỰ ĐỊNH NGHĨA (KHÔNG CẦN CÀI THƯ VIỆN NGOÀI) ---
// Giúp chạy ngay lập tức mà không lo lỗi Dependencies
const IconBase = ({ children, size = 24, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    {children}
  </svg>
);

const Plus = (props) => <IconBase {...props}><path d="M5 12h14"/><path d="M12 5v14"/></IconBase>;
const Minus = (props) => <IconBase {...props}><path d="M5 12h14"/></IconBase>;
const X = (props) => <IconBase {...props}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></IconBase>;
const Divide = (props) => <IconBase {...props}><circle cx="12" cy="6" r="1"/><line x1="5" x2="19" y1="12" y2="12"/><circle cx="12" cy="18" r="1"/></IconBase>;
const ChevronRight = (props) => <IconBase {...props}><path d="m9 18 6-6-6-6"/></IconBase>;
const RefreshCw = (props) => <IconBase {...props}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></IconBase>;
const Calculator = (props) => <IconBase {...props}><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></IconBase>;
const ArrowRight = (props) => <IconBase {...props}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></IconBase>;
const Trophy = (props) => <IconBase {...props}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></IconBase>;
const Star = (props) => <IconBase {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></IconBase>;
const CheckCircle = (props) => <IconBase {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></IconBase>;
const XCircle = (props) => <IconBase {...props}><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></IconBase>;
const HelpCircle = (props) => <IconBase {...props}><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></IconBase>;
const RotateCcw = (props) => <IconBase {...props}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></IconBase>;
const LayoutGrid = (props) => <IconBase {...props}><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></IconBase>;


// --- HELPER FUNCTIONS (Dùng chung) ---
const gcd = (a, b) => {
  return b === 0 ? a : gcd(b, a % b);
};

const lcm = (a, b) => {
  if (a === 0 || b === 0) return 0;
  return (a * b) / gcd(a, b);
};

// --- SUB-COMPONENTS CHO GIAO DIỆN ---
const TeacherCorner = ({ children, colorClass = "bg-amber-50 border-amber-200" }) => (
  <div className={`${colorClass} p-5 rounded-xl border-l-8 w-full shadow-sm`}>
    <div className="flex items-start gap-3">
      <span className="text-2xl">👨‍🏫</span>
      <div className="text-lg text-gray-800 leading-relaxed">
         {children}
      </div>
    </div>
  </div>
);

const Keyword = ({ text, color = "text-red-600" }) => (
  <span className={`font-extrabold ${color} px-1 bg-white rounded border border-gray-200 mx-1 shadow-sm inline-block`}>
    {text}
  </span>
);

// --- 1. CHẾ ĐỘ HỌC TẬP (LEARNING MODE) ---
const LearningSection = () => {
  const [num1, setNum1] = useState("1");
  const [den1, setDen1] = useState("2");
  const [num2, setNum2] = useState("1");
  const [den2, setDen2] = useState("3");
  const [operation, setOperation] = useState('add');

  const n1 = parseInt(num1) || 0;
  const d1 = parseInt(den1) || 1;
  const n2 = parseInt(num2) || 0;
  const d2 = parseInt(den2) || 1;

  const handleChange = (setter, val) => setter(val);
  const handleBlur = (setter, val, isDenom) => {
    let v = parseInt(val);
    if (isNaN(v) || v < 1) v = 1;
    if (v > 20) v = 20; 
    setter(v.toString());
  };

  let resNum, resDen, commonDenom, newNum1, newNum2;
  
  if (operation === 'add' || operation === 'sub') {
    commonDenom = lcm(d1, d2);
    const safeD1 = d1 === 0 ? 1 : d1;
    const safeD2 = d2 === 0 ? 1 : d2;
    newNum1 = n1 * (commonDenom / safeD1);
    newNum2 = n2 * (commonDenom / safeD2);
    resNum = operation === 'add' ? newNum1 + newNum2 : newNum1 - newNum2;
    resDen = commonDenom;
  } else if (operation === 'mul') {
    resNum = n1 * n2;
    resDen = d1 * d2;
  } else if (operation === 'div') {
    resNum = n1 * d2;
    resDen = d1 * n2;
  }

  const safeResDen = resDen === 0 ? 1 : resDen;
  const commonDivisor = gcd(Math.abs(resNum), safeResDen);
  const simNum = resNum / commonDivisor;
  const simDen = resDen / commonDivisor;

  // Visual Components
  const AddSubVisual = () => (
    <div className="flex flex-col items-center w-full space-y-8">
      <TeacherCorner>
        <span className="font-bold text-amber-800 uppercase tracking-wide block mb-1">Góc Giáo Viên:</span>
        Để thực hiện phép tính, hai cái bánh phải được chia thành các phần bằng nhau.
        Hành động này gọi là <Keyword text="Quy đồng mẫu số" />.
        Mẫu số chung nhỏ nhất ở đây là <Keyword text={commonDenom} color="text-blue-700" />.
      </TeacherCorner>

      <div className="flex flex-col md:flex-row items-center justify-around w-full gap-6">
          <div className="flex flex-col items-center">
              <div className="text-blue-700 font-bold mb-2 text-lg bg-blue-50 px-3 py-1 rounded-full border border-blue-200">{n1}/{d1} ➝ {newNum1}/{commonDenom}</div>
              <div className="relative border-4 border-blue-900 h-20 bg-white overflow-hidden rounded-lg shadow-md transition-all duration-500" style={{width: '240px'}}>
                  <div className="absolute inset-0 flex">{[...Array(d1)].map((_, i) => <div key={i} className={`h-full border-r-2 border-gray-300 flex-1 ${i < n1 ? 'bg-blue-400' : ''}`}></div>)}</div>
                  <div className="absolute inset-0 flex">{[...Array(commonDenom)].map((_, i) => <div key={i} className="h-full border-r border-dashed border-blue-800 opacity-40 flex-1"></div>)}</div>
              </div>
          </div>
          <div className="text-4xl font-black text-gray-400 bg-gray-100 p-2 rounded-full shadow-inner">{operation === 'add' ? <Plus size={32} /> : <Minus size={32} />}</div>
          <div className="flex flex-col items-center">
              <div className="text-rose-600 font-bold mb-2 text-lg bg-rose-50 px-3 py-1 rounded-full border border-rose-200">{n2}/{d2} ➝ {newNum2}/{commonDenom}</div>
              <div className="relative border-4 border-rose-900 h-20 bg-white overflow-hidden rounded-lg shadow-md transition-all duration-500" style={{width: '240px'}}>
                  <div className="absolute inset-0 flex">{[...Array(d2)].map((_, i) => <div key={i} className={`h-full border-r-2 border-gray-300 flex-1 ${i < n2 ? 'bg-rose-400' : ''}`}></div>)}</div>
                  <div className="absolute inset-0 flex">{[...Array(commonDenom)].map((_, i) => <div key={i} className="h-full border-r border-dashed border-rose-800 opacity-40 flex-1"></div>)}</div>
              </div>
          </div>
      </div>

      <div className="flex flex-col items-center mt-6 animate-bounce-short w-full">
          <ArrowRight className="transform rotate-90 text-gray-400 mb-2 h-8 w-8" />
          <div className="text-purple-700 font-bold mb-2 text-xl">Kết quả: {resNum < 0 ? "?" : `${resNum}/${commonDenom}`}</div>
          <div className="relative border-4 border-purple-900 h-20 bg-white overflow-hidden rounded-lg shadow-lg transition-all duration-500" style={{width: '240px'}}>
              <div className="absolute inset-0 flex flex-wrap">
                  {[...Array(commonDenom)].map((_, i) => {
                      let bgColor = 'bg-white';
                      if (operation === 'add') {
                          if (i < newNum1) bgColor = 'bg-blue-500';
                          else if (i < newNum1 + newNum2) bgColor = 'bg-rose-500';
                      } else {
                           if (resNum >= 0) {
                               if (i < newNum1 - newNum2) bgColor = 'bg-blue-500';
                               else if (i < newNum1) bgColor = 'bg-gray-300 opacity-50 slash-pattern';
                           } else {
                               if (i < newNum1) bgColor = 'bg-gray-300 opacity-50 slash-pattern';
                           }
                      }
                      return (
                           <div key={i} className={`h-full border-r border-purple-200 flex-1 ${bgColor} transition-colors duration-500 relative`}>
                              {(operation === 'sub' && i < newNum1) && ((resNum >= 0 && i >= newNum1 - newNum2) || (resNum < 0)) && (
                                  <div className="absolute inset-0 flex items-center justify-center">
                                      <div className="w-full h-0.5 bg-red-500 transform rotate-45"></div>
                                      <div className="w-full h-0.5 bg-red-500 transform -rotate-45 absolute"></div>
                                  </div>
                              )}
                           </div>
                      )
                  })}
              </div>
          </div>
           {resNum < 0 && (
               <div className="mt-4 bg-red-50 border-2 border-red-200 p-4 rounded-xl text-center shadow-sm animate-pulse">
                  <p className="text-red-600 font-black text-lg uppercase mb-1">🚫 KHÔNG TRỪ ĐƯỢC</p>
                  <p className="text-gray-600 font-bold text-sm">Lên cấp 2, em sẽ được học nhé!</p>
               </div>
           )}
      </div>
    </div>
  );

  const MulVisual = () => (
    <div className="flex flex-col items-center w-full space-y-8">
      <TeacherCorner colorClass="bg-indigo-50 border-indigo-200">
          <span className="font-bold text-indigo-800 uppercase tracking-wide block mb-1">Góc Giáo Viên:</span>
          Phép nhân phân số giống như tính <Keyword text="Diện tích" color="text-indigo-600" />.
          Cắt bánh theo chiều dọc <span className="text-blue-600 font-bold">({d1} phần)</span>, rồi cắt tiếp theo chiều ngang <span className="text-rose-600 font-bold">({d2} phần)</span>.
          Phần <Keyword text="Giao nhau" color="text-purple-600" /> chính là tử số của kết quả.
      </TeacherCorner>
      <div className="relative w-72 h-72 border-4 border-gray-900 bg-white shadow-2xl rounded-sm">
          <div className="absolute inset-0 flex flex-row z-10 mix-blend-multiply">{[...Array(d1)].map((_, i) => <div key={`col-${i}`} className={`h-full flex-1 border-r border-gray-400 ${i < n1 ? 'bg-blue-300' : ''}`}></div>)}</div>
          <div className="absolute inset-0 flex flex-col z-20 mix-blend-multiply">{[...Array(d2)].map((_, i) => <div key={`row-${i}`} className={`w-full flex-1 border-b border-gray-400 ${i < n2 ? 'bg-rose-300' : ''}`}></div>)}</div>
          <div className="absolute -top-10 left-0 w-full text-center"><span className="bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full border border-blue-300">Chiều dọc: {n1}/{d1}</span></div>
          <div className="absolute -left-12 top-0 h-full flex items-center justify-center" style={{width: '40px'}}><span className="bg-rose-100 text-rose-800 font-bold px-3 py-1 rounded-full border border-rose-300 transform -rotate-90 whitespace-nowrap">Chiều ngang: {n2}/{d2}</span></div>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-4">
          <div className="flex items-center bg-purple-100 px-3 py-1 rounded border border-purple-200 shadow-sm">
              <div className="w-4 h-4 bg-purple-600 mr-2 border border-gray-400"></div>
              <span className="text-sm font-bold text-purple-800">Kết quả (Giao nhau)</span>
          </div>
      </div>
    </div>
  );

  const DivVisual = () => (
    <div className="flex flex-col items-center w-full space-y-8">
        <TeacherCorner colorClass="bg-orange-50 border-orange-200">
            <span className="font-bold text-orange-800 uppercase tracking-wide block mb-1">Góc Giáo Viên:</span>
            "Chia là nhân đảo ngược". Ta giữ nguyên phân số đầu, đổi dấu <Keyword text="Chia (:)" color="text-gray-500" /> thành <Keyword text="Nhân (x)" color="text-orange-600" />, và <Keyword text="Lộn ngược" color="text-green-600" /> phân số thứ hai.
        </TeacherCorner>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 bg-white p-8 rounded-2xl shadow-lg border border-gray-200 w-full max-w-2xl">
            <div className="flex items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                <div className="flex flex-col items-center"><span className="font-bold text-3xl text-blue-600">{n1}</span><div className="w-10 h-1 bg-black my-1"></div><span className="font-bold text-3xl text-blue-600">{d1}</span></div>
                <div className="mx-6 text-4xl font-black text-gray-400">:</div>
                <div className="flex flex-col items-center"><span className="font-bold text-3xl text-rose-600">{n2}</span><div className="w-10 h-1 bg-black my-1"></div><span className="font-bold text-3xl text-rose-600">{d2}</span></div>
            </div>
            <div className="hidden md:block"><ArrowRight className="text-orange-500 w-10 h-10 animate-pulse" /></div>
            <div className="md:hidden"><ArrowRight className="text-orange-500 w-10 h-10 animate-pulse transform rotate-90" /></div>
            <div className="flex items-center scale-110 transition-transform bg-orange-50 p-4 rounded-xl border-2 border-orange-200 border-dashed">
                <div className="flex flex-col items-center"><span className="font-bold text-3xl text-blue-600">{n1}</span><div className="w-10 h-1 bg-blue-600 my-1"></div><span className="font-bold text-3xl text-blue-600">{d1}</span></div>
                <div className="mx-4 flex flex-col items-center"><span className="text-sm font-bold text-orange-600 mb-1">Đổi thành</span><div className="text-4xl font-black text-orange-500">×</div></div>
                <div className="flex flex-col items-center relative group cursor-help">
                    <div className="absolute -right-8 top-1/2 -translate-y-1/2 animate-spin-slow"><RefreshCw className="w-6 h-6 text-green-500" /></div>
                    <span className="font-bold text-3xl text-rose-600 border-2 border-green-400 rounded px-2 bg-green-50 shadow-sm">{d2}</span><div className="w-10 h-1 bg-rose-600 my-1"></div><span className="font-bold text-3xl text-rose-600 border-2 border-green-400 rounded px-2 bg-green-50 shadow-sm">{n2}</span>
                </div>
            </div>
        </div>
        <div className="text-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <p className="text-3xl font-bold font-mono text-gray-800 flex flex-col md:flex-row items-center gap-4">
                <span className="text-4xl text-purple-600 font-extrabold md:ml-4">= <span className="text-purple-600">{n1 * d2}</span> / <span className="text-purple-600">{d1 * n2}</span></span>
            </p>
        </div>
    </div>
  );

  return (
    <div className="animate-fade-in-up w-full max-w-5xl">
      <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10 mb-8 border border-indigo-50">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-10">
            <div className="bg-blue-50 p-6 rounded-2xl border-2 border-blue-100 flex flex-col items-center shadow-sm relative group hover:border-blue-300 transition-colors">
                <div className="absolute -top-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">Phân số 1</div>
                <input type="text" value={num1} onChange={(e) => handleChange(setNum1, e.target.value)} onBlur={(e) => handleBlur(setNum1, e.target.value, false)} className="w-20 h-16 text-center text-4xl font-black text-blue-700 bg-white border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 transition-all placeholder-blue-200" placeholder="?" />
                <div className="w-16 h-1.5 bg-blue-300 my-3 rounded-full"></div>
                <input type="text" value={den1} onChange={(e) => handleChange(setDen1, e.target.value)} onBlur={(e) => handleBlur(setDen1, e.target.value, true)} className="w-20 h-16 text-center text-4xl font-black text-blue-700 bg-white border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 transition-all placeholder-blue-200" placeholder="?" />
            </div>

            <div className="grid grid-cols-2 gap-3 md:flex md:gap-4">
                {[{ id: 'add', icon: <Plus size={28} />, label: 'Cộng', color: 'bg-green-100 text-green-700 border-green-300 ring-green-200' }, { id: 'sub', icon: <Minus size={28} />, label: 'Trừ', color: 'bg-red-100 text-red-700 border-red-300 ring-red-200' }, { id: 'mul', icon: <X size={28} />, label: 'Nhân', color: 'bg-yellow-100 text-yellow-700 border-yellow-300 ring-yellow-200' }, { id: 'div', icon: <Divide size={28} />, label: 'Chia', color: 'bg-orange-100 text-orange-700 border-orange-300 ring-orange-200' }].map((op) => (
                    <button key={op.id} onClick={() => setOperation(op.id)} className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all transform hover:-translate-y-1 hover:shadow-lg w-20 md:w-24 ${operation === op.id ? `${op.color} shadow-md scale-110 ring-4` : 'bg-gray-50 text-gray-400 border-gray-200 hover:bg-gray-100'}`}>{op.icon}<span className="text-sm font-bold mt-1 uppercase">{op.label}</span></button>
                ))}
            </div>

            <div className="bg-rose-50 p-6 rounded-2xl border-2 border-rose-100 flex flex-col items-center shadow-sm relative group hover:border-rose-300 transition-colors">
                <div className="absolute -top-3 bg-rose-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">Phân số 2</div>
                <input type="text" value={num2} onChange={(e) => handleChange(setNum2, e.target.value)} onBlur={(e) => handleBlur(setNum2, e.target.value, false)} className="w-20 h-16 text-center text-4xl font-black text-rose-700 bg-white border-2 border-rose-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-rose-300 focus:border-rose-500 transition-all placeholder-rose-200" placeholder="?" />
                <div className="w-16 h-1.5 bg-rose-300 my-3 rounded-full"></div>
                <input type="text" value={den2} onChange={(e) => handleChange(setDen2, e.target.value)} onBlur={(e) => handleBlur(setDen2, e.target.value, true)} className="w-20 h-16 text-center text-4xl font-black text-rose-700 bg-white border-2 border-rose-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-rose-300 focus:border-rose-500 transition-all placeholder-rose-200" placeholder="?" />
            </div>
        </div>
        <div className="bg-slate-50 rounded-3xl border-2 border-dashed border-slate-300 p-6 md:p-10 min-h-[350px] flex items-center justify-center relative overflow-hidden">
            {operation === 'add' || operation === 'sub' ? <AddSubVisual /> : operation === 'mul' ? <MulVisual /> : <DivVisual />}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl w-full p-8 border-t-8 border-purple-500 flex flex-col items-center animate-fade-in-up mb-10">
        <h2 className="text-2xl font-bold text-gray-700 mb-6 flex items-center bg-gray-100 px-6 py-2 rounded-full"><Calculator className="mr-3 text-purple-600" /> Kết quả cuối cùng</h2>
        {resNum < 0 ? (
            <div className="flex flex-col items-center justify-center text-center p-6 bg-red-50 rounded-2xl border-2 border-dashed border-red-300 w-full max-w-lg">
                <span className="text-5xl mb-4">🤔</span><h3 className="text-2xl md:text-3xl font-black text-red-500 mb-2 uppercase tracking-wide">Không trừ được</h3>
                <p className="text-lg text-gray-700 font-bold">Vì số bị trừ nhỏ hơn số trừ.</p>
                <div className="mt-4 bg-white px-4 py-2 rounded-full shadow-sm border border-red-100"><span className="text-indigo-600 font-bold">Lên cấp 2, em sẽ được học nhé! 😉</span></div>
            </div>
        ) : (
            <div className="flex items-center space-x-6 md:space-x-12 text-4xl md:text-6xl">
                 <div className="flex flex-col items-center"><span className="font-black text-gray-700">{resNum}</span><div className="w-full h-1.5 bg-gray-700 my-3 rounded-full"></div><span className="font-black text-gray-700">{resDen}</span></div>
                 {commonDivisor > 1 && (<><div className="flex flex-col items-center text-base md:text-lg text-gray-400 font-medium"><span className="whitespace-nowrap">Rút gọn</span><span className="font-bold text-purple-600 bg-purple-100 px-2 rounded">: {commonDivisor}</span><ChevronRight className="w-10 h-10 text-purple-400 mt-2 animate-pulse" /></div><div className="flex flex-col items-center transform scale-110"><span className="font-black text-purple-600">{simNum}</span><div className="w-full h-1.5 bg-purple-600 my-3 rounded-full"></div><span className="font-black text-purple-600">{simDen}</span></div></>)}
            </div>
        )}
        {commonDivisor > 1 && resNum >= 0 && (<p className="mt-8 text-green-700 font-bold text-lg bg-green-100 px-6 py-2 rounded-full border border-green-200 flex items-center shadow-sm"><span className="mr-2">🎉</span> Tuyệt vời! Phân số đã được rút gọn tối giản.</p>)}
      </div>
    </div>
  );
};

// --- 2. CHẾ ĐỘ LUYỆN TẬP (PRACTICE MODE) ---
const PracticeSection = () => {
  const [practiceMode, setPracticeMode] = useState('mixed'); // 'mixed', 'add', 'sub', 'mul', 'div'
  const [problem, setProblem] = useState(null);
  const [userNum, setUserNum] = useState("");
  const [userDen, setUserDen] = useState("");
  const [status, setStatus] = useState("idle"); // idle, correct, incorrect
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const generateProblem = () => {
    let op = practiceMode;
    if (practiceMode === 'mixed') {
        const ops = ['add', 'sub', 'mul', 'div'];
        op = ops[Math.floor(Math.random() * ops.length)];
    }
    
    let n1 = Math.floor(Math.random() * 8) + 1;
    let d1 = Math.floor(Math.random() * 8) + 2;
    let n2 = Math.floor(Math.random() * 8) + 1;
    let d2 = Math.floor(Math.random() * 8) + 2;

    // Quy tắc: Nếu là phép trừ, đảm bảo số 1 >= số 2
    if (op === 'sub') {
       const val1 = n1 / d1;
       const val2 = n2 / d2;
       if (val1 < val2) {
           // Hoán đổi
           [n1, n2] = [n2, n1];
           [d1, d2] = [d2, d1];
       }
    }

    setProblem({ n1, d1, n2, d2, op });
    setUserNum("");
    setUserDen("");
    setStatus("idle");
  };

  useEffect(() => {
    generateProblem();
  }, [practiceMode]);

  const checkAnswer = () => {
    if (!problem || !userNum || !userDen) return;

    const uN = parseInt(userNum);
    const uD = parseInt(userDen);
    
    // Tính toán kết quả đúng
    const { n1, d1, n2, d2, op } = problem;
    let correctN, correctD;

    if (op === 'add' || op === 'sub') {
        const common = lcm(d1, d2);
        const newN1 = n1 * (common / d1);
        const newN2 = n2 * (common / d2);
        correctN = op === 'add' ? newN1 + newN2 : newN1 - newN2;
        correctD = common;
    } else if (op === 'mul') {
        correctN = n1 * n2;
        correctD = d1 * d2;
    } else if (op === 'div') {
        correctN = n1 * d2;
        correctD = d1 * n2;
    }

    // Rút gọn cả hai để so sánh
    const divUser = gcd(Math.abs(uN), uD);
    const sUserN = uN / divUser;
    const sUserD = uD / divUser;

    const divCorrect = gcd(Math.abs(correctN), correctD);
    const sCorrectN = correctN / divCorrect;
    const sCorrectD = correctD / divCorrect;

    if (sUserN === sCorrectN && sUserD === sCorrectD) {
        setStatus("correct");
        setScore(score + 10);
        setStreak(streak + 1);
    } else {
        setStatus("incorrect");
        setStreak(0);
    }
  };

  const getOpIcon = (op) => {
      switch(op) {
          case 'add': return <Plus className="text-green-500 w-8 h-8 md:w-12 md:h-12" />;
          case 'sub': return <Minus className="text-red-500 w-8 h-8 md:w-12 md:h-12" />;
          case 'mul': return <X className="text-yellow-500 w-8 h-8 md:w-12 md:h-12" />;
          case 'div': return <Divide className="text-orange-500 w-8 h-8 md:w-12 md:h-12" />;
          default: return null;
      }
  };

  const modeButtons = [
      { id: 'mixed', label: 'Tổng hợp', icon: <LayoutGrid size={18} /> },
      { id: 'add', label: 'Cộng', icon: <Plus size={18} /> },
      { id: 'sub', label: 'Trừ', icon: <Minus size={18} /> },
      { id: 'mul', label: 'Nhân', icon: <X size={18} /> },
      { id: 'div', label: 'Chia', icon: <Divide size={18} /> },
  ];

  if (!problem) return <div>Đang tải...</div>;

  return (
    <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl p-6 md:p-10 border-t-8 border-teal-500 animate-fade-in-up">
        {/* Practice Mode Selector */}
        <div className="flex justify-center mb-6 flex-wrap gap-2">
            {modeButtons.map((mode) => (
                <button
                    key={mode.id}
                    onClick={() => setPracticeMode(mode.id)}
                    className={`flex items-center px-4 py-2 rounded-full font-bold text-sm transition-all border-2 ${
                        practiceMode === mode.id 
                        ? 'bg-teal-100 text-teal-700 border-teal-500 shadow-md transform scale-105' 
                        : 'bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100'
                    }`}
                >
                    <span className="mr-2">{mode.icon}</span>
                    {mode.label}
                </button>
            ))}
        </div>

        {/* Score Board */}
        <div className="flex justify-between items-center mb-8 bg-teal-50 p-4 rounded-2xl border border-teal-100">
            <div className="flex items-center space-x-2">
                <Trophy className="text-yellow-500 w-8 h-8" />
                <span className="font-bold text-gray-700 text-lg">Điểm số: <span className="text-2xl text-teal-600">{score}</span></span>
            </div>
            <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                    {[...Array(Math.min(streak, 5))].map((_, i) => <Star key={i} className="text-orange-400 w-6 h-6 fill-current animate-bounce" />)}
                </div>
                <span className="font-bold text-gray-400 text-sm">Chuỗi đúng: {streak}</span>
            </div>
        </div>

        {/* Question Area */}
        <div className="flex flex-col items-center justify-center space-y-8 min-h-[300px]">
             <h3 className="text-2xl font-bold text-gray-600">Hãy tính phép tính sau:</h3>
             
             <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 p-8 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-300">
                 {/* Fraction 1 */}
                 <div className="flex flex-col items-center transform scale-125">
                     <span className="font-black text-3xl text-blue-600">{problem.n1}</span>
                     <div className="w-10 h-1 bg-gray-800 my-1 rounded"></div>
                     <span className="font-black text-3xl text-blue-600">{problem.d1}</span>
                 </div>

                 <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                    {getOpIcon(problem.op)}
                 </div>

                 {/* Fraction 2 */}
                 <div className="flex flex-col items-center transform scale-125">
                     <span className="font-black text-3xl text-rose-600">{problem.n2}</span>
                     <div className="w-10 h-1 bg-gray-800 my-1 rounded"></div>
                     <span className="font-black text-3xl text-rose-600">{problem.d2}</span>
                 </div>

                 <div className="text-4xl font-black text-gray-400">=</div>

                 {/* Answer Input */}
                 <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow-md border-2 border-teal-200">
                     <input 
                        type="number" 
                        value={userNum}
                        onChange={(e) => setUserNum(e.target.value)}
                        placeholder="?"
                        className="w-20 h-14 text-center text-3xl font-black text-teal-700 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 bg-gray-50"
                        disabled={status !== 'idle'}
                     />
                     <div className="w-16 h-1.5 bg-teal-500 my-2 rounded-full"></div>
                     <input 
                        type="number" 
                        value={userDen}
                        onChange={(e) => setUserDen(e.target.value)}
                        placeholder="?"
                        className="w-20 h-14 text-center text-3xl font-black text-teal-700 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-500 bg-gray-50"
                        disabled={status !== 'idle'}
                     />
                 </div>
             </div>

             {/* Actions */}
             <div className="flex space-x-4">
                 {status === 'idle' ? (
                     <button 
                        onClick={checkAnswer}
                        className="flex items-center px-8 py-3 bg-teal-600 text-white font-bold rounded-full shadow-lg hover:bg-teal-700 transition-all transform hover:scale-105 text-lg"
                     >
                        <HelpCircle className="mr-2" /> Kiểm tra
                     </button>
                 ) : (
                     <button 
                        onClick={generateProblem}
                        className="flex items-center px-8 py-3 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 transition-all transform hover:scale-105 text-lg"
                     >
                        <RotateCcw className="mr-2" /> Câu tiếp theo
                     </button>
                 )}
             </div>

             {/* Feedback */}
             {status === 'correct' && (
                 <div className="flex flex-col items-center animate-bounce-short">
                     <CheckCircle className="text-green-500 w-16 h-16 mb-2" />
                     <p className="text-green-600 font-black text-2xl">Chính xác! Bạn giỏi quá! 🎉</p>
                 </div>
             )}
             {status === 'incorrect' && (
                 <div className="flex flex-col items-center animate-shake">
                     <XCircle className="text-red-500 w-16 h-16 mb-2" />
                     <p className="text-red-600 font-black text-2xl">Chưa đúng rồi, thử lại nhé! 😅</p>
                     <p className="text-gray-500 mt-2">Mẹo: Hãy nhớ rút gọn phân số nhé!</p>
                 </div>
             )}
        </div>
    </div>
  );
};


// --- MAIN COMPONENT ---
const HappyFractions = () => {
  const [activeTab, setActiveTab] = useState('learn'); // 'learn' or 'practice'

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 font-sans p-4 md:p-8 flex flex-col items-center">
      
      {/* Header */}
      <header className="mb-8 text-center bg-white p-6 rounded-3xl shadow-xl border-b-8 border-indigo-200 w-full max-w-5xl">
        <h1 className="text-3xl md:text-5xl font-black text-indigo-600 mb-2 tracking-tight">🎈 Phòng Thí Nghiệm Phân Số 🎈</h1>
        <p className="text-gray-500 text-lg font-medium">Học mà chơi - Chơi mà học</p>
        
        {/* Tabs */}
        <div className="flex justify-center mt-6 space-x-4">
            <button 
                onClick={() => setActiveTab('learn')}
                className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'learn' ? 'bg-indigo-600 text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
            >
                📖 Góc Học Tập
            </button>
            <button 
                onClick={() => setActiveTab('practice')}
                className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'practice' ? 'bg-teal-600 text-white shadow-lg scale-105' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
            >
                🏆 Góc Luyện Tập
            </button>
        </div>
      </header>

      {/* Content */}
      {activeTab === 'learn' ? <LearningSection /> : <PracticeSection />}
    </div>
  );
};

export default HappyFractions;