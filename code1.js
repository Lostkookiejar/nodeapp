var romanToInt = function (s) {
  let res = 0;
  const roman = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  for (let i = 0; i < s.length - 1; i++) {
    if (roman[s[i]] < roman[s[i + 1]]) {
      res -= roman[s[i]];
    } else {
      res += roman[s[i]];
    }
  }

  return res + roman[s[s.length - 1]];
};

const nMax = 1e5,
  mod = 1e9 + 7,
  bmod = BigInt(mod),
  powMod = new BigInt64Array(nMax + 1).fill(1n, 0, 1);
for (let i = 1; i <= nMax; i++) powMod[i] = (powMod[i - 1] * 10n) % bmod;

var sumAndMultiply = function (s, queries) {
  const n = s.length,
    m = queries.length,
    sumPfs = new Uint32Array(n + 1),
    concatPfs = new Uint32Array(n + 1),
    countPfs = new Uint32Array(n + 1);
  // O(n): Build prefix sum tables
  for (let i = 0; i < n; i++) {
    const x = ~~s[i];
    sumPfs[i + 1] = sumPfs[i] + x;
    if (x) {
      concatPfs[i + 1] = (concatPfs[i] * 10 + x) % mod;
      countPfs[i + 1] = countPfs[i] + 1;
    } else {
      concatPfs[i + 1] = concatPfs[i];
      countPfs[i + 1] = countPfs[i];
    }
  }
  // O(m): Calculate query answers using prefix sum tables
  for (let q = 0; q < m; q++) {
    const [ql, qr] = queries[q],
      count = countPfs[qr + 1] - countPfs[ql],
      sum = sumPfs[qr + 1] - sumPfs[ql],
      concatR = concatPfs[qr + 1],
      concatL = Number((BigInt(concatPfs[ql]) * powMod[count]) % bmod),
      concat = (concatR - concatL + mod) % mod;
    queries[q] = (concat * sum) % mod;
  }
  return queries;
};

var sumAndMultiply = function (n) {
  const digitsStr = n.toString();
  let xStr = "";
  let sum = 0;

  for (let i = 0; i < digitsStr.length; i++) {
    const digitChar = digitsStr[i];
    if (digitChar !== "0") {
      xStr += digitChar;
      sum += Number(digitChar);
    }
  }

  // If there are no non-zero digits, x should be 0
  const x = xStr === "" ? 0 : Number(xStr);

  return x * sum;
};

console.log("hello");

var threeSumClosest = function (nums, target) {
  nums.sort((a, b) => a - b);
  let closest = nums[0] + nums[1] + nums[2];

  for (let i = 0; i < nums.length - 2; i++) {
    // skip duplicate i values (optional optimization)
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];

      if (Math.abs(sum - target) < Math.abs(closest - target)) {
        closest = sum;
      }

      if (sum === target) {
        return sum; // can't get closer than exact match
      } else if (sum < target) {
        left++;
      } else {
        right--;
      }
    }
  }

  return closest;
};

var generateParenthesis = function (n) {
  const result = [];

  function backtrack(current, open, close) {
    if (current.length === 2 * n) {
      result.push(current);
      return;
    }

    if (open < n) {
      backtrack(current + "(", open + 1, close);
    }

    if (close < open) {
      backtrack(current + ")", open, close + 1);
    }
  }

  backtrack("", 0, 0);
  return result;
};

