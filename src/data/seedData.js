export const DEMO_USER = {
  id: 'usr-student-01',
  name: 'Aarav Kulkarni',
  email: 'student@prajna.ai',
  passwordHash: 'prajna123',
  role: 'Undergraduate CS · Semester 3',
  institution: 'Institute of Computing & Engineering',
  goal: 'Master Python control flow, iteration patterns, and problem solving',
  preferredLevel: 'beginner',
  dailyGoalMinutes: 45,
  streakDays: 6,
  joinedDate: '2026-09-12',
};

export const INITIAL_DOCUMENTS = [
  {
    id: 'doc-python-loops',
    title: 'Python Loops & Iteration Mastery',
    fileName: 'python_loops_iteration_guide.pdf',
    subject: 'Computer Science',
    uploadedAt: '2026-12-22T10:15:00Z',
    pages: 28,
    sizeMB: 2.4,
    status: 'analyzed',
    progress: 42,
    description:
      'Complete academic chapter covering for-loops, range() bounds, while-loops, loop control statements (break, continue, else), and nested iteration.',
    extractedSummary:
      'This document introduces definite and indefinite iteration in Python. It emphasizes off-by-one prevention with range(start, stop, step), termination invariants in while-loops, and flow control using break, continue, and loop-else clauses.',
    chapters: [
      {
        id: 'ch-1',
        number: 1,
        title: 'Foundations of Iteration & For-Loops',
        pageRange: '1–8',
        topicId: 'topic-python-loops',
        summary: 'Iterating directly over sequences, strings, lists, and dictionaries without manual index tracking.',
        keywords: ['for', 'iterable', 'sequence', 'enumerate'],
        excerpt:
          'In Python, a for-loop pulls items one at a time directly from an iterable. Instead of managing a manual counter variable, Python binds the loop variable to each element in order.\n\nfor fruit in ["apple", "banana", "cherry"]:\n    print(fruit)\n\nUse enumerate(sequence) when you genuinely need both the zero-based index and the element value.',
      },
      {
        id: 'ch-2',
        number: 2,
        title: 'Numeric Sequences with range()',
        pageRange: '9–15',
        topicId: 'topic-range-indexing',
        summary: 'Understanding half-open intervals [start, stop) and negative/positive step increments.',
        keywords: ['range', 'start', 'stop', 'step', 'off-by-one'],
        excerpt:
          'The built-in range(start, stop, step) generates numbers starting at start and stopping strictly BEFORE stop. This half-open convention matches list slicing in Python.\n\nExample: range(1, 5) produces 1, 2, 3, 4 — never 5. A frequent beginner bug is expecting the stop value to be included in the iteration.',
      },
      {
        id: 'ch-3',
        number: 3,
        title: 'While-Loops & Termination Guarantees',
        pageRange: '16–21',
        topicId: 'topic-while-loops',
        summary: 'Condition-driven repetition, sentinel values, and preventing accidental infinite loops.',
        keywords: ['while', 'condition', 'sentinel', 'infinite loop'],
        excerpt:
          'A while-loop executes as long as its boolean condition remains True. Every well-formed while-loop must update state inside its body so the condition eventually evaluates to False.\n\ncount = 0\nwhile count < 5:\n    print(count)\n    count += 1  # Essential state progression',
      },
      {
        id: 'ch-4',
        number: 4,
        title: 'Loop Control: break, continue & Nested Loops',
        pageRange: '22–28',
        topicId: 'topic-loop-control',
        summary: 'Short-circuiting execution with break, skipping iterations with continue, and traversing 2D grids.',
        keywords: ['break', 'continue', 'nested', 'matrix', 'loop-else'],
        excerpt:
          'The break statement exits the nearest enclosing loop immediately. The continue statement skips the remaining body of the current iteration and moves to the next cycle. Python also supports an else clause attached to a loop, which executes ONLY if the loop completes without hitting break.',
      },
    ],
  },
  {
    id: 'doc-data-structures',
    title: 'Core Python Data Structures',
    fileName: 'python_data_structures_ch4.pdf',
    subject: 'Computer Science',
    uploadedAt: '2026-12-18T14:30:00Z',
    pages: 34,
    sizeMB: 3.1,
    status: 'analyzed',
    progress: 76,
    description:
      'Practical study guide covering Python lists, tuples, dictionaries, sets, mutability rules, and time complexity.',
    extractedSummary:
      'Compares ordered vs unordered collections, hash-based O(1) dictionary lookups, and when to prefer immutable tuples over mutable lists.',
    chapters: [
      {
        id: 'ds-ch-1',
        number: 1,
        title: 'Lists, Slicing & Mutability',
        pageRange: '1–12',
        topicId: 'topic-lists-dicts',
        summary: 'Dynamic arrays, slicing syntax, reference aliasing, and list comprehensions.',
        keywords: ['list', 'slice', 'append', 'comprehension'],
        excerpt:
          'Python lists are ordered, mutable collections. Assigning b = a copies the reference, not the contents; use a.copy() or a[:] to create a shallow independent copy.',
      },
      {
        id: 'ds-ch-2',
        number: 2,
        title: 'Dictionaries & Hash Lookups',
        pageRange: '13–24',
        topicId: 'topic-lists-dicts',
        summary: 'Key-value mapping, .get() safe access, and frequency counting patterns.',
        keywords: ['dict', 'key', 'value', 'hash'],
        excerpt:
          'Dictionaries map unique immutable keys to values. Average-case lookup, insertion, and deletion operate in constant O(1) time.',
      },
    ],
  },
  {
    id: 'doc-functions-recursion',
    title: 'Functions, Scope & Recursion',
    fileName: 'functions_scope_recursion.pdf',
    subject: 'Computer Science',
    uploadedAt: '2026-12-10T09:45:00Z',
    pages: 22,
    sizeMB: 1.8,
    status: 'analyzed',
    progress: 64,
    description:
      'Explores modular function design, LEGB variable scope, default arguments, call stacks, and recursive base cases.',
    extractedSummary:
      'Breaks down how Python resolves local, enclosing, global, and built-in names and demonstrates converting simple loops to recursive functions.',
    chapters: [
      {
        id: 'fn-ch-1',
        number: 1,
        title: 'Parameters, Return Values & Scope',
        pageRange: '1–11',
        topicId: 'topic-functions',
        summary: 'Positional vs keyword arguments, pure functions, and the LEGB lookup rule.',
        keywords: ['def', 'return', 'scope', 'LEGB'],
        excerpt:
          'Functions without an explicit return statement automatically return None. Avoiding hidden global mutations makes functions predictable and testable.',
      },
      {
        id: 'fn-ch-2',
        number: 2,
        title: 'Base Cases & Recursive Decomposition',
        pageRange: '12–22',
        topicId: 'topic-functions',
        summary: 'Structuring termination conditions to prevent RecursionError and tracing call stack depth.',
        keywords: ['recursion', 'base case', 'stack'],
        excerpt:
          'Every recursive function requires a reachable base case that returns without making another recursive call.',
      },
    ],
  },
];

