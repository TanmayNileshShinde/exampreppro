export const LOGIC_CHALLENGES = [
  // ================= JAVA OOPM (10 logic challenges) =================
  {
    id: "jl1",
    subject: "java",
    unit: 1,
    lang: "java",
    title: "2D Matrix Multiplication (Core Loop)",
    prompt: "Write ONLY the nested 3-loop logic to multiply A[r1][c1] and B[r2][c2] into C[r1][c2].",
    starter: "int C[][] = new int[r1][c2];\n// Write your 3 nested loops here",
    checks: [
      { pattern: "for\\s*\\(", hint: "Use nested for loops for i, j, k" },
      { pattern: "C\\s*\\[\\s*i\\s*\\]\\s*\\[\\s*j\\s*\\]\\s*\\+?=", hint: "Accumulate into C[i][j] += ..." },
      { pattern: "A\\s*\\[\\s*i\\s*\\]\\s*\\[\\s*k\\s*\\]\\s*\\*\\s*B\\s*\\[\\s*k\\s*\\]\\s*\\[\\s*j\\s*\\]", hint: "Multiply A[i][k] * B[k][j]" }
    ],
    solution: `for (int i = 0; i < r1; i++)
{
    for (int j = 0; j < c2; j++)
    {
        C[i][j] = 0;
        for (int k = 0; k < c1; k++)
        {
            C[i][j] += A[i][k] * B[k][j];
        }
    }
}`
  },
  {
    id: "jl2",
    subject: "java",
    unit: 1,
    lang: "java",
    title: "String Palindrome Check (Two-Pointer)",
    prompt: "Write ONLY the logic to check if String s is a palindrome (case-insensitive).",
    starter: "String s = sc.nextLine().toLowerCase();\nboolean isPal = true;\n// Write palindrome check loop",
    checks: [
      { pattern: "charAt\\s*\\(", hint: "Use s.charAt(...) to compare characters" },
      { pattern: "length\\s*\\(\\s*\\)", hint: "Use s.length() for bounds" },
      { pattern: "!=", hint: "Check if front char != back char and set isPal = false" }
    ],
    solution: `int i = 0, j = s.length() - 1;
while (i < j)
{
    if (s.charAt(i) != s.charAt(j))
    {
        isPal = false;
        break;
    }
    i++;
    j--;
}`
  },
  {
    id: "jl3",
    subject: "java",
    unit: 2,
    lang: "java",
    title: "Constructor Overloading (ComplexNumber)",
    prompt: "Write the default constructor (0,0), parameterized constructor (r,i), and add(ComplexNumber c) method.",
    starter: "class ComplexNumber\n{\n    double real, imag;\n    // Write constructors + add() here\n}",
    checks: [
      { pattern: "ComplexNumber\\s*\\(\\s*\\)", hint: "Include default constructor ComplexNumber()" },
      { pattern: "ComplexNumber\\s*\\(\\s*double", hint: "Include parameterized constructor ComplexNumber(double r, double i)" },
      { pattern: "add\\s*\\(\\s*ComplexNumber", hint: "Include add(ComplexNumber c) returning new ComplexNumber" }
    ],
    solution: `ComplexNumber()
{
    real = 0;
    imag = 0;
}

ComplexNumber(double r, double i)
{
    real = r;
    imag = i;
}

ComplexNumber add(ComplexNumber c)
{
    return new ComplexNumber(this.real + c.real, this.imag + c.imag);
}`
  },
  {
    id: "jl4",
    subject: "java",
    unit: 2,
    lang: "java",
    title: "Multiple Inheritance via Interfaces",
    prompt: "Write class Result that implements both Academic (int marks) and Sports (int score) and prints total.",
    starter: "interface Academic { int marks = 85; }\ninterface Sports { int score = 15; }\n// Write class Result",
    checks: [
      { pattern: "implements\\s+Academic\\s*,\\s*Sports|implements\\s+Sports\\s*,\\s*Academic", hint: "Use 'implements Academic, Sports'" },
      { pattern: "marks\\s*\\+\\s*score|score\\s*\\+\\s*marks", hint: "Compute total = marks + score" }
    ],
    solution: `class Result implements Academic, Sports
{
    void display()
    {
        int total = marks + score;
        System.out.println("Total = " + total);
    }
}`
  },
  {
    id: "jl5",
    subject: "java",
    unit: 3,
    lang: "java",
    title: "Custom Exception (InvalidCountryException)",
    prompt: "Write the InvalidCountryException class and registerUser(String country) method that throws it if not 'India'.",
    starter: "// Write InvalidCountryException + registerUser(String country)",
    checks: [
      { pattern: "extends\\s+Exception", hint: "Custom exception must extend Exception" },
      { pattern: "throws\\s+InvalidCountryException", hint: "Declare 'throws InvalidCountryException' on registerUser" },
      { pattern: "throw\\s+new\\s+InvalidCountryException", hint: "Use 'throw new InvalidCountryException(...)' when country != India" }
    ],
    solution: `class InvalidCountryException extends Exception
{
    InvalidCountryException(String msg)
    {
        super(msg);
    }
}

static void registerUser(String country) throws InvalidCountryException
{
    if (!country.equalsIgnoreCase("India"))
    {
        throw new InvalidCountryException("User outside India cannot be registered");
    }
    System.out.println("Registration successful");
}`
  },
  {
    id: "jl6",
    subject: "java",
    unit: 3,
    lang: "java",
    title: "Multithreading Synchronized Method",
    prompt: "Write a synchronized printTable(int n) method and a Runnable/Thread calling it.",
    starter: "class Table\n{\n    // Write synchronized printTable(int n)\n}",
    checks: [
      { pattern: "synchronized\\s+void\\s+printTable", hint: "Mark printTable as synchronized" },
      { pattern: "for\\s*\\(", hint: "Loop 1 to 10 printing n * i" }
    ],
    solution: `synchronized void printTable(int n)
{
    for (int i = 1; i <= 5; i++)
    {
        System.out.println(n * i);
    }
}`
  },
  {
    id: "jl7",
    subject: "java",
    unit: 3,
    lang: "java",
    title: "HashMap Word Frequency Counter",
    prompt: "Given String[] words, count frequency of each word using HashMap<String, Integer>.",
    starter: "HashMap<String, Integer> map = new HashMap<>();\n// Count each w in words",
    checks: [
      { pattern: "map\\.put\\s*\\(", hint: "Use map.put(w, ...)" },
      { pattern: "getOrDefault|containsKey", hint: "Use map.getOrDefault(w, 0) + 1 or containsKey(w)" }
    ],
    solution: `for (String w : words)
{
    map.put(w, map.getOrDefault(w, 0) + 1);
}`
  },
  {
    id: "jl8",
    subject: "java",
    unit: 4,
    lang: "java",
    title: "Swing Button ActionListener Logic",
    prompt: "Write actionPerformed(ActionEvent e) to read JTextField t1, t2 and display sum in JLabel res.",
    starter: "public void actionPerformed(ActionEvent e)\n{\n    // Parse t1, t2 and set res text\n}",
    checks: [
      { pattern: "getText\\s*\\(\\s*\\)", hint: "Read input using t1.getText() and t2.getText()" },
      { pattern: "Integer\\.parseInt|Double\\.parseDouble", hint: "Convert text to number with Integer.parseInt / Double.parseDouble" },
      { pattern: "res\\.setText\\s*\\(", hint: "Display result using res.setText(...)" }
    ],
    solution: `int a = Integer.parseInt(t1.getText());
int b = Integer.parseInt(t2.getText());
res.setText("Sum: " + (a + b));`
  },
  {
    id: "jl9",
    subject: "java",
    unit: 4,
    lang: "java",
    title: "JDBC PreparedStatement Insert Logic",
    prompt: "Write ONLY the PreparedStatement lines to insert (id=67, name='Tanmay') into students table.",
    starter: "Connection con = DriverManager.getConnection(URL, USER, PASS);\n// Write PreparedStatement insert",
    checks: [
      { pattern: "prepareStatement\\s*\\(", hint: "Use con.prepareStatement(\"INSERT INTO ...\")" },
      { pattern: "setInt\\s*\\(\\s*1", hint: "Bind id with ps.setInt(1, ...)" },
      { pattern: "executeUpdate\\s*\\(\\s*\\)", hint: "Run ps.executeUpdate()" }
    ],
    solution: `PreparedStatement ps = con.prepareStatement("INSERT INTO students(id, name) VALUES(?, ?)");
ps.setInt(1, 67);
ps.setString(2, "Tanmay");
ps.executeUpdate();`
  },
  {
    id: "jl10",
    subject: "java",
    unit: 2,
    lang: "java",
    title: "Sort Array of Employee Objects by Salary",
    prompt: "Write the bubble sort loop to sort Employee emp[] of length n in ascending order of emp[j].salary.",
    starter: "// Sort emp[0..n-1] by salary ascending",
    checks: [
      { pattern: "emp\\s*\\[\\s*j\\s*\\]\\.salary\\s*>\\s*emp\\s*\\[\\s*j\\s*\\+\\s*1\\s*\\]\\.salary", hint: "Compare emp[j].salary > emp[j + 1].salary" },
      { pattern: "Employee\\s+temp|temp\\s*=\\s*emp", hint: "Swap using Employee temp" }
    ],
    solution: `for (int i = 0; i < n - 1; i++)
{
    for (int j = 0; j < n - i - 1; j++)
    {
        if (emp[j].salary > emp[j + 1].salary)
        {
            Employee temp = emp[j];
            emp[j] = emp[j + 1];
            emp[j + 1] = temp;
        }
    }
}`
  },

  // ================= OPERATING SYSTEM (10 logic challenges) =================
  {
    id: "ol1",
    subject: "os",
    unit: 1,
    lang: "c",
    title: "fork() Child & Parent Process Logic",
    prompt: "Write ONLY the if-else block after pid_t pid = fork(); printing Child PID/PPID and waiting in Parent.",
    starter: "pid_t pid = fork();\n// Handle pid < 0, pid == 0, and else",
    checks: [
      { pattern: "pid\\s*==\\s*0", hint: "Check if (pid == 0) for child process" },
      { pattern: "getpid\\s*\\(\\s*\\)", hint: "Use getpid() inside child/parent" },
      { pattern: "wait\\s*\\(", hint: "Call wait(NULL) in parent branch" }
    ],
    solution: `if (pid < 0)
{
    printf("Fork failed\\n");
}
else if (pid == 0)
{
    printf("Child PID = %d, Parent PID = %d\\n", getpid(), getppid());
}
else
{
    wait(NULL);
    printf("Parent PID = %d, Child PID = %d\\n", getpid(), pid);
}`
  },
  {
    id: "ol2",
    subject: "os",
    unit: 1,
    lang: "c",
    title: "Implement Linux 'ls' Directory Loop",
    prompt: "Write ONLY the opendir / readdir loop to print all non-hidden files in path.",
    starter: "DIR *d;\nstruct dirent *dir;\n// Open '.' and print dir->d_name",
    checks: [
      { pattern: "opendir\\s*\\(", hint: "Open directory with opendir(\".\")" },
      { pattern: "readdir\\s*\\(", hint: "Loop while ((dir = readdir(d)) != NULL)" },
      { pattern: "d_name", hint: "Print dir->d_name" }
    ],
    solution: `d = opendir(".");
if (d != NULL)
{
    while ((dir = readdir(d)) != NULL)
    {
        if (dir->d_name[0] != '.')
        {
            printf("%s\\n", dir->d_name);
        }
    }
    closedir(d);
}`
  },
  {
    id: "ol3",
    subject: "os",
    unit: 2,
    lang: "c",
    title: "FCFS Scheduling — CT, TAT & WT Loop",
    prompt: "Given processes sorted by AT (p[i].at, p[i].bt), write the loop computing ct, tat, wt and updating time.",
    starter: "int time = 0;\nfor (int i = 0; i < n; i++)\n{\n    // Compute ct, tat, wt\n}",
    checks: [
      { pattern: "time\\s*<\\s*p\\[i\\]\\.at", hint: "Handle CPU idle time: if (time < p[i].at) time = p[i].at;" },
      { pattern: "p\\[i\\]\\.ct\\s*=\\s*time\\s*\\+\\s*p\\[i\\]\\.bt", hint: "ct = time + bt" },
      { pattern: "tat\\s*=\\s*p\\[i\\]\\.ct\\s*-\\s*p\\[i\\]\\.at", hint: "tat = ct - at" },
      { pattern: "wt\\s*=\\s*p\\[i\\]\\.tat\\s*-\\s*p\\[i\\]\\.bt", hint: "wt = tat - bt" }
    ],
    solution: `if (time < p[i].at)
{
    time = p[i].at;
}
p[i].ct = time + p[i].bt;
time = p[i].ct;
p[i].tat = p[i].ct - p[i].at;
p[i].wt = p[i].tat - p[i].bt;`
  },
  {
    id: "ol4",
    subject: "os",
    unit: 2,
    lang: "c",
    title: "Round Robin Quantum Logic",
    prompt: "Write the inner check for process i when rem[i] > 0 && at[i] <= time using quantum q.",
    starter: "if (rem[i] > 0 && at[i] <= time)\n{\n    // Handle rem[i] > q vs else\n}",
    checks: [
      { pattern: "rem\\[i\\]\\s*>\\s*q", hint: "Check if (rem[i] > q)" },
      { pattern: "time\\s*\\+=\\s*q", hint: "Add q to time and subtract q from rem[i]" },
      { pattern: "ct\\[i\\]\\s*=\\s*time", hint: "When finished, set ct[i] = time and done++" }
    ],
    solution: `if (rem[i] > q)
{
    time += q;
    rem[i] -= q;
}
else
{
    time += rem[i];
    rem[i] = 0;
    ct[i] = time;
    done++;
}`
  },
  {
    id: "ol5",
    subject: "os",
    unit: 2,
    lang: "c",
    title: "Banker's Algorithm — Safety Check Core",
    prompt: "Write the check for process i (!finish[i]): check need[i][j] <= avail[j] and release alloc[i][k] to avail.",
    starter: "if (finish[i] == 0)\n{\n    // Check need <= avail and update avail & safeSeq\n}",
    checks: [
      { pattern: "need\\[i\\]\\[j\\]\\s*>\\s*avail\\[j\\]", hint: "Check if any need[i][j] > avail[j]" },
      { pattern: "avail\\[k\\]\\s*\\+=\\s*alloc\\[i\\]\\[k\\]", hint: "Add alloc[i][k] back to avail[k]" },
      { pattern: "finish\\[i\\]\\s*=\\s*1", hint: "Mark finish[i] = 1 and record safeSeq[count++] = i" }
    ],
    solution: `int canRun = 1;
for (int j = 0; j < m; j++)
{
    if (need[i][j] > avail[j])
    {
        canRun = 0;
        break;
    }
}
if (canRun == 1)
{
    for (int k = 0; k < m; k++)
    {
        avail[k] += alloc[i][k];
    }
    safeSeq[count++] = i;
    finish[i] = 1;
    found = 1;
}`
  },
  {
    id: "ol6",
    subject: "os",
    unit: 2,
    lang: "c",
    title: "Producer-Consumer Semaphore Functions",
    prompt: "Write ONLY producer() and consumer() updating mutex, full, empty, and buffer[].",
    starter: "int mutex = 1, full = 0, empty = 5, x = 0, buffer[5];\n// Write producer() and consumer()",
    checks: [
      { pattern: "wait\\s*\\(\\s*mutex\\s*\\)", hint: "Lock with mutex = wait(mutex)" },
      { pattern: "wait\\s*\\(\\s*empty\\s*\\)|signal\\s*\\(\\s*full\\s*\\)", hint: "Update empty and full semaphores" },
      { pattern: "signal\\s*\\(\\s*mutex\\s*\\)", hint: "Unlock with mutex = signal(mutex)" }
    ],
    solution: `void producer()
{
    mutex = wait(mutex);
    full = signal(full);
    empty = wait(empty);
    buffer[full - 1] = ++x;
    mutex = signal(mutex);
}

void consumer()
{
    mutex = wait(mutex);
    printf("Consumed %d\\n", buffer[full - 1]);
    full = wait(full);
    empty = signal(empty);
    mutex = signal(mutex);
}`
  },
  {
    id: "ol7",
    subject: "os",
    unit: 3,
    lang: "c",
    title: "Best Fit Memory Allocation Loop",
    prompt: "Write ONLY the inner loop for process i to find bestIdx among blocks b[0..m-1] and allocate.",
    starter: "int bestIdx = -1;\n// Find smallest b[j] >= procs[i] and allocate",
    checks: [
      { pattern: "b\\[j\\]\\s*>=\\s*procs\\[i\\]", hint: "Check if block b[j] >= procs[i]" },
      { pattern: "b\\[j\\]\\s*<\\s*b\\[bestIdx\\]", hint: "Pick smaller block: b[j] < b[bestIdx]" },
      { pattern: "b\\[bestIdx\\]\\s*-=\\s*procs\\[i\\]", hint: "Reduce remaining block size: b[bestIdx] -= procs[i]" }
    ],
    solution: `for (int j = 0; j < m; j++)
{
    if (b[j] >= procs[i])
    {
        if (bestIdx == -1 || b[j] < b[bestIdx])
        {
            bestIdx = j;
        }
    }
}
if (bestIdx != -1)
{
    alloc[i] = bestIdx;
    b[bestIdx] -= procs[i];
}`
  },
  {
    id: "ol8",
    subject: "os",
    unit: 3,
    lang: "c",
    title: "LRU Page Replacement — Fault Logic",
    prompt: "On page miss for pg[i], write the logic to find lruIdx (smallest recent[j]), replace f[lruIdx], and update recent/pf.",
    starter: "if (!found)\n{\n    // Find lruIdx with minimum recent[j] and replace\n}",
    checks: [
      { pattern: "recent\\[j\\]\\s*<\\s*recent\\[lruIdx\\]", hint: "Find frame with smallest recent[j]" },
      { pattern: "f\\[lruIdx\\]\\s*=\\s*pg\\[i\\]", hint: "Place pg[i] into f[lruIdx]" },
      { pattern: "pf\\+\\+", hint: "Increment page fault counter pf++" }
    ],
    solution: `int lruIdx = 0;
for (int j = 1; j < cap; j++)
{
    if (recent[j] < recent[lruIdx])
    {
        lruIdx = j;
    }
}
f[lruIdx] = pg[i];
recent[lruIdx] = i;
pf++;`
  },
  {
    id: "ol9",
    subject: "os",
    unit: 4,
    lang: "c",
    title: "SCAN Disk Scheduling (dir == 1 Right)",
    prompt: "Given sorted requests a[0..n-1] and split index pos, write the dir == 1 (Right then Left) seek calculation.",
    starter: "int cur = head, seek = 0;\nif (dir == 1)\n{\n    // Move right to size-1, then left\n}",
    checks: [
      { pattern: "abs\\s*\\(\\s*a\\[i\\]\\s*-\\s*cur\\s*\\)", hint: "Add abs(a[i] - cur) to seek" },
      { pattern: "size\\s*-\\s*1", hint: "Touch disk boundary (size - 1) before reversing" },
      { pattern: "i\\s*=\\s*pos\\s*-\\s*1", hint: "Sweep left from pos - 1 down to 0" }
    ],
    solution: `for (int i = pos; i < n; i++)
{
    seek += abs(a[i] - cur);
    cur = a[i];
}
seek += abs((size - 1) - cur);
cur = size - 1;
for (int i = pos - 1; i >= 0; i--)
{
    seek += abs(a[i] - cur);
    cur = a[i];
}`
  },
  {
    id: "ol10",
    subject: "os",
    unit: 4,
    lang: "c",
    title: "SSTF Disk Scheduling Core",
    prompt: "Write the outer/inner loop to always pick the unvisited request closest to cur head.",
    starter: "int done[n], seek = 0, cur = head;\n// Pick min abs(req[i] - cur) n times",
    checks: [
      { pattern: "!done\\[i\\]|done\\[i\\]\\s*==\\s*0", hint: "Skip already serviced requests" },
      { pattern: "abs\\s*\\(\\s*req\\[i\\]\\s*-\\s*cur\\s*\\)", hint: "Compute distance abs(req[i] - cur)" },
      { pattern: "cur\\s*=\\s*req\\[idx\\]", hint: "Move head to req[idx] and mark done[idx] = 1" }
    ],
    solution: `for (int k = 0; k < n; k++)
{
    int idx = -1, minD = 999999;
    for (int i = 0; i < n; i++)
    {
        if (!done[i] && abs(req[i] - cur) < minD)
        {
            minD = abs(req[i] - cur);
            idx = i;
        }
    }
    done[idx] = 1;
    seek += minD;
    cur = req[idx];
}`
  },

  // ================= WEB TECHNOLOGY II (10 logic challenges) =================
  {
    id: "wl1",
    subject: "wt2",
    unit: 1,
    lang: "javascript",
    title: "Form Validation & localStorage Save",
    prompt: "Write the JS validation (non-empty + password >= 6) and save name/email to localStorage.",
    starter: "var name = document.getElementById('name').value.trim();\nvar password = document.getElementById('password').value;\n// Validate and save to localStorage",
    checks: [
      { pattern: "password\\.length\\s*<\\s*6", hint: "Check if (password.length < 6)" },
      { pattern: "localStorage\\.setItem", hint: "Save values using localStorage.setItem(...)" }
    ],
    solution: `if (name === "" || password === "")
{
    alert("All fields are required!");
}
else if (password.length < 6)
{
    alert("Password must be at least 6 characters!");
}
else
{
    localStorage.setItem("name", name);
    localStorage.setItem("password", password);
}`
  },
  {
    id: "wl2",
    subject: "wt2",
    unit: 1,
    lang: "javascript",
    title: "DOM querySelectorAll Highlight",
    prompt: "Write the JS snippet to select all elements with class 'item' and set their backgroundColor to 'Yellow'.",
    starter: "// Select all .item elements and color them Yellow",
    checks: [
      { pattern: "querySelectorAll\\s*\\(\\s*['\"]\\.item['\"]\\s*\\)", hint: "Use document.querySelectorAll('.item')" },
      { pattern: "style\\.backgroundColor", hint: "Set item.style.backgroundColor = 'Yellow'" }
    ],
    solution: `var items = document.querySelectorAll(".item");
items.forEach(function (item)
{
    item.style.backgroundColor = "Yellow";
});`
  },
  {
    id: "wl3",
    subject: "wt2",
    unit: 2,
    lang: "javascript",
    title: "fetch() REST API & Render Table Rows",
    prompt: "Write the async fetch() call to jsonplaceholder users and populate tbody#userTable.",
    starter: "async function loadUsers()\n{\n    // fetch users and append <tr> rows\n}",
    checks: [
      { pattern: "await\\s+fetch\\s*\\(|fetch\\s*\\(", hint: "Call fetch('https://jsonplaceholder.typicode.com/users')" },
      { pattern: "\\.json\\s*\\(\\s*\\)", hint: "Parse JSON with response.json()" },
      { pattern: "innerHTML", hint: "Update table.innerHTML with <tr><td>..." }
    ],
    solution: `const res = await fetch("https://jsonplaceholder.typicode.com/users");
const users = await res.json();
let table = document.getElementById("userTable");
table.innerHTML = "";
users.slice(0, 5).forEach((u) => {
    table.innerHTML += \`<tr><td>\${u.name}</td><td>\${u.email}</td></tr>\`;
});`
  },
  {
    id: "wl4",
    subject: "wt2",
    unit: 2,
    lang: "javascript",
    title: "AJAX Live Filter & Sort by City",
    prompt: "Write the input event listener to filter users[] by name/city AND sort alphabetically by city.",
    starter: "// Filter users by search value and sort by address.city",
    checks: [
      { pattern: "\\.filter\\s*\\(", hint: "Use users.filter(...)" },
      { pattern: "\\.toLowerCase\\s*\\(\\s*\\).*includes", hint: "Match case-insensitively with .toLowerCase().includes(val)" },
      { pattern: "localeCompare", hint: "Sort cities with a.address.city.localeCompare(b.address.city)" }
    ],
    solution: `let filtered = users.filter((u) =>
    u.name.toLowerCase().includes(val) || u.address.city.toLowerCase().includes(val)
);
filtered.sort((a, b) => a.address.city.localeCompare(b.address.city));
displayUsers(filtered);`
  },
  {
    id: "wl5",
    subject: "wt2",
    unit: 3,
    lang: "html",
    title: "Bootstrap 5 Responsive Grid + Cards",
    prompt: "Write the Bootstrap 5 div structure for 3 cards in a row on desktop (md) and 1 per row on mobile.",
    starter: "<div class=\"container\">\n  <!-- Add row and 3 responsive col cards -->\n</div>",
    checks: [
      { pattern: "class=[\"'][^\"']*row", hint: "Wrap columns inside <div class=\"row\">" },
      { pattern: "col-12\\s+col-md-4|col-md-4", hint: "Use col-12 col-md-4 on each column" },
      { pattern: "class=[\"'][^\"']*card", hint: "Place a .card inside each column" }
    ],
    solution: `<div class="row g-3">
    <div class="col-12 col-md-4">
        <div class="card"><div class="card-body">Card 1</div></div>
    </div>
    <div class="col-12 col-md-4">
        <div class="card"><div class="card-body">Card 2</div></div>
    </div>
    <div class="col-12 col-md-4">
        <div class="card"><div class="card-body">Card 3</div></div>
    </div>
</div>`
  },
  {
    id: "wl6",
    subject: "wt2",
    unit: 3,
    lang: "jsx",
    title: "React To-Do Add & Delete with useState",
    prompt: "Write ONLY the add() and del(i) functions using tasks, setTasks, input, setInput.",
    starter: "const [tasks, setTasks] = useState([]);\nconst [input, setInput] = useState(\"\");\n// Write add and del",
    checks: [
      { pattern: "setTasks\\s*\\(\\s*\\[\\s*\\.\\.\\.tasks", hint: "Use spread [...tasks, input.trim()] in add()" },
      { pattern: "tasks\\.filter\\s*\\(", hint: "Use tasks.filter((_, idx) => idx !== i) in del(i)" }
    ],
    solution: `const add = () => {
    if (input.trim())
    {
        setTasks([...tasks, input.trim()]);
        setInput("");
    }
};

const del = (i) => setTasks(tasks.filter((_, idx) => idx !== i));`
  },
  {
    id: "wl7",
    subject: "wt2",
    unit: 3,
    lang: "jsx",
    title: "React Context API Theme Provider",
    prompt: "Write createContext() and a Greeting component reading theme via useContext().",
    starter: "import { createContext, useContext } from 'react';\n// Create ThemeContext and Greeting",
    checks: [
      { pattern: "createContext\\s*\\(", hint: "Create context with createContext()" },
      { pattern: "useContext\\s*\\(", hint: "Consume context with useContext(ThemeContext)" }
    ],
    solution: `const ThemeContext = createContext();

function Greeting({ name })
{
    const { theme } = useContext(ThemeContext);
    return <h3>{name} ({theme})</h3>;
}`
  },
  {
    id: "wl8",
    subject: "wt2",
    unit: 4,
    lang: "javascript",
    title: "Chart.js Dynamic Update Function",
    prompt: "Write addEmployee() to validate rating (1-10), push to names[]/ratings[], and call chart.update().",
    starter: "function addEmployee()\n{\n    // Read #employeeName & #rating, push, update chart\n}",
    checks: [
      { pattern: "rating\\s*<\\s*1\\s*\\|\\|\\s*rating\\s*>\\s*10", hint: "Validate 1 <= rating <= 10" },
      { pattern: "\\.push\\s*\\(", hint: "Push name and rating to arrays" },
      { pattern: "\\.update\\s*\\(\\s*\\)", hint: "Call performanceChart.update()" }
    ],
    solution: `let name = document.getElementById("employeeName").value.trim();
let rating = Number(document.getElementById("rating").value);
if (name === "" || rating < 1 || rating > 10) return;
names.push(name);
ratings.push(rating);
performanceChart.update();`
  },
  {
    id: "wl9",
    subject: "wt2",
    unit: 4,
    lang: "javascript",
    title: "PokeAPI Stats -> Chart.js",
    prompt: "Write the fetch() + .stats.map() logic to update pokemonChart with data.stats.",
    starter: "const res = await fetch('https://pokeapi.co/api/v2/pokemon/' + encodeURIComponent(name));\n// Parse stats and update pokemonChart",
    checks: [
      { pattern: "stats\\.map\\s*\\(", hint: "Extract base_stat using data.stats.map(item => item.base_stat)" },
      { pattern: "pokemonChart\\.update\\s*\\(\\s*\\)", hint: "Call pokemonChart.update()" }
    ],
    solution: `const data = await res.json();
pokemonChart.data.datasets[0].data = data.stats.map((item) => item.base_stat);
pokemonChart.update();`
  },
  {
    id: "wl10",
    subject: "wt2",
    unit: 4,
    lang: "javascript",
    title: "Dark Mode Toggle with localStorage",
    prompt: "Write toggleTheme() toggling data-theme between 'light' and 'dark' and saving in localStorage.",
    starter: "function toggleTheme()\n{\n    // Toggle data-theme attribute and save\n}",
    checks: [
      { pattern: "setAttribute\\s*\\(\\s*['\"]data-theme['\"]", hint: "Use document.documentElement.setAttribute('data-theme', next)" },
      { pattern: "localStorage\\.setItem", hint: "Persist theme in localStorage" }
    ],
    solution: `const html = document.documentElement;
const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
html.setAttribute("data-theme", next);
localStorage.setItem("theme", next);`
  },

  // ================= DATA STRUCTURES (10 logic challenges) =================
  {
    id: "dl1",
    subject: "ds",
    unit: 1,
    lang: "c",
    title: "Undo-Redo Two-Stack Operations",
    prompt: "Write ONLY type(int x), undo(), and redo() using u[MAX], r[MAX], tu, tr.",
    starter: "int u[MAX], r[MAX], tu = -1, tr = -1;\n// Write type(x), undo(), redo()",
    checks: [
      { pattern: "u\\[\\+\\+tu\\]\\s*=\\s*x", hint: "Push x onto undo stack u[++tu] = x" },
      { pattern: "tr\\s*=\\s*-1", hint: "Reset redo stack tr = -1 inside type(x)" },
      { pattern: "r\\[\\+\\+tr\\]\\s*=\\s*u\\[tu--\\]|u\\[tu--\\]", hint: "Pop from u and push to r inside undo()" }
    ],
    solution: `void type(int x)
{
    u[++tu] = x;
    tr = -1;
}

void undo()
{
    if (tu == -1) return;
    r[++tr] = u[tu--];
}

void redo()
{
    if (tr == -1) return;
    u[++tu] = r[tr--];
}`
  },
  {
    id: "dl2",
    subject: "ds",
    unit: 1,
    lang: "c",
    title: "Infix to Postfix — Operator Loop",
    prompt: "Write ONLY the operator handling branch when character c is +, -, *, /, or ^.",
    starter: "// Pop higher/equal precedence operators, then push c",
    checks: [
      { pattern: "while\\s*\\(\\s*top\\s*!=\\s*-1\\s*&&\\s*pre\\s*\\(\\s*st\\[top\\]\\s*\\)\\s*>=\\s*pre\\s*\\(\\s*c\\s*\\)", hint: "Loop while top != -1 && pre(st[top]) >= pre(c)" },
      { pattern: "pop\\s*\\(\\s*\\)", hint: "Print/pop st[top]" },
      { pattern: "push\\s*\\(\\s*c\\s*\\)|st\\[\\+\\+top\\]\\s*=\\s*c", hint: "Push c onto stack after popping" }
    ],
    solution: `while (top != -1 && pre(st[top]) >= pre(c))
{
    printf("%c", pop());
}
push(c);`
  },
  {
    id: "dl3",
    subject: "ds",
    unit: 1,
    lang: "c",
    title: "Postfix Expression Evaluation Loop",
    prompt: "Write the loop evaluating postfix exp[]: push digits, pop b then a on operators, compute a op b.",
    starter: "float stack[20], a, b;\nint top = -1;\n// Loop over exp[i]",
    checks: [
      { pattern: "isdigit\\s*\\(", hint: "Use isdigit(exp[i]) and push (exp[i] - '0')" },
      { pattern: "b\\s*=\\s*stack\\[top--\\]", hint: "Pop b first, then a" },
      { pattern: "a\\s*-\\s*b", hint: "Compute a - b (left minus right)" }
    ],
    solution: `for (int i = 0; exp[i] != '\\0'; i++)
{
    if (isdigit(exp[i]))
    {
        stack[++top] = exp[i] - '0';
    }
    else
    {
        b = stack[top--];
        a = stack[top--];
        switch (exp[i])
        {
            case '+': stack[++top] = a + b; break;
            case '-': stack[++top] = a - b; break;
            case '*': stack[++top] = a * b; break;
            case '/': stack[++top] = a / b; break;
        }
    }
}`
  },
  {
    id: "dl4",
    subject: "ds",
    unit: 1,
    lang: "c",
    title: "Circular Queue Enqueue & Dequeue",
    prompt: "Write ONLY enqueue(int x) and dequeue() using cq[MAX], front, rear.",
    starter: "int cq[MAX], front = -1, rear = -1;\n// Write enqueue(x) and dequeue()",
    checks: [
      { pattern: "\\(\\s*rear\\s*\\+\\s*1\\s*\\)\\s*%\\s*MAX\\s*==\\s*front", hint: "Check full with (rear + 1) % MAX == front" },
      { pattern: "rear\\s*=\\s*\\(\\s*rear\\s*\\+\\s*1\\s*\\)\\s*%\\s*MAX", hint: "Advance rear = (rear + 1) % MAX" },
      { pattern: "front\\s*=\\s*\\(\\s*front\\s*\\+\\s*1\\s*\\)\\s*%\\s*MAX", hint: "Advance front = (front + 1) % MAX on dequeue" }
    ],
    solution: `void enqueue(int x)
{
    if ((rear + 1) % MAX == front) return;
    if (front == -1) front = 0;
    rear = (rear + 1) % MAX;
    cq[rear] = x;
}

void dequeue()
{
    if (front == -1) return;
    if (front == rear) front = rear = -1;
    else front = (front + 1) % MAX;
}`
  },
  {
    id: "dl5",
    subject: "ds",
    unit: 2,
    lang: "c",
    title: "Reverse a Singly Linked List",
    prompt: "Write ONLY reverseList() using prev, cur, nxt pointers on head.",
    starter: "void reverseList()\n{\n    struct Node *prev = NULL, *cur = head, *nxt = NULL;\n    // Reverse pointers\n}",
    checks: [
      { pattern: "nxt\\s*=\\s*cur->next", hint: "Save nxt = cur->next" },
      { pattern: "cur->next\\s*=\\s*prev", hint: "Flip cur->next = prev" },
      { pattern: "head\\s*=\\s*prev", hint: "Update head = prev at the end" }
    ],
    solution: `while (cur != NULL)
{
    nxt = cur->next;
    cur->next = prev;
    prev = cur;
    cur = nxt;
}
head = prev;`
  },
  {
    id: "dl6",
    subject: "ds",
    unit: 2,
    lang: "c",
    title: "Doubly Linked List — Music Playlist Add & Next",
    prompt: "Write addSong(int id) appending to tail and nextSong() moving current forward.",
    starter: "struct Node *head = NULL, *tail = NULL, *current = NULL;\n// Write addSong(id) and nextSong()",
    checks: [
      { pattern: "tail->next\\s*=\\s*newNode", hint: "Link tail->next = newNode" },
      { pattern: "newNode->prev\\s*=\\s*tail", hint: "Link newNode->prev = tail" },
      { pattern: "current\\s*=\\s*current->next", hint: "Move current = current->next in nextSong()" }
    ],
    solution: `void addSong(int id)
{
    struct Node *n = (struct Node *)malloc(sizeof(struct Node));
    n->id = id; n->prev = n->next = NULL;
    if (head == NULL) head = tail = current = n;
    else { tail->next = n; n->prev = tail; tail = n; }
}

void nextSong()
{
    if (current != NULL && current->next != NULL)
        current = current->next;
}`
  },
  {
    id: "dl7",
    subject: "ds",
    unit: 3,
    lang: "c",
    title: "BST Insert & Inorder Traversal",
    prompt: "Write ONLY insert(root, id) and inorder(root) for a Binary Search Tree.",
    starter: "struct Node { int id; struct Node *left, *right; };\n// Write insert() and inorder()",
    checks: [
      { pattern: "id\\s*<\\s*root->id", hint: "Go left if id < root->id" },
      { pattern: "id\\s*>\\s*root->id", hint: "Go right if id > root->id" },
      { pattern: "inorder\\s*\\(\\s*root->left", hint: "Inorder: left -> print -> right" }
    ],
    solution: `struct Node* insert(struct Node *root, int id)
{
    if (root == NULL)
    {
        struct Node *n = (struct Node *)malloc(sizeof(struct Node));
        n->id = id; n->left = n->right = NULL;
        return n;
    }
    if (id < root->id) root->left = insert(root->left, id);
    else if (id > root->id) root->right = insert(root->right, id);
    return root;
}

void inorder(struct Node *root)
{
    if (root == NULL) return;
    inorder(root->left);
    printf("%d ", root->id);
    inorder(root->right);
}`
  },
  {
    id: "dl8",
    subject: "ds",
    unit: 3,
    lang: "c",
    title: "Graph BFS Traversal (Queue)",
    prompt: "Write ONLY the BFS while-loop starting from vertex start on adjacency matrix g[10][10].",
    starter: "int vis[10] = {0}, q[10], f = 0, r = 0;\nq[r++] = start; vis[start] = 1;\n// Write BFS while loop",
    checks: [
      { pattern: "q\\[f\\+\\+\\]", hint: "Dequeue u = q[f++]" },
      { pattern: "g\\[u\\]\\[i\\]\\s*==\\s*1\\s*&&\\s*!vis\\[i\\]", hint: "Check g[u][i] == 1 && !vis[i]" },
      { pattern: "q\\[r\\+\\+\\]\\s*=\\s*i", hint: "Mark vis[i] = 1 and enqueue q[r++] = i" }
    ],
    solution: `while (f < r)
{
    int u = q[f++];
    printf("%d ", u);
    for (int i = 0; i < n; i++)
    {
        if (g[u][i] == 1 && !vis[i])
        {
            vis[i] = 1;
            q[r++] = i;
        }
    }
}`
  },
  {
    id: "dl9",
    subject: "ds",
    unit: 3,
    lang: "c",
    title: "Social Network 2-Hop Friend Suggestion",
    prompt: "Write ONLY the nested loop to mark 2-hop friends of userId into suggested[j] = 1.",
    starter: "int suggested[MAX] = {0};\n// Find friends of friends of userId",
    checks: [
      { pattern: "adj\\[userId\\]\\[i\\]\\s*==\\s*1", hint: "Check direct friend i: adj[userId][i] == 1" },
      { pattern: "adj\\[i\\]\\[j\\]\\s*==\\s*1", hint: "Check friend-of-friend j: adj[i][j] == 1" },
      { pattern: "j\\s*!=\\s*userId.*adj\\[userId\\]\\[j\\]\\s*==\\s*0", hint: "Exclude userId and existing direct friends" }
    ],
    solution: `for (int i = 1; i <= n; i++)
{
    if (adj[userId][i] == 1)
    {
        for (int j = 1; j <= n; j++)
        {
            if (adj[i][j] == 1 && j != userId && adj[userId][j] == 0)
            {
                suggested[j] = 1;
            }
        }
    }
}`
  },
  {
    id: "dl10",
    subject: "ds",
    unit: 4,
    lang: "c",
    title: "Hash Table Linear Probing Insert",
    prompt: "Write ONLY insert(table, key) using pos = (idx + i) % SIZE and OCCUPIED state.",
    starter: "void insert(Node table[], int key)\n{\n    int idx = key % SIZE;\n    // Probe and insert\n}",
    checks: [
      { pattern: "\\(\\s*idx\\s*\\+\\s*i\\s*\\)\\s*%\\s*SIZE", hint: "Compute pos = (idx + i) % SIZE" },
      { pattern: "!=\\s*OCCUPIED", hint: "Insert when table[pos].status != OCCUPIED" },
      { pattern: "status\\s*=\\s*OCCUPIED", hint: "Set table[pos].value = key and status = OCCUPIED" }
    ],
    solution: `for (int i = 0; i < SIZE; i++)
{
    int pos = (idx + i) % SIZE;
    if (table[pos].status != OCCUPIED)
    {
        table[pos].value = key;
        table[pos].status = OCCUPIED;
        return;
    }
}`
  }
];