var isValid = function (s) {
  const stack = [];
  const pairs = {
    ")": "(",
    "]": "[",
    "}": "{",
  };

  for (let char of s) {
    if (char === "(" || char === "[" || char === "{") {
      stack.push(char);
    } else {
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
};

var removeElement = function (nums, val) {
  let i = 0;
  for (let j = 0; j < nums.length; j++) {
    if (nums[j] !== val) {
      nums[i] = nums[j];
      i++;
    }
  }
  return i;
};

var mergeTwoLists = function (list1, list2) {
  let dummy = new ListNode();
  let cur = dummy;

  while (list1 && list2) {
    if (list1.val > list2.val) {
      cur.next = list2;
      list2 = list2.next;
    } else {
      cur.next = list1;
      list1 = list1.next;
    }
    cur = cur.next;
  }

  cur.next = list1 || list2;

  return dummy.next;
};

var longestCommonPrefix = function (strs) {
  let pref = strs[0];
  let prefLen = pref.length;

  for (let i = 1; i < strs.length; i++) {
    let s = strs[i];
    while (pref !== s.substring(0, prefLen)) {
      prefLen--;
      if (prefLen === 0) {
        return "";
      }
      pref = pref.substring(0, prefLen);
    }
  }

  return pref;
};

const shiftGrid = (grid, k) => {
  const r = grid.length,
    c = grid[0].length;
  const n = r * c;
  k = k % n;

  if (!k) return grid;

  const shift = (i, j) => {
    while (i < j) {
      [grid[(i / c) | 0][i % c], grid[(j / c) | 0][j % c]] = [
        grid[(j / c) | 0][j % c],
        grid[(i / c) | 0][i % c],
      ];
      i++;
      j--;
    }
  };

  shift(0, n - 1);
  shift(0, k - 1);
  shift(k, n - 1);
  return grid;
};

var combinationSum = function (candidates, target) {
  const res = [];

  function makeCombination(idx, comb, total) {
    if (total === target) {
      res.push([...comb]);
      return;
    }

    if (total > target || idx >= candidates.length) {
      return;
    }

    comb.push(candidates[idx]);
    makeCombination(idx, comb, total + candidates[idx]);
    comb.pop();
    makeCombination(idx + 1, comb, total);
  }

  makeCombination(0, [], 0);
  return res;
};

var divide = function (dividend, divisor) {
  const retIsNegative = Math.sign(divisor) !== Math.sign(dividend);
  dividend = Math.abs(dividend);
  divisor = Math.abs(divisor);

  let ret = 0;
  while (divisor <= dividend) {
    let value = divisor;
    let multiple = 1;
    while (value + value <= dividend) {
      value += value;
      multiple += multiple;
    }
    dividend = dividend - value;
    ret += multiple;
  }

  if (ret > 2 ** 31 - 1) {
    return retIsNegative ? -(2 ** 31) : 2 ** 31 - 1;
  }
  return retIsNegative ? -ret : ret;
};

var lengthOfLongestSubstring = function (s) {
  let set = new Set();
  let left = 0;
  let maxSize = 0;

  if (s.length === 0) return 0;
  if (s.length === 1) return 1;

  for (let i = 0; i < s.length; i++) {
    while (set.has(s[i])) {
      set.delete(s[left]);
      left++;
    }
    set.add(s[i]);
    maxSize = Math.max(maxSize, i - left + 1);
  }
  return maxSize;
};

var myAtoi = function (s) {
  s = s.trim(); // Remove leading whitespace
  if (s.length === 0) return 0;

  let sign = 1,
    i = 0,
    res = 0;

  // Check for sign
  if (s[i] === "-") {
    sign = -1;
    i++;
  } else if (s[i] === "+") {
    i++;
  }

  // Process numerical characters
  while (i < s.length && s[i] >= "0" && s[i] <= "9") {
    res = res * 10 + (s[i] - "0");

    // Handle overflow
    if (sign * res > 2 ** 31 - 1) return 2 ** 31 - 1;
    if (sign * res < -(2 ** 31)) return -(2 ** 31);

    i++;
  }

  return sign * res;
};

var minimumPushes = function (word) {
  let histo = Array(26).fill(0);
  word.split("").forEach((x) => {
    histo[x.charCodeAt(0) - 97] += 1;
  });
  histo = histo.sort((a, b) => b - a).filter((x) => x > 0);
  let result = 0;
  let i = 0;
  let loop = 1;
  while (i < histo.length) {
    if (i != 0 && i % 8 == 0) {
      loop += 1;
    }
    result += histo[i] * loop;
    i += 1;
  }
  return result;
};

var minimumPushes = function (word) {
  let freq = new Array(26).fill(0);

  for (let i = 0; i < word.length; i++) {
    freq[word.charCodeAt(i) - 97]++;
  }

  freq.sort((a, b) => b - a);

  let ans = 0;
  for (let i = 0; i < 26; i++) {
    ans += (Math.floor(i / 8) + 1) * freq[i];
  }
  return ans;
};

var maxProduct = function (nums) {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= largest) {
      secondLargest = largest;
      largest = nums[i];
    }
    if (nums[i] > secondLargest && nums[i] < largest) {
      secondLargest = nums[i];
    }
  }
  return (largest - 1) * (secondLargest - 1);
};