export const TOPICS = {
  'topic-python-loops': {
    id: 'topic-python-loops',
    documentId: 'doc-python-loops',
    title: 'Python Loops',
    subtitle: 'For-loops, range() bounds, while conditions, and break/continue control',
    chapterLabel: 'Chapters 1–4',
    estimatedMinutes: 25,
    difficulty: 'Intermediate',
    visualMode: 'loops',
    mastery: 52,
    subConcepts: [
      { id: 'for-iteration', name: 'For-Loop Iteration', description: 'Pulling elements directly from sequences' },
      { id: 'range-bounds', name: 'range() Stop Bounds', description: 'Half-open [start, stop) behavior and step values' },
      { id: 'while-termination', name: 'While Termination Logic', description: 'Updating state variables to avoid infinite loops' },
      { id: 'break-continue', name: 'break vs continue Flow', description: 'Exiting early vs skipping a single cycle' },
      { id: 'nested-loops', name: 'Nested Loop Execution', description: 'Inner cycle completion per outer step' },
    ],
    explanations: {
      beginner: {
        label: 'Simple & Intuitive',
        analogyTitle: 'Think of a Classroom Attendance Sheet',
        analogyBody:
          'Imagine calling each student name on a roster one by one. A for-loop does that exact job automatically: it starts at the top, runs the same greeting for each name, and stops cleanly when the list ends. A while-loop is like checking "Is it still raining?" before opening your umbrella — it keeps repeating until the condition changes.',
        keyPoints: [
          'Use a for-loop when you know the list or number of repetitions ahead of time.',
          'range(5) counts 0, 1, 2, 3, 4 — five numbers total, stopping BEFORE 5.',
          'A while-loop needs a line inside it that moves the variable closer to stopping.',
          'break leaves the whole loop immediately; continue skips just this turn.',
        ],
        code: `# Printing items and counting safely with range()
topics = ["for", "range", "while"]
for item in topics:
    print("Studying:", item)

# Generates 1, 2, 3, 4 (stops BEFORE 5)
for step in range(1, 5):
    print("Step", step)`,
        output: `Studying: for\nStudying: range\nStudying: while\nStep 1\nStep 2\nStep 3\nStep 4`,
        steps: [
          { line: 'for item in topics:', state: 'item = "for"', note: 'First element selected from topics list.' },
          { line: 'for item in topics:', state: 'item = "range"', note: 'Loop advances to second element automatically.' },
          { line: 'for item in topics:', state: 'item = "while"', note: 'Loop reaches final element in sequence.' },
          { line: 'for step in range(1, 5):', state: 'step = 1 → 4', note: 'Start (1) is included; stop (5) is excluded.' },
        ],
      },
      standard: {
        label: 'Academic Standard',
        analogyTitle: 'Definite vs Indefinite Iteration Models',
        analogyBody:
          'Python separates iteration into sequence-driven definite loops (for) powered by the iterator protocol (__iter__ and __next__), and condition-driven indefinite loops (while). Choosing the right construct eliminates redundant index variables and prevents off-by-one boundary defects.',
        keyPoints: [
          'range(start, stop, step) generates values lazily in O(1) memory using half-open interval math [start, stop).',
          'Always verify loop invariants in while-loops: the condition variable must strictly progress toward termination.',
          'continue returns control to the loop header; break terminates the innermost enclosing loop.',
          'A loop-else clause runs if and only if no break statement executed during iteration.',
        ],
        code: `scores = [72, 85, -1, 91, 64]
valid_total = 0

for index, score in enumerate(scores):
    if score < 0:
        continue  # skip invalid sensor marker
    if score >= 90:
        print(f"Target reached at index {index}: {score}")
        break
    valid_total += score
else:
    print("No score reached 90")

print("Accumulated before exit:", valid_total)`,
        output: `Target reached at index 3: 91\nAccumulated before exit: 157`,
        steps: [
          { line: 'index=0, score=72', state: 'valid_total = 72', note: 'Neither guard matches; 72 is accumulated.' },
          { line: 'index=1, score=85', state: 'valid_total = 157', note: '85 is accumulated; loop proceeds.' },
          { line: 'index=2, score=-1', state: 'continue triggered', note: 'Negative score skipped; valid_total stays 157.' },
          { line: 'index=3, score=91', state: 'break triggered', note: 'Loop exits immediately; else clause is bypassed.' },
        ],
      },
      advanced: {
        label: 'Deep Technical',
        analogyTitle: 'Complexity, Iterator Protocol & Nested Cost',
        analogyBody:
          'Nested loops multiply iteration counts, often shifting algorithms from linear O(n) to quadratic O(n^2) time complexity. Understanding lazy generators, short-circuiting exits, and Python bytecode loop dispatch lets you write expressive yet efficient computational pipelines.',
        keyPoints: [
          'range() implements __contains__, __getitem__, and __len__ mathematically without allocating a list.',
          'For two nested loops over length n and m, inner statements execute exactly n × m times unless broken.',
          'Prefer generator expressions or built-ins (sum, any, all) for simple accumulation to reduce interpreter overhead.',
          'Avoid mutating a list while iterating directly over it; iterate over a copy or build a filtered comprehension.',
        ],
        code: `# Computing unique ordered pairs without duplicate checks
matrix = [
    [1, 2, 3],
    [4, 5, 6],
]

row_sums = []
for row in matrix:
    running = 0
    for val in row:
        if val % 2 == 0:
            continue
        running += val
    row_sums.append(running)

print("Odd row totals:", row_sums)  # [4, 5]`,
        output: `Odd row totals: [4, 5]`,
        steps: [
          { line: 'outer: row = [1, 2, 3]', state: 'running = 0', note: 'Outer loop resets accumulator per row.' },
          { line: 'inner: val = 1, 2(skip), 3', state: 'running = 4', note: 'Even value skipped via continue.' },
          { line: 'outer: row = [4, 5, 6]', state: 'running = 0', note: 'Second row starts clean inner scan.' },
          { line: 'inner: val = 4(skip), 5, 6(skip)', state: 'row_sums = [4, 5]', note: 'Total inner evaluations = 2 × 3 = 6.' },
        ],
      },
    },
    reteachModules: {
      'range-bounds': {
        conceptName: 'range() Stop Bounds',
        diagnosisTitle: 'Off-by-one misconception on exclusive stop value',
        whyItHappens:
          'Most humans read "range 1 to 5" as inclusive of 5. In Python, range(start, stop) uses a half-open interval [start, stop) so the total count is simply stop - start.',
        visualRule: 'Count Formula: len(range(a, b)) = b − a (when step = 1)',
        miniLesson:
          'Whenever you see range(start, stop), picture a barrier right BEFORE the stop number. The iterator touches start, steps forward, and stops at the last number strictly less than stop. So to include 5, write range(1, 6).',
        workedExample: `for n in range(2, 10, 2):\n    print(n, end=" ")\n# Prints: 2 4 6 8   (stops BEFORE 10!)`,
        quickCheck: 'How many times does `for i in range(3, 8):` run?',
        quickAnswer: '5 times (i takes the values 3, 4, 5, 6, 7).',
      },
      'while-termination': {
        conceptName: 'While Termination Logic',
        diagnosisTitle: 'Missing or misdirected state update inside while-loop',
        whyItHappens:
          'Students frequently test a variable in the while header (like while count > 0) and either forget to decrement it or increment it in the wrong direction.',
        visualRule: 'Checklist: 1. Initialize → 2. Test Condition → 3. Progress Toward False',
        miniLesson:
          'Before running any while-loop mentally, trace iterations 1, 2, and 3 and ask: "Is the distance to the stopping condition shrinking?" If not, you have an infinite loop.',
        workedExample: `attempts = 3\nwhile attempts > 0:\n    print("Attempts left:", attempts)\n    attempts -= 1  # Moves toward 0 (False)`,
        quickCheck: 'If `x = 10` and `while x > 0: x += 1`, what happens?',
        quickAnswer: 'An infinite loop, because x moves away from 0 instead of toward it.',
      },
      'break-continue': {
        conceptName: 'break vs continue Flow',
        diagnosisTitle: 'Confusing full loop exit with single-iteration skip',
        whyItHappens:
          'Both keywords alter normal top-to-bottom loop flow, so learners sometimes swap their effects or assume break exits outer nested loops too.',
        visualRule: 'break = Exit Loop Room  |  continue = Next Turn in Line',
        miniLesson:
          'Think of reading chapters in a book: continue skips the current page and goes straight to the next page; break closes the entire book immediately. Remember that break only exits the single innermost loop around it.',
        workedExample: `for n in [1, 2, 3, 4, 5]:\n    if n == 2:\n        continue  # skips printing 2\n    if n == 4:\n        break     # stops loop completely\n    print(n)      # prints: 1 3`,
        quickCheck: 'What does a loop-else block do when `break` runs?',
        quickAnswer: 'It is skipped completely; else only runs if the loop finishes naturally.',
      },
      'nested-loops': {
        conceptName: 'Nested Loop Execution',
        diagnosisTitle: 'Miscounting total inner-body executions',
        whyItHappens:
          'Learners sometimes add outer + inner loop counts (3 + 4 = 7) instead of multiplying them (3 × 4 = 12).',
        visualRule: 'Total Inner Runs = Outer Count × Inner Count',
        miniLesson:
          'For every single step of the outer loop, the inner loop runs completely from start to finish. Picture a clock: for each hour tick (outer), the minute hand completes a full circle of 60 ticks (inner).',
        workedExample: `for r in range(3):      # 3 rows\n    for c in range(4):  # 4 cols per row\n        print(r, c)     # runs 3 × 4 = 12 times`,
        quickCheck: 'How many pairs print if outer is range(2) and inner is range(5)?',
        quickAnswer: '10 pairs (2 × 5 = 10).',
      },
      'for-iteration': {
        conceptName: 'For-Loop Iteration',
        diagnosisTitle: 'Unnecessary manual indexing or sequence mismatch',
        whyItHappens:
          'Habit from C/Java-style loops can lead to indexing errors when Python allows direct element iteration.',
        visualRule: 'Direct iteration: for item in collection:',
        miniLesson:
          'Unless you need to mutate the list by index, loop straight over the items. When you need both index and value, wrap the list with enumerate().',
        workedExample: `for idx, name in enumerate(["Ada", "Grace"]):\n    print(idx, name)  # 0 Ada, 1 Grace`,
        quickCheck: 'What type of value does `for ch in "AI":` assign to `ch`?',
        quickAnswer: 'Individual single-character strings: "A", then "I".',
      },
    },
  },
  'topic-range-indexing': {
    id: 'topic-range-indexing',
    documentId: 'doc-python-loops',
    title: 'range() & Half-Open Bounds',
    subtitle: 'Precise numeric iteration using start, stop, and step parameters',
    chapterLabel: 'Chapter 2',
    estimatedMinutes: 15,
    difficulty: 'Beginner',
    visualMode: 'loops',
    mastery: 44,
    subConcepts: [
      { id: 'range-bounds', name: 'range() Stop Bounds', description: 'Excluding the stop parameter' },
      { id: 'for-iteration', name: 'For-Loop Iteration', description: 'Connecting range() with sequences' },
    ],
    explanations: {
      beginner: {
        label: 'Simple & Intuitive',
        analogyTitle: 'Number Line Stop Sign',
        analogyBody:
          'range(start, stop) works like walking on stepping stones where the stop stone is a glass wall you stop right before.',
        keyPoints: [
          'range(4) creates 0, 1, 2, 3.',
          'range(2, 6) creates 2, 3, 4, 5.',
          'range(10, 0, -2) counts backward: 10, 8, 6, 4, 2.',
        ],
        code: `print(list(range(4)))\nprint(list(range(2, 6)))\nprint(list(range(10, 0, -2)))`,
        output: `[0, 1, 2, 3]\n[2, 3, 4, 5]\n[10, 8, 6, 4, 2]`,
        steps: [
          { line: 'range(4)', state: '[0, 1, 2, 3]', note: 'Single argument defaults start to 0.' },
          { line: 'range(2, 6)', state: '[2, 3, 4, 5]', note: 'Stop value 6 is never included.' },
          { line: 'range(10, 0, -2)', state: '[10, 8, 6, 4, 2]', note: 'Negative step counts down safely.' },
        ],
      },
      standard: {
        label: 'Academic Standard',
        analogyTitle: 'Half-Open Interval Arithmetic',
        analogyBody:
          'Half-open intervals [a, b) partition adjacent segments cleanly without overlapping endpoints and directly match zero-based array indexing.',
        keyPoints: [
          'Length equals max(0, ceil((stop - start) / step)).',
          'Empty range occurs whenever sign(stop - start) disagrees with sign(step).',
        ],
        code: `values = [10, 20, 30, 40]\nfor i in range(len(values) - 1, -1, -1):\n    print(i, values[i])`,
        output: `3 40\n2 30\n1 20\n0 10`,
        steps: [
          { line: 'start = len-1 (3)', state: 'i = 3', note: 'Starts at final valid index.' },
          { line: 'stop = -1', state: 'i = 0 last', note: 'Ensures index 0 is visited.' },
        ],
      },
      advanced: {
        label: 'Deep Technical',
        analogyTitle: 'Lazy Arithmetic Progression Object',
        analogyBody:
          'Python 3 range is an immutable sequence object computing values in constant memory regardless of upper bound.',
        keyPoints: [
          '10**12 in range(10**18) runs in O(1) time via modular arithmetic.',
          'Prefer enumerate() over range(len(seq)) unless reverse or strided index math is needed.',
        ],
        code: `huge = range(0, 10**12, 5)\nprint(25005 in huge)  # Instant O(1)\nprint(len(huge))`,
        output: `True\n200000000000`,
        steps: [
          { line: 'huge = range(...)', state: 'O(1) RAM', note: 'Stores only start, stop, step integers.' },
        ],
      },
    },
    reteachModules: {
      'range-bounds': {
        conceptName: 'range() Stop Bounds',
        diagnosisTitle: 'Exclusive stop confusion',
        whyItHappens: 'Expecting stop to be included.',
        visualRule: 'Always subtract 1 from stop for positive step.',
        miniLesson: 'Count forward from start and halt the moment you reach or exceed stop.',
        workedExample: `list(range(1, 4))  # [1, 2, 3]`,
        quickCheck: 'What does list(range(5, 5)) produce?',
        quickAnswer: 'An empty list [].',
      },
    },
  },
  'topic-while-loops': {
    id: 'topic-while-loops',
    documentId: 'doc-python-loops',
    title: 'While-Loops & Termination',
    subtitle: 'Condition-controlled loops, sentinel inputs, and infinite-loop prevention',
    chapterLabel: 'Chapter 3',
    estimatedMinutes: 18,
    difficulty: 'Intermediate',
    visualMode: 'loops',
    mastery: 58,
    subConcepts: [
      { id: 'while-termination', name: 'While Termination Logic', description: 'Guaranteeing loop exit' },
      { id: 'break-continue', name: 'break vs continue Flow', description: 'Sentinel exits with break' },
    ],
    explanations: {
      beginner: {
        label: 'Simple & Intuitive',
        analogyTitle: 'Filling a Water Bottle',
        analogyBody:
          'You keep pouring while the bottle is not full. The moment it becomes full, you stop pouring.',
        keyPoints: [
          'Check condition before each turn.',
          'Always change the tested variable inside the loop.',
        ],
        code: `level = 0\nwhile level < 3:\n    print("Level:", level)\n    level += 1`,
        output: `Level: 0\nLevel: 1\nLevel: 2`,
        steps: [
          { line: 'level = 0', state: '0 < 3 True', note: 'Enters loop body.' },
          { line: 'level += 1', state: 'level = 3', note: 'Condition becomes False, exits cleanly.' },
        ],
      },
      standard: {
        label: 'Academic Standard',
        analogyTitle: 'Loop Invariants & Variant Functions',
        analogyBody:
          'A variant expression is a non-negative integer measure that strictly decreases on each iteration, mathematically proving termination.',
        keyPoints: [
          'Sentinel-controlled loops often pair while True with explicit break.',
          'Guard user input loops with retry limits.',
        ],
        code: `n = 16\nwhile n > 1:\n    n //= 2\n    print(n)`,
        output: `8\n4\n2\n1`,
        steps: [{ line: 'n //= 2', state: 'logarithmic decay', note: 'Finishes in O(log n) iterations.' }],
      },
      advanced: {
        label: 'Deep Technical',
        analogyTitle: 'State Machines & Event Loops',
        analogyBody:
          'Real-world servers and parsers model transitions using bounded while-loops consuming state queues until an EOF sentinel arrives.',
        keyPoints: ['Keep loop exit guards obvious and side-effect free.'],
        code: `queue = [10, 20, 30]\nwhile queue:\n    task = queue.pop(0)\n    print("Processed", task)`,
        output: `Processed 10\nProcessed 20\nProcessed 30`,
        steps: [{ line: 'while queue:', state: 'truthiness check', note: 'Stops automatically once empty.' }],
      },
    },
    reteachModules: {
      'while-termination': {
        conceptName: 'While Termination Logic',
        diagnosisTitle: 'Non-converging loop condition',
        whyItHappens: 'Forgetting to mutate the control variable inside the loop body.',
        visualRule: 'Every path must move closer to exit.',
        miniLesson: 'Trace two iterations manually and verify the stopping measure shrinks.',
        workedExample: `i = 3\nwhile i > 0:\n    i -= 1`,
        quickCheck: 'What if the condition starts False?',
        quickAnswer: 'The loop body executes zero times.',
      },
    },
  },
  'topic-loop-control': {
    id: 'topic-loop-control',
    documentId: 'doc-python-loops',
    title: 'Loop Control & Nested Loops',
    subtitle: 'Mastering break, continue, loop-else, and 2D iteration',
    chapterLabel: 'Chapter 4',
    estimatedMinutes: 20,
    difficulty: 'Intermediate',
    visualMode: 'loops',
    mastery: 61,
    subConcepts: [
      { id: 'break-continue', name: 'break vs continue Flow', description: 'Fine-grained cycle control' },
      { id: 'nested-loops', name: 'Nested Loop Execution', description: 'Outer and inner iteration multiplication' },
    ],
    explanations: {
      beginner: {
        label: 'Simple & Intuitive',
        analogyTitle: 'Building a Grid Row by Row',
        analogyBody:
          'Imagine placing chairs in rows. The outer loop picks the row; the inner loop fills every chair in that row before moving to the next row.',
        keyPoints: [
          'continue jumps to the top of the loop for the next item.',
          'break leaves the loop right away.',
          'Nested loops multiply their counts.',
        ],
        code: `for row in range(2):\n    for col in range(3):\n        print(f"({row},{col})", end=" ")\n    print()`,
        output: `(0,0) (0,1) (0,2)\n(1,0) (1,1) (1,2)`,
        steps: [{ line: 'outer × inner', state: '2 × 3 = 6', note: 'Inner completes fully per outer turn.' }],
      },
      standard: {
        label: 'Academic Standard',
        analogyTitle: 'Search Patterns & Early Termination',
        analogyBody:
          'The for-else idiom expresses search logic without an auxiliary boolean found flag.',
        keyPoints: ['Use break to short-circuit linear search once matched.'],
        code: `for n in [3, 5, 7]:\n    if n % 2 == 0:\n        print("Found even")\n        break\nelse:\n    print("All odd")`,
        output: `All odd`,
        steps: [{ line: 'else:', state: 'no break hit', note: 'Executes after natural exhaustion.' }],
      },
      advanced: {
        label: 'Deep Technical',
        analogyTitle: 'Breaking Multi-Level Loops Cleanly',
        analogyBody:
          'Encapsulate nested searches inside a helper function so a single return cleanly exits all nesting levels.',
        keyPoints: ['Avoid deeply nested loops by using hash sets or early return.'],
        code: `def find_pair(grid, target):\n    for r, row in enumerate(grid):\n        for c, val in enumerate(row):\n            if val == target:\n                return (r, c)\n    return None`,
        output: `(1, 2)`,
        steps: [{ line: 'return (r, c)', state: 'clean multi-exit', note: 'No extra flag variables required.' }],
      },
    },
    reteachModules: {
      'nested-loops': {
        conceptName: 'Nested Loop Execution',
        diagnosisTitle: 'Multiplicative count confusion',
        whyItHappens: 'Adding loop limits instead of multiplying them.',
        visualRule: 'Inner executes outer × inner times.',
        miniLesson: 'Write out each outer row with all its inner values underneath.',
        workedExample: `sum(1 for _ in range(3) for _ in range(4))  # 12`,
        quickCheck: 'Does break inside an inner loop exit the outer loop?',
        quickAnswer: 'No — it only exits the innermost enclosing loop.',
      },
    },
  },
  'topic-lists-dicts': {
    id: 'topic-lists-dicts',
    documentId: 'doc-data-structures',
    title: 'Lists & Dictionaries',
    subtitle: 'Ordered collections, slicing, and O(1) hash-based mappings',
    chapterLabel: 'Chapters 1–2',
    estimatedMinutes: 22,
    difficulty: 'Intermediate',
    visualMode: 'structures',
    mastery: 78,
    subConcepts: [
      { id: 'list-slicing', name: 'List Slicing & Copies', description: 'Non-mutating slices and reference safety' },
      { id: 'dict-lookup', name: 'Dictionary Access Patterns', description: 'Safe lookups with .get() and iteration' },
    ],
    explanations: {
      beginner: {
        label: 'Simple & Intuitive',
        analogyTitle: 'Numbered Shelves vs Labeled Drawers',
        analogyBody:
          'A list is a row of numbered shelves (0, 1, 2). A dictionary is a cabinet of labeled drawers where you grab items directly by name.',
        keyPoints: ['Use lists when order matters.', 'Use dictionaries for key-value pairs.'],
        code: `grades = {"math": 92, "python": 88}\nprint(grades.get("python", 0))`,
        output: `88`,
        steps: [{ line: 'grades.get()', state: '88', note: 'Returns default safely if key is missing.' }],
      },
      standard: {
        label: 'Academic Standard',
        analogyTitle: 'Dynamic Arrays vs Hash Tables',
        analogyBody: 'Lists provide amortized O(1) append; dicts provide average O(1) lookup by hashable key.',
        keyPoints: ['Immutable keys are required for dictionaries.'],
        code: `counts = {}\nfor ch in "prajna":\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts)`,
        output: `{'p': 1, 'r': 1, 'a': 2, 'j': 1, 'n': 1}`,
        steps: [{ line: 'counts.get(ch, 0) + 1', state: 'frequency map', note: 'Idiomatic Python counting pattern.' }],
      },
      advanced: {
        label: 'Deep Technical',
        analogyTitle: 'Memory Layout & Aliasing',
        analogyBody: 'Python lists hold contiguous arrays of object pointers; copying references shares underlying mutation.',
        keyPoints: ['Use copy.deepcopy() for nested mutable collections.'],
        code: `a = [[1, 2]]\nb = [row[:] for row in a]\nb[0].append(3)\nprint(a, b)`,
        output: `[[1, 2]] [[1, 2, 3]]`,
        steps: [{ line: 'row[:]', state: 'independent inner list', note: 'Prevents unintended aliasing.' }],
      },
    },
    reteachModules: {},
  },
  'topic-functions': {
    id: 'topic-functions',
    documentId: 'doc-functions-recursion',
    title: 'Functions & Recursion',
    subtitle: 'Modular design, LEGB scoping, and base-case recursion',
    chapterLabel: 'Chapters 1–2',
    estimatedMinutes: 20,
    difficulty: 'Intermediate',
    visualMode: 'structures',
    mastery: 71,
    subConcepts: [
      { id: 'scope-legb', name: 'LEGB Scope Rules', description: 'Local, Enclosing, Global, Built-in lookup' },
      { id: 'base-case', name: 'Recursive Base Case', description: 'Ensuring finite call-stack unwind' },
    ],
    explanations: {
      beginner: {
        label: 'Simple & Intuitive',
        analogyTitle: 'Reusable Recipe Cards',
        analogyBody:
          'A function packs steps into a named recipe you can call whenever you need it without rewriting the instructions.',
        keyPoints: ['Use return to send results back.', 'Recursion needs a stopping condition.'],
        code: `def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\nprint(factorial(4))`,
        output: `24`,
        steps: [{ line: 'n <= 1', state: 'base case = 1', note: 'Prevents infinite self-calls.' }],
      },
      standard: {
        label: 'Academic Standard',
        analogyTitle: 'Activation Frames & Call Stack',
        analogyBody: 'Each call pushes a frame with local bindings onto the stack until returning.',
        keyPoints: ['Mutable default arguments are evaluated once at definition time.'],
        code: `def append_item(val, target=None):\n    if target is None:\n        target = []\n    target.append(val)\n    return target`,
        output: `['a']`,
        steps: [{ line: 'target=None', state: 'safe default', note: 'Avoids shared mutable list bug.' }],
      },
      advanced: {
        label: 'Deep Technical',
        analogyTitle: 'Memoization & Stack Limits',
        analogyBody: 'Python does not perform tail-call optimization; prefer iteration or caching for deep problems.',
        keyPoints: ['lru_cache avoids exponential recomputation.'],
        code: `from functools import lru_cache\n\n@lru_cache\ndef fib(n):\n    return n if n < 2 else fib(n-1) + fib(n-2)`,
        output: `55`,
        steps: [{ line: '@lru_cache', state: 'O(n) time', note: 'Memoizes repeated subproblems.' }],
      },
    },
    reteachModules: {},
  },
};

