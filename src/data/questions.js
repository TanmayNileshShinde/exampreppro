export const SUBJECTS = [
  {
    id: "java",
    name: "Java OOPM",
    code: "CMLOR2VS202",
    units: ["Unit 1: Basics & Strings", "Unit 2: OOP & Packages", "Unit 3: Collections & Threads", "Unit 4: Swing & JDBC"],
  },
  {
    id: "os",
    name: "Operating System",
    code: "CMC0R2PC202",
    units: ["Unit 1: Linux & Fork/ls", "Unit 2: Scheduling & Deadlock", "Unit 3: Memory & Paging", "Unit 4: Disk Scheduling"],
  },
  {
    id: "wt2",
    name: "Web Technology II",
    code: "CMLOR2VS201",
    units: ["Unit 1: JS, DOM & Storage", "Unit 2: REST API & AJAX", "Unit 3: Bootstrap & React", "Unit 4: Chart.js & Deploy"],
  },
  {
    id: "ds",
    name: "Data Structures",
    code: "CMCOR1PC203",
    units: ["Unit 1: Stacks & Queues", "Unit 2: Linked Lists", "Unit 3: Trees & Graphs", "Unit 4: Search & Hashing"],
  },
];

export const QUESTIONS = [
  // ================= JAVA OOPM (26 questions) =================
  {
    id: "j1",
    subject: "java",
    unit: 1,
    q: "Which Java class is mutable and allows append(), insert(), and reverse() without creating new objects?",
    options: ["String", "StringBuffer", "Scanner", "System"],
    ans: 1,
    exp: "StringBuffer is mutable, whereas String objects are immutable in Java."
  },
  {
    id: "j2",
    subject: "java",
    unit: 1,
    q: "In Java, how are object references passed to a method?",
    options: [
      "Strictly pass-by-reference of variable",
      "The reference value is passed by value, allowing mutation of object fields",
      "Objects are always deep-copied",
      "Java does not allow passing objects"
    ],
    ans: 1,
    exp: "Java passes the object reference by value, so modifying obj.val inside the method updates the original object."
  },
  {
    id: "j3",
    subject: "java",
    unit: 1,
    q: "What is the output of: String s = \"Hello\"; s.concat(\" Java\"); System.out.println(s);",
    options: ["Hello Java", "Hello", "Java", "Compile Error"],
    ans: 1,
    exp: "String is immutable; s.concat(\" Java\") returns a new String unless assigned back to s."
  },
  {
    id: "j4",
    subject: "java",
    unit: 1,
    q: "Which Scanner method reads an entire line including spaces in Java?",
    options: ["next()", "nextInt()", "nextLine()", "readLine()"],
    ans: 2,
    exp: "next() stops at whitespace, whereas nextLine() reads the full line."
  },
  {
    id: "j5",
    subject: "java",
    unit: 1,
    q: "For matrix multiplication A[r1][c1] * B[r2][c2] to be valid, which condition must hold?",
    options: ["r1 == r2", "c1 == r2", "c1 == c2", "r1 == c2"],
    ans: 1,
    exp: "Columns of the first matrix (c1) must equal rows of the second matrix (r2)."
  },
  {
    id: "j6",
    subject: "java",
    unit: 1,
    q: "Which loop executes its body at least once even if the condition is initially false?",
    options: ["for", "while", "do-while", "for-each"],
    ans: 2,
    exp: "do-while is an exit-controlled loop, checking the condition after executing the body."
  },
  {
    id: "j7",
    subject: "java",
    unit: 2,
    q: "What type of polymorphism is demonstrated by Constructor Overloading and Method Overloading?",
    options: ["Runtime polymorphism", "Compile-time polymorphism", "Dynamic binding", "Multiple inheritance"],
    ans: 1,
    exp: "Overloading is resolved by the compiler based on parameter count/types (compile-time polymorphism)."
  },
  {
    id: "j8",
    subject: "java",
    unit: 2,
    q: "Which keyword is used inside a subclass constructor to invoke the parent class constructor?",
    options: ["this()", "parent()", "super()", "base()"],
    ans: 2,
    exp: "super(...) must be the first statement in a subclass constructor to call the parent constructor."
  },
  {
    id: "j9",
    subject: "java",
    unit: 2,
    q: "What happens if a variable is declared with the 'final' keyword in Java?",
    options: [
      "It becomes shared across all objects",
      "Its value cannot be reassigned once initialized",
      "It can only be accessed inside static methods",
      "It is garbage collected immediately"
    ],
    ans: 1,
    exp: "final variables are constants; final methods cannot be overridden; final classes cannot be inherited."
  },
  {
    id: "j10",
    subject: "java",
    unit: 2,
    q: "How does Java achieve multiple inheritance of type (e.g., Academic + Sports)?",
    options: [
      "class Result extends Academic, Sports",
      "class Result implements Academic, Sports",
      "Using multiple abstract classes",
      "Using friend classes"
    ],
    ans: 1,
    exp: "Java classes cannot extend multiple classes, but can implement multiple interfaces."
  },
  {
    id: "j11",
    subject: "java",
    unit: 2,
    q: "Which statement is TRUE about an abstract class in Java?",
    options: [
      "It can be instantiated directly with new",
      "It cannot contain concrete (non-abstract) methods",
      "It can have both abstract and concrete methods, and cannot be instantiated directly",
      "All its variables must be final"
    ],
    ans: 2,
    exp: "Abstract classes can mix abstract and concrete methods, and subclasses must implement the abstract methods."
  },
  {
    id: "j12",
    subject: "java",
    unit: 2,
    q: "Which command compiles a Java file inside a package (e.g., package org.MyPack;) into the current directory?",
    options: ["javac Demo.java", "javac -d . Demo.java", "java -p Demo.java", "jar -c Demo.java"],
    ans: 1,
    exp: "javac -d . creates the package folder hierarchy (org/MyPack/) automatically."
  },
  {
    id: "j13",
    subject: "java",
    unit: 2,
    q: "What does a 'static' data member mean in a Java class?",
    options: [
      "Each object gets its own copy",
      "A single copy is shared among all instances of the class",
      "It cannot be modified",
      "It is only visible in the same method"
    ],
    ans: 1,
    exp: "Static members belong to the class rather than any individual object."
  },
  {
    id: "j14",
    subject: "java",
    unit: 3,
    q: "Which Collection interface/class stores only unique elements with no duplicates?",
    options: ["ArrayList", "Vector", "HashSet", "LinkedList"],
    ans: 2,
    exp: "HashSet implements Set and rejects duplicate values."
  },
  {
    id: "j15",
    subject: "java",
    unit: 3,
    q: "In Java's Collection Framework, how does HashMap store data?",
    options: ["As LIFO stack frames", "As key-value pairs", "As FIFO queue nodes only", "Sorted binary tree only"],
    ans: 1,
    exp: "HashMap stores unique keys mapped to values via put(key, value) and get(key)."
  },
  {
    id: "j16",
    subject: "java",
    unit: 3,
    q: "Which Collection class is synchronized (thread-safe) and grows dynamically like ArrayList?",
    options: ["HashMap", "Vector", "HashSet", "PriorityQueue"],
    ans: 1,
    exp: "Vector is a legacy synchronized dynamic array list in java.util."
  },
  {
    id: "j17",
    subject: "java",
    unit: 3,
    q: "What is the purpose of the 'finally' block in Java exception handling?",
    options: [
      "Runs only when an exception occurs",
      "Runs only when no exception occurs",
      "Always executes regardless of whether an exception is thrown or caught",
      "Replaces the catch block"
    ],
    ans: 2,
    exp: "finally always runs for cleanup (like closing Scanners/connections)."
  },
  {
    id: "j18",
    subject: "java",
    unit: 3,
    q: "To create a user-defined checked exception like InvalidCountryException, which class should it extend?",
    options: ["ThrowableOnly", "Exception", "Error", "RuntimeOnly"],
    ans: 1,
    exp: "Custom checked exceptions extend java.lang.Exception and pass the message via super(msg)."
  },
  {
    id: "j19",
    subject: "java",
    unit: 3,
    q: "What is the difference between 'throw' and 'throws' in Java?",
    options: [
      "throw declares exceptions in method signature; throws throws an object",
      "throw explicitly throws an exception instance; throws declares exceptions a method may pass up",
      "Both are identical",
      "throws is used only in finally"
    ],
    ans: 1,
    exp: "throw new MyException(); throws an instance; void fn() throws MyException declares it."
  },
  {
    id: "j20",
    subject: "java",
    unit: 3,
    q: "Which method must be called on a Thread object to actually start a new concurrent thread of execution?",
    options: ["t.run()", "t.start()", "t.execute()", "t.init()"],
    ans: 1,
    exp: "Calling t.run() directly runs on the main thread; t.start() spawns a new thread and invokes run()."
  },
  {
    id: "j21",
    subject: "java",
    unit: 3,
    q: "What does the 'synchronized' keyword on a Java method guarantee?",
    options: [
      "Faster CPU clock speed",
      "Only one thread can execute that method on the object at a time (mutual exclusion)",
      "Threads run in reverse order",
      "Automatic exception suppression"
    ],
    ans: 1,
    exp: "synchronized acquires the object's intrinsic lock to prevent race conditions."
  },
  {
    id: "j22",
    subject: "java",
    unit: 4,
    q: "Which Swing listener interface handles button clicks via actionPerformed(ActionEvent e)?",
    options: ["MouseListener", "KeyListener", "ActionListener", "WindowListener"],
    ans: 2,
    exp: "JButton registers an ActionListener using addActionListener(this)."
  },
  {
    id: "j23",
    subject: "java",
    unit: 4,
    q: "Which Swing method sets the window size and makes a JFrame visible?",
    options: [
      "frame.open()",
      "frame.setSize(w, h) and frame.setVisible(true)",
      "frame.render(true)",
      "frame.display()"
    ],
    ans: 1,
    exp: "JFrame requires setSize(w, h) and setVisible(true) to appear on screen."
  },
  {
    id: "j24",
    subject: "java",
    unit: 4,
    q: "In JDBC, which object is best for parameterized SQL queries (INSERT/UPDATE/DELETE) to prevent SQL injection?",
    options: ["Statement", "PreparedStatement", "ResultSet", "DriverManager"],
    ans: 1,
    exp: "PreparedStatement uses ? placeholders (e.g., ps.setInt(1, 67)) and prevents SQL injection."
  },
  {
    id: "j25",
    subject: "java",
    unit: 4,
    q: "Which JDBC method executes a SELECT query and returns a ResultSet?",
    options: ["executeUpdate()", "executeQuery()", "executeBatch()", "getConnection()"],
    ans: 1,
    exp: "executeQuery() is used for SELECT (returns ResultSet); executeUpdate() is for INSERT/UPDATE/DELETE."
  },

  // ================= OPERATING SYSTEM (26 questions) =================
  {
    id: "o1",
    subject: "os",
    unit: 1,
    q: "What does the Linux command 'chmod 541 file1.txt' set for Owner, Group, and Others?",
    options: [
      "Owner: rwx, Group: r--, Others: --x",
      "Owner: r-x (5), Group: r-- (4), Others: --x (1)",
      "Owner: rw-, Group: r-x, Others: r--",
      "Owner: --x, Group: r--, Others: r-x"
    ],
    ans: 1,
    exp: "r=4, w=2, x=1: 5 = 4+1 (r-x), 4 = r--, 1 = --x."
  },
  {
    id: "o2",
    subject: "os",
    unit: 1,
    q: "Which command displays the top 10 CPU-consuming processes in descending order?",
    options: [
      "ps aux --sort=-%cpu | head -11",
      "ls -S | head -10",
      "ps -a | tail -10",
      "top -n 1 | sort"
    ],
    ans: 0,
    exp: "--sort=-%cpu sorts descending by CPU, and head -11 shows the header + top 10 processes."
  },
  {
    id: "o3",
    subject: "os",
    unit: 1,
    q: "What does 'comm -12 file1.txt file2.txt' display?",
    options: [
      "Lines unique to file1",
      "Lines unique to file2",
      "Lines common to both sorted files",
      "Total word count of both files"
    ],
    ans: 2,
    exp: "comm -12 suppresses column 1 (only file1) and column 2 (only file2), leaving column 3 (common lines)."
  },
  {
    id: "o4",
    subject: "os",
    unit: 1,
    q: "In C on Linux, what does fork() return to the newly created child process?",
    options: ["-1", "0", "The child's PID (> 0)", "1"],
    ans: 1,
    exp: "fork() returns 0 to the child, the child's PID (> 0) to the parent, and -1 on failure."
  },
  {
    id: "o5",
    subject: "os",
    unit: 1,
    q: "Which C header and functions are used to implement the Linux 'ls' command?",
    options: [
      "<stdio.h> with fopen/fread",
      "<dirent.h> with opendir(), readdir(), closedir()",
      "<pthread.h> with pthread_create()",
      "<semaphore.h> with sem_wait()"
    ],
    ans: 1,
    exp: "opendir() opens a directory stream, readdir() reads struct dirent entries, and closedir() closes it."
  },
  {
    id: "o6",
    subject: "os",
    unit: 1,
    q: "In Bash scripting, which symbol checks if variable $a is greater than $b inside [ ... ]?",
    options: [">", "-gt", ">=", "-ge"],
    ans: 1,
    exp: "In Bash integer test brackets [ $a -gt $b ], -gt means greater than."
  },
  {
    id: "o7",
    subject: "os",
    unit: 2,
    q: "Which formulas correctly compute Turnaround Time (TAT) and Waiting Time (WT) in CPU Scheduling?",
    options: [
      "TAT = CT + AT, WT = TAT + BT",
      "TAT = CT - AT, WT = TAT - BT",
      "TAT = BT - AT, WT = CT - BT",
      "TAT = AT - CT, WT = BT - TAT"
    ],
    ans: 1,
    exp: "Turnaround Time = Completion Time - Arrival Time; Waiting Time = Turnaround Time - Burst Time."
  },
  {
    id: "o8",
    subject: "os",
    unit: 2,
    q: "Which CPU scheduling algorithm is preemptive and uses a fixed Time Quantum?",
    options: ["FCFS", "SJF Non-Preemptive", "Round Robin (RR)", "Priority Non-Preemptive"],
    ans: 2,
    exp: "Round Robin cycles through ready processes giving each at most one time quantum."
  },
  {
    id: "o9",
    subject: "os",
    unit: 2,
    q: "What is the preemptive version of Shortest Job First (SJF) called?",
    options: ["FCFS", "SRTF (Shortest Remaining Time First)", "Multilevel Queue", "C-SCAN"],
    ans: 1,
    exp: "SRTF preempts the current process whenever a newly arrived process has a smaller remaining burst time."
  },
  {
    id: "o10",
    subject: "os",
    unit: 2,
    q: "In the Producer-Consumer problem with a buffer of size 5, what are the initial semaphore values?",
    options: [
      "mutex = 0, empty = 0, full = 5",
      "mutex = 1, empty = 5, full = 0",
      "mutex = 1, empty = 0, full = 5",
      "mutex = 5, empty = 1, full = 0"
    ],
    ans: 1,
    exp: "Initially mutex=1 (unlocked), empty=5 (all slots free), and full=0 (no items yet)."
  },
  {
    id: "o11",
    subject: "os",
    unit: 2,
    q: "In POSIX threads (pthreads), which two operations decrement and increment a semaphore sem_t?",
    options: [
      "sem_lock() and sem_unlock()",
      "sem_wait() and sem_post()",
      "sem_down() and sem_up()",
      "wait() and notify()"
    ],
    ans: 1,
    exp: "sem_wait(&s) decrements/blocks if 0; sem_post(&s) increments and wakes a waiting thread."
  },
  {
    id: "o12",
    subject: "os",
    unit: 2,
    q: "In Dining Philosophers, how can circular-wait deadlock among 5 philosophers be prevented?",
    options: [
      "Make all philosophers pick left chopstick first",
      "Make even philosophers pick left-then-right and odd philosophers pick right-then-left",
      "Remove the table",
      "Use only 1 chopstick"
    ],
    ans: 1,
    exp: "Breaking symmetry (asymmetric chopstick order) eliminates circular wait."
  },
  {
    id: "o13",
    subject: "os",
    unit: 2,
    q: "In Banker's Algorithm, how is the Need matrix calculated?",
    options: ["Need = Max + Allocation", "Need = Allocation - Max", "Need = Max - Allocation", "Need = Available - Max"],
    ans: 2,
    exp: "Need[i][j] = Max[i][j] - Allocation[i][j]."
  },
  {
    id: "o14",
    subject: "os",
    unit: 2,
    q: "In Banker's Algorithm, a process Pi can run safely when:",
    options: [
      "Need[i] <= Work (Available)",
      "Max[i] <= Allocation[i]",
      "Allocation[i] > Work",
      "Need[i] > Work"
    ],
    ans: 0,
    exp: "Pi can finish if its remaining Need is less than or equal to currently Available/Work resources."
  },
  {
    id: "o15",
    subject: "os",
    unit: 3,
    q: "Which dynamic partitioning algorithm allocates the SMALLEST free block that is big enough?",
    options: ["First Fit", "Best Fit", "Worst Fit", "Next Fit"],
    ans: 1,
    exp: "Best Fit searches all free blocks and picks the smallest block >= process size to minimize leftover waste."
  },
  {
    id: "o16",
    subject: "os",
    unit: 3,
    q: "Which dynamic partitioning algorithm allocates the LARGEST free block available?",
    options: ["First Fit", "Best Fit", "Worst Fit", "Buddy System"],
    ans: 2,
    exp: "Worst Fit chooses the largest block >= process size, leaving a larger remaining hole."
  },
  {
    id: "o17",
    subject: "os",
    unit: 3,
    q: "Which page replacement policy replaces the page that will NOT be used for the longest time in the future?",
    options: ["FIFO", "LRU", "Optimal", "Random"],
    ans: 2,
    exp: "Optimal page replacement achieves the minimum possible page faults by looking ahead in the reference string."
  },
  {
    id: "o18",
    subject: "os",
    unit: 3,
    q: "Which page replacement algorithm suffers from Belady's Anomaly (more frames can cause MORE faults)?",
    options: ["LRU", "Optimal", "FIFO", "LFU"],
    ans: 2,
    exp: "FIFO is not a stack algorithm and can exhibit Belady's Anomaly."
  },
  {
    id: "o19",
    subject: "os",
    unit: 3,
    q: "What does LRU (Least Recently Used) page replacement evict on a page fault?",
    options: [
      "The page loaded first",
      "The page not referenced for the longest time in the past",
      "The page used most frequently",
      "The highest page number"
    ],
    ans: 1,
    exp: "LRU tracks recent access timestamps and evicts the frame with the oldest last-used index."
  },
  {
    id: "o20",
    subject: "os",
    unit: 4,
    q: "In Disk Scheduling, what is the main difference between SCAN and C-SCAN?",
    options: [
      "SCAN services requests in both directions; C-SCAN services in one direction only and jumps back to the start",
      "C-SCAN never reaches the disk end",
      "SCAN is identical to FCFS",
      "C-SCAN does not move the head"
    ],
    ans: 0,
    exp: "SCAN reverses at the boundary and services on the return sweep; C-SCAN jumps from (size-1) to 0 without servicing on the return."
  },
  {
    id: "o21",
    subject: "os",
    unit: 4,
    q: "How do LOOK and C-LOOK differ from SCAN and C-SCAN?",
    options: [
      "LOOK/C-LOOK stop at the last request in that direction instead of going all the way to 0 or (size-1)",
      "LOOK is slower than FCFS",
      "C-LOOK only works on SSDs",
      "They are identical"
    ],
    ans: 0,
    exp: "LOOK and C-LOOK reverse/wrap at the furthest pending request rather than the physical disk boundary."
  },
  {
    id: "o22",
    subject: "os",
    unit: 4,
    q: "Which disk scheduling algorithm always picks the pending request closest to the current head position?",
    options: ["FCFS", "SSTF (Shortest Seek Time First)", "SCAN", "C-SCAN"],
    ans: 1,
    exp: "SSTF greedily selects min |req[i] - currentHead| at every step."
  },
  {
    id: "o23",
    subject: "os",
    unit: 4,
    q: "In our OS Exp 8, what does direction dir = 1 vs dir = 0 mean in SCAN / C-SCAN?",
    options: [
      "1 = Left, 0 = Right",
      "0 = Left (towards 0), 1 = Right (towards size-1)",
      "0 = Stop, 1 = Pause",
      "1 = Random"
    ],
    ans: 1,
    exp: "dir = 0 moves towards track 0; dir = 1 moves towards track (size - 1)."
  },
  {
    id: "o24",
    subject: "os",
    unit: 3,
    q: "What is External Fragmentation?",
    options: [
      "Unused space inside an allocated fixed partition",
      "Total free memory is enough for a process, but it is split into non-contiguous small holes",
      "A corrupted page table",
      "CPU idle time"
    ],
    ans: 1,
    exp: "External fragmentation happens in dynamic partitioning when free memory is scattered in small non-contiguous chunks."
  },
  {
    id: "o25",
    subject: "os",
    unit: 2,
    q: "Which 4 conditions are ALL necessary for a Deadlock to occur?",
    options: [
      "Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait",
      "FCFS, SJF, RR, Priority",
      "Paging, Segmentation, Swapping, Compaction",
      "Fork, Wait, Exec, Exit"
    ],
    ans: 0,
    exp: "All 4 Coffman conditions must hold simultaneously for deadlock."
  },

  // ================= WEB TECHNOLOGY II (25 questions) =================
  {
    id: "w1",
    subject: "wt2",
    unit: 1,
    q: "What is the main difference between localStorage and sessionStorage in JavaScript?",
    options: [
      "localStorage persists even after the browser tab/window closes; sessionStorage clears when the tab closes",
      "sessionStorage stores data forever",
      "localStorage only stores numbers",
      "There is no difference"
    ],
    ans: 0,
    exp: "localStorage has no expiration; sessionStorage is scoped to the browser tab session."
  },
  {
    id: "w2",
    subject: "wt2",
    unit: 1,
    q: "Which DOM method selects ALL elements matching a CSS class like '.item'?",
    options: [
      "document.getElementById('item')",
      "document.querySelector('.item')",
      "document.querySelectorAll('.item')",
      "document.getClass('item')"
    ],
    ans: 2,
    exp: "querySelectorAll('.item') returns a NodeList of all matching elements."
  },
  {
    id: "w3",
    subject: "wt2",
    unit: 1,
    q: "In Exp 1, how can two numbers a and b be swapped WITHOUT using a third variable?",
    options: [
      "a = b; b = a;",
      "a = a + b; b = a - b; a = a - b;",
      "a = a * 0; b = a;",
      "swap(a, b);"
    ],
    ans: 1,
    exp: "Arithmetic swap: a = a + b; b = a - b; a = a - b;"
  },
  {
    id: "w4",
    subject: "wt2",
    unit: 1,
    q: "In Exp 2 (Live Clock & Calendar), what does new Date().getDay() return?",
    options: [
      "Day of the month (1-31)",
      "Day of the week (0 = Sunday to 6 = Saturday)",
      "Current year",
      "Current hour"
    ],
    ans: 1,
    exp: "getDay() returns 0-6 (Sunday=0), whereas getDate() returns 1-31."
  },
  {
    id: "w5",
    subject: "wt2",
    unit: 1,
    q: "Which JavaScript method repeatedly executes displayClock() every 1000 milliseconds?",
    options: ["setTimeout(displayClock, 1000)", "setInterval(displayClock, 1000)", "repeat(displayClock, 1)", "loop(1000)"],
    ans: 1,
    exp: "setInterval(fn, 1000) triggers fn every 1 second."
  },
  {
    id: "w6",
    subject: "wt2",
    unit: 1,
    q: "Which ES6 feature extracts properties from an object like const { name, roll } = student;?",
    options: ["Hoisting", "Destructuring", "Recursion", "Closure"],
    ans: 1,
    exp: "Object destructuring unpacks properties directly into variables."
  },
  {
    id: "w7",
    subject: "wt2",
    unit: 2,
    q: "In JavaScript fetch(), what does response.json() return?",
    options: [
      "A synchronous plain string",
      "A Promise that resolves to the parsed JSON object",
      "An XML document",
      "A boolean"
    ],
    ans: 1,
    exp: "response.json() is asynchronous and returns a Promise."
  },
  {
    id: "w8",
    subject: "wt2",
    unit: 2,
    q: "In Exp 4 (AJAX), which object and status code verify a successful asynchronous HTTP GET?",
    options: [
      "XMLHttpRequest with xhr.status == 200",
      "WebSocket with status == 100",
      "LocalStorage with status == 404",
      "Cookie with status == 500"
    ],
    ans: 0,
    exp: "XMLHttpRequest checks xhr.status == 200 inside xhr.onload before JSON.parse(xhr.responseText)."
  },
  {
    id: "w9",
    subject: "wt2",
    unit: 2,
    q: "In Exp 4 Review Q2, which JavaScript method sorts user cities alphabetically?",
    options: [
      "a.address.city - b.address.city",
      "a.address.city.localeCompare(b.address.city)",
      "a.address.city.reverse()",
      "Math.sort()"
    ],
    ans: 1,
    exp: "localeCompare() compares two strings in alphabetical/locale order inside .sort()."
  },
  {
    id: "w10",
    subject: "wt2",
    unit: 2,
    q: "What does CORS (Cross-Origin Resource Sharing) control?",
    options: [
      "CSS grid columns",
      "Whether a browser webpage on one origin is allowed to fetch resources from a different origin",
      "React Virtual DOM diffing",
      "Chart.js bar colors"
    ],
    ans: 1,
    exp: "CORS uses HTTP headers like Access-Control-Allow-Origin to permit cross-origin API requests."
  },
  {
    id: "w11",
    subject: "wt2",
    unit: 3,
    q: "What is the key difference between Bootstrap's .container and .container-fluid?",
    options: [
      ".container has a responsive fixed max-width (centered); .container-fluid is always 100% width",
      ".container is always 100% width",
      ".container-fluid only works on mobile",
      "They are identical"
    ],
    ans: 0,
    exp: ".container adjusts max-width at breakpoints; .container-fluid spans 100% at all breakpoints."
  },
  {
    id: "w12",
    subject: "wt2",
    unit: 3,
    q: "How many responsive breakpoints does Bootstrap 5 provide?",
    options: ["3 (sm, md, lg)", "4 (xs, sm, md, lg)", "6 (xs, sm, md, lg, xl, xxl)", "2 (mobile, desktop)"],
    ans: 2,
    exp: "Bootstrap 5 defines 6 breakpoints: xs (<576px), sm (>=576px), md (>=768px), lg (>=992px), xl (>=1200px), xxl (>=1400px)."
  },
  {
    id: "w13",
    subject: "wt2",
    unit: 3,
    q: "In Bootstrap 5, which classes make a navbar collapse into a hamburger toggle button on smaller screens?",
    options: [
      ".navbar-expand-* and .navbar-toggler",
      ".container-fluid and .card-body",
      ".flex-grow-1 and .min-vh-100",
      ".btn-primary and .row"
    ],
    ans: 0,
    exp: ".navbar-expand-lg paired with .navbar-toggler and data-bs-toggle='collapse' creates a responsive navbar."
  },
  {
    id: "w14",
    subject: "wt2",
    unit: 3,
    q: "In React.js, what is the Virtual DOM?",
    options: [
      "A database stored in localStorage",
      "A lightweight in-memory copy of the real DOM that React diffs to update only changed parts",
      "A Bootstrap CSS grid",
      "A backend Node.js server"
    ],
    ans: 1,
    exp: "React compares the previous and new Virtual DOM and patches only changed nodes in the real DOM."
  },
  {
    id: "w15",
    subject: "wt2",
    unit: 3,
    q: "Which React Hook manages local state inside a functional component?",
    options: ["useRouter", "useState", "useBootstrap", "useClass"],
    ans: 1,
    exp: "const [tasks, setTasks] = useState([]); stores state and triggers re-render on update."
  },
  {
    id: "w16",
    subject: "wt2",
    unit: 3,
    q: "When rendering a list with items.map(...) in React JSX, what prop should each list item have?",
    options: ["id", "key", "href", "src"],
    ans: 1,
    exp: "React uses the 'key' prop to efficiently track list item additions, updates, and removals."
  },
  {
    id: "w17",
    subject: "wt2",
    unit: 3,
    q: "Which React feature shares global state (like theme or auth) across components without prop drilling?",
    options: ["Context API (createContext / useContext)", "localStorage only", "CSS Grid", "XMLHttpRequest"],
    ans: 0,
    exp: "Context API provides Provider and useContext() to share state across the component tree."
  },
  {
    id: "w18",
    subject: "wt2",
    unit: 4,
    q: "In Chart.js, which HTML element is required to draw a chart?",
    options: ["<svg>", "<canvas>", "<table>", "<video>"],
    ans: 1,
    exp: "Chart.js renders charts onto an HTML5 <canvas> element."
  },
  {
    id: "w19",
    subject: "wt2",
    unit: 4,
    q: "After pushing new values into Chart.js data arrays, which method refreshes the chart on screen?",
    options: ["chart.refresh()", "chart.update()", "chart.redraw()", "chart.reload()"],
    ans: 1,
    exp: "Calling chart.update() re-renders the Chart.js canvas with the updated data/labels."
  },
  {
    id: "w20",
    subject: "wt2",
    unit: 4,
    q: "In Exp 10 (PokeAPI), why is encodeURIComponent(name) used in the fetch URL?",
    options: [
      "To encrypt the API key",
      "To safely encode special characters/spaces in the URL",
      "To compress JSON",
      "To draw the bar chart"
    ],
    ans: 1,
    exp: "encodeURIComponent() prevents malformed URLs when user input has spaces or special characters."
  },
  {
    id: "w21",
    subject: "wt2",
    unit: 4,
    q: "In GitHub Pages (Exp 11), which file must exist at the root of the repository/branch to serve the homepage?",
    options: ["home.html", "index.html", "app.js", "main.css"],
    ans: 1,
    exp: "GitHub Pages looks for index.html at the root (or /docs) of the configured branch."
  },
  {
    id: "w22",
    subject: "wt2",
    unit: 4,
    q: "Unlike Chart.js (<canvas>), which HTML element does D3.js commonly use to bind data and draw bars?",
    options: ["<svg>", "<audio>", "<iframe >", "<textarea>"],
    ans: 0,
    exp: "D3.js binds data arrays to <svg> elements like <rect>."
  },

  // ================= DATA STRUCTURES (26 questions) =================
  {
    id: "d1",
    subject: "ds",
    unit: 1,
    q: "In our Undo-Redo System (Exp 1), what happens to the Redo stack when a new action type(x) is performed?",
    options: [
      "Redo stack is sorted",
      "Redo stack is cleared (tr = -1)",
      "Redo stack is copied to Undo stack",
      "Nothing happens to Redo stack"
    ],
    ans: 1,
    exp: "Performing a new action invalidates the redo history, so tr = -1 resets the redo stack."
  },
  {
    id: "d2",
    subject: "ds",
    unit: 1,
    q: "In Balanced Parentheses checking using a Stack, what do you do when you see a closing bracket ')' or '}'?",
    options: [
      "Push it onto the stack",
      "Pop from the stack and verify it matches the corresponding opening bracket",
      "Ignore it",
      "Clear the stack"
    ],
    ans: 1,
    exp: "If the stack is empty or the popped opening bracket doesn't match, the expression is Not Balanced."
  },
  {
    id: "d3",
    subject: "ds",
    unit: 1,
    q: "What is the Postfix form of the infix expression: (2 + 3 * 4) + 5 / 6 ?",
    options: ["2 3 4 * + 5 6 / +", "2 3 + 4 * 5 6 / +", "2 3 4 + * 5 / 6 +", "+ + 2 * 3 4 / 5 6"],
    ans: 0,
    exp: "From Exp 2: 3*4 -> 34*, +2 -> 234*+, 5/6 -> 56/, final + -> 2 3 4 * + 5 6 / +."
  },
  {
    id: "d4",
    subject: "ds",
    unit: 1,
    q: "In Postfix Evaluation (Exp 3), what is the value of: 8 2 / 3 - 4 * ?",
    options: ["8.00", "4.00", "2.00", "16.00"],
    ans: 1,
    exp: "8 / 2 = 4; 4 - 3 = 1; 1 * 4 = 4.00."
  },
  {
    id: "d5",
    subject: "ds",
    unit: 1,
    q: "When evaluating a postfix operator like '-' on popped values b = stack[top--] and a = stack[top--], which order is correct?",
    options: ["b - a", "a - b", "a + b", "b / a"],
    ans: 1,
    exp: "The first popped element is the right operand (b), and the second popped is the left operand (a), so result = a - b."
  },
  {
    id: "d6",
    subject: "ds",
    unit: 1,
    q: "In a Circular Queue of capacity MAX using front and rear, what is the FULL condition?",
    options: [
      "rear == MAX - 1",
      "(rear + 1) % MAX == front",
      "front == rear",
      "front == -1"
    ],
    ans: 1,
    exp: "A circular queue is full when advancing rear modulo MAX catches up to front."
  },
  {
    id: "d7",
    subject: "ds",
    unit: 1,
    q: "In Exp 4 (Critical Area Circular Queue using front and size), how is rear index calculated?",
    options: ["(front + size) % MAX", "(front - size) % MAX", "size - 1", "front + 1"],
    ans: 0,
    exp: "rear = (front + size) % MAX finds the next free slot."
  },
  {
    id: "d8",
    subject: "ds",
    unit: 1,
    q: "How does a Priority Queue differ from a normal FIFO Queue?",
    options: [
      "It always removes the most recently inserted item",
      "Elements are dequeued based on highest/lowest priority rather than strict arrival order",
      "It cannot be implemented with arrays",
      "It has O(1) sorting"
    ],
    ans: 1,
    exp: "In a Priority Queue, elements are served according to priority."
  },
  {
    id: "d9",
    subject: "ds",
    unit: 2,
    q: "In C, which functions dynamically allocate and deallocate memory for Linked List nodes?",
    options: [
      "new and delete",
      "malloc() / calloc() and free()",
      "printf() and scanf()",
      "push() and pop()"
    ],
    ans: 1,
    exp: "malloc() allocates a node on the heap; free() releases it to prevent memory leaks."
  },
  {
    id: "d10",
    subject: "ds",
    unit: 2,
    q: "What is the time complexity to reverse a Singly Linked List iteratively with 3 pointers (prev, cur, nxt)?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    ans: 2,
    exp: "It visits each of the n nodes once in O(n) time and O(1) extra space."
  },
  {
    id: "d11",
    subject: "ds",
    unit: 2,
    q: "In Exp 6 (Music Playlist Navigation), why is a Doubly Linked List used instead of a Singly Linked List?",
    options: [
      "To support both nextSong() and prevSong() traversal in O(1) time",
      "Because C doesn't allow Singly Linked Lists",
      "To use less memory per node",
      "To sort songs automatically"
    ],
    ans: 0,
    exp: "Each node has both prev and next pointers, enabling bidirectional navigation."
  },
  {
    id: "d12",
    subject: "ds",
    unit: 2,
    q: "When implementing a Stack using a Singly Linked List, where should push() and pop() happen for O(1) time?",
    options: [
      "At the tail (end)",
      "At the head (top)",
      "In the middle",
      "At both ends"
    ],
    ans: 1,
    exp: "Inserting and deleting at head (top) takes O(1) without traversing the list."
  },
  {
    id: "d13",
    subject: "ds",
    unit: 2,
    q: "In a Queue implemented using a Singly Linked List, which two pointers are maintained for O(1) enqueue & dequeue?",
    options: ["left and right", "front and rear", "prev and next", "top and bottom"],
    ans: 1,
    exp: "enqueue inserts at rear; dequeue removes from front."
  },
  {
    id: "d14",
    subject: "ds",
    unit: 3,
    q: "Which traversal of a Binary Search Tree (BST) prints elements in ascending sorted order (Exp 8 Display-1)?",
    options: ["Preorder (Root, Left, Right)", "Inorder (Left, Root, Right)", "Postorder (Left, Right, Root)", "Level Order"],
    ans: 1,
    exp: "Inorder traversal of a BST visits Left -> Root -> Right, yielding ascending order."
  },
  {
    id: "d15",
    subject: "ds",
    unit: 3,
    q: "Which traversal prints each parent node before its children/sub-categories (Exp 8 Display-2)?",
    options: ["Inorder", "Preorder", "Postorder", "Reverse Inorder"],
    ans: 1,
    exp: "Preorder visits Root first, then Left subtree, then Right subtree."
  },
  {
    id: "d16",
    subject: "ds",
    unit: 3,
    q: "When deleting a BST node that has TWO children, what replaces its value?",
    options: [
      "NULL",
      "Its Inorder Successor (minimum in right subtree) or Inorder Predecessor",
      "The root of the whole tree",
      "Its left child's right sibling"
    ],
    ans: 1,
    exp: "Replacing with minNode(root->right) preserves the BST ordering property."
  },
  {
    id: "d17",
    subject: "ds",
    unit: 3,
    q: "Which data structure is used by Breadth-First Search (BFS) on a Graph?",
    options: ["Stack", "Queue", "Priority Queue only", "Hash Table"],
    ans: 1,
    exp: "BFS explores level by level using a FIFO Queue."
  },
  {
    id: "d18",
    subject: "ds",
    unit: 3,
    q: "In Exp 9 (Emergency Evacuation Route System), which traversal explores one path as far as possible before backtracking?",
    options: ["BFS", "DFS (Depth-First Search)", "Binary Search", "Topological Sort"],
    ans: 1,
    exp: "DFS uses recursion/stack to explore deeply before backtracking."
  },
  {
    id: "d19",
    subject: "ds",
    unit: 3,
    q: "In Exp 10 (Social Network Friend Suggestion), which users are suggested to userId?",
    options: [
      "Direct friends only",
      "Friends of friends (2 hops away) who are not already direct friends and not userId",
      "All users in the graph",
      "Users with 0 friends"
    ],
    ans: 1,
    exp: "2-hop neighbors where adj[userId][i] == 1, adj[i][j] == 1, j != userId, and adj[userId][j] == 0."
  },
  {
    id: "d20",
    subject: "ds",
    unit: 3,
    q: "Topological Sorting is defined ONLY for which type of graph?",
    options: [
      "Undirected cyclic graph",
      "Directed Acyclic Graph (DAG)",
      "Complete undirected graph",
      "Disconnected tree only"
    ],
    ans: 1,
    exp: "A topological ordering exists if and only if the directed graph has no cycles (DAG)."
  },
  {
    id: "d21",
    subject: "ds",
    unit: 4,
    q: "What is the prerequisite and time complexity of Binary Search on an array of n elements?",
    options: [
      "Unsorted array, O(n)",
      "Sorted array, O(log n)",
      "Linked list, O(1)",
      "Sorted array, O(n^2)"
    ],
    ans: 1,
    exp: "Binary Search requires sorted data and halves the search space each step: O(log n)."
  },
  {
    id: "d22",
    subject: "ds",
    unit: 4,
    q: "In Exp 7 (Hashing with Linear Probing), why is a DELETED state needed instead of setting a slot back to EMPTY?",
    options: [
      "To save memory",
      "So search/delete probing doesn't stop early before finding keys placed further along the probe chain",
      "Because C enums require 3 values",
      "To double the table size"
    ],
    ans: 1,
    exp: "If a deleted slot became EMPTY, searching for a key that collided past it would terminate prematurely."
  },
  {
    id: "d23",
    subject: "ds",
    unit: 4,
    q: "Which formula describes Quadratic Probing in a Hash Table of size SIZE?",
    options: [
      "(idx + i) % SIZE",
      "(idx + i * i) % SIZE",
      "(idx * i) % SIZE",
      "(h1 + i * h2) % SIZE"
    ],
    ans: 1,
    exp: "Quadratic probing steps by i^2 modulo SIZE to reduce primary clustering."
  },
  {
    id: "d24",
    subject: "ds",
    unit: 4,
    q: "In Double Hashing (Lab 18), how is the probe index computed?",
    options: [
      "(h1(k) + i * h2(k)) % SIZE",
      "(h1(k) + i) % SIZE",
      "(h1(k) + i * i) % SIZE",
      "(k / SIZE) % i"
    ],
    ans: 0,
    exp: "Double hashing uses a second hash function h2(k) = PRIME - (k % PRIME) as the step size."
  },
  {
    id: "d25",
    subject: "ds",
    unit: 4,
    q: "What does Separate Chaining use at each hash table index to handle collisions?",
    options: [
      "A secondary array of size 2",
      "A Linked List (bucket) of keys hashing to that index",
      "A stack of strings",
      "A binary search"
    ],
    ans: 1,
    exp: "Separate chaining stores colliding keys in a linked list at table[idx]."
  }
];