var maximumProduct = function (nums) {
  nums = nums.sort((a, b) => b - a);

  let n = nums.length;
  let top3 = nums[0] * nums[1] * nums[2];
  let oneLargeTwoSmall = nums[0] * nums[n - 2] * nums[n - 1];

  return Math.max(top3, oneLargeTwoSmall);
};

var maxProduct = function (n) {
  let max1 = -1;
  let max2 = -1;

  while (n > 0) {
    const digit = n % 10;

    if (digit >= max1) {
      max2 = max1;
      max1 = digit;
    } else if (digit > max2) {
      max2 = digit;
    }

    n = Math.floor(n / 10);
  }

  return max1 * max2;
};

function cogRpm(cogs, n) {
  const teethN = cogs[n];

  function rpmAtEnd(end) {
    const lo = Math.min(n, end);
    const hi = Math.max(n, end);
    // if any cog between n and the end (inclusive) is missing, the train is jammed
    for (let i = lo; i <= hi; i++) {
      if (cogs[i] === 0) return 0;
    }
    const meshes = Math.abs(end - n);
    const sign = meshes % 2 === 0 ? 1 : -1;
    return (sign * teethN) / cogs[end];
  }

  return [rpmAtEnd(0), rpmAtEnd(cogs.length - 1)];
}

function sum(a, b) {
  if (b !== undefined) return a + b;
  return (b) => a + b;
}

function createPalindrome(str) {
  const n = str.length;
  for (let i = 0; i < Math.floor(n / 2); i++) {
    const diff = Math.abs(str.charCodeAt(i) - str.charCodeAt(n - 1 - i));
    if (diff !== 0 && diff !== 2) return false;
  }
  return true;
}
function solve(s) {
  const n = s.length;
  for (let i = 0; i < Math.floor(n / 2); i++) {
    const diff = Math.abs(s.charCodeAt(i) - s.charCodeAt(n - 1 - i));
    if (diff !== 0 && diff !== 2) return false;
  }
  return true;
}
function sum(a, b) {
  if (b !== undefined) return a + b;
  return (b) => a + b;
}

const alphabetMap = new Map();

for (let i = 0; i < 26; i++) {
  // String.fromCharCode(97) starts at 'a'
  const letter = String.fromCharCode(97 + i);
  const value = i + 1; // Assign position value (1 to 26)

  alphabetMap.set(letter, value);
}

function wordsToMarks(string) {
  let ret = 0;
  for (let i = 0; i < string.length; i++) {
    ret += alphabetMap.get(string[i]);
  }
  return ret;
}

function spEng(sentence) {
  return sentence.toLowerCase().includes("english");
}

function toAcronym(inp) {
  let ret = "";
  ret += inp[0].toUpperCase();
  for (let i = 1; i < inp.length - 1; i++) {
    if (inp[i] == " ") {
      ret += inp[i + 1].toUpperCase();
    }
  }
  return ret;
}

function last(...arg) {
  var moreThan1 = arg.length > 1;

  if (!moreThan1) {
    switch (typeof arg[0]) {
      case "object":
        return arg[0][arg[0].length - 1];
        break;
      case "number":
        return arg[0];
        break;
      case "string":
        return arg[0][arg[0].length - 1];
        break;
    }
  } else {
    switch (typeof arg[arg.length - 1]) {
      case "object":
        return arg[arg.length - 1];
        break;
      case "number":
        return arg[arg.length - 1];
        break;
      case "string":
        return arg[arg.length - 1];
        break;
    }
  }
}