export const QUIZ_BANK = {
  'topic-python-loops': {
    initial: [
      {
        id: 'q-pl-1',
        conceptId: 'range-bounds',
        conceptName: 'range() Stop Bounds',
        prompt: 'What exact sequence of numbers does range(1, 5) generate in Python?',
        code: `for i in range(1, 5):\n    print(i, end=" ")`,
        options: ['1 2 3 4 5', '1 2 3 4', '0 1 2 3 4', '2 3 4 5'],
        correctIndex: 1,
        explanation: 'range(start, stop) includes start (1) and stops strictly before stop (5), yielding 1 2 3 4.',
        misconceptionHint: 'Treating the stop argument of range() as inclusive instead of exclusive.',
      },
      {
        id: 'q-pl-2',
        conceptId: 'while-termination',
        conceptName: 'While Termination Logic',
        prompt: 'What happens when the following while-loop is executed?',
        code: `count = 3\nwhile count > 0:\n    print(count)\n    count += 1`,
        options: [
          'It prints 3, 2, 1 and stops cleanly',
          'It prints nothing because count is positive',
          'It causes an infinite loop',
          'It raises a SyntaxError immediately',
        ],
        correctIndex: 2,
        explanation: 'Because count starts at 3 and increments each iteration, count > 0 remains True forever.',
        misconceptionHint: 'Not checking whether the update statement moves the condition toward False.',
      },
      {
        id: 'q-pl-3',
        conceptId: 'break-continue',
        conceptName: 'break vs continue Flow',
        prompt: 'What is printed by this code snippet?',
        code: `for n in [1, 2, 3, 4]:\n    if n == 2:\n        continue\n    if n == 4:\n        break\n    print(n, end=" ")`,
        options: ['1 3', '1 2 3', '1 3 4', '1'],
        correctIndex: 0,
        explanation: 'continue skips printing 2, 3 is printed, and break exits the loop immediately when n == 4.',
        misconceptionHint: 'Swapping the behavior of continue (skip one turn) and break (exit entire loop).',
      },
      {
        id: 'q-pl-4',
        conceptId: 'nested-loops',
        conceptName: 'Nested Loop Execution',
        prompt: 'How many times does the print statement run in this nested loop?',
        code: `for r in range(3):\n    for c in range(4):\n        print(r, c)`,
        options: ['7 times', '9 times', '12 times', '16 times'],
        correctIndex: 2,
        explanation: 'The inner loop runs 4 times for each of the 3 outer iterations: 3 × 4 = 12 total executions.',
        misconceptionHint: 'Adding outer and inner loop counts (3 + 4) instead of multiplying them.',
      },
      {
        id: 'q-pl-5',
        conceptId: 'for-iteration',
        conceptName: 'For-Loop Iteration',
        prompt: 'Which Python statement cleanly loops with both index and item from a list called names?',
        options: [
          'for i, name in enumerate(names):',
          'for i, name in range(names):',
          'for name, i in len(names):',
          'for i in names.keys():',
        ],
        correctIndex: 0,
        explanation: 'enumerate(names) yields (index, element) pairs directly without manual counter boilerplate.',
        misconceptionHint: 'Using range() directly on a list instead of enumerate().',
      },
      {
        id: 'q-pl-6',
        conceptId: 'break-continue',
        conceptName: 'break vs continue Flow',
        prompt: 'When does the else clause attached to a Python for-loop execute?',
        options: [
          'Only if the loop triggers a break statement',
          'Only if the loop finishes all iterations without hitting break',
          'After every single iteration of the loop',
          'Only if the iterable was empty',
        ],
        correctIndex: 1,
        explanation: 'A loop-else clause runs when the loop exhausts normally without being interrupted by break.',
        misconceptionHint: 'Assuming loop-else behaves identically to if-else after a break.',
      },
    ],
    verification: [
      {
        id: 'vq-pl-1',
        conceptId: 'range-bounds',
        conceptName: 'range() Stop Bounds',
        prompt: 'Which call produces the exact numbers 2, 4, 6, 8?',
        options: ['range(2, 8, 2)', 'range(2, 10, 2)', 'range(2, 9, 1)', 'range(0, 8, 2)'],
        correctIndex: 1,
        explanation: 'range(2, 10, 2) starts at 2, steps by 2, and stops strictly before 10: 2, 4, 6, 8.',
        misconceptionHint: 'Remember the stop value is always excluded.',
      },
      {
        id: 'vq-pl-2',
        conceptId: 'while-termination',
        conceptName: 'While Termination Logic',
        prompt: 'To make `while energy > 0:` terminate after 5 iterations starting from energy = 5, which update belongs inside the loop?',
        options: ['energy += 1', 'energy -= 1', 'energy = 5', 'energy *= 2'],
        correctIndex: 1,
        explanation: 'Decrementing energy by 1 moves it strictly toward 0, making energy > 0 False after 5 cycles.',
        misconceptionHint: 'Progress must move the variable toward the exit condition.',
      },
      {
        id: 'vq-pl-3',
        conceptId: 'break-continue',
        conceptName: 'break vs continue Flow',
        prompt: 'You want to skip negative numbers in a list while still processing all remaining positive numbers. Which keyword should you use?',
        options: ['break', 'continue', 'pass', 'exit'],
        correctIndex: 1,
        explanation: 'continue skips the rest of the current iteration and continues with the next item.',
        misconceptionHint: 'break would abandon the remaining valid items completely.',
      },
      {
        id: 'vq-pl-4',
        conceptId: 'nested-loops',
        conceptName: 'Nested Loop Execution',
        prompt: 'How many total cells are visited by `for r in range(2): for c in range(5):`?',
        options: ['7 cells', '10 cells', '5 cells', '25 cells'],
        correctIndex: 1,
        explanation: 'Multiply outer iterations by inner iterations: 2 × 5 = 10.',
        misconceptionHint: 'Always multiply nested iteration bounds.',
      },
      {
        id: 'vq-pl-5',
        conceptId: 'for-iteration',
        conceptName: 'For-Loop Iteration',
        prompt: 'How many iterations does `for i in range(4, 9):` perform?',
        options: ['4', '5', '6', '9'],
        correctIndex: 1,
        explanation: '9 − 4 = 5 iterations (values: 4, 5, 6, 7, 8).',
        misconceptionHint: 'Use stop − start for step 1.',
      },
    ],
  },
  'topic-range-indexing': {
    initial: [
      {
        id: 'q-rg-1',
        conceptId: 'range-bounds',
        conceptName: 'range() Stop Bounds',
        prompt: 'What does list(range(3, 7)) return?',
        options: ['[3, 4, 5, 6]', '[3, 4, 5, 6, 7]', '[0, 1, 2, 3, 4, 5, 6]', '[4, 5, 6, 7]'],
        correctIndex: 0,
        explanation: 'Half-open range [3, 7) yields 3, 4, 5, 6.',
        misconceptionHint: 'Stop index is excluded.',
      },
      {
        id: 'q-rg-2',
        conceptId: 'range-bounds',
        conceptName: 'range() Stop Bounds',
        prompt: 'Which expression counts down 5, 4, 3, 2, 1?',
        options: ['range(5, 1, -1)', 'range(5, 0, -1)', 'range(5, 0, 1)', 'range(1, 5, -1)'],
        correctIndex: 1,
        explanation: 'Stopping strictly past 1 requires stop = 0 with step = -1.',
        misconceptionHint: 'For downward ranges, stop must be less than the last desired number.',
      },
      {
        id: 'q-rg-3',
        conceptId: 'for-iteration',
        conceptName: 'For-Loop Iteration',
        prompt: 'What is list(range(10, 2, 2))?',
        options: ['[10, 8, 6, 4]', '[2, 4, 6, 8]', '[]', '[10, 12]'],
        correctIndex: 2,
        explanation: 'Because step is positive (+2) while start > stop, the range is immediately empty.',
        misconceptionHint: 'Sign of step must match direction from start to stop.',
      },
    ],
    verification: [
      {
        id: 'vq-rg-1',
        conceptId: 'range-bounds',
        conceptName: 'range() Stop Bounds',
        prompt: 'How many items are in range(10, 20)?',
        options: ['9', '10', '11', '20'],
        correctIndex: 1,
        explanation: '20 − 10 = 10 items.',
        misconceptionHint: 'Always compute stop − start.',
      },
      {
        id: 'vq-rg-2',
        conceptId: 'range-bounds',
        conceptName: 'range() Stop Bounds',
        prompt: 'What is the last number yielded by range(0, 15, 4)?',
        options: ['12', '14', '15', '16'],
        correctIndex: 0,
        explanation: 'Values are 0, 4, 8, 12 (next is 16, which exceeds stop 15).',
        misconceptionHint: 'Step stops strictly before the stop argument.',
      },
    ],
  },
  'topic-while-loops': {
    initial: [
      {
        id: 'q-wh-1',
        conceptId: 'while-termination',
        conceptName: 'While Termination Logic',
        prompt: 'When does a while-loop body execute zero times?',
        options: ['When the condition is initially False', 'Never', 'When break is absent', 'When using integers'],
        correctIndex: 0,
        explanation: 'Python evaluates the while condition before entering the first iteration.',
        misconceptionHint: 'Pre-test loops check condition before running.',
      },
      {
        id: 'q-wh-2',
        conceptId: 'break-continue',
        conceptName: 'break vs continue Flow',
        prompt: 'Why is `while True:` commonly paired with an `if ...: break` check?',
        options: [
          'To handle sentinel inputs where stopping condition is known mid-body',
          'To run faster than for-loops',
          'To bypass Python syntax rules',
          'To avoid writing indentation',
        ],
        correctIndex: 0,
        explanation: 'It allows prompting/reading input first and exiting cleanly on a sentinel value.',
        misconceptionHint: 'Always ensure the break path is reachable.',
      },
    ],
    verification: [
      {
        id: 'vq-wh-1',
        conceptId: 'while-termination',
        conceptName: 'While Termination Logic',
        prompt: 'What is the output of `x=2; while x < 10: x *= 2; print(x)`?',
        options: ['4 8 16', '2 4 8', '4 8', '16'],
        correctIndex: 0,
        explanation: 'x doubles before printing: 4, 8, then 16 (after which 16 < 10 is False).',
        misconceptionHint: 'Trace order of update vs print carefully.',
      },
    ],
  },
  'topic-loop-control': {
    initial: [
      {
        id: 'q-lc-1',
        conceptId: 'nested-loops',
        conceptName: 'Nested Loop Execution',
        prompt: 'If an inner loop hits break, which loop stops?',
        options: ['Only the inner loop', 'Both inner and outer loops', 'The entire program', 'Neither loop'],
        correctIndex: 0,
        explanation: 'break exits only the nearest enclosing loop.',
        misconceptionHint: 'Use a return inside a helper function to exit multiple levels.',
      },
      {
        id: 'q-lc-2',
        conceptId: 'break-continue',
        conceptName: 'break vs continue Flow',
        prompt: 'Which keyword skips the remaining statements of only the current iteration?',
        options: ['continue', 'break', 'stop', 'next'],
        correctIndex: 0,
        explanation: 'continue jumps back to the loop header for the next iteration.',
        misconceptionHint: 'break exits permanently; continue skips once.',
      },
    ],
    verification: [
      {
        id: 'vq-lc-1',
        conceptId: 'nested-loops',
        conceptName: 'Nested Loop Execution',
        prompt: 'A 4×3 matrix is traversed with two nested for-loops. How many cells are processed?',
        options: ['7', '12', '16', '9'],
        correctIndex: 1,
        explanation: '4 × 3 = 12 cells.',
        misconceptionHint: 'Multiply outer by inner.',
      },
    ],
  },
  'topic-lists-dicts': {
    initial: [
      {
        id: 'q-ld-1',
        conceptId: 'dict-lookup',
        conceptName: 'Dictionary Access Patterns',
        prompt: 'Which method retrieves a dictionary key safely without raising KeyError?',
        options: ['.get(key, default)', '.fetch(key)', '.pop()', '.safe()'],
        correctIndex: 0,
        explanation: 'dict.get(key, default) returns default if the key is absent.',
        misconceptionHint: 'Direct bracket access raises KeyError when missing.',
      },
      {
        id: 'q-ld-2',
        conceptId: 'list-slicing',
        conceptName: 'List Slicing & Copies',
        prompt: 'What does `nums[1:3]` return for `nums = [10, 20, 30, 40]`?',
        options: ['[20, 30]', '[20, 30, 40]', '[10, 20, 30]', '[10, 20]'],
        correctIndex: 0,
        explanation: 'Slicing follows the same half-open [start, stop) convention as range().',
        misconceptionHint: 'End index is excluded in slices.',
      },
    ],
    verification: [
      {
        id: 'vq-ld-1',
        conceptId: 'dict-lookup',
        conceptName: 'Dictionary Access Patterns',
        prompt: 'What is the average lookup complexity of a Python dictionary?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctIndex: 0,
        explanation: 'Hash-based indexing provides average constant-time O(1) lookups.',
        misconceptionHint: 'Lists require linear O(n) scanning for membership.',
      },
    ],
  },
  'topic-functions': {
    initial: [
      {
        id: 'q-fn-1',
        conceptId: 'base-case',
        conceptName: 'Recursive Base Case',
        prompt: 'What prevents a recursive function from running forever?',
        options: ['A reachable base case', 'Using a print statement', 'Global variables', 'A break keyword'],
        correctIndex: 0,
        explanation: 'A base case terminates recursion by returning a value directly.',
        misconceptionHint: 'Every recursive branch must converge toward the base case.',
      },
    ],
    verification: [
      {
        id: 'vq-fn-1',
        conceptId: 'scope-legb',
        conceptName: 'LEGB Scope Rules',
        prompt: 'What does the L stand for in Python LEGB scope resolution?',
        options: ['Local', 'Loop', 'Lazy', 'Library'],
        correctIndex: 0,
        explanation: 'Python checks Local, Enclosing, Global, then Built-in namespaces.',
        misconceptionHint: 'Local variables take precedence inside a function.',
      },
    ],
  },
};

