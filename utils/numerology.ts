
export const pythagoreanTable: Record<string, number> = {
  a: 1, j: 1, s: 1,
  b: 2, k: 2, t: 2,
  c: 3, l: 3, u: 3,
  d: 4, m: 4, v: 4,
  e: 5, n: 5, w: 5,
  f: 6, o: 6, x: 6,
  g: 7, p: 7, y: 7,
  h: 8, q: 8, z: 8,
  i: 9, r: 9
};

export const isVowel = (char: string) => ['a', 'e', 'i', 'o', 'u', 'y'].includes(char.toLowerCase());

/**
 * Rút gọn con số về 1 chữ số.
 * Nếu allowMaster = true, sẽ giữ lại các số 11, 22, 33 và trả về định dạng "X/Y".
 */
export const reduceNumber = (num: number, allowMaster: boolean = false): string => {
  if (num === 0) return "0";
  let current = num;
  
  const isMaster = (n: number) => n === 11 || n === 22 || n === 33;
  const formatMaster = (n: number) => {
    const sum = String(n).split('').reduce((acc, digit) => acc + parseInt(digit), 0);
    return `${n}/${sum}`;
  };

  // Kiểm tra Master ngay từ đầu
  if (allowMaster && isMaster(current)) return formatMaster(current);
  
  while (current > 9) {
    // Kiểm tra Master trong quá trình rút gọn
    if (allowMaster && isMaster(current)) return formatMaster(current);
    
    current = String(current).split('').reduce((acc, digit) => acc + parseInt(digit), 0);
    
    // Kiểm tra Master sau khi cộng các chữ số
    if (allowMaster && isMaster(current)) return formatMaster(current);
  }
  
  return String(current);
};

/**
 * Kiểm tra các số nợ nghiệp (13, 14, 16, 19) trong quá trình rút gọn.
 */
export const checkKarmicDebts = (num: number): number[] => {
  const karmicNumbers = [13, 14, 16, 19];
  const found: number[] = [];
  let current = num;

  if (karmicNumbers.includes(current)) found.push(current);

  while (current > 9) {
    current = String(current).split('').reduce((acc, digit) => acc + parseInt(digit), 0);
    if (karmicNumbers.includes(current)) {
      found.push(current);
    }
  }
  return Array.from(new Set(found));
};

export const calculateNameNumber = (name: string, filter?: 'vowels' | 'consonants'): number => {
  const sanitized = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
  let sum = 0;
  for (const char of sanitized) {
    if (pythagoreanTable[char]) {
      const isV = isVowel(char);
      if (!filter || (filter === 'vowels' && isV) || (filter === 'consonants' && !isV)) {
        sum += pythagoreanTable[char];
      }
    }
  }
  return sum;
};

export const getMissingNumbers = (name: string): number[] => {
  const present = new Set<number>();
  const sanitized = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
  for (const char of sanitized) {
    if (pythagoreanTable[char]) present.add(pythagoreanTable[char]);
  }
  const missing = [];
  for (let i = 1; i <= 9; i++) {
    if (!present.has(i)) missing.push(i);
  }
  return missing;
};

export const getPassionNumbers = (name: string): number[] => {
  const sanitized = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
  const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  
  for (const char of sanitized) {
    const num = pythagoreanTable[char];
    if (num && num >= 1 && num <= 9) {
      counts[num] = (counts[num] || 0) + 1;
    }
  }

  let maxValue = 0;
  for (let i = 1; i <= 9; i++) {
    if (counts[i] > maxValue) {
      maxValue = counts[i];
    }
  }

  if (maxValue === 0) return [];

  const passionNumbers: number[] = [];
  for (let i = 1; i <= 9; i++) {
    if (counts[i] === maxValue) {
      passionNumbers.push(i);
    }
  }
  return passionNumbers;
};

const posMap: Record<number, [number, number]> = {
  1: [2, 0], 2: [1, 0], 3: [0, 0],
  4: [2, 1], 5: [1, 1], 6: [0, 1],
  7: [2, 2], 8: [1, 2], 9: [0, 2]
};

export const getChartFromNumbers = (numbers: number[]): number[][] => {
  const chart = Array(3).fill(0).map(() => Array(3).fill(0));
  const countMap: Record<number, number> = {};
  numbers.forEach(d => { if (d >= 1 && d <= 9) countMap[d] = (countMap[d] || 0) + 1; });
  
  Object.entries(countMap).forEach(([digit, count]) => {
    const d = parseInt(digit);
    if (posMap[d]) {
      const [r, c] = posMap[d];
      chart[r][c] = count;
    }
  });
  return chart;
};

export const getBirthChart = (dob: string): number[][] => {
  const digits = dob.replace(/\D/g, '').split('').map(Number);
  return getChartFromNumbers(digits);
};

export const getNameChart = (name: string): number[][] => {
  const sanitized = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
  const digits = sanitized.split('').map(char => pythagoreanTable[char]).filter(n => n !== undefined);
  return getChartFromNumbers(digits);
};

export const getCombinedChart = (dob: string, name: string): number[][] => {
  const dobDigits = dob.replace(/\D/g, '').split('').map(Number);
  const sanitized = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
  const nameDigits = sanitized.split('').map(char => pythagoreanTable[char]).filter(n => n !== undefined);
  return getChartFromNumbers([...dobDigits, ...nameDigits]);
};

export const calculatePeaksAndChallenges = (dob: string, lifePathStr: string) => {
  const [y, m, d] = dob.split('-').map(Number);
  const lpBase = parseInt(lifePathStr.split('/')[1] || lifePathStr) || 0;
  
  const m_red = parseInt(reduceNumber(m));
  const d_red = parseInt(reduceNumber(d));
  const y_red = parseInt(reduceNumber(y));

  const p1 = reduceNumber(m_red + d_red, true);
  const p2 = reduceNumber(d_red + y_red, true);
  const p3 = reduceNumber(parseInt(p1.split('/')[1] || p1) + parseInt(p2.split('/')[1] || p2), true);
  const p4 = reduceNumber(m_red + y_red, true);

  const c1 = Math.abs(m_red - d_red);
  const c2 = Math.abs(d_red - y_red);
  const c3 = Math.abs(c1 - c2);
  const c4 = Math.abs(m_red - y_red);

  const startAge = 36 - lpBase;
  const birthYear = y;

  return [
    { year: birthYear + startAge, age: startAge, peak: p1, challenge: c1 },
    { year: birthYear + startAge + 9, age: startAge + 9, peak: p2, challenge: c2 },
    { year: birthYear + startAge + 18, age: startAge + 18, peak: p3, challenge: c3 },
    { year: birthYear + startAge + 27, age: startAge + 27, peak: p4, challenge: c4 },
    { year: birthYear + startAge + 36, age: startAge + 36, peak: null, challenge: null }
  ];
};