function split(string, mask) {
  console.log(string);
  console.log(mask);

  var strLength = string ? string.length : 0;
  var maskLength = mask[0] ? mask.reduce((acc, val) => acc + val) : 0;

  if (strLength == 0 && maskLength == 0) {
    return [];
  }

  if (maskLength != strLength) return null;

  var start = 0,
    end = 0,
    ret = [];
  for (const len of mask) {
    end += len;
    ret.push(string.slice(start, end));
    start += len;
  }
  return ret;
}

function initializeNames(name) {
  const parts = name.split(" ");
  if (parts.length <= 2) return name;

  const first = parts[0];
  const last = parts[parts.length - 1];
  const middles = parts.slice(1, -1).map((m) => m[0] + ".");

  return [first, ...middles, last].join(" ");
}

function getCount(str) {
  return str.split("").filter((ele) => /[aeiou]/i.test(ele)).length;
}
function findNextSquare(sq) {
  const root = Math.sqrt(sq);
  if (!Number.isInteger(root)) return -1;
  return (root + 1) ** 2;
}

function brightest(colors) {
  const value = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return Math.max(r, g, b);
  };

  return colors.reduce((best, current) =>
    value(current) > value(best) ? current : best,
  );
}

function expressionMatter(a, b, c) {
  return Math.max(
    a + b + c,
    a * b * c,
    a * (b + c),
    (a + b) * c,
    a + b * c,
    a * b + c,
  );
}

function getPlanetName(id) {
  var name;
  switch (id) {
    case 1:
      return "Mercury";
    case 2:
      return "Venus";
    case 3:
      return "Earth";
    case 4:
      return "Mars";
    case 5:
      return "Jupiter";
    case 6:
      return "Saturn";
    case 7:
      return "Uranus";
    case 8:
      return "Neptune";
  }

  return name;
}

function nearestSq(n) {
  const root = Math.round(Math.sqrt(n));
  return root * root;
}

function calculateTotal(team1, team2) {
  const sum1 = team1.reduce((a, b) => a + b, 0);
  const sum2 = team2.reduce((a, b) => a + b, 0);
  return sum1 > sum2;
}

function mirror(data) {
  if (data.length === 0) return [];

  const sorted = [...data].sort((a, b) => a - b);
  const max = sorted[sorted.length - 1];
  const rest = sorted.slice(0, -1); // everything except the max, still ascending

  return [...rest, max, ...rest.slice().reverse()];
}

function alphabetWar(fight) {
  const leftPower = { w: 4, p: 3, b: 2, s: 1 };
  const rightPower = { m: 4, q: 3, d: 2, z: 1 };

  let leftScore = 0;
  let rightScore = 0;

  for (const char of fight) {
    if (leftPower[char]) leftScore += leftPower[char];
    if (rightPower[char]) rightScore += rightPower[char];
  }

  if (leftScore > rightScore) return "Left side wins!";
  if (rightScore > leftScore) return "Right side wins!";
  return "Let's fight again!";
}

function firstNonRepeated(s) {
  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    // check if this char appears anywhere else in the string
    if (s.indexOf(char) === s.lastIndexOf(char)) {
      return char;
    }
  }
  return null; // your code here
}

function collision(x1, y1, radius1, x2, y2, radius2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const distance = Math.sqrt(dx * dx + dy * dy);
  return distance <= radius1 + radius2; // collision?
}
function swapHeadAndTail(arr) {
  var ret = [];
  ret.push(...arr.slice(Math.round(arr.length / 2), arr.length));
  if (arr.length % 2 != 0) {
    ret.push(arr[Math.floor(arr.length / 2)]);
  }
  ret.push(...arr.slice(0, Math.floor(arr.length / 2)));
  return ret;
}