export const INITIAL_QUIZ_RESULTS = [
  {
    id: 'res-seed-ds',
    topicId: 'topic-lists-dicts',
    topicTitle: 'Lists & Dictionaries',
    mode: 'initial',
    scorePercent: 80,
    correctCount: 4,
    totalCount: 5,
    passed: true,
    durationSeconds: 185,
    completedAt: '2026-12-19T16:20:00Z',
    answers: [],
    weakConcepts: [],
  },
  {
    id: 'res-seed-fn',
    topicId: 'topic-functions',
    topicTitle: 'Functions & Recursion',
    mode: 'initial',
    scorePercent: 68,
    correctCount: 3,
    totalCount: 4,
    passed: true,
    durationSeconds: 210,
    completedAt: '2026-12-14T11:10:00Z',
    answers: [],
    weakConcepts: ['base-case'],
  },
];

export const INITIAL_HISTORY = [
  {
    id: 'hist-1',
    type: 'upload',
    title: 'Uploaded Python Loops & Iteration Mastery',
    detail: '28 pages analyzed · 4 chapters · 4 study topics mapped',
    timestamp: '2026-12-22T10:15:00Z',
    topicId: 'topic-python-loops',
    documentId: 'doc-python-loops',
  },
  {
    id: 'hist-2',
    type: 'explanation',
    title: 'Explored AI Explanation: Python Loops',
    detail: 'Reviewed Simple & Intuitive mode with range() trace',
    timestamp: '2026-12-22T10:42:00Z',
    topicId: 'topic-python-loops',
  },
  {
    id: 'hist-3',
    type: 'quiz',
    title: 'Completed Quiz: Lists & Dictionaries',
    detail: 'Scored 80% · 4 / 5 correct',
    timestamp: '2026-12-19T16:20:00Z',
    topicId: 'topic-lists-dicts',
    resultId: 'res-seed-ds',
  },
  {
    id: 'hist-4',
    type: 'upload',
    title: 'Uploaded Core Python Data Structures',
    detail: '34 pages analyzed · 2 core chapters extracted',
    timestamp: '2026-12-18T14:30:00Z',
    documentId: 'doc-data-structures',
  },
  {
    id: 'hist-5',
    type: 'quiz',
    title: 'Completed Quiz: Functions & Recursion',
    detail: 'Scored 68% · Recursive base case flagged for review',
    timestamp: '2026-12-14T11:10:00Z',
    topicId: 'topic-functions',
    resultId: 'res-seed-fn',
  },
];