function multiples(a, b, limit) {
  const result = [];
  const lcm = (a * b) / gcd(a, b);

  for (let n = lcm; n <= limit; n += lcm) {
    result.push(n);
  }

  return result;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function stackHeight2d(layers) {
  if (layers === 0) return 0;
  return 1 + (layers - 1) * (Math.sqrt(3) / 2);
}

function findEmployeesRole(name) {
  const [firstName, lastName] = name.split(" ");
  const employee = employees.find(
    (e) => e.firstName === firstName && e.lastName === lastName,
  );
  return employee ? employee.role : "Does not work here!";
}

function multiTable(number) {
  const rows = [];
  for (let i = 1; i <= 10; i++) {
    rows.push(`${i} * ${number} = ${i * number}`);
  }
  return rows.join("\n");
}

function noSpace(x) {
  return x.replace(/\s/g, "");
}

const regex = /^([01]?\d|2[0-3]):[0-5]\d$/;
function validateTime(time) {
  return regex.test(time);
}

function sortList(sortBy, list) {
  return [...list].sort((a, b) => b[sortBy] - a[sortBy]);
}

function solve(sum, gcd) {
  if (sum % gcd !== 0) return -1;

  const k = sum / gcd; // sum = gcd * k
  if (k < 2) return -1; // need two positive numbers, so k must be at least 2

  return [gcd, sum - gcd];
}

function greet(name) {
  if (name === "Johnny") {
    return "Hello, my love!";
  }
  return "Hello, " + name + "!";
}

function transposeTwoStrings(input) {
  const [str1, str2] = input;
  const maxLen = Math.max(str1.length, str2.length);
  const lines = [];

  for (let i = 0; i < maxLen; i++) {
    const char1 = str1[i] || " ";
    const char2 = str2[i] || " ";
    lines.push(`${char1} ${char2}`);
  }

  return lines.join("\n");
  return "";
}

function hoopCount(n) {
  return n < 10
    ? "Keep at it until you get it"
    : "Great, now move on to tricks";
}

function likes(names) {
  switch (names.length) {
    case 1:
      return `${names[0]} likes this`;
      break;
    case 2:
      return `${names[0]} and ${names[1]} like this`;
      break;
    case 3:
      return `${names[0]}, ${names[1]} and ${names[2]} like this`;
      break;
    default:
      if (names.length > 3) {
        return `${names[0]}, ${names[1]} and ${names.slice(2).length} others like this`;
      } else {
        return "no one likes this";
      }
  }
}

function spinWords(string) {
  //split word into arrays
  //for loop the arrays
  string = string.split(" ");
  //string is now an array
  console.log(string);
  for (let i = 0; i < string.length; i++) {
    if (string[i].length >= 5) {
      string[i] = string[i].split("").reverse().join("");
    }
  }
  return string.join(" ");
}

String.prototype.camelCase = function () {
  const words = this.match(/[a-zA-Z0-9]+/g);
  if (!words) return "";
  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
};

function createPhoneNumber(numbers) {
  return `(${numbers.slice(0, 3).join("")}) ${numbers.slice(3, 6).join("")}-${numbers.slice(6, 10).join("")}`;
}

function frame(balls) {
  const blz = { R: 1, Y: 2, G: 3, Bn: 4, Be: 5, P: 6, Bk: 7 };

  if (balls.includes("W")) return "Foul";

  const regex = /(R|Y|G|Bn|Be|P|Bk)(\d*)/g;
  let total = 0;
  let match;

  while ((match = regex.exec(balls)) !== null) {
    const color = match[1];
    const count = match[2] ? parseInt(match[2]) : 1;
    total += blz[color] * count;
  }

  return total > 147 ? "invalid data" : total;
}

function replaceCommon(string, letter) {
  const counts = {};
  for (const c of string) {
    if (c === " ") continue;
    counts[c] = (counts[c] || 0) + 1;
  }

  const maxCount = Math.max(...Object.values(counts));
  let target;
  for (const c of string) {
    if (c !== " " && counts[c] === maxCount) {
      target = c;
      break;
    }
  }

  return string
    .split("")
    .map((c) => (c === target ? letter : c))
    .join("");
}

function areEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    const remaining = [...b];
    for (const itemA of a) {
      const idx = remaining.findIndex((itemB) => areEqual(itemA, itemB));
      if (idx === -1) return false;
      remaining.splice(idx, 1);
    }
    return true;
  }

  if (a !== null && b !== null && typeof a === "object") {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    return keysA.every((key) => key in b && areEqual(a[key], b[key]));
  }

  return false; // different primitive values, or mismatched null
}

function findEvenIndex(arr) {
  let left = 0;
  let right = arr.reduce((a, b) => a + b, 0);

  for (let i = 0; i < arr.length; i++) {
    right -= arr[i]; // right now excludes arr[i]
    if (left === right) return i;
    left += arr[i]; // move arr[i] into the left side
  }
  return -1;
}

function pathFinding(path) {
  let x = 0;
  let y = 0;

  for (const move of path) {
    if (move === "n") y += 1;
    else if (move === "s") y -= 1;
    else if (move === "e") x += 1;
    else if (move === "w") x -= 1;
  }

  const launderette1 = { x: 3, y: 2 }; // e,n,e,e,n
  const launderette2 = { x: -4, y: 3 }; // w,n,w,n,w,w,n

  return (
    (x === launderette1.x && y === launderette1.y) ||
    (x === launderette2.x && y === launderette2.y)
  );
}

function sumGroups(arr) {
  let current = arr;

  while (true) {
    const next = [];
    let i = 0;

    while (i < current.length) {
      let sum = current[i];
      let j = i + 1;
      // keep absorbing consecutive elements with the same parity
      while (j < current.length && current[j] % 2 === current[i] % 2) {
        sum += current[j];
        j++;
      }
      next.push(sum);
      i = j;
    }

    if (next.length === current.length) break; // no more merging happened
    current = next;
  }

  return current.length;
}

function wordCount(s) {
  const excluded = new Set(["a", "the", "on", "at", "of", "upon", "in", "as"]);
  const words = s.match(/[a-zA-Z]+/g) || [];
  return words.filter((word) => !excluded.has(word.toLowerCase())).length;
}

function parityBit(binary) {
  return binary
    .split(" ")
    .map((chunk) => {
      const onesCount = chunk.split("").filter((bit) => bit === "1").length;
      return onesCount % 2 === 0 ? chunk.slice(0, 7) : "error";
    })
    .join(" ");
}

function frame(score) {
  const frames = score.split(";").map((f) => f.trim());
  let player1Wins = 0;
  let player2Wins = 0;

  const frameRegex = /^(\d+)(?:\([\d,]+\))?-(\d+)(?:\([\d,]+\))?$/;

  for (const f of frames) {
    const match = f.match(frameRegex);
    const p1 = parseInt(match[1], 10);
    const p2 = parseInt(match[2], 10);

    if (p1 > p2) player1Wins++;
    else player2Wins++;
  }

  return [player1Wins, player2Wins];
}

function cipherText(plainText) {
  const normalized = plainText.toLowerCase().replace(/[^a-z]/g, "");
  const len = normalized.length;

  // find a, b such that a*b >= len, b >= a, b - a <= 1
  let a = Math.floor(Math.sqrt(len)) || 1;
  let b = Math.ceil(len / a);
  while (b - a > 1) {
    a++;
    b = Math.ceil(len / a);
  }

  const padded = normalized.padEnd(a * b, " ");

  // build a rows, each of length b
  const rows = [];
  for (let i = 0; i < a; i++) {
    rows.push(padded.slice(i * b, (i + 1) * b));
  }

  // read down each column (b columns, each of length a)
  const chunks = [];
  for (let col = 0; col < b; col++) {
    let chunk = "";
    for (let row = 0; row < a; row++) {
      chunk += rows[row][col];
    }
    chunks.push(chunk);
  }

  return chunks.join(" ");
}

deadAntCount = function (ants) {
  if (!ants) return 0;
  const rest = ants.replace(/ant/g, "");
  const count = (ch) => rest.split(ch).length - 1;
  return Math.max(count("a"), count("n"), count("t"));
};

function toCamelCase(str) {
  return str.replace(/[-_](.)/g, (_, ch) => ch.toUpperCase());
}

function substringTest(str1, str2) {
  const a = str1.toLowerCase();
  const b = str2.toLowerCase();

  for (let i = 0; i < a.length - 1; i++) {
    if (b.includes(a.slice(i, i + 2))) return true;
  }
  return false;
}