export const INITIAL_DIAGNOSES = {
  'topic-python-loops': {
    topicId: 'topic-python-loops',
    analyzedAt: '2026-12-22T11:00:00Z',
    overallStatus: 'needs_reteach',
    sourceScore: 50,
    summary:
      'Preliminary diagnostic indicates strong intuition for basic for-loop syntax, with targeted gaps around exclusive range() bounds and while-loop termination logic.',
    concepts: [
      {
        conceptId: 'for-iteration',
        name: 'For-Loop Iteration',
        accuracy: 100,
        status: 'mastered',
        misconception: 'No misconception detected — direct iteration over sequences is solid.',
      },
      {
        conceptId: 'range-bounds',
        name: 'range() Stop Bounds',
        accuracy: 0,
        status: 'misunderstood',
        misconception: 'Treats stop argument in range(start, stop) as inclusive rather than half-open.',
      },
      {
        conceptId: 'while-termination',
        name: 'While Termination Logic',
        accuracy: 35,
        status: 'weak',
        misconception: 'Did not confirm state update direction converges toward loop exit.',
      },
      {
        conceptId: 'break-continue',
        name: 'break vs continue Flow',
        accuracy: 50,
        status: 'weak',
        misconception: 'Partial confusion between exiting the loop entirely vs skipping one cycle.',
      },
      {
        conceptId: 'nested-loops',
        name: 'Nested Loop Execution',
        accuracy: 70,
        status: 'developing',
        misconception: 'Occasional confusion adding loop bounds instead of multiplying them.',
      },
    ],
  },
};

export const INITIAL_WEEKLY_PROGRESS = [
  { day: 'Mon', minutes: 28, score: 62 },
  { day: 'Tue', minutes: 35, score: 68 },
  { day: 'Wed', minutes: 22, score: 65 },
  { day: 'Thu', minutes: 44, score: 74 },
  { day: 'Fri', minutes: 38, score: 72 },
  { day: 'Sat', minutes: 50, score: 80 },
  { day: 'Sun', minutes: 30, score: 82 },
];