function solve(game) {
  const d = game.split("").map(Number);
  const n = d.length;
  if (n === 0) return [[]];

  const memo = new Map();

  // best(i, v): shortest move sequences (sorted ascending) to finish from
  // index i, where the leftmost digit currently has value v. Returns null if unwinnable.
  function best(i, v) {
    const key = i + "," + v;
    if (memo.has(key)) return memo.get(key);

    let bestLen = Infinity;
    let result = [];

    for (let k = 1; k <= v && i + k <= n; k++) {
      const j = i + k;
      let candidates;

      if (j === n) {
        candidates = [[k]]; // exact count, game won
      } else if (d[j] > k) {
        // new leftmost must stay above zero
        const sub = best(j, d[j] - k);
        if (!sub) continue;
        candidates = sub.map((s) => [k, ...s]);
      } else {
        continue;
      }

      const len = candidates[0].length;
      if (len < bestLen) {
        bestLen = len;
        result = candidates;
      } else if (len === bestLen) {
        result = result.concat(candidates);
      }
    }

    const out = result.length ? result : null;
    memo.set(key, out);
    return out;
  }

  if (d[0] === 0) return [];
  return best(0, d[0]) || [];
}

function solve(game) {
  const d = game.split("").map(Number);
  const n = d.length;
  if (n === 0) return [[]];

  const memo = new Map();

  function best(i, v) {
    const key = i + "," + v;
    if (memo.has(key)) return memo.get(key);

    let bestLen = Infinity;
    let result = [];

    for (let k = 1; k <= v && i + k <= n; k++) {
      const j = i + k;
      let candidates;

      if (j === n) {
        if (k !== v) continue; // final move must be an EXACT count
        candidates = [[k]];
      } else if (d[j] > k) {
        // new leftmost must stay above zero
        const sub = best(j, d[j] - k);
        if (!sub) continue;
        candidates = sub.map((s) => [k, ...s]);
      } else {
        continue;
      }

      const len = candidates[0].length;
      if (len < bestLen) {
        bestLen = len;
        result = candidates;
      } else if (len === bestLen) {
        result = result.concat(candidates);
      }
    }

    const out = result.length ? result : null;
    memo.set(key, out);
    return out;
  }

  if (d[0] === 0) return [];
  return best(0, d[0]) || [];
}

class Singleton {
  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }
    Singleton.instance = this;
  }
}

function solve(n) {
  let c = 1n; // C(0)
  for (let k = 0n; k < n; k++) {
    c = (c * 2n * (2n * k + 1n)) / (k + 2n);
  }
  return c; // C(n)
}

function printerError(s) {
  const errors = s.replace(/[a-m]/g, "").length;
  return `${errors}/${s.length}`;
}

function arraySum(arr) {
  return arr.reduce((total, item) => {
    if (Array.isArray(item)) return total + arraySum(item);
    if (typeof item === "number") return total + item;
    return total;
  }, 0);
}

function solve(x, y) {
  return x + (y * x * (x - 1n)) / 2n;
}

function upArray(arr) {
  if (
    arr.length === 0 ||
    arr.some((d) => !Number.isInteger(d) || d < 0 || d > 9)
  ) {
    return null;
  }

  const result = [...arr];
  for (let i = result.length - 1; i >= 0; i--) {
    if (result[i] < 9) {
      result[i]++;
      return result;
    }
    result[i] = 0; // 9 rolls over to 0, carry moves left
  }

  return [1, ...result]; // every digit was 9, so add a new leading 1
}

function sortNested3(arrays) {
  // 1. flatten every integer in reading order, then sort ascending
  const sorted = arrays.flat(Infinity).sort((a, b) => a - b);

  // 2. rebuild the same structure, filling slots with sorted values in order
  let i = 0;
  const rebuild = (node) =>
    Array.isArray(node) ? node.map(rebuild) : sorted[i++];

  return rebuild(arrays);
}

function nbDig(n, d) {
  const digit = String(d);
  let count = 0;

  for (let k = 0; k <= n; k++) {
    for (const ch of String(k * k)) {
      if (ch === digit) count++;
    }
  }

  return count;
}

function sumOfIntegersInString(s) {
  const numbers = s.match(/\d+/g) || [];
  return numbers.reduce((sum, n) => sum + Number(n), 0);
}

function remember(str) {
  const seen = new Set();
  const added = new Set();
  const result = [];

  for (const ch of str) {
    if (seen.has(ch) && !added.has(ch)) {
      result.push(ch);
      added.add(ch);
    }
    seen.add(ch);
  }

  return result;
}

function nextHappyYear(year) {
  let y = year + 1;
  while (new Set(String(y)).size !== String(y).length) {
    y++;
  }
  return y;
}

function binRota(arr) {
  return arr.flatMap((row, i) => (i % 2 === 0 ? row : [...row].reverse()));
}

function findX(n) {
  return n * n * (3 * n - 2);
}

function divisibleBy(numbers, divisor) {
  return numbers.filter((n) => n % divisor === 0);
}

function abundantNumber(num) {
  let sum = 1;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) {
      sum += i;
      if (i !== num / i) sum += num / i;
    }
  }
  return num > 1 && sum > num;
}

function matrixSquareUp(b) {
  return Array.from({ length: b }, (_, i) =>
    Array.from({ length: b }, (_, j) => (j >= b - 1 - i ? String(b - j) : "x")),
  );
}

function containAllRots(strng, arr) {
  const set = new Set(arr);
  return [...strng].every((_, i) =>
    set.has(strng.slice(i) + strng.slice(0, i)),
  );
}

class Dictionary {
  constructor() {
    this.entries = new Map();
  }

  newEntry(key, value) {
    this.entries.set(key, value);
  }

  look(key) {
    return this.entries.has(key)
      ? this.entries.get(key)
      : `Can't find entry for ${key}`;
  }
}

function isSmooth(arr) {
  const n = arr.length;
  const mid = n % 2 === 1 ? arr[(n - 1) / 2] : arr[n / 2 - 1] + arr[n / 2];

  return arr[0] === arr[n - 1] && arr[0] === mid;
}

var AmIAfraid = function (day, num) {
  switch (day) {
    case "Monday":
      return num === 12;
    case "Tuesday":
      return num > 95;
    case "Wednesday":
      return num === 34;
    case "Thursday":
      return num === 0;
    case "Friday":
      return num % 2 === 0;
    case "Saturday":
      return num === 56;
    case "Sunday":
      return num === 666 || num === -666;
    default:
      return false;
  }
};

function stackHeight3d(layers) {
  if (layers === 0) return 0;
  return 1 + (layers - 1) * Math.sqrt(2 / 3);
}

function fizzbuzz(n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i);
  }
  return result;
}

function countDirectionChanges(readings) {
  let count = 0;
  let prevTrend = null;
  let currentTrend = null;
  let changes = 0;
  while (count < readings.length - 1) {
    if (readings[count + 1] > readings[count]) {
      currentTrend = "increasing";
    } else if (readings[count + 1] < readings[count]) {
      currentTrend = "decreasing";
    }
    if (prevTrend == null) {
      prevTrend = currentTrend;
    } else if (prevTrend != currentTrend) {
      changes += 1;
    }
    prevTrend = currentTrend;
    count++;
  } //minus one because we don't need to iterate over the last element of the array.

  if (currentTrend == null) return 0;
  return changes;
}

function batteryBars(percent) {
  // your code here
  let hash = "";
  let dot = "";
  const count = Math.floor(percent / 20);
  const countDot = 5 - count;
  for (i = 1; i <= count; i++) {
    hash += "#";
  }
  for (j = 1; j <= countDot; j++) {
    dot += ".";
  }
  return "[" + hash + dot + "]";
}

function flipPairs(xs) {
  const result = [...xs];
  for (let i = 0; i + 1 < result.length; i += 4) {
    [result[i], result[i + 1]] = [result[i + 1], result[i]];
  }
  return result;
}

function filter_list(l) {
  return l.filter((item) => typeof item === "number");
}

const ultimateReverse = (s) => {
  const lengths = s.map((word) => word.length);
  const reversed = s.join("").split("").reverse().join("");

  let pos = 0;
  return lengths.map((len) => {
    const word = reversed.slice(pos, pos + len);
    pos += len;
    return word;
  });
};
