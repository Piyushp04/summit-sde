const library={
p:['CS50P · Python','https://cs50.harvard.edu/python/'],
m:['MIT · Python lectures','https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/video_galleries/lecture-videos/'],
a:['MIT · Algorithms','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/video_galleries/lecture-videos/'],
x:['MIT · Discrete math','https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/'],
n:['NeetCode · Practice roadmap','https://neetcode.io/roadmap'],
g:['Git · Pro Git','https://git-scm.com/book/en/v2'],
u:['Coding Interview University','https://github.com/jwasham/coding-interview-university'],
s:['System Design Primer','https://github.com/donnemartin/system-design-primer'],
q:['SQLBolt · Interactive SQL','https://sqlbolt.com/'],
d:['Python · SQLite tutorial','https://docs.python.org/3/library/sqlite3.html'],
f:['Flask · Quickstart','https://flask.palletsprojects.com/en/stable/quickstart/'],
i:['Google · Interview tips','https://www.google.com/about/careers/applications/interview-tips/'],
v:['Google India · Mock interview','https://www.youtube.com/watch?v=21pmwl0hrME'],
r:['Reddit · Candidate perspectives','https://www.reddit.com/r/leetcode/comments/1izv4ln/how_to_actually_prepare_for_google_via_leetcode/'],
e:['Python · Getting started','https://www.python.org/about/gettingstarted/']}
const weeks=['Python foundations','Programming essentials','Arrays & hashing','Search & pointers','Linked structures','Trees & heaps','Graphs & traversal','Recursion & backtracking','Dynamic programming','Greedy algorithms & design','Mixed interview practice','Mock interviews','Final preparation']
const plan=`Python basics|Print a greeting and ask for a name|Make a personal introduction script
Conditions & logic|Classify numbers by sign and parity|Build a grade calculator with checks for scores outside 0–100
Loops & counters|Sum 1 to n and print a times table|Guess a fixed number in three attempts
Functions & scope|Convert Celsius to Fahrenheit and back|Split your calculator into small functions
Strings & slicing|Count vowels and reverse a sentence|Normalize names and clean extra whitespace
Lists & iteration|Find the two largest distinct scores|Build a menu to add and list study sessions
Python checkpoint|Rebuild the guessing game from memory|Fix three bugs and explain each fix
Dictionaries & sets|Count words and remove duplicates|Group sessions by topic and total minutes
Exceptions & debugging|Handle empty input and bad integers|Validate session lengths without crashing
Modules & imports|Move helper functions to a module|Separate your menu from data storage
Files & JSON|Save and reload a list of dictionaries|Persist sessions in a JSON file
Testing with pytest|Test a median function on five inputs|Write tests for totals and invalid minutes
Classes & objects|Model a book with borrow and return methods|Create a Session class and test its methods
Programming checkpoint|Build a contact book from scratch|Document and commit the finished tracker
Big O & growth rates|Count operations in one loop and nested loops|Compare list and set membership on 3 input sizes
Arrays & indexing|Running Sum of 1d Array|Trace prefix sums and answer five range queries
Hash sets|Contains Duplicate|Contrast sorting with set membership
Frequency maps|Valid Anagram|Draw collisions and explain average lookup cost
Complement lookup|Two Sum|Trace a one-pass map on repeated numbers
Grouping by key|Group Anagrams|Compare sorted keys with count tuples
Array checkpoint|Majority Element|Explain two previous solutions without notes
Sorting & stability|Merge Sorted Array|Implement insertion sort and trace each pass
Two pointers|Valid Palindrome|Define the invariant before moving either pointer
Opposite ends|Container With Most Water|Explain why moving the shorter side is safe
Running minimum & windows|Best Time to Buy and Sell Stock|Explain a running minimum and test a falling market
Variable windows|Longest Substring Without Repeating Characters|Track the left boundary for abba
Binary search|Binary Search|Prove the interval shrinks for even lengths
Search checkpoint|Search Insert Position|Implement lower bound and test duplicates
Stacks|Valid Parentheses|Trace bracket matching with a Python list
Monotonic stacks|Daily Temperatures|Show why each index is popped at most once
Queues & deques|Implement Queue using Stacks|Simulate a first-in first-out job queue
Nodes & references|Reverse Linked List|Draw every pointer change on three nodes
Fast & slow pointers|Linked List Cycle|Explain a cycle using a circular track
Dummy nodes|Merge Two Sorted Lists|Test empty lists and shared values
List checkpoint|Middle of the Linked List|Compare insertion costs, then trace a recursive call
Recursion & tree depth|Maximum Depth of Binary Tree|Trace stack frames and base cases
Depth-first search|Invert Binary Tree|Write preorder and postorder traversals
Comparing trees|Same Tree|Test missing children on opposite sides
Breadth-first search|Binary Tree Level Order Traversal|Draw the queue after each level
Search tree bounds|Validate Binary Search Tree|Construct a counterexample to checking only parents
Priority queues|Kth Largest Element in an Array|Trace a min-heap of size k
Tree checkpoint|Top K Frequent Elements|Compare a heap with a full sort
Graph representations|Find if Path Exists in Graph|Convert an edge list into adjacency lists
Grid flood fill|Flood Fill|Test a single cell and unchanged color
Connected components|Number of Islands|Compare iterative DFS with recursion
Multi-source BFS|Rotting Oranges|Explain how the queue tracks minutes
Dependency ordering|Course Schedule|Draw indegrees and detect a cycle
Weighted paths|Network Delay Time|Run Dijkstra by hand on five nodes
Graph checkpoint|Max Area of Island|Explain when BFS gives shortest paths
Decision trees|Subsets|Draw take and skip branches for three items
Permutation search|Permutations|Explain when to undo a choice
Reusable choices|Combination Sum|Prune branches above target
Grid backtracking|Word Search|Restore cells after failed branches
Balanced generation|Generate Parentheses|State the prefix validity rule
Prefix trees|Implement Trie (Prefix Tree)|Compare prefix lookup with scanning all words
Recursion checkpoint|Letter Combinations of a Phone Number|Compute the number of possible outputs
Memoization|Climbing Stairs|Count repeated calls with and without caching
One-dimensional DP|Min Cost Climbing Stairs|Turn a recurrence into a table
Take or skip|House Robber|Explain why adjacent choices conflict
Unbounded choices|Coin Change|Show where greedy fails for coins 1, 3, 4
Grid DP|Unique Paths|Initialize the first row and column
String DP|Longest Common Subsequence|Fill a table for abc and ac
DP checkpoint|House Robber II|Separate the circular cases, then preview knapsack
Greedy reachability|Jump Game|Explain the farthest reachable index
Interval merging|Merge Intervals|Test nested and touching ranges
Interval scheduling|Non-overlapping Intervals|Justify choosing the earliest finish
Bit operations|Single Number|Demonstrate XOR cancellation in binary
Matrix traversal|Spiral Matrix|Walk a single row and a single column
Prefix & suffix products|Product of Array Except Self|Trace prefix and suffix products
Mixed checkpoint|Maximum Subarray|Compare brute force with a running best
Mock · Arrays|3Sum|Design a URL shortener and estimate daily writes
Mock · Search|Search in Rotated Sorted Array|Design autocomplete using a trie and cache
Mock · Windows|Minimum Size Subarray Sum|Design a per-user API rate limiter
Mock · Lists|Remove Nth Node From End of List|Design a least recently used cache
Mock · Trees|Diameter of Binary Tree|Design a threaded comment schema
Mock · Graphs|Clone Graph|Sketch a social graph and mutual friend query
Timed assessment 1|K Closest Points to Origin|Defend a heap versus sorting decision
Coding round 1|Longest Consecutive Sequence|Walk through your project architecture
Coding round 2|Evaluate Reverse Polish Notation|Explain process isolation and shared memory
Coding round 3|Binary Tree Right Side View|Trace a browser request through DNS and HTTP
Coding round 4|Pacific Atlantic Water Flow|Compare indexes for two query patterns
Coding round 5|Partition Equal Subset Sum|Discuss consistency for account balances
Coding round 6|Insert Interval|Explain retries and idempotent writes
Timed assessment 2|Task Scheduler|Score your last six mocks and rank weak areas
Final · Problem solving|Subarray Sum Equals K|Revisit the two weakest array patterns
Final · Data structures|Reorder List|Compare map, tree and heap trade-offs
Final · Algorithms|Decode Ways|Explain memoization with a worked example
Final · System design|LRU Cache|Present a 30-minute study tracker design
Final · Full simulation|Lowest Common Ancestor of a Binary Tree|Run a project deep dive and behavioral round
Readiness review|Solve an unseen medium under interview conditions|Review the solution and test a harder variant`.split('\n').map(row=>row.split('|'))
const track=`Install Git and configure your local author name|Initialize a repository and inspect git status|Stage a file and make your first commit|Read git diff and git log|Create a branch, change one line and merge it|Write a README for the menu|Replay your first week from the commit history|Learn sets, union and intersection|Build a truth table for AND and OR|Trace implications and their converses|Count ordered pairs and combinations|Compare powers of two and logarithms|Prove a sum by induction|Draw vertices, edges and paths|Create a study session table on paper|SQLBolt 1–2 · SELECT and filters|SQLBolt 3–5 · filter, sort and review|SQLBolt 6 · inner joins|SQLBolt 7–8 · outer joins and NULL|SQLBolt 10–11 · aggregation|SQLBolt 13–15 · insert, update and delete|Create a SQLite session database|Import your JSON sessions into SQLite|Add parameterized inserts|Query minutes by topic|Join sessions with a goals table|Index the topic column and inspect the query plan|Test rollback after an invalid import|Compare processes with threads|Draw stack and heap memory|Explain a race on a shared counter|Show lock ordering and deadlock|Explain spatial and temporal locality|Explain virtual memory and paging|Summarize concurrency with one example|Trace DNS to an IP address|Compare TCP and UDP|Label an HTTP request, response and status code|Sketch GET and POST routes for sessions|Create a virtual environment and install Flask|Return JSON from a local Flask route|Connect the route to SQLite|Implement GET /sessions|Implement POST /sessions|Validate malformed requests with 400 errors|Filter sessions by topic|Add dates and a weekly summary endpoint|Test routes with the Flask test client|Document five sample requests|Separate routes and database functions|Refactor duplicated validation|Compare composition with inheritance|Inject a test database|Handle missing records with 404|Test duplicate submissions|Demo your API from a clean database|Estimate storage for a million sessions|Draw a client, service and database|Compare vertical and horizontal scaling|Add a load balancer to your sketch|Cache summaries and plan invalidation|Compare replication with partitioning|Design asynchronous summary jobs|Define latency and throughput targets|Explain SQL versus document storage|Design pagination for changing data|Choose a rate limit and response code|Describe authentication and authorization|Plan logs and alerts without personal data|Review failure modes and recovery`.split('|')
const career=['Draft a one-page résumé with real skills','Write two project bullets with measured results','Record a 90-second project demo','Check README setup on a clean folder','Select a project for your portfolio','Match skills to three entry-level postings','Practice a 60-second introduction','Tell a story about a mistake and recovery','Describe disagreement and how you listened','Explain a time you worked through ambiguity','Describe ownership with a concrete result','Practice explaining a technical compromise','Write three questions for an interviewer','Review a recording for clarity and pacing','Redo your weakest mock with a peer','Prepare a project diagram and sample requests','Check résumé links and remove unsupported claims','Review interview logistics and editor shortcuts','Practice your introduction and two follow-ups','List suitable openings and plan the next 14 days']
const mins=[60,90,60,60,60,30]
const labels=['Learn','Practice','Build','Foundations','Recall','Review']

const checkpoint=[
'Rebuild the guessing game with three attempts and explain where the loop stops.',
'Load saved sessions and run five tests, including one with bad input.',
'Solve a new frequency-map problem and justify the cost of each lookup.',
'Show a shrinking search interval and a valid sliding window on paper.',
'Reverse a three-node list and explain why no link is lost.',
'Trace both traversal orders and justify the heap size for a top-k query.',
'Choose BFS or DFS for two different goals and explain when a node is visited.',
'Draw the decision tree, name a pruning rule and restore state on return.',
'State a recurrence, base cases, table order and space cost without hints.',
'Give a counterexample to a bad greedy rule and sketch a failure-safe API.',
'Review the timed assessment. Can you explain both approaches and name the edge case you missed?',
'Compare your last three mock scores and identify the weakest skill.',
'Solve a fresh medium, explain a trade-off and give a two-minute project tour.'
]
const drills=[
'Install Python 3 with IDLE. Open IDLE and choose File → New File. Type print("Hello, world!"), save as hello.py and press F5. Change the greeting and run it again.',
'Start with int(input()) and numeric inputs only. Use if, elif and else to cover all ranges. Leave non-numeric input for Day 9.',
'Trace one while loop and one for loop on paper. Use a fixed secret number for the game until you learn imports.',
'Give each function an input and a return value. Predict which variables will still exist after the call.',
'Try strip, lower and split on a sentence. Then use text[::-1] and explain the negative step.',
'Append minutes to a list, print the items in order and sum them. Try an empty list and repeated values. Compare with a tuple.',
'Without opening old code, plan the input, comparison and stop condition. Use the video only after your first attempt.',
'Create a list of records with topic and minutes. Use a set for unique topics and a dictionary for totals.',
'Trigger a ValueError, then catch just that error. Retry invalid input and reject minutes outside 1–360.',
'Create tracker.py with a totals function and import it from main.py. Keep all prompts inside main so tests can import functions safely.',
'Use with open and json.dump to save records. Load them with json.load after restarting. Check a missing file separately.',
'Install pytest with py -m pip install pytest. Put tests in test_tracker.py and run py -m pytest. Break one assertion deliberately.',
'Write a Session class with an initializer and one method. Compare it with a plain dictionary. Keep JSON records serializable.',
'Make a contact book with add, find and save. Use your tracker as a reference only after a first attempt.',
'Count operations for n, 2n and 4n. Compare constant, logarithmic, linear and quadratic growth. Distinguish extra memory from input size.'
]
const learnTips=[
'Write down what each key and value means. Trace duplicate keys, empty input and a missing target.',
'Draw the active interval. State what remains true when you move a boundary and why you can discard a region.',
'Trace each operation with a three-item example. Label the next element to leave or the next pointer to change.',
'Draw a small tree. Mark the visit order, what each call returns and which nodes occupy extra memory.',
'Choose an adjacency list or grid. Mark visited nodes, trace the frontier and count vertices and edges.',
'Sketch choices and a base case. Trace one successful path and one rejected path. Explain how you restore state.',
'Define one state in words, list base cases and transitions, then compute a tiny table before writing code.',
'Compare a straightforward baseline with a faster approach. Try to disprove the shortcut using a small counterexample.'
]
const prompt=['Which input exposed a mistake?','What would you explain differently tomorrow?','Which assumption did you test?','What became simpler after a second attempt?','Where did you need a hint?','What would break if the input doubled?','What can you now reproduce unaided?']
const prior=d=>d>7?d-7:Math.max(1,d-1)
function tasks(day){
 const j=day-1,[topic,problem,lab]=plan[j],mock=day>70,old=prior(day),check=day%7===0||day===90
 let learn=drills[j]||learnTips[week(day)-2]
 if(mock)learn='Start with the Google coaching clip. Rehearse a previous problem for 35 minutes, thinking aloud. Spend the rest of the hour on your weakest scoring category. Save today’s solution and topic notes until after the mock.'
 else if(day>15)learn='Watch the lesson segment, then close the player. '+learn+' Recreate the example in Python. Use the reading for details.'
 const focus={
16:'Write prefix[0] = 0. Compute cumulative totals for [2, 5, 1]. Find the sum of positions 2–3 by subtraction.',
22:'Insert the next number into an already sorted prefix. Trace [4, 2, 2, 1] and distinguish the two equal elements.',
25:'Track the cheapest earlier price. Explain why a sale must follow a purchase. Compare that changing interval with a fixed window.',
30:'Keep indices of unresolved temperatures. Pop colder days only when a strictly warmer one arrives.',
33:'Advance one pointer once and the other twice. Explain when each can safely move and why two runners meet in a cycle.',
36:'Start with the tree basics clip. Trace a leaf, then a root with two children. Write the empty-tree base case before the recursive step.',
39:'Use a deque. Record the queue length before each level and process exactly that many nodes.',
47:'Draw prerequisites as directed edges. Repeatedly remove any node with zero incoming edges. What would leave you stuck?',
48:'Run Dijkstra on four nodes with nonnegative weights. Explain why the smallest tentative distance is processed first.',
55:'Draw a prefix tree for car, cat and cart. Mark complete words separately from prefixes.',
60:'Trace bestSum on target 6 with coins 1, 3 and 4. Translate the recurrence into Python and minimize the count rather than storing lists.',
67:'Write two small integers in binary. Use XOR to cancel equal values and explain why order does not matter.',
68:'Keep four boundaries and trace a 2 by 3 matrix. Check remaining bounds before reversing direction.',
69:'Watch prefix sums first. Replace addition with multiplication and combine the products to the left and right of each position. Test two zeros.'
 }
 if(focus[day])learn=focus[day]+' Recreate the idea in Python and state the cost.'
 if(day===6)learn+=' Use a loop to keep the two largest different values. Do not rely on sets yet.'
 if(day===8)learn='Start with the set basics clip. '+learn
 if(day===25)learn='Compare a window of exactly three prices with a buy and sell pair at any distance. Try a running minimum on [7, 2, 6, 1]. Keep the full stock walkthrough for after practice.'
 if(day===35)learn='Draw lists of lengths 1, 2, 3 and 4. Predict where slow and fast pointers finish. Check the second middle for even lengths.'
 if(day===39)learn='Start with the BFS lecture. Draw a tree as a graph, then use a queue to visit one level at a time. Save the problem solution for later.'
 if(day===49)learn='Compare a queue with a stack on the same unweighted grid. Explain why BFS reaches the nearest goal first. Then count component sizes.'
 if(day===60)learn='Review the memoization recipe. For target 6 and coins 1, 3 and 4, write the possible first choices. Define a state for the remaining amount, including zero and impossible amounts. Write the recurrence in Python.'
 if(day===70)learn='Trace a one-dimensional recurrence on a small example. Explain which previous values have to survive. Practice summarizing one pattern from each of the last four weeks.'
 let practice=mock?'Use 45 minutes in a blank editor. Ask about constraints, describe a baseline, code aloud and test. Then use 45 minutes to compare approaches and score correctness, complexity, communication and testing from 0 to 5 each. Record hints.':day<15?'First write two input and output examples. Code from memory, run both examples and test a boundary. Change one requirement and repeat.':'Try for 30 minutes before viewing the walkthrough. Write a simple solution first, improve it, then close the video and recode. Explain time and space costs and test three cases.'
 if(day===1)practice='Ask for a name with input("Name? ") and print a greeting. Try a city, a blank string and a number. Use the second video for numeric conversion before Day 2.'
 if(day===77||day===84){
 learn='Read the Amazon assessment guide. Practice the editor on a familiar example, then write a timing plan. Save both new questions for the next block. The Google clip is optional communication practice.'
 practice='Set a separate 70-minute countdown. Budget 20 minutes for Q1, 40 for Q2 and 10 for testing. Use no hints. Spend the last 20 minutes of this block scoring each attempt and logging missed cases. This is a practice format. Follow your invitation for actual timing.'
 }
 if(day===90)practice='Open the final question. If you already know it, use the backup. If both are familiar, choose an unseen medium from the roadmap. '+practice
 let project=day===1?'Ask for name, city and learning goal. Print them together using an f-string. Save intro.py and test two names.':day<=14?'Add a small working example. Test a normal case and a boundary and save the file locally.':day<71?'Work through this extension on paper, then verify it with a small Python example. Explain one failure case. The walkthrough is a comparison for today’s problem.':'Spend 10 minutes on requirements and assumptions, 30 minutes on a diagram or example and 20 minutes explaining trade-offs and a failure case aloud.'
 if(day===6)project='Use a loop and a list of positive minute counts. Offer add, list and quit. Test three entries and an empty list. On Day 8 you will attach topics.'
 if(day===8)project='Change each session to a dictionary with topic and minutes. Use three records with two distinct topics. Print minutes per topic and verify the grand total.'
 if(day===35)project='Compare inserting at the head of a Python list and a linked list. Then spend 20 minutes on the recursion preview. Trace countdown(3) until zero and mark each return.'
 if(day===63)project='Spend 35 minutes on the two circular cases. For the remaining 25 minutes, trace a knapsack example with two items. For each item compare skipping it with taking it once. Save this table for the mixed mocks.'
 if(day===84)project='Use your journal to compare the last six coding rounds. List the errors that cost you the most time. Recode one failed case and schedule a second attempt.'
 if(day===90)project='Reconstruct the solution to the problem you actually attempted. Change a constraint and extend your tests. Finish by giving a two-minute project tour. Record independent solves, hints and what to practice next.'
 let aux=day<8?'Practice in a local folder. Skip remote publishing steps. Save the commands and check git status.':day<15?'Work two examples by hand and check one with Python. Explain the rule in one sentence.':day<22?'Solve the linked SQL exercises, then write the equivalent query for a sessions table with id, topic and minutes. Some SQL examples use MySQL. Use SQLite syntax in your project.':day<29?'Use a local tracker.db file and Python sqlite3. Test the result on three sessions and an empty database. Keep user data in SQL parameters.':day<40?'Draw a small example and explain what changes at each step. Relate it to running your tracker.':day<57?'Extend the study tracker with plain Flask and sqlite3. The video illustrates the concept, sometimes with extensions. Follow the current Flask docs for code. Test both success and failure locally.':day<=70?'Apply this to the study tracker. Draw one request, choose a simple design and explain when a more complex one would help.':'Write a concrete draft and rehearse it. Use real coursework or personal projects. For stories, cover situation, task, action and result. Never invent experience or metrics.'
 const specific={
 18:'Sketch goals(topic, target_minutes) alongside sessions. Join on topic. Predict what happens to a goal with no matching session.',
 23:'Load the JSON records from Day 11. Use executemany with ? placeholders for topic and minutes. Compare row counts before and after importing into a test database.',
 27:'Run EXPLAIN QUERY PLAN SELECT * FROM sessions WHERE topic = ? with a bound topic. Create an index on sessions(topic), repeat and compare. A small table may still be scanned.',
 28:'In a test database insert two records within one transaction. Set the second topic to NULL so the NOT NULL constraint fails. Catch the error outside the transaction and verify neither row was committed.',
 54:'Add GET /sessions/<int:id>. Test a known id and a missing one. Return JSON with status 404 only for the missing record.',
 83:'Write one question each about team priorities, support for new engineers and how success is evaluated. Use the linked question bank for ideas.',
 1:'Install Git from git-scm.com. Open Git Bash, run git --version, then follow the setup guide to configure your name and email locally.',6:'Write a README.md with a heading, the command to run your menu and one sample input. Preview the Markdown.',12:'Halve 32 repeatedly until you reach 1. Count the steps. Repeat with 64 and relate this to binary search.',15:'Sketch sessions(id, topic, minutes). Give each row a unique id and explain what should happen if minutes is negative.',22:'Create tracker.db with sessions(id INTEGER PRIMARY KEY, topic TEXT NOT NULL, minutes INTEGER NOT NULL). Insert two sample rows and confirm they persist after reopening.',26:'Create goals(topic, target_minutes). Join it with session totals. Use a left join to keep goals with no sessions.',40:'In the project folder run py -m venv .venv. Install Flask with .venv\\Scripts\\python.exe -m pip install Flask. Use that interpreter for the project.',41:'Build a local GET /health route returning a dictionary with status set to ok. Verify JSON in the browser.',46:'Use request.args.get("topic") and a parameterized query. Compare missing, matching and unknown topics.',47:'Add a date column first. Give test rows dates in two weeks, then group by week and sum minutes. Check totals by hand.',55:'Send the same request twice in a test database. Document whether to reject or reuse a duplicate and why.',75:'Choose your strongest project, write a two-sentence overview and check the demo locally. Publishing is optional.'}
 return [
 [day===1?'Set up Python & write your first program':day===77||day===84?'Assessment warm-up':mock?'Mock warm-up · '+topic:topic+' · guided study',learn],
 [day===1?'Variables, input & output':day===77||day===84?'Two coding problems · 70 minutes + review':problem,practice],
 [lab,project],
 [track[j]||career[j-70],specific[day]||aux],
 [day===1?'Rebuild your script from memory':old===77||old===84?'Retry the harder assessment problem':'Redo '+plan[old-1][1],'Revisit Day '+old+' without looking at your code. Spend 35 minutes rebuilding, 15 testing a changed requirement and 10 explaining the difference. Use the linked reference only after trying.'],
 [check?'Score your progress & plan corrections':'Write your daily learning log',check?checkpoint[week(day)]+' Record the result below. If you needed hints, schedule another attempt in your next review.':'Explain '+topic.toLowerCase()+' in three sentences. '+prompt[j%7]+' Save an example and a question below. The study clip is optional after the first viewing.']
 ]
}


const guides=[
 {
  "learn": [
   "JP7ITIXGpHk",
   24
  ],
  "notes": "https://www.python.org/about/gettingstarted/",
  "more": "https://cs50.harvard.edu/python/notes/0/",
  "practice": "https://cs50.harvard.edu/python/notes/0/",
  "walk": [
   "JP7ITIXGpHk",
   736
  ],
  "build": [
   "JP7ITIXGpHk",
   2590
  ],
  "foundation": [
   "mAFoROnOfHs",
   577
  ],
  "ref": "https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup",
  "lab": "https://cs50.harvard.edu/python/notes/0/"
 },
 {
  "learn": [
   "_b6NgY_pMdw",
   24
  ],
  "notes": "https://docs.python.org/3/tutorial/controlflow.html#if-statements",
  "more": "https://cs50.harvard.edu/python/notes/1/",
  "practice": "https://docs.python.org/3/tutorial/controlflow.html#if-statements",
  "walk": [
   "_b6NgY_pMdw",
   2056
  ],
  "build": [
   "_b6NgY_pMdw",
   1728
  ],
  "foundation": [
   "mAFoROnOfHs",
   881
  ],
  "ref": "https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository",
  "lab": "https://docs.python.org/3/tutorial/controlflow.html#if-statements"
 },
 {
  "learn": [
   "-7xg8pGcP6w",
   204
  ],
  "notes": "https://docs.python.org/3/tutorial/controlflow.html#for-statements",
  "more": "https://cs50.harvard.edu/python/notes/2/",
  "practice": "https://docs.python.org/3/tutorial/controlflow.html#for-statements",
  "walk": [
   "-7xg8pGcP6w",
   981
  ],
  "build": [
   "-7xg8pGcP6w",
   1620
  ],
  "foundation": [
   "mAFoROnOfHs",
   1303
  ],
  "ref": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
  "lab": "https://docs.python.org/3/tutorial/controlflow.html#for-statements"
 },
 {
  "learn": [
   "JP7ITIXGpHk",
   5174
  ],
  "notes": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
  "more": "https://cs50.harvard.edu/python/notes/0/",
  "practice": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
  "walk": [
   "JP7ITIXGpHk",
   6077
  ],
  "build": [
   "JP7ITIXGpHk",
   5941
  ],
  "foundation": [
   "mAFoROnOfHs",
   2390
  ],
  "ref": "https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History",
  "lab": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions"
 },
 {
  "learn": [
   "JP7ITIXGpHk",
   2704
  ],
  "notes": "https://docs.python.org/3/tutorial/introduction.html#text",
  "more": "https://cs50.harvard.edu/python/notes/0/",
  "practice": "https://docs.python.org/3/tutorial/introduction.html#text",
  "walk": [
   "ErgSKwpEEDs",
   131
  ],
  "build": [
   "JP7ITIXGpHk",
   3470
  ],
  "foundation": [
   "mAFoROnOfHs",
   2458
  ],
  "ref": "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging",
  "lab": "https://docs.python.org/3/tutorial/introduction.html#text"
 },
 {
  "learn": [
   "-7xg8pGcP6w",
   2099
  ],
  "notes": "https://docs.python.org/3/tutorial/introduction.html#lists",
  "more": "https://cs50.harvard.edu/python/notes/2/",
  "practice": "https://docs.python.org/3/tutorial/introduction.html#lists",
  "walk": [
   "-7xg8pGcP6w",
   2436
  ],
  "build": [
   "-7xg8pGcP6w",
   2099
  ],
  "foundation": [
   "LxeclcePg-c",
   101
  ],
  "ref": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
  "lab": "https://docs.python.org/3/tutorial/introduction.html#lists"
 },
 {
  "learn": [
   "-7xg8pGcP6w",
   1620
  ],
  "notes": "https://docs.python.org/3/tutorial/controlflow.html",
  "more": "https://cs50.harvard.edu/python/notes/2/",
  "practice": "https://docs.python.org/3/tutorial/controlflow.html",
  "walk": [
   "-7xg8pGcP6w",
   204
  ],
  "build": [
   "JP7ITIXGpHk",
   455
  ],
  "foundation": [
   "mAFoROnOfHs",
   3266
  ],
  "ref": "https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History",
  "lab": "https://docs.python.org/3/tutorial/controlflow.html"
 },
 {
  "learn": [
   "-7xg8pGcP6w",
   2747
  ],
  "notes": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
  "more": "https://cs50.harvard.edu/python/notes/2/",
  "practice": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
  "walk": [
   "-7xg8pGcP6w",
   3422
  ],
  "build": [
   "-7xg8pGcP6w",
   3422
  ],
  "foundation": [
   "2SpuBqvNjHI",
   225
  ],
  "ref": "https://discrete.openmathbooks.org/dmoi3/sec_intro-sets.html",
  "lab": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
 },
 {
  "learn": [
   "LW7g1169v7w",
   532
  ],
  "notes": "https://docs.python.org/3/tutorial/errors.html#handling-exceptions",
  "more": "https://cs50.harvard.edu/python/notes/3/",
  "practice": "https://docs.python.org/3/tutorial/errors.html#handling-exceptions",
  "walk": [
   "LW7g1169v7w",
   1360
  ],
  "build": [
   "LW7g1169v7w",
   1790
  ],
  "foundation": [
   "UiGu57JzLkE",
   140
  ],
  "ref": "https://discrete.openmathbooks.org/dmoi3/sec_intro-statements.html",
  "lab": "https://docs.python.org/3/tutorial/errors.html#handling-exceptions"
 },
 {
  "learn": [
   "MztLZWibctI",
   54
  ],
  "notes": "https://docs.python.org/3/tutorial/modules.html",
  "more": "https://cs50.harvard.edu/python/notes/4/",
  "practice": "https://docs.python.org/3/tutorial/modules.html",
  "walk": [
   "MztLZWibctI",
   4206
  ],
  "build": [
   "MztLZWibctI",
   4206
  ],
  "foundation": [
   "UiGu57JzLkE",
   370
  ],
  "ref": "https://discrete.openmathbooks.org/dmoi3/sec_intro-statements.html",
  "lab": "https://docs.python.org/3/tutorial/modules.html"
 },
 {
  "learn": [
   "KD-Yoel6EVQ",
   354
  ],
  "notes": "https://docs.python.org/3/tutorial/inputoutput.html#saving-structured-data-with-json",
  "more": "https://cs50.harvard.edu/python/notes/6/",
  "practice": "https://docs.python.org/3/tutorial/inputoutput.html#saving-structured-data-with-json",
  "walk": [
   "9N6a-VLBa2I",
   424
  ],
  "build": [
   "vrs5MVYkats",
   290
  ],
  "foundation": [
   "G9JxuWk7BDA",
   2768
  ],
  "ref": "https://discrete.openmathbooks.org/dmoi3/sec_counting-addmult.html",
  "lab": "https://docs.python.org/3/tutorial/inputoutput.html#saving-structured-data-with-json"
 },
 {
  "learn": [
   "tIrcxwLqzjQ",
   620
  ],
  "notes": "https://docs.pytest.org/en/stable/getting-started.html",
  "more": "https://cs50.harvard.edu/python/notes/5/",
  "practice": "https://docs.pytest.org/en/stable/getting-started.html",
  "walk": [
   "tIrcxwLqzjQ",
   1018
  ],
  "build": [
   "tIrcxwLqzjQ",
   2153
  ],
  "foundation": [
   "BgLTDT03QtU",
   645
  ],
  "ref": "https://www.techinterviewhandbook.org/algorithms/sorting-searching/",
  "lab": "https://docs.pytest.org/en/stable/how-to/assert.html"
 },
 {
  "learn": [
   "e4fwY9ZsxPw",
   1605
  ],
  "notes": "https://docs.python.org/3/tutorial/classes.html",
  "more": "https://cs50.harvard.edu/python/notes/8/",
  "practice": "https://docs.python.org/3/tutorial/classes.html",
  "walk": [
   "e4fwY9ZsxPw",
   2358
  ],
  "build": [
   "e4fwY9ZsxPw",
   4273
  ],
  "foundation": [
   "dMn5w4_ztSw",
   102
  ],
  "ref": "https://discrete.openmathbooks.org/dmoi3/sec_seq-induction.html",
  "lab": "https://docs.python.org/3/tutorial/classes.html"
 },
 {
  "learn": [
   "-7xg8pGcP6w",
   3422
  ],
  "notes": "https://docs.python.org/3/tutorial/datastructures.html",
  "more": "https://cs50.harvard.edu/python/notes/2/",
  "practice": "https://docs.python.org/3/tutorial/datastructures.html",
  "walk": [
   "-7xg8pGcP6w",
   2747
  ],
  "build": [
   "tIrcxwLqzjQ",
   1718
  ],
  "foundation": [
   "UwYJUKVc-Hs",
   9524
  ],
  "ref": "https://discrete.openmathbooks.org/dmoi3/sec_gt-intro.html",
  "lab": "https://docs.python.org/3/tutorial/datastructures.html"
 },
 {
  "learn": [
   "ybe6EGe_wjo",
   175
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/array/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-1-algorithms-and-computation/",
  "practice": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-1-algorithms-and-computation/",
  "walk": [
   "pkYVOmU3MgA",
   3052
  ],
  "build": [
   "BgLTDT03QtU",
   175
  ],
  "foundation": [
   "HXV3zeQKqGY",
   1390
  ],
  "ref": "https://www.sqlite.org/lang_createtable.html",
  "lab": "https://www.techinterviewhandbook.org/algorithms/array/"
 },
 {
  "learn": [
   "ADWPbock-7U",
   2053
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/array/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-2-data-structures-and-dynamic-arrays/",
  "practice": "https://leetcode.com/problems/running-sum-of-1d-array/",
  "walk": [
   "fFJaIDUKDoA",
   113
  ],
  "build": [
   "fFJaIDUKDoA",
   321
  ],
  "foundation": [
   "HXV3zeQKqGY",
   6971
  ],
  "ref": "https://sqlbolt.com/lesson/select_queries_introduction",
  "lab": "https://www.techinterviewhandbook.org/algorithms/array/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/1400-1499/1480.Running%20Sum%20of%201d%20Array/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   331
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/hash-table/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-4-hashing/",
  "practice": "https://leetcode.com/problems/contains-duplicate/",
  "walk": [
   "3OamzN90kPg",
   75
  ],
  "build": [
   "ADWPbock-7U",
   3528
  ],
  "foundation": [
   "byHcYRpMgI4",
   3507
  ],
  "ref": "https://sqlbolt.com/lesson/filtering_sorting_query_results",
  "lab": "https://www.techinterviewhandbook.org/algorithms/hash-table/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0217.Contains%20Duplicate/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   583
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/string/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-4-hashing/",
  "practice": "https://leetcode.com/problems/valid-anagram/",
  "walk": [
   "9UtInBqnCgA",
   95
  ],
  "build": [
   "pkYVOmU3MgA",
   18187
  ],
  "foundation": [
   "HXV3zeQKqGY",
   10896
  ],
  "ref": "https://sqlbolt.com/lesson/select_queries_with_joins",
  "lab": "https://www.techinterviewhandbook.org/algorithms/string/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0242.Valid%20Anagram/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   769
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/hash-table/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-4-hashing/",
  "practice": "https://leetcode.com/problems/two-sum/",
  "walk": [
   "KLlXCFG5TnA",
   110
  ],
  "build": [
   "KLlXCFG5TnA",
   414
  ],
  "foundation": [
   "Gz9nhdx449k",
   133
  ],
  "ref": "https://sqlbolt.com/lesson/select_queries_with_outer_joins",
  "lab": "https://www.techinterviewhandbook.org/algorithms/hash-table/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0001.Two%20Sum/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   1314
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/string/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-4-hashing/",
  "practice": "https://leetcode.com/problems/group-anagrams/",
  "walk": [
   "vzdNOK2oB2E",
   275
  ],
  "build": [
   "vzdNOK2oB2E",
   275
  ],
  "foundation": [
   "SvJLXj05cow",
   4
  ],
  "ref": "https://sqlbolt.com/lesson/select_queries_with_aggregates",
  "lab": "https://www.techinterviewhandbook.org/algorithms/string/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0049.Group%20Anagrams/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   3528
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/array/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-3-sets-and-sorting/",
  "practice": "https://leetcode.com/problems/majority-element/",
  "walk": [
   "7pnhv842keE",
   100
  ],
  "build": [
   "7pnhv842keE",
   755
  ],
  "foundation": [
   "HXV3zeQKqGY",
   6491
  ],
  "ref": "https://sqlbolt.com/lesson/inserting_rows",
  "lab": "https://www.techinterviewhandbook.org/algorithms/array/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0169.Majority%20Element/README_EN.md"
 },
 {
  "learn": [
   "ybe6EGe_wjo",
   7229
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/sorting-searching/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-3-sets-and-sorting/",
  "practice": "https://leetcode.com/problems/merge-sorted-array/",
  "walk": [
   "P1Ic85RarKY",
   330
  ],
  "build": [
   "pkYVOmU3MgA",
   19007
  ],
  "foundation": [
   "byHcYRpMgI4",
   1059
  ],
  "ref": "https://docs.python.org/3/library/sqlite3.html#tutorial",
  "lab": "https://www.techinterviewhandbook.org/algorithms/sorting-searching/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0088.Merge%20Sorted%20Array/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   4452
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/string/",
  "more": "https://www.techinterviewhandbook.org/algorithms/string/",
  "practice": "https://leetcode.com/problems/valid-palindrome/",
  "walk": [
   "jJXJ16kPFWg",
   100
  ],
  "build": [
   "jJXJ16kPFWg",
   575
  ],
  "foundation": [
   "byHcYRpMgI4",
   1885
  ],
  "ref": "https://docs.python.org/3/library/sqlite3.html#sqlite3.Cursor.executemany",
  "lab": "https://www.techinterviewhandbook.org/algorithms/string/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0125.Valid%20Palindrome/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   4678
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/array/",
  "more": "https://www.techinterviewhandbook.org/algorithms/array/",
  "practice": "https://leetcode.com/problems/container-with-most-water/",
  "walk": [
   "UuiTKBwPgAo",
   325
  ],
  "build": [
   "UuiTKBwPgAo",
   570
  ],
  "foundation": [
   "bAgaCqMGViI",
   129
  ],
  "ref": "https://docs.python.org/3/library/sqlite3.html#how-to-use-placeholders-to-bind-values-in-sql-queries",
  "lab": "https://www.techinterviewhandbook.org/algorithms/array/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0011.Container%20With%20Most%20Water/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   6120
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/array/",
  "more": "https://www.techinterviewhandbook.org/algorithms/array/",
  "practice": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
  "walk": [
   "1pkOgXD63yU",
   52
  ],
  "build": [
   "1pkOgXD63yU",
   340
  ],
  "foundation": [
   "RGIVS8RGBaI",
   349
  ],
  "ref": "https://www.sqlite.org/lang_aggfunc.html",
  "lab": "https://www.techinterviewhandbook.org/algorithms/array/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0121.Best%20Time%20to%20Buy%20and%20Sell%20Stock/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   6446
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/string/",
  "more": "https://www.techinterviewhandbook.org/algorithms/string/",
  "practice": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
  "walk": [
   "wiGpQwVHdE0",
   280
  ],
  "build": [
   "wiGpQwVHdE0",
   280
  ],
  "foundation": [
   "HXV3zeQKqGY",
   10896
  ],
  "ref": "https://sqlbolt.com/lesson/select_queries_with_joins",
  "lab": "https://www.techinterviewhandbook.org/algorithms/string/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0003.Longest%20Substring%20Without%20Repeating%20Characters/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   11111
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/sorting-searching/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-3-sets-and-sorting/",
  "practice": "https://leetcode.com/problems/binary-search/",
  "walk": [
   "s4DPM8ct1pI",
   58
  ],
  "build": [
   "s4DPM8ct1pI",
   310
  ],
  "foundation": [
   "BIlFTFrEFOI",
   64
  ],
  "ref": "https://www.sqlite.org/eqp.html",
  "lab": "https://www.techinterviewhandbook.org/algorithms/sorting-searching/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0704.Binary%20Search/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   11603
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/sorting-searching/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-3-sets-and-sorting/",
  "practice": "https://leetcode.com/problems/search-insert-position/",
  "walk": [
   "K-RYzDZkzCI",
   515
  ],
  "build": [
   "K-RYzDZkzCI",
   515
  ],
  "foundation": [
   "bAgaCqMGViI",
   194
  ],
  "ref": "https://docs.python.org/3/library/sqlite3.html#how-to-use-the-connection-context-manager",
  "lab": "https://www.techinterviewhandbook.org/algorithms/sorting-searching/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0035.Search%20Insert%20Position/README_EN.md"
 },
 {
  "learn": [
   "ybe6EGe_wjo",
   1634
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/stack/",
  "more": "https://www.techinterviewhandbook.org/algorithms/stack/",
  "practice": "https://leetcode.com/problems/valid-parentheses/",
  "walk": [
   "WTzjTskDFMg",
   85
  ],
  "build": [
   "WTzjTskDFMg",
   440
  ],
  "foundation": [
   "mBCMbR8AHxg",
   456
  ],
  "ref": "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf",
  "lab": "https://www.techinterviewhandbook.org/algorithms/stack/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0020.Valid%20Parentheses/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   9203
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/stack/",
  "more": "https://www.techinterviewhandbook.org/algorithms/stack/",
  "practice": "https://leetcode.com/problems/daily-temperatures/",
  "walk": [
   "cTBiBSnjO3c",
   111
  ],
  "build": [
   "cTBiBSnjO3c",
   565
  ],
  "foundation": [
   "5OJRqkYbK-4",
   51
  ],
  "ref": "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf",
  "lab": "https://www.techinterviewhandbook.org/algorithms/stack/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0739.Daily%20Temperatures/README_EN.md"
 },
 {
  "learn": [
   "ybe6EGe_wjo",
   2100
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/queue/",
  "more": "https://www.techinterviewhandbook.org/algorithms/queue/",
  "practice": "https://leetcode.com/problems/implement-queue-using-stacks/",
  "walk": [
   "eanwa3ht3YQ",
   36
  ],
  "build": [
   "eanwa3ht3YQ",
   731
  ],
  "foundation": [
   "AtwQIoGIuMk",
   156
  ],
  "ref": "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf",
  "lab": "https://www.techinterviewhandbook.org/algorithms/queue/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0232.Implement%20Queue%20using%20Stacks/README_EN.md"
 },
 {
  "learn": [
   "ybe6EGe_wjo",
   1160
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "more": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "practice": "https://leetcode.com/problems/reverse-linked-list/",
  "walk": [
   "G0_I-ZF0S38",
   50
  ],
  "build": [
   "G0_I-ZF0S38",
   180
  ],
  "foundation": [
   "8XBtAjKwCm4",
   1718
  ],
  "ref": "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf",
  "lab": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0206.Reverse%20Linked%20List/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   14469
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "more": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "practice": "https://leetcode.com/problems/linked-list-cycle/",
  "walk": [
   "gBTe7lFR3vc",
   214
  ],
  "build": [
   "gBTe7lFR3vc",
   562
  ],
  "foundation": [
   "E6QATWzjWZU",
   128
  ],
  "ref": "https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf",
  "lab": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0141.Linked%20List%20Cycle/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   14173
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "more": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "practice": "https://leetcode.com/problems/merge-two-sorted-lists/",
  "walk": [
   "XIdigk956u0",
   195
  ],
  "build": [
   "XIdigk956u0",
   195
  ],
  "foundation": [
   "8XBtAjKwCm4",
   2493
  ],
  "ref": "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf",
  "lab": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0021.Merge%20Two%20Sorted%20Lists/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   15996
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "more": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "practice": "https://leetcode.com/problems/middle-of-the-linked-list/",
  "walk": [
   "A2_ldqM4QcY",
   30
  ],
  "build": [
   "A2_ldqM4QcY",
   235
  ],
  "foundation": [
   "mBCMbR8AHxg",
   1003
  ],
  "ref": "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf",
  "lab": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0800-0899/0876.Middle%20of%20the%20Linked%20List/README_EN.md"
 },
 {
  "learn": [
   "ybe6EGe_wjo",
   5850
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-6-binary-trees-part-1/",
  "practice": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
  "walk": [
   "hTM3phVI6YQ",
   88
  ],
  "build": [
   "hTM3phVI6YQ",
   88
  ],
  "foundation": [
   "3rfLhqRrBn0",
   10810
  ],
  "ref": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name",
  "lab": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0104.Maximum%20Depth%20of%20Binary%20Tree/README_EN.md"
 },
 {
  "learn": [
   "pkYVOmU3MgA",
   12436
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-6-binary-trees-part-1/",
  "practice": "https://leetcode.com/problems/invert-binary-tree/",
  "walk": [
   "OnSn2XEQ4MY",
   125
  ],
  "build": [
   "OnSn2XEQ4MY",
   125
  ],
  "foundation": [
   "uTca_LFra94",
   1630
  ],
  "ref": "https://developer.mozilla.org/en-US/docs/Glossary/UDP",
  "lab": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0226.Invert%20Binary%20Tree/README_EN.md"
 },
 {
  "learn": [
   "pkYVOmU3MgA",
   12436
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-6-binary-trees-part-1/",
  "practice": "https://leetcode.com/problems/same-tree/",
  "walk": [
   "vRbbcKXCxOw",
   75
  ],
  "build": [
   "vRbbcKXCxOw",
   267
  ],
  "foundation": [
   "qmpUfWN7hh4",
   26
  ],
  "ref": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages",
  "lab": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0100.Same%20Tree/README_EN.md"
 },
 {
  "learn": [
   "pkYVOmU3MgA",
   33357
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-9-breadth-first-search/",
  "practice": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
  "walk": [
   "2_tm34ZtYT4",
   39
  ],
  "build": [
   "2_tm34ZtYT4",
   296
  ],
  "foundation": [
   "KIH8GZ1wHr4",
   40
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/quickstart/#http-methods",
  "lab": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0102.Binary%20Tree%20Level%20Order%20Traversal/README_EN.md"
 },
 {
  "learn": [
   "pkYVOmU3MgA",
   12970
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-6-binary-trees-part-1/",
  "practice": "https://leetcode.com/problems/validate-binary-search-tree/",
  "walk": [
   "s6ATEkipzow",
   80
  ],
  "build": [
   "s6ATEkipzow",
   405
  ],
  "foundation": [
   "z3YMz-Gocmw",
   267
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/installation/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0098.Validate%20Binary%20Search%20Tree/README_EN.md"
 },
 {
  "learn": [
   "ybe6EGe_wjo",
   4308
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/heap/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-8-binary-heaps/",
  "practice": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
  "walk": [
   "XEmy13g1Qxc",
   219
  ],
  "build": [
   "E2v9hBgG6gE",
   115
  ],
  "foundation": [
   "GMppyAPbLYk",
   813
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/quickstart/#apis-with-json",
  "lab": "https://www.techinterviewhandbook.org/algorithms/heap/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0215.Kth%20Largest%20Element%20in%20an%20Array/README_EN.md"
 },
 {
  "learn": [
   "E2v9hBgG6gE",
   796
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/heap/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-8-binary-heaps/",
  "practice": "https://leetcode.com/problems/top-k-frequent-elements/",
  "walk": [
   "YPTqKIgVk-k",
   178
  ],
  "build": [
   "YPTqKIgVk-k",
   582
  ],
  "foundation": [
   "tPxUSWTvZAs",
   296
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/tutorial/database/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/heap/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0347.Top%20K%20Frequent%20Elements/README_EN.md"
 },
 {
  "learn": [
   "pkYVOmU3MgA",
   31860
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-9-breadth-first-search/",
  "practice": "https://leetcode.com/problems/find-if-path-exists-in-graph/",
  "walk": [
   "knLFe7hEp3Y",
   98
  ],
  "build": [
   "knLFe7hEp3Y",
   509
  ],
  "foundation": [
   "KIH8GZ1wHr4",
   40
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/quickstart/#routing",
  "lab": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1971.Find%20if%20Path%20Exists%20in%20Graph/README_EN.md"
 },
 {
  "learn": [
   "pkYVOmU3MgA",
   34648
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-10-depth-first-search/",
  "practice": "https://leetcode.com/problems/flood-fill/",
  "walk": [
   "IJnifejnFSQ",
   118
  ],
  "build": [
   "IJnifejnFSQ",
   213
  ],
  "foundation": [
   "KIH8GZ1wHr4",
   260
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/quickstart/#the-request-object",
  "lab": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0733.Flood%20Fill/README_EN.md"
 },
 {
  "learn": [
   "pkYVOmU3MgA",
   34648
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-10-depth-first-search/",
  "practice": "https://leetcode.com/problems/number-of-islands/",
  "walk": [
   "pV2kpPD66nE",
   300
  ],
  "build": [
   "pV2kpPD66nE",
   300
  ],
  "foundation": [
   "qmpUfWN7hh4",
   62
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/errorhandling/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0200.Number%20of%20Islands/README_EN.md"
 },
 {
  "learn": [
   "pkYVOmU3MgA",
   33357
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-9-breadth-first-search/",
  "practice": "https://leetcode.com/problems/rotting-oranges/",
  "walk": [
   "y704fEOx0s0",
   125
  ],
  "build": [
   "y704fEOx0s0",
   365
  ],
  "foundation": [
   "yNjn_c_ovIY",
   83
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/quickstart/#accessing-request-data",
  "lab": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0994.Rotting%20Oranges/README_EN.md"
 },
 {
  "learn": [
   "cIBFEhD77b4",
   22
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-10-depth-first-search/",
  "practice": "https://leetcode.com/problems/course-schedule/",
  "walk": [
   "EgI5nU9etnU",
   100
  ],
  "build": [
   "EgI5nU9etnU",
   650
  ],
  "foundation": [
   "SvJLXj05cow",
   65
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/tutorial/database/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0207.Course%20Schedule/README_EN.md"
 },
 {
  "learn": [
   "NyrHRNiRpds",
   80
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-13-dijkstra/",
  "practice": "https://leetcode.com/problems/network-delay-time/",
  "walk": [
   "EaphyqKU4PQ",
   277
  ],
  "build": [
   "EaphyqKU4PQ",
   877
  ],
  "foundation": [
   "OcD52lXq0e8",
   575
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/testing/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0743.Network%20Delay%20Time/README_EN.md"
 },
 {
  "learn": [
   "pkYVOmU3MgA",
   33357
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-10-depth-first-search/",
  "practice": "https://leetcode.com/problems/max-area-of-island/",
  "walk": [
   "iJGr1OtmH0c",
   105
  ],
  "build": [
   "iJGr1OtmH0c",
   378
  ],
  "foundation": [
   "GMppyAPbLYk",
   684
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/quickstart/#apis-with-json",
  "lab": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0695.Max%20Area%20of%20Island/README_EN.md"
 },
 {
  "learn": [
   "p9m2LHBW81M",
   20
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "more": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "practice": "https://leetcode.com/problems/subsets/",
  "walk": [
   "REOH22Xwdkk",
   75
  ],
  "build": [
   "REOH22Xwdkk",
   330
  ],
  "foundation": [
   "OcD52lXq0e8",
   291
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/tutorial/layout/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0078.Subsets/README_EN.md"
 },
 {
  "learn": [
   "p9m2LHBW81M",
   49
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "more": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "practice": "https://leetcode.com/problems/permutations/",
  "walk": [
   "s7AvT7cGdSo",
   372
  ],
  "build": [
   "s7AvT7cGdSo",
   372
  ],
  "foundation": [
   "5ozClNjO44A",
   10249
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/patterns/appfactories/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0046.Permutations/README_EN.md"
 },
 {
  "learn": [
   "p9m2LHBW81M",
   171
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "more": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "practice": "https://leetcode.com/problems/combination-sum/",
  "walk": [
   "GBKI9VSKdGg",
   96
  ],
  "build": [
   "GBKI9VSKdGg",
   619
  ],
  "foundation": [
   "TPUdUkFHD5I",
   126
  ],
  "ref": "https://docs.python.org/3/tutorial/classes.html#inheritance",
  "lab": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0039.Combination%20Sum/README_EN.md"
 },
 {
  "learn": [
   "p9m2LHBW81M",
   253
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/matrix/",
  "more": "https://www.techinterviewhandbook.org/algorithms/matrix/",
  "practice": "https://leetcode.com/problems/word-search/",
  "walk": [
   "pfiQ_PS1g8E",
   83
  ],
  "build": [
   "pfiQ_PS1g8E",
   186
  ],
  "foundation": [
   "OcD52lXq0e8",
   903
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/tutorial/tests/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/matrix/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0079.Word%20Search/README_EN.md"
 },
 {
  "learn": [
   "p9m2LHBW81M",
   171
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "more": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "practice": "https://leetcode.com/problems/generate-parentheses/",
  "walk": [
   "s9fokUqJ76A",
   90
  ],
  "build": [
   "s9fokUqJ76A",
   595
  ],
  "foundation": [
   "GMppyAPbLYk",
   2001
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/quickstart/#redirects-and-errors",
  "lab": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0022.Generate%20Parentheses/README_EN.md"
 },
 {
  "learn": [
   "y3qN18t-AhQ",
   75
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/trie/",
  "more": "https://www.techinterviewhandbook.org/algorithms/trie/",
  "practice": "https://leetcode.com/problems/implement-trie-prefix-tree/",
  "walk": [
   "oobqoCJlHA0",
   113
  ],
  "build": [
   "oobqoCJlHA0",
   700
  ],
  "foundation": [
   "XAccGbtl3Z8",
   217
  ],
  "ref": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/POST",
  "lab": "https://www.techinterviewhandbook.org/algorithms/trie/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0208.Implement%20Trie%20(Prefix%20Tree)/README_EN.md"
 },
 {
  "learn": [
   "G9JxuWk7BDA",
   2768
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "more": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "practice": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
  "walk": [
   "0snEunUacZY",
   150
  ],
  "build": [
   "0snEunUacZY",
   370
  ],
  "foundation": [
   "OcD52lXq0e8",
   733
  ],
  "ref": "https://flask.palletsprojects.com/en/stable/testing/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/recursion/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0017.Letter%20Combinations%20of%20a%20Phone%20Number/README_EN.md"
 },
 {
  "learn": [
   "66hDgWottdA",
   452
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-15-dynamic-programming-part-1-srtbot-fib-dags-bowling/",
  "practice": "https://leetcode.com/problems/climbing-stairs/",
  "walk": [
   "Y0lT9Fck7qI",
   235
  ],
  "build": [
   "Y0lT9Fck7qI",
   1009
  ],
  "foundation": [
   "UC5xf8FbdJc",
   348
  ],
  "ref": "https://github.com/donnemartin/system-design-primer#back-of-the-envelope-calculations",
  "lab": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0070.Climbing%20Stairs/README_EN.md"
 },
 {
  "learn": [
   "66hDgWottdA",
   699
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-15-dynamic-programming-part-1-srtbot-fib-dags-bowling/",
  "practice": "https://leetcode.com/problems/min-cost-climbing-stairs/",
  "walk": [
   "ktmzAZWkEZ0",
   240
  ],
  "build": [
   "ktmzAZWkEZ0",
   962
  ],
  "foundation": [
   "5ozClNjO44A",
   152
  ],
  "ref": "https://github.com/donnemartin/system-design-primer#system-design-topics-start-here",
  "lab": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0746.Min%20Cost%20Climbing%20Stairs/README_EN.md"
 },
 {
  "learn": [
   "66hDgWottdA",
   1736
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-15-dynamic-programming-part-1-srtbot-fib-dags-bowling/",
  "practice": "https://leetcode.com/problems/house-robber/",
  "walk": [
   "73r3KWiEvyk",
   483
  ],
  "build": [
   "73r3KWiEvyk",
   483
  ],
  "foundation": [
   "5ozClNjO44A",
   868
  ],
  "ref": "https://github.com/donnemartin/system-design-primer#performance-vs-scalability",
  "lab": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0198.House%20Robber/README_EN.md"
 },
 {
  "learn": [
   "oBt53YbR9Kk",
   3892
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-16-dynamic-programming-part-2-lcs-lis-coins/",
  "practice": "https://leetcode.com/problems/coin-change/",
  "walk": [
   "H9bfqozjoqs",
   90
  ],
  "build": [
   "H9bfqozjoqs",
   935
  ],
  "foundation": [
   "5ozClNjO44A",
   1122
  ],
  "ref": "https://github.com/donnemartin/system-design-primer#load-balancer",
  "lab": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0322.Coin%20Change/README_EN.md"
 },
 {
  "learn": [
   "66hDgWottdA",
   2048
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-15-dynamic-programming-part-1-srtbot-fib-dags-bowling/",
  "practice": "https://leetcode.com/problems/unique-paths/",
  "walk": [
   "IlEsdxuD4lY",
   55
  ],
  "build": [
   "IlEsdxuD4lY",
   500
  ],
  "foundation": [
   "5ozClNjO44A",
   2949
  ],
  "ref": "https://github.com/donnemartin/system-design-primer#cache",
  "lab": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0062.Unique%20Paths/README_EN.md"
 },
 {
  "learn": [
   "66hDgWottdA",
   2719
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-16-dynamic-programming-part-2-lcs-lis-coins/",
  "practice": "https://leetcode.com/problems/longest-common-subsequence/",
  "walk": [
   "Ua0GhsJSlWM",
   263
  ],
  "build": [
   "66hDgWottdA",
   2747
  ],
  "foundation": [
   "5ozClNjO44A",
   5893
  ],
  "ref": "https://github.com/donnemartin/system-design-primer#database",
  "lab": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1143.Longest%20Common%20Subsequence/README_EN.md"
 },
 {
  "learn": [
   "66hDgWottdA",
   849
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-15-dynamic-programming-part-1-srtbot-fib-dags-bowling/",
  "practice": "https://leetcode.com/problems/house-robber-ii/",
  "walk": [
   "rWAJCfYYOvM",
   87
  ],
  "build": [
   "rWAJCfYYOvM",
   360
  ],
  "foundation": [
   "5ozClNjO44A",
   8548
  ],
  "ref": "https://github.com/donnemartin/system-design-primer#asynchronism",
  "lab": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0213.House%20Robber%20II/README_EN.md"
 },
 {
  "learn": [
   "2Vxl2HMpt2M",
   107
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/array/",
  "more": "https://www.techinterviewhandbook.org/algorithms/array/",
  "practice": "https://leetcode.com/problems/jump-game/",
  "walk": [
   "Yan0cv2cLy8",
   170
  ],
  "build": [
   "Yan0cv2cLy8",
   845
  ],
  "foundation": [
   "umm-MyCl3Q4",
   355
  ],
  "ref": "https://github.com/donnemartin/system-design-primer#latency-vs-throughput",
  "lab": "https://www.techinterviewhandbook.org/algorithms/array/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0055.Jump%20Game/README_EN.md"
 },
 {
  "learn": [
   "HNSHVtSGMFk",
   138
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/interval/",
  "more": "https://www.techinterviewhandbook.org/algorithms/interval/",
  "practice": "https://leetcode.com/problems/merge-intervals/",
  "walk": [
   "44H3cEC2fFM",
   85
  ],
  "build": [
   "44H3cEC2fFM",
   340
  ],
  "foundation": [
   "5ozClNjO44A",
   6129
  ],
  "ref": "https://github.com/donnemartin/system-design-primer#sql-or-nosql",
  "lab": "https://www.techinterviewhandbook.org/algorithms/interval/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0056.Merge%20Intervals/README_EN.md"
 },
 {
  "learn": [
   "2Vxl2HMpt2M",
   107
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/interval/",
  "more": "https://www.techinterviewhandbook.org/algorithms/interval/",
  "practice": "https://leetcode.com/problems/non-overlapping-intervals/",
  "walk": [
   "nONCGxWoUfM",
   142
  ],
  "build": [
   "2Vxl2HMpt2M",
   1583
  ],
  "foundation": [
   "14K_a2kKTxU",
   85
  ],
  "ref": "https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api",
  "lab": "https://www.techinterviewhandbook.org/algorithms/interval/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0435.Non-overlapping%20Intervals/README_EN.md"
 },
 {
  "learn": [
   "H_NCHm3wAMI",
   581
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/binary/",
  "more": "https://www.techinterviewhandbook.org/algorithms/binary/",
  "practice": "https://leetcode.com/problems/single-number/",
  "walk": [
   "qMPX1AOa83k",
   38
  ],
  "build": [
   "qMPX1AOa83k",
   376
  ],
  "foundation": [
   "5ozClNjO44A",
   9251
  ],
  "ref": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429",
  "lab": "https://docs.python.org/3/library/stdtypes.html#bitwise-operations-on-integer-types",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0136.Single%20Number/README_EN.md"
 },
 {
  "learn": [
   "3Zv-s9UUrFM",
   36
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/matrix/",
  "more": "https://www.techinterviewhandbook.org/algorithms/matrix/",
  "practice": "https://leetcode.com/problems/spiral-matrix/",
  "walk": [
   "BJnMZNwUk1M",
   70
  ],
  "build": [
   "BJnMZNwUk1M",
   590
  ],
  "foundation": [
   "5ozClNjO44A",
   11724
  ],
  "ref": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
  "lab": "https://www.techinterviewhandbook.org/algorithms/matrix/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0054.Spiral%20Matrix/README_EN.md"
 },
 {
  "learn": [
   "ADWPbock-7U",
   2871
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/array/",
  "more": "https://www.techinterviewhandbook.org/algorithms/array/",
  "practice": "https://leetcode.com/problems/product-of-array-except-self/",
  "walk": [
   "bNvIQI2wAjk",
   129
  ],
  "build": [
   "bNvIQI2wAjk",
   587
  ],
  "foundation": [
   "umm-MyCl3Q4",
   168
  ],
  "ref": "https://sre.google/sre-book/monitoring-distributed-systems/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/array/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0238.Product%20of%20Array%20Except%20Self/README_EN.md"
 },
 {
  "learn": [
   "66hDgWottdA",
   1736
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-15-dynamic-programming-part-1-srtbot-fib-dags-bowling/",
  "practice": "https://leetcode.com/problems/maximum-subarray/",
  "walk": [
   "5WZl3MMT0Eg",
   122
  ],
  "build": [
   "5WZl3MMT0Eg",
   397
  ],
  "foundation": [
   "DeLKveNtQzc",
   113
  ],
  "ref": "https://github.com/donnemartin/system-design-primer#availability-vs-consistency",
  "lab": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0053.Maximum%20Subarray/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   80
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/array/",
  "more": "https://www.techinterviewhandbook.org/algorithms/array/",
  "practice": "https://leetcode.com/problems/3sum/",
  "walk": [
   "jzZsG8n2R9A",
   470
  ],
  "build": [
   "HHUi8F_qAXM",
   34
  ],
  "foundation": [
   "BYUy1yvjHxE",
   38
  ],
  "ref": "https://www.techinterviewhandbook.org/resume/",
  "lab": "https://github.com/donnemartin/system-design-primer#design-pastebincom-or-bitly",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0015.3Sum/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   145
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/sorting-searching/",
  "more": "https://www.techinterviewhandbook.org/algorithms/sorting-searching/",
  "practice": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
  "walk": [
   "U8XENwh8Oy8",
   535
  ],
  "build": [
   "G_RE4PFly-o",
   845
  ],
  "foundation": [
   "BYUy1yvjHxE",
   301
  ],
  "ref": "https://www.techinterviewhandbook.org/resume/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/trie/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0033.Search%20in%20Rotated%20Sorted%20Array/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   188
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/array/",
  "more": "https://www.techinterviewhandbook.org/algorithms/array/",
  "practice": "https://leetcode.com/problems/minimum-size-subarray-sum/",
  "walk": [
   "aYqYMIqZx5s",
   86
  ],
  "build": [
   "5ozClNjO44A",
   9251
  ],
  "foundation": [
   "T25I2FQ9Mok",
   32
  ],
  "ref": "https://www.techinterviewhandbook.org/behavioral-interview/",
  "lab": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0209.Minimum%20Size%20Subarray%20Sum/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   221
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "more": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "practice": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
  "walk": [
   "XVuQxVej6y8",
   70
  ],
  "build": [
   "VPq5dlxaeP8",
   214
  ],
  "foundation": [
   "LxeclcePg-c",
   234
  ],
  "ref": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
  "lab": "https://docs.python.org/3/library/functools.html#functools.lru_cache",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0019.Remove%20Nth%20Node%20From%20End%20of%20List/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   395
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "more": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "practice": "https://leetcode.com/problems/diameter-of-binary-tree/",
  "walk": [
   "bkxqA8Rfv04",
   95
  ],
  "build": [
   "lWX5mk2adrg",
   600
  ],
  "foundation": [
   "BYUy1yvjHxE",
   210
  ],
  "ref": "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/pinning-items-to-your-profile",
  "lab": "https://www.sqlite.org/foreignkeys.html",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0543.Diameter%20of%20Binary%20Tree/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   548
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "more": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "practice": "https://leetcode.com/problems/clone-graph/",
  "walk": [
   "mQeF6bN8hMk",
   90
  ],
  "build": [
   "5ozClNjO44A",
   7461
  ],
  "foundation": [
   "BYUy1yvjHxE",
   93
  ],
  "ref": "https://www.techinterviewhandbook.org/resume/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0133.Clone%20Graph/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   570
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/heap/",
  "more": "https://www.techinterviewhandbook.org/algorithms/heap/",
  "practice": "https://leetcode.com/problems/k-closest-points-to-origin/",
  "walk": [
   "rI2EBUEMfTk",
   263
  ],
  "build": [
   "ybe6EGe_wjo",
   4308
  ],
  "foundation": [
   "T25I2FQ9Mok",
   8
  ],
  "ref": "https://www.techinterviewhandbook.org/behavioral-interview/",
  "lab": "https://docs.python.org/3/library/heapq.html",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0900-0999/0973.K%20Closest%20Points%20to%20Origin/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   655
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/array/",
  "more": "https://www.techinterviewhandbook.org/algorithms/array/",
  "practice": "https://leetcode.com/problems/longest-consecutive-sequence/",
  "walk": [
   "P6RZZMu_maU",
   62
  ],
  "build": [
   "T25I2FQ9Mok",
   32
  ],
  "foundation": [
   "CAda15Tawlg",
   2879
  ],
  "ref": "https://www.techinterviewhandbook.org/behavioral-interview/",
  "lab": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0128.Longest%20Consecutive%20Sequence/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   730
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/stack/",
  "more": "https://www.techinterviewhandbook.org/algorithms/stack/",
  "practice": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
  "walk": [
   "iu0082c4HDE",
   85
  ],
  "build": [
   "mBCMbR8AHxg",
   456
  ],
  "foundation": [
   "CAda15Tawlg",
   129
  ],
  "ref": "https://www.techinterviewhandbook.org/behavioral-interview/",
  "lab": "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0150.Evaluate%20Reverse%20Polish%20Notation/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   805
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "more": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "practice": "https://leetcode.com/problems/binary-tree-right-side-view/",
  "walk": [
   "d4zLyf32e3I",
   110
  ],
  "build": [
   "5ozClNjO44A",
   3413
  ],
  "foundation": [
   "T25I2FQ9Mok",
   157
  ],
  "ref": "https://www.techinterviewhandbook.org/behavioral-interview/",
  "lab": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0199.Binary%20Tree%20Right%20Side%20View/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   80
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/graph/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-10-depth-first-search/",
  "practice": "https://leetcode.com/problems/pacific-atlantic-water-flow/",
  "walk": [
   "s-VkcjHqkGI",
   68
  ],
  "build": [
   "BIlFTFrEFOI",
   97
  ],
  "foundation": [
   "CAda15Tawlg",
   1677
  ],
  "ref": "https://www.techinterviewhandbook.org/behavioral-interview/",
  "lab": "https://www.sqlite.org/eqp.html",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0417.Pacific%20Atlantic%20Water%20Flow/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   145
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "more": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/lecture-18-dynamic-programming-part-4-rods-subset-sum-pseudopolynomial/",
  "practice": "https://leetcode.com/problems/partition-equal-subset-sum/",
  "walk": [
   "IsvocB5BJhw",
   87
  ],
  "build": [
   "5ozClNjO44A",
   8249
  ],
  "foundation": [
   "T25I2FQ9Mok",
   115
  ],
  "ref": "https://www.techinterviewhandbook.org/behavioral-interview/",
  "lab": "https://www.sqlite.org/lang_transaction.html",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0416.Partition%20Equal%20Subset%20Sum/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   188
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/interval/",
  "more": "https://www.techinterviewhandbook.org/algorithms/interval/",
  "practice": "https://leetcode.com/problems/insert-interval/",
  "walk": [
   "A8NUOmlwOlM",
   137
  ],
  "build": [
   "XAccGbtl3Z8",
   87
  ],
  "foundation": [
   "T25I2FQ9Mok",
   317
  ],
  "ref": "https://github.com/viraptor/reverse-interview",
  "lab": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/POST",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0057.Insert%20Interval/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   221
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/heap/",
  "more": "https://www.techinterviewhandbook.org/algorithms/heap/",
  "practice": "https://leetcode.com/problems/task-scheduler/",
  "walk": [
   "s8p8ukTyA2I",
   245
  ],
  "build": [
   "21pmwl0hrME",
   805
  ],
  "foundation": [
   "21pmwl0hrME",
   145
  ],
  "ref": "https://www.techinterviewhandbook.org/coding-interview-cheatsheet/",
  "lab": "https://www.techinterviewhandbook.org/coding-interview-cheatsheet/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0621.Task%20Scheduler/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   395
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/array/",
  "more": "https://www.techinterviewhandbook.org/algorithms/array/",
  "practice": "https://leetcode.com/problems/subarray-sum-equals-k/",
  "walk": [
   "fFVZt-6sgyo",
   147
  ],
  "build": [
   "ADWPbock-7U",
   2053
  ],
  "foundation": [
   "Lt54CX9DmS4",
   9988
  ],
  "ref": "https://www.techinterviewhandbook.org/coding-interview-cheatsheet/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/array/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0500-0599/0560.Subarray%20Sum%20Equals%20K/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   548
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "more": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "practice": "https://leetcode.com/problems/reorder-list/",
  "walk": [
   "S5bfdUTrKLM",
   180
  ],
  "build": [
   "ybe6EGe_wjo",
   2540
  ],
  "foundation": [
   "5ozClNjO44A",
   461
  ],
  "ref": "https://github.com/donnemartin/system-design-primer",
  "lab": "https://www.techinterviewhandbook.org/algorithms/linked-list/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0143.Reorder%20List/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   570
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "more": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "practice": "https://leetcode.com/problems/decode-ways/",
  "walk": [
   "6aEyTjOwlJU",
   143
  ],
  "build": [
   "66hDgWottdA",
   452
  ],
  "foundation": [
   "BYUy1yvjHxE",
   125
  ],
  "ref": "https://www.techinterviewhandbook.org/resume/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0091.Decode%20Ways/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   655
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/hash-table/",
  "more": "https://www.techinterviewhandbook.org/algorithms/hash-table/",
  "practice": "https://leetcode.com/problems/lru-cache/",
  "walk": [
   "7ABFKPK2hD4",
   120
  ],
  "build": [
   "5ozClNjO44A",
   461
  ],
  "foundation": [
   "6ZZX9iIgFoo",
   197
  ],
  "ref": "https://www.google.com/about/careers/applications/interview-tips/",
  "lab": "https://github.com/donnemartin/system-design-primer",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0100-0199/0146.LRU%20Cache/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   730
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "more": "https://www.techinterviewhandbook.org/algorithms/tree/",
  "practice": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
  "walk": [
   "qhJMox7HV5Y",
   128
  ],
  "build": [
   "CAda15Tawlg",
   1677
  ],
  "foundation": [
   "T25I2FQ9Mok",
   8
  ],
  "ref": "https://www.techinterviewhandbook.org/behavioral-interview/",
  "lab": "https://www.techinterviewhandbook.org/behavioral-interview/",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0236.Lowest%20Common%20Ancestor%20of%20a%20Binary%20Tree/README_EN.md"
 },
 {
  "learn": [
   "21pmwl0hrME",
   805
  ],
  "notes": "https://www.techinterviewhandbook.org/algorithms/matrix/",
  "more": "https://www.techinterviewhandbook.org/algorithms/array/",
  "practice": "https://leetcode.com/problems/valid-sudoku/",
  "walk": [
   "TjFXEUCMqI8",
   289
  ],
  "build": [
   "TjFXEUCMqI8",
   530
  ],
  "foundation": [
   "T25I2FQ9Mok",
   233
  ],
  "ref": "https://www.google.com/about/careers/applications/jobs/results/",
  "lab": "https://www.techinterviewhandbook.org/algorithms/matrix/",
  "title": "Valid Sudoku",
  "alt": "https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0036.Valid%20Sudoku/README_EN.md"
 }
]
const extraClips={"1-3":[["mAFoROnOfHs",1920,"Git setup"]],"1-1":[["JP7ITIXGpHk",3575,"Numbers"]],"2-3":[["mAFoROnOfHs",1220,"Status"]],"3-3":[["mAFoROnOfHs",1822,"Commit"]],"4-3":[["mAFoROnOfHs",3266,"Diff"]],"5-3":[["mAFoROnOfHs",2750,"Merge"]],"6-0":[["e4fwY9ZsxPw",60,"Tuples"]],"8-3":[["2SpuBqvNjHI",737,"Union & intersection"]],"11-0":[["KD-Yoel6EVQ",835,"File safety"]],"16-0":[["ybe6EGe_wjo",637,"Array basics"]],"20-3":[["RGIVS8RGBaI",349,"SUM"]],"21-3":[["HXV3zeQKqGY",5465,"Insert"]],"32-0":[["ADWPbock-7U",14844,"Reversal"]],"36-0":[["ybe6EGe_wjo",3369,"Tree basics"]],"37-3":[["3rfLhqRrBn0",12993,"UDP"]],"41-0":[["E2v9hBgG6gE",796,"Python heapq"]],"42-3":[["tPxUSWTvZAs",581,"Query"]],"46-0":[["knLFe7hEp3Y",266,"BFS refresher"]],"52-3":[["e4fwY9ZsxPw",8249,"Inheritance"]],"69-0":[["ADWPbock-7U",2053,"Prefix sums"]],"15-0":[["BgLTDT03QtU",175,"Linear time"]],"35-2":[["ybe6EGe_wjo",5850,"Recursion preview"]],"63-2":[["pkYVOmU3MgA",29173,"Knapsack preview"]],"8-0":[["2SpuBqvNjHI",225,"Set basics"]],"1-0":[["JP7ITIXGpHk",455,"Debugging"]],"3-0":[["-7xg8pGcP6w",3902,"Nested loops"]]}
const clips={
 "JP7ITIXGpHk": {
  "name": "CS50P - Lecture 0 - Functions, Variables",
  "seconds": 6338,
  "cuts": {
   "24": [
    455,
    "hello.py",
    false
   ],
   "455": [
    594,
    "Bugs and Debugging",
    false
   ],
   "736": [
    1196,
    "Return Values and Variables",
    false
   ],
   "2590": [
    2704,
    "f-Strings",
    false
   ],
   "2704": [
    3283,
    "String Methods",
    false
   ],
   "3470": [
    3575,
    "split",
    false
   ],
   "3575": [
    4476,
    "Integers and Operators",
    false
   ],
   "5174": [
    6311,
    "Defining Functions",
    false
   ],
   "5941": [
    6077,
    "Scope",
    false
   ],
   "6077": [
    6311,
    "Return Values",
    false
   ]
  }
 },
 "mAFoROnOfHs": {
  "name": "Git & GitHub Crash Course for Beginners [2026]",
  "seconds": 4879,
  "cuts": {
   "577": [
    717,
    "Installing Git (Windows, Mac, Linux)",
    false
   ],
   "881": [
    964,
    "git init: Initializing a Repository",
    false
   ],
   "1220": [
    1303,
    "git status: Tracking Changes",
    false
   ],
   "1303": [
    1420,
    "git add: Staging Changes",
    false
   ],
   "1822": [
    1920,
    "git commit: Saving Changes Permanently",
    false
   ],
   "1920": [
    2053,
    "Configuring Git User Name & Email",
    false
   ],
   "2390": [
    2458,
    "git log: Viewing Commit History",
    false
   ],
   "2458": [
    2750,
    "Git Branching Explained",
    false
   ],
   "2750": [
    2863,
    "git merge: Combining Branches",
    false
   ],
   "3266": [
    3350,
    "git diff: Comparing Commits",
    false
   ]
  }
 },
 "_b6NgY_pMdw": {
  "name": "CS50P - Lecture 1 - Conditionals",
  "seconds": 3368,
  "cuts": {
   "24": [
    1110,
    "Conditionals",
    false
   ],
   "1728": [
    1940,
    "Chaining Comparison Operators",
    false
   ],
   "2056": [
    2400,
    "Modulo",
    false
   ]
  }
 },
 "-7xg8pGcP6w": {
  "name": "CS50P - Lecture 2 - Loops",
  "seconds": 4847,
  "cuts": {
   "204": [
    1620,
    "while",
    false
   ],
   "981": [
    1620,
    "for",
    false
   ],
   "1620": [
    2099,
    "Validating Input",
    false
   ],
   "2099": [
    2747,
    "Iteration with Lists",
    false
   ],
   "2436": [
    2747,
    "len",
    false
   ],
   "2747": [
    3422,
    "Dictionaries",
    false
   ],
   "3422": [
    3902,
    "Lists of Dictionaries",
    false
   ],
   "3902": [
    4817,
    "Nested Loops",
    false
   ]
  }
 },
 "ErgSKwpEEDs": {
  "name": "Lec-18: Slicing in Python Strings with Examples | Python 🐍 for Beginners",
  "seconds": 450,
  "cuts": {
   "131": [
    450,
    "Parameter of Slicing ",
    false
   ]
  }
 },
 "LxeclcePg-c": {
  "name": "Getting started with Markdown on GitHub",
  "seconds": 357,
  "cuts": {
   "101": [
    156,
    "Basic Markdown syntax",
    false
   ],
   "234": [
    268,
    "Format code snippets",
    false
   ]
  }
 },
 "2SpuBqvNjHI": {
  "name": "Maths for Programmers Tutorial - Full Course on Sets and Logic",
  "seconds": 3607,
  "cuts": {
   "225": [
    382,
    "Sets - What Is A Set?",
    false
   ],
   "737": [
    949,
    "Sets - Set Operators",
    false
   ]
  }
 },
 "LW7g1169v7w": {
  "name": "CS50P - Lecture 3 - Exceptions",
  "seconds": 2676,
  "cuts": {
   "532": [
    858,
    "try, except",
    false
   ],
   "1360": [
    1790,
    "Reprompting, break",
    false
   ],
   "1790": [
    2148,
    "get_int",
    false
   ]
  }
 },
 "UiGu57JzLkE": {
  "name": "TRUTH TABLES - DISCRETE MATHEMATICS",
  "seconds": 671,
  "cuts": {
   "140": [
    370,
    "Conjunction operator",
    false
   ],
   "370": [
    524,
    "Conditional operator",
    false
   ]
  }
 },
 "MztLZWibctI": {
  "name": "CS50P - Lecture 4 - Libraries",
  "seconds": 4648,
  "cuts": {
   "54": [
    455,
    "Modules",
    false
   ],
   "4206": [
    4648,
    "Custom Libraries",
    false
   ]
  }
 },
 "KD-Yoel6EVQ": {
  "name": "CS50P - Lecture 6 - File I/O",
  "seconds": 5545,
  "cuts": {
   "354": [
    835,
    "open",
    false
   ],
   "835": [
    1299,
    "with",
    false
   ]
  }
 },
 "9N6a-VLBa2I": {
  "name": "Python Tutorial: Working with JSON Data using the json Module",
  "seconds": 1233,
  "cuts": {
   "424": [
    712,
    "Working with JSON Files",
    false
   ]
  }
 },
 "vrs5MVYkats": {
  "name": "Python JSON Tutorial for Beginners | Read & Write JSON Files in Python",
  "seconds": 540,
  "cuts": {
   "290": [
    445,
    "How to write a JSON file",
    false
   ]
  }
 },
 "G9JxuWk7BDA": {
  "name": "Discrete Mathematics Course for Beginners",
  "seconds": 32735,
  "cuts": {
   "2768": [
    3215,
    "The Rule of Product ",
    false
   ]
  }
 },
 "tIrcxwLqzjQ": {
  "name": "CS50P - Lecture 5 - Unit Tests",
  "seconds": 3054,
  "cuts": {
   "620": [
    738,
    "assert",
    false
   ],
   "1018": [
    1718,
    "pytest",
    false
   ],
   "1718": [
    2153,
    "Categories of Tests",
    false
   ],
   "2153": [
    2293,
    "Testing for Exceptions",
    false
   ]
  }
 },
 "BgLTDT03QtU": {
  "name": "Big-O Notation - For Coding Interviews",
  "seconds": 1237,
  "cuts": {
   "175": [
    395,
    "O(n)",
    false
   ],
   "645": [
    798,
    "O(logn)",
    false
   ]
  }
 },
 "e4fwY9ZsxPw": {
  "name": "CS50P - Lecture 8 - Object-Oriented Programming",
  "seconds": 10061,
  "cuts": {
   "60": [
    1119,
    "Tuples",
    false
   ],
   "1605": [
    2358,
    "Classes and Objects",
    false
   ],
   "2358": [
    3589,
    "Instance Methods",
    false
   ],
   "4273": [
    4533,
    "Custom Methods",
    false
   ],
   "8249": [
    9119,
    "Inheritance",
    false
   ]
  }
 },
 "dMn5w4_ztSw": {
  "name": "Proof by Mathematical Induction - How to do a Mathematical Induction Proof ( Example 1 )",
  "seconds": 452,
  "cuts": {
   "102": [
    452,
    "Induction step and proof",
    false
   ]
  }
 },
 "UwYJUKVc-Hs": {
  "name": "Discrete Mathematics Full Course | Discrete Mathematics For Computer Science",
  "seconds": 22081,
  "cuts": {
   "9524": [
    10724,
    "Introduction to Graph Theory",
    true
   ]
  }
 },
 "ybe6EGe_wjo": {
  "name": "Learn Data Structures and Algorithms in Python with Visualizations",
  "seconds": 8740,
  "cuts": {
   "175": [
    637,
    "Big O Part 1: How to Measure a Program",
    false
   ],
   "637": [
    1160,
    "Arrays Part 1: How Data Lives in Memory",
    false
   ],
   "1160": [
    1325,
    "Linked Lists Part 1: The Node and the Pointer",
    false
   ],
   "1634": [
    2100,
    "Stacks Part 1: Last In, First Out",
    false
   ],
   "2100": [
    2540,
    "Queues: First In, First Out",
    false
   ],
   "2540": [
    3369,
    "Hash Tables: The Fastest Search in Programming",
    false
   ],
   "3369": [
    4308,
    "Trees: Data with Branches",
    false
   ],
   "4308": [
    5027,
    "Heaps: Always the Smallest One First",
    false
   ],
   "5850": [
    6676,
    "Recursion: A Function That Calls Itself",
    false
   ],
   "7229": [
    7818,
    "Sorting Algorithms",
    false
   ]
  }
 },
 "pkYVOmU3MgA": {
  "name": "Data Structures and Algorithms in Python - Full Course for Beginners",
  "seconds": 45050,
  "cuts": {
   "3052": [
    4252,
    "Complexity and Big O notation",
    true
   ],
   "12436": [
    12970,
    "Traversing Binary Tree",
    false
   ],
   "12970": [
    14170,
    "Binary Search Tree",
    true
   ],
   "18187": [
    18564,
    "Handling Collisions with Linear Probing",
    false
   ],
   "19007": [
    19339,
    "Sorting Algorithms and Divide & Conquer",
    false
   ],
   "29173": [
    29773,
    "Knapsack Problems",
    false
   ],
   "31860": [
    33060,
    "Graph Data Structure",
    true
   ],
   "33357": [
    34557,
    "Graph Algorithms - Breadth-First Search",
    false
   ],
   "34648": [
    35848,
    "Depth-First Search",
    true
   ]
  }
 },
 "HXV3zeQKqGY": {
  "name": "SQL Tutorial - Full Database Course for Beginners",
  "seconds": 15639,
  "cuts": {
   "1390": [
    2611,
    "Tables & Keys",
    false
   ],
   "5465": [
    5897,
    "Inserting Data",
    false
   ],
   "6491": [
    6971,
    "Update & Delete",
    false
   ],
   "6971": [
    7717,
    "Basic Queries",
    false
   ],
   "10896": [
    11509,
    "Joins",
    false
   ]
  }
 },
 "ADWPbock-7U": {
  "name": "5-Hour LeetCode Course: Core DSA Patterns for Interviews",
  "seconds": 18579,
  "cuts": {
   "331": [
    583,
    "Hash Set for Existence Checks",
    false
   ],
   "583": [
    769,
    "Hash Map for Frequency Counting",
    false
   ],
   "769": [
    990,
    "The Complement Lookup Pattern",
    false
   ],
   "1314": [
    1501,
    "Grouping by Normalized Key",
    false
   ],
   "2053": [
    2486,
    "Prefix Sum Concept & Mechanics",
    false
   ],
   "2871": [
    3230,
    "Product Prefix & Suffix Technique",
    false
   ],
   "3528": [
    3589,
    "Hashing vs Sorting vs Prefix Sums",
    false
   ],
   "4452": [
    4678,
    "Opposite-Direction Two Pointers",
    false
   ],
   "4678": [
    4833,
    "Opposite Pointers Template & Trace",
    false
   ],
   "6120": [
    6271,
    "Fixed-Size Sliding Window Template",
    false
   ],
   "6271": [
    6446,
    "Best Time to Buy & Sell Stock",
    false
   ],
   "6446": [
    6691,
    "Variable-Size Sliding Window",
    false
   ],
   "9203": [
    9583,
    "Monotonic Stack Concept & Invariant",
    false
   ],
   "11111": [
    11603,
    "Standard Binary Search Template",
    false
   ],
   "11603": [
    11740,
    "Lower Bound & Upper Bound",
    false
   ],
   "14173": [
    14469,
    "Dummy Node Pattern",
    false
   ],
   "14469": [
    14528,
    "Fast & Slow Pointer Technique",
    false
   ],
   "14844": [
    14969,
    "Reversal Pattern",
    false
   ],
   "15996": [
    16460,
    "Common Mistakes & Interview Tips",
    false
   ],
   "16558": [
    16916,
    "The Pattern Decision Tree",
    false
   ]
  }
 },
 "fFJaIDUKDoA": {
  "name": "Running Sum of 1d Array | LeetCode 1480 | C++, Java, Python",
  "seconds": 395,
  "cuts": {
   "113": [
    183,
    "Optimal approach analysis",
    false
   ],
   "321": [
    395,
    "Java and Python solutions",
    false
   ]
  }
 },
 "3OamzN90kPg": {
  "name": "Contains Duplicate - Leetcode 217 - Python",
  "seconds": 391,
  "cuts": {
   "75": [
    313,
    "Drawing Explanation",
    false
   ],
   "313": [
    391,
    "Coding Explanation",
    false
   ]
  }
 },
 "byHcYRpMgI4": {
  "name": "SQLite Databases With Python - Full Course",
  "seconds": 5377,
  "cuts": {
   "1059": [
    1693,
    "Create A Table",
    false
   ],
   "1885": [
    2081,
    "Insert Many Records Into Table",
    false
   ],
   "3507": [
    3697,
    "Order Results",
    false
   ]
  }
 },
 "9UtInBqnCgA": {
  "name": "Valid Anagram - Leetcode 242 - Python",
  "seconds": 721,
  "cuts": {
   "95": [
    300,
    "Explain Solution #1",
    false
   ]
  }
 },
 "KLlXCFG5TnA": {
  "name": "Two Sum - Leetcode 1 - HashMap - Python",
  "seconds": 506,
  "cuts": {
   "110": [
    414,
    "One Pass (Conceptual)",
    false
   ],
   "414": [
    506,
    "Coding one pass solution",
    false
   ]
  }
 },
 "Gz9nhdx449k": {
  "name": "SQL Joins with NULL Values | Inner, Outer, Left, Right & Cross Joins | Data Engineering Interviews",
  "seconds": 591,
  "cuts": {
   "133": [
    221,
    "Left join mechanics",
    false
   ]
  }
 },
 "vzdNOK2oB2E": {
  "name": "Group Anagrams - Categorize Strings by Count - Leetcode 49",
  "seconds": 491,
  "cuts": {
   "275": [
    491,
    "Coding solution",
    false
   ]
  }
 },
 "SvJLXj05cow": {
  "name": "Group By and Having Clause in SQL | SQL Tutorial in Hindi 9",
  "seconds": 636,
  "cuts": {
   "4": [
    342,
    "Group By Statement in SQL",
    false
   ],
   "65": [
    342,
    "Group By Example",
    false
   ]
  }
 },
 "7pnhv842keE": {
  "name": "Majority Element - Leetcode 169 - Python",
  "seconds": 878,
  "cuts": {
   "100": [
    144,
    "Drawing Explanation",
    false
   ],
   "755": [
    878,
    "Coding Follow-up",
    false
   ]
  }
 },
 "P1Ic85RarKY": {
  "name": "Merge Sorted Array - Leetcode 88 - Python",
  "seconds": 618,
  "cuts": {
   "330": [
    618,
    "Coding solution",
    false
   ]
  }
 },
 "jJXJ16kPFWg": {
  "name": "Valid Palindrome - Leetcode 125 - Python",
  "seconds": 898,
  "cuts": {
   "100": [
    225,
    "Explaining Solution #1",
    false
   ],
   "575": [
    898,
    "Coding Solution #2",
    false
   ]
  }
 },
 "UuiTKBwPgAo": {
  "name": "Container with Most Water - Leetcode 11 - Python",
  "seconds": 756,
  "cuts": {
   "325": [
    570,
    "Optimal Solution",
    false
   ],
   "570": [
    756,
    "Coding Optimal Solution",
    false
   ]
  }
 },
 "bAgaCqMGViI": {
  "name": "SQLite Parameterized Queries and Transactions in Python",
  "seconds": 337,
  "cuts": {
   "129": [
    194,
    "Diagnosis: bind values separately from the statement",
    false
   ],
   "194": [
    337,
    "Fix: make related writes one transaction",
    false
   ]
  }
 },
 "1pkOgXD63yU": {
  "name": "Sliding Window: Best Time to Buy and Sell Stock - Leetcode 121 - Python",
  "seconds": 525,
  "cuts": {
   "52": [
    340,
    "Drawing solution",
    false
   ],
   "340": [
    525,
    "Coding solution",
    false
   ]
  }
 },
 "RGIVS8RGBaI": {
  "name": "Aggregate Functions in SQL",
  "seconds": 701,
  "cuts": {
   "349": [
    479,
    "Using the sum function",
    false
   ]
  }
 },
 "wiGpQwVHdE0": {
  "name": "Longest Substring Without Repeating Characters - Leetcode 3 - Python",
  "seconds": 405,
  "cuts": {
   "280": [
    405,
    "Coding Solution",
    false
   ]
  }
 },
 "s4DPM8ct1pI": {
  "name": "Binary Search - Leetcode 704 - Python",
  "seconds": 579,
  "cuts": {
   "58": [
    310,
    "Drawing Explanation",
    false
   ],
   "310": [
    579,
    "Coding Explanation",
    false
   ]
  }
 },
 "BIlFTFrEFOI": {
  "name": "SQL indexing best practices | How to make your database FASTER!",
  "seconds": 248,
  "cuts": {
   "64": [
    151,
    "What is a SQL index?",
    false
   ],
   "97": [
    151,
    "How to create a multi-column index",
    false
   ]
  }
 },
 "K-RYzDZkzCI": {
  "name": "Search Insert Position - Binary Search - Leetcode 35 - Python",
  "seconds": 821,
  "cuts": {
   "515": [
    821,
    "Coding Solution",
    false
   ]
  }
 },
 "WTzjTskDFMg": {
  "name": "Valid Parentheses - Stack - Leetcode 20 - Python",
  "seconds": 643,
  "cuts": {
   "85": [
    440,
    "Drawing Explanation",
    false
   ],
   "440": [
    643,
    "Coding Explanation",
    false
   ]
  }
 },
 "mBCMbR8AHxg": {
  "name": "Operating System: Chapter 4 - Threads",
  "seconds": 2749,
  "cuts": {
   "456": [
    605,
    "Thread process diagram",
    false
   ],
   "1003": [
    1082,
    "Parallelism vs concurrency",
    false
   ]
  }
 },
 "cTBiBSnjO3c": {
  "name": "Daily Temperatures - Monotonic Stack - Leetcode 739 - Python",
  "seconds": 712,
  "cuts": {
   "111": [
    565,
    "Drawing Explanation",
    false
   ],
   "565": [
    712,
    "Coding Explanation",
    false
   ]
  }
 },
 "5OJRqkYbK-4": {
  "name": "Stack vs Heap Memory - Simple Explanation",
  "seconds": 327,
  "cuts": {
   "51": [
    200,
    "Call stack",
    false
   ]
  }
 },
 "eanwa3ht3YQ": {
  "name": "Implement Queue using Stacks - Leetcode 232 - Python",
  "seconds": 922,
  "cuts": {
   "36": [
    731,
    "Drawing Explanation",
    false
   ],
   "731": [
    922,
    "Coding Explanation",
    false
   ]
  }
 },
 "AtwQIoGIuMk": {
  "name": "Process Synchronization in OS: Race Conditions, Locks & Deadlock",
  "seconds": 542,
  "cuts": {
   "156": [
    241,
    "When it goes wrong",
    false
   ]
  }
 },
 "G0_I-ZF0S38": {
  "name": "Reverse Linked List - Iterative AND Recursive - Leetcode 206 - Python",
  "seconds": 667,
  "cuts": {
   "50": [
    180,
    "Drawing Iterative",
    false
   ],
   "180": [
    288,
    "Coding Iterative",
    false
   ]
  }
 },
 "8XBtAjKwCm4": {
  "name": "Operating System In One Shot by Anuj Bhaiya 🔥",
  "seconds": 4278,
  "cuts": {
   "1718": [
    2166,
    "Deadlock",
    false
   ],
   "2493": [
    2917,
    "Paging",
    false
   ]
  }
 },
 "gBTe7lFR3vc": {
  "name": "Linked List Cycle - Floyd's Tortoise and Hare - Leetcode 141 - Python",
  "seconds": 643,
  "cuts": {
   "214": [
    562,
    "Drawing Explanation",
    false
   ],
   "562": [
    643,
    "Coding Explanation",
    false
   ]
  }
 },
 "E6QATWzjWZU": {
  "name": "L-3.11: Locality of Reference in Cache Memory | Spatial Vs Temporal Locality | Computer Organization",
  "seconds": 527,
  "cuts": {
   "128": [
    356,
    "Spatial Locality",
    false
   ]
  }
 },
 "XIdigk956u0": {
  "name": "Merge Two Sorted Lists - Leetcode 21 - Python",
  "seconds": 376,
  "cuts": {
   "195": [
    376,
    "Coding Optimal Solution",
    false
   ]
  }
 },
 "A2_ldqM4QcY": {
  "name": "Middle of the Linked List - Leetcode 876 - Python",
  "seconds": 296,
  "cuts": {
   "30": [
    235,
    "Drawing Explanation",
    false
   ],
   "235": [
    296,
    "Coding Explanation",
    false
   ]
  }
 },
 "hTM3phVI6YQ": {
  "name": "Maximum Depth of Binary Tree - 3 Solutions - Leetcode 104 - Python",
  "seconds": 1003,
  "cuts": {
   "88": [
    330,
    "Recursive DFS",
    false
   ]
  }
 },
 "3rfLhqRrBn0": {
  "name": "Animated Computer Networks Full Course For Beginners (4.5 Hours) | OSI, TCP/IP, DNS & more",
  "seconds": 16137,
  "cuts": {
   "10810": [
    11140,
    "DNS Protocol",
    false
   ],
   "12993": [
    13253,
    "Intro to UDP",
    false
   ]
  }
 },
 "OnSn2XEQ4MY": {
  "name": "Invert Binary Tree - Depth First Search - Leetcode 226",
  "seconds": 234,
  "cuts": {
   "125": [
    234,
    "Coding Explanation",
    false
   ]
  }
 },
 "uTca_LFra94": {
  "name": "Computer Networks Full Course in 1 Hour | OSI, TCP/IP, DNS, IP | Placement + Interview Prep Complete",
  "seconds": 3137,
  "cuts": {
   "1630": [
    1884,
    "",
    false
   ]
  }
 },
 "vRbbcKXCxOw": {
  "name": "Same Tree - Leetcode 100 - Python",
  "seconds": 472,
  "cuts": {
   "75": [
    267,
    "Drawing Explanation",
    false
   ],
   "267": [
    472,
    "Coding Explanation",
    false
   ]
  }
 },
 "qmpUfWN7hh4": {
  "name": "HTTP Status Codes Explained In 5 Minutes",
  "seconds": 306,
  "cuts": {
   "26": [
    142,
    "Understanding 200s codes",
    false
   ],
   "62": [
    142,
    "Troubleshooting 400s errors",
    false
   ]
  }
 },
 "6ZnyEApgFYg": {
  "name": "Binary Tree Level Order Traversal - BFS - Leetcode 102",
  "seconds": 575,
  "cuts": {
   "90": [
    124,
    "Algorithm overview",
    false
   ]
  }
 },
 "2_tm34ZtYT4": {
  "name": "Binary Tree Level Order Traversal (BFS) - Leetcode 102 - Trees (Python)",
  "seconds": 589,
  "cuts": {
   "39": [
    296,
    "Algorithm visualization",
    false
   ],
   "296": [
    499,
    "Code implementation",
    false
   ]
  }
 },
 "KIH8GZ1wHr4": {
  "name": "Python Backend #2: Build a Simple REST API with Flask (GET & POST Tutorial)",
  "seconds": 835,
  "cuts": {
   "40": [
    186,
    "Creating a GET route",
    false
   ],
   "260": [
    405,
    "Creating a POST route",
    false
   ]
  }
 },
 "s6ATEkipzow": {
  "name": "Validate Binary Search Tree - Depth First Search - Leetcode 98",
  "seconds": 596,
  "cuts": {
   "80": [
    405,
    "Drawing solution",
    false
   ],
   "405": [
    596,
    "Coding solution",
    false
   ]
  }
 },
 "z3YMz-Gocmw": {
  "name": "Python REST API Tutorial for Beginners | How to Build a Flask REST API",
  "seconds": 2413,
  "cuts": {
   "267": [
    596,
    "Virtual Environment set up",
    false
   ]
  }
 },
 "XEmy13g1Qxc": {
  "name": "Kth Largest Element in an Array - Quick Select - Leetcode 215 - Python",
  "seconds": 1128,
  "cuts": {
   "219": [
    700,
    "Drawing Explanation",
    false
   ]
  }
 },
 "E2v9hBgG6gE": {
  "name": "Heaps & Priority Queues - Heapify, Heap Sort, Heapq Library - DSA Course in Python Lecture 9",
  "seconds": 1448,
  "cuts": {
   "115": [
    224,
    "Min heap properties",
    false
   ],
   "796": [
    1113,
    "Python heap functions",
    false
   ]
  }
 },
 "GMppyAPbLYk": {
  "name": "Python REST API Tutorial - Building a Flask REST API",
  "seconds": 4441,
  "cuts": {
   "684": [
    813,
    "Sending Requests",
    false
   ],
   "813": [
    905,
    "Understanding JSON",
    false
   ],
   "2001": [
    2178,
    "Sending Status Code",
    false
   ]
  }
 },
 "YPTqKIgVk-k": {
  "name": "Top K Frequent Elements - Bucket Sort - Leetcode 347 - Python",
  "seconds": 793,
  "cuts": {
   "178": [
    582,
    "Drawing Explanation",
    false
   ],
   "582": [
    793,
    "Coding Explanation",
    false
   ]
  }
 },
 "tPxUSWTvZAs": {
  "name": "sqlite3 python flask tutorial | create web app",
  "seconds": 873,
  "cuts": {
   "296": [
    581,
    "Database integration",
    false
   ],
   "581": [
    788,
    "Querying the database",
    false
   ]
  }
 },
 "knLFe7hEp3Y": {
  "name": "Find if Path Exists in Graph - Leetcode 1971 - Graphs (Python)",
  "seconds": 740,
  "cuts": {
   "98": [
    121,
    "Graph traversal concepts",
    false
   ],
   "121": [
    228,
    "Depth-first search method",
    false
   ],
   "266": [
    330,
    "Breadth-first search method",
    false
   ],
   "509": [
    602,
    "Iterative DFS with stack",
    false
   ]
  }
 },
 "IJnifejnFSQ": {
  "name": "Flood Fill LeetCode 733 | Python",
  "seconds": 510,
  "cuts": {
   "118": [
    213,
    "Solution Explanation",
    false
   ],
   "213": [
    510,
    "Code Implementation",
    false
   ]
  }
 },
 "pV2kpPD66nE": {
  "name": "NUMBER OF ISLANDS - Leetcode 200 - Python",
  "seconds": 701,
  "cuts": {
   "300": [
    701,
    "Coding",
    false
   ]
  }
 },
 "y704fEOx0s0": {
  "name": "Rotting Oranges - Leetcode 994 - Python",
  "seconds": 739,
  "cuts": {
   "125": [
    365,
    "Drawing Explanation",
    false
   ],
   "365": [
    739,
    "Coding Explanation",
    false
   ]
  }
 },
 "yNjn_c_ovIY": {
  "name": "Retrieving Query String Parameters in Flask",
  "seconds": 261,
  "cuts": {
   "83": [
    148,
    "Requests",
    false
   ]
  }
 },
 "cIBFEhD77b4": {
  "name": "Topological Sort | Kahn's Algorithm | Graph Theory",
  "seconds": 812,
  "cuts": {
   "22": [
    777,
    "Topological sort example",
    false
   ]
  }
 },
 "EgI5nU9etnU": {
  "name": "Course Schedule - Graph Adjacency List - Leetcode 207",
  "seconds": 946,
  "cuts": {
   "100": [
    650,
    "Drawing Solution",
    false
   ],
   "650": [
    946,
    "Coding solution",
    false
   ]
  }
 },
 "NyrHRNiRpds": {
  "name": "Dijkstra’s Algorithm | Graphs | Min Heap | Priority Queue | Shortest Path | Animation",
  "seconds": 825,
  "cuts": {
   "80": [
    609,
    "Concepts and data structures",
    false
   ]
  }
 },
 "EaphyqKU4PQ": {
  "name": "Network Delay Time - Dijkstra's algorithm - Leetcode 743",
  "seconds": 1187,
  "cuts": {
   "277": [
    877,
    "Drawing Explanation",
    false
   ],
   "877": [
    1187,
    "Coding Explanation",
    false
   ]
  }
 },
 "OcD52lXq0e8": {
  "name": "Testing Flask Applications with pytest - Patrick Kennedy",
  "seconds": 1412,
  "cuts": {
   "291": [
    367,
    "Organization",
    false
   ],
   "575": [
    690,
    "Writing a Functional Test (2/2)",
    false
   ],
   "733": [
    903,
    "Running pytest (1/2)",
    false
   ],
   "903": [
    970,
    "What is a Fixture?",
    false
   ]
  }
 },
 "iJGr1OtmH0c": {
  "name": "Max Area of Island - Leetcode 695 - Python",
  "seconds": 673,
  "cuts": {
   "105": [
    378,
    "Drawing Explanation",
    false
   ],
   "378": [
    673,
    "Coding Explanation",
    false
   ]
  }
 },
 "p9m2LHBW81M": {
  "name": "Solve ANY Backtracking Problem on Leetcode (Template + Explanation)",
  "seconds": 445,
  "cuts": {
   "20": [
    49,
    "Defining backtracking",
    false
   ],
   "49": [
    75,
    "Visualizing decision trees",
    false
   ],
   "171": [
    253,
    "The backtracking template",
    false
   ],
   "253": [
    351,
    "Applying the template",
    false
   ]
  }
 },
 "REOH22Xwdkk": {
  "name": "Subsets - Backtracking - Leetcode 78",
  "seconds": 527,
  "cuts": {
   "75": [
    330,
    "Drawing explanation",
    false
   ],
   "330": [
    527,
    "Coding explanation",
    false
   ]
  }
 },
 "s7AvT7cGdSo": {
  "name": "Backtracking: Permutations - Leetcode 46 - Python",
  "seconds": 583,
  "cuts": {
   "372": [
    583,
    "Coding solution",
    false
   ]
  }
 },
 "5ozClNjO44A": {
  "name": "System Design Complete Course | All Important Concepts Explained",
  "seconds": 13937,
  "cuts": {
   "152": [
    461,
    "What Happens When You Open a Website/Mobile App?",
    false
   ],
   "461": [
    868,
    "HLD vs LLD",
    false
   ],
   "868": [
    1118,
    "Horizontal vs Vertical Scaling",
    false
   ],
   "1122": [
    1644,
    "Load Balancer",
    false
   ],
   "2949": [
    3413,
    "Caching",
    false
   ],
   "3413": [
    3892,
    "Complete Request Flow — DNS, CDN, API, Cache & Database",
    false
   ],
   "5893": [
    6129,
    "Replication vs Sharding",
    false
   ],
   "6129": [
    6435,
    "SQL vs NoSQL",
    false
   ],
   "7461": [
    7805,
    "Graph Database",
    false
   ],
   "8249": [
    8548,
    "ACID vs BASE",
    false
   ],
   "8548": [
    8930,
    "Message Queues",
    false
   ],
   "9251": [
    9747,
    "Rate Limiting",
    false
   ],
   "10249": [
    10838,
    "SOLID Principles",
    false
   ],
   "11724": [
    12081,
    "Session vs JWT",
    false
   ]
  }
 },
 "GBKI9VSKdGg": {
  "name": "Combination Sum - Backtracking - Leetcode 39 - Python",
  "seconds": 910,
  "cuts": {
   "96": [
    619,
    "Drawing Explanation",
    false
   ],
   "619": [
    910,
    "Coding Explanation",
    false
   ]
  }
 },
 "TPUdUkFHD5I": {
  "name": "Learn Python COMPOSITION in 7 minutes! 🚘",
  "seconds": 441,
  "cuts": {
   "126": [
    207,
    "Implementing composition",
    false
   ]
  }
 },
 "pfiQ_PS1g8E": {
  "name": "Word Search - Backtracking - Leetcode 79 - Python",
  "seconds": 618,
  "cuts": {
   "83": [
    186,
    "Drawing Explanation",
    false
   ],
   "186": [
    618,
    "Coding Explanation",
    false
   ]
  }
 },
 "s9fokUqJ76A": {
  "name": "Generate Parentheses - Stack - Leetcode 22",
  "seconds": 816,
  "cuts": {
   "90": [
    595,
    "Drawing Explanation",
    false
   ],
   "595": [
    816,
    "Coding Explanation",
    false
   ]
  }
 },
 "y3qN18t-AhQ": {
  "name": "Trie - Data Structures in Python #7",
  "seconds": 1964,
  "cuts": {
   "75": [
    366,
    "Trie Core Concepts",
    false
   ]
  }
 },
 "oobqoCJlHA0": {
  "name": "Implement Trie (Prefix Tree) - Leetcode 208",
  "seconds": 1135,
  "cuts": {
   "113": [
    700,
    "Drawing Explanation",
    false
   ],
   "700": [
    1135,
    "Coding Explanation",
    false
   ]
  }
 },
 "XAccGbtl3Z8": {
  "name": "Idempotency - What it is and How to Implement it",
  "seconds": 484,
  "cuts": {
   "87": [
    217,
    "Idempotency in HTTP methods",
    false
   ],
   "217": [
    284,
    "Making POST and PATCH Idempotent",
    false
   ]
  }
 },
 "0snEunUacZY": {
  "name": "Letter Combinations of a Phone Number - Backtracking - Leetcode 17",
  "seconds": 674,
  "cuts": {
   "150": [
    370,
    "Drawing Explanation",
    false
   ],
   "370": [
    674,
    "Coding Solution",
    false
   ]
  }
 },
 "66hDgWottdA": {
  "name": "Learn Dynamic Programming with Animations – Full Course for Beginners",
  "seconds": 6101,
  "cuts": {
   "452": [
    699,
    "Pattern 1: Memoization (Top-Down Approach)  ",
    false
   ],
   "699": [
    849,
    "Pattern 2: Tabulation (Bottom-Up Approach)  ",
    false
   ],
   "849": [
    994,
    "Comparing Memoization vs. Tabulation  ",
    false
   ],
   "1736": [
    1846,
    "Constant Transition Pattern and Space Optimization  ",
    false
   ],
   "2048": [
    2394,
    "Pattern 3: Grid Problems (2D DP)  ",
    false
   ],
   "2719": [
    3468,
    "Pattern 4: Two Sequences  ",
    false
   ],
   "2747": [
    3468,
    "Practice Problem: Longest Common Subsequence  ",
    false
   ]
  }
 },
 "Y0lT9Fck7qI": {
  "name": "Climbing Stairs - Dynamic Programming - Leetcode 70 - Python",
  "seconds": 1087,
  "cuts": {
   "235": [
    480,
    "Brute Force",
    false
   ],
   "1009": [
    1087,
    "Coding DP",
    false
   ]
  }
 },
 "UC5xf8FbdJc": {
  "name": "Back-Of-The-Envelope Estimation / Capacity Planning",
  "seconds": 511,
  "cuts": {
   "348": [
    511,
    "Storage estimation",
    false
   ]
  }
 },
 "ktmzAZWkEZ0": {
  "name": "Min Cost Climbing Stairs - Dynamic Programming - Leetcode 746 - Python",
  "seconds": 1167,
  "cuts": {
   "240": [
    392,
    "Drawing Brute Force",
    false
   ],
   "962": [
    1167,
    "Coding DP Solution",
    false
   ]
  }
 },
 "73r3KWiEvyk": {
  "name": "House Robber -  Leetcode 198 - Python Dynamic Programming",
  "seconds": 635,
  "cuts": {
   "483": [
    635,
    "Coding optimal solution",
    false
   ]
  }
 },
 "oBt53YbR9Kk": {
  "name": "Dynamic Programming - Learn to Solve Algorithmic Problems & Coding Challenges",
  "seconds": 18602,
  "cuts": {
   "3892": [
    4196,
    "memoization recipe",
    false
   ],
   "6726": [
    7965,
    "bestSum memoization",
    false
   ]
  }
 },
 "H9bfqozjoqs": {
  "name": "Coin Change - Dynamic Programming Bottom Up - Leetcode 322",
  "seconds": 1163,
  "cuts": {
   "90": [
    185,
    "Greedy doesn't work",
    false
   ],
   "935": [
    1163,
    "Coding Solution",
    false
   ]
  }
 },
 "IlEsdxuD4lY": {
  "name": "Unique Paths - Dynamic Programming - Leetcode 62",
  "seconds": 648,
  "cuts": {
   "55": [
    500,
    "Drawing solution",
    false
   ],
   "500": [
    648,
    "Coding Solution",
    false
   ]
  }
 },
 "Ua0GhsJSlWM": {
  "name": "Longest Common Subsequence - Dynamic Programming - Leetcode 1143",
  "seconds": 1105,
  "cuts": {
   "263": [
    845,
    "Read the problem",
    false
   ]
  }
 },
 "rWAJCfYYOvM": {
  "name": "House Robber II - Dynamic Programming - Leetcode 213",
  "seconds": 640,
  "cuts": {
   "87": [
    360,
    "Drawing Explanation",
    false
   ],
   "360": [
    640,
    "Coding Solution",
    false
   ]
  }
 },
 "2Vxl2HMpt2M": {
  "name": "Coding Interview Patterns - Greedy Problems | 7 different problems in a single video",
  "seconds": 2064,
  "cuts": {
   "107": [
    348,
    "Recap to Greedy",
    false
   ],
   "1583": [
    1972,
    "Non overlapping intervals",
    false
   ]
  }
 },
 "Yan0cv2cLy8": {
  "name": "Jump Game - Greedy - Leetcode 55",
  "seconds": 987,
  "cuts": {
   "170": [
    610,
    "Brute Force Explanation",
    false
   ],
   "845": [
    987,
    "Coding Explanation",
    false
   ]
  }
 },
 "umm-MyCl3Q4": {
  "name": "Observability Crash Course: Logs, Metrics, Traces Explained",
  "seconds": 2149,
  "cuts": {
   "168": [
    241,
    "Logs, and why structured beats plain text",
    false
   ],
   "355": [
    422,
    "Four golden signals, RED and USE",
    false
   ]
  }
 },
 "HNSHVtSGMFk": {
  "name": "Interval Coding Pattern | FAANG Interview Prep",
  "seconds": 1923,
  "cuts": {
   "138": [
    311,
    "",
    false
   ]
  }
 },
 "44H3cEC2fFM": {
  "name": "Merge Intervals - Sorting - Leetcode 56",
  "seconds": 614,
  "cuts": {
   "85": [
    340,
    "Drawing Solution",
    false
   ],
   "340": [
    614,
    "Coding Solution",
    false
   ]
  }
 },
 "nONCGxWoUfM": {
  "name": "Non-Overlapping Intervals - Leetcode 435 - Python",
  "seconds": 772,
  "cuts": {
   "142": [
    598,
    "Drawing Explanation",
    false
   ]
  }
 },
 "14K_a2kKTxU": {
  "name": "API Pagination: Making Billions of Products Scrolling Possible",
  "seconds": 192,
  "cuts": {
   "85": [
    132,
    "Cursor based pagination",
    false
   ]
  }
 },
 "H_NCHm3wAMI": {
  "name": "Binary Numbers and Bit Manipulation - DSA Course in Python Lecture 16",
  "seconds": 1043,
  "cuts": {
   "581": [
    635,
    "Bitwise XOR (^)",
    false
   ]
  }
 },
 "qMPX1AOa83k": {
  "name": "Single Number - Leetcode 136 - Python",
  "seconds": 428,
  "cuts": {
   "38": [
    85,
    "O(n) Memory Solution",
    false
   ],
   "376": [
    428,
    "Coding Solution",
    false
   ]
  }
 },
 "3Zv-s9UUrFM": {
  "name": "Spiral Traversal of a Matrix | Spiral Matrix",
  "seconds": 993,
  "cuts": {
   "36": [
    427,
    "Algorithm explanation",
    false
   ]
  }
 },
 "BJnMZNwUk1M": {
  "name": "Spiral Matrix - Microsoft Interview Question - Leetcode 54",
  "seconds": 1006,
  "cuts": {
   "70": [
    590,
    "Drawing explanation",
    false
   ],
   "590": [
    1006,
    "Coding explanation",
    false
   ]
  }
 },
 "bNvIQI2wAjk": {
  "name": "Product of Array Except Self - Leetcode 238 - Python",
  "seconds": 713,
  "cuts": {
   "129": [
    587,
    "Drawing Explanation",
    false
   ],
   "587": [
    713,
    "Coding Explanation",
    false
   ]
  }
 },
 "5WZl3MMT0Eg": {
  "name": "Maximum Subarray - Amazon Coding Interview Question - Leetcode 53 - Python",
  "seconds": 483,
  "cuts": {
   "122": [
    190,
    "Quadratic solution",
    false
   ],
   "397": [
    483,
    "Coding",
    false
   ]
  }
 },
 "DeLKveNtQzc": {
  "name": "Timeouts, Retries, Idempotency & Circuit Breakers Explained | System Design Part 5",
  "seconds": 722,
  "cuts": {
   "113": [
    225,
    "Retries (Exponential Backoff & Jitter)",
    false
   ]
  }
 },
 "21pmwl0hrME": {
  "name": "Google India Engineers in a Mock Coding Interview",
  "seconds": 929,
  "cuts": {
   "80": [
    145,
    "Segment 1: Ask clarifying questions",
    false
   ],
   "145": [
    188,
    "Segment 2: Think out loud: Share your thought process",
    false
   ],
   "188": [
    395,
    "Segment 3: Improve upon your solutions",
    false
   ],
   "221": [
    395,
    "Segment 4: Course correct with feedback",
    false
   ],
   "395": [
    548,
    "Segment 5: Consider the edge case proactively",
    false
   ],
   "548": [
    655,
    "Segment 6: Select the appropriate algorithm and data structures",
    false
   ],
   "570": [
    655,
    "Segment 7: Discuss the rationale for your choices",
    false
   ],
   "655": [
    730,
    "Segment 8: Write clean code",
    false
   ],
   "730": [
    805,
    "Segment 9: Dry Run your code",
    false
   ],
   "805": [
    929,
    "Tips and closing thoughts",
    false
   ]
  }
 },
 "jzZsG8n2R9A": {
  "name": "3Sum - Leetcode 15 - Python",
  "seconds": 773,
  "cuts": {
   "470": [
    773,
    "Coding Solution",
    false
   ]
  }
 },
 "HHUi8F_qAXM": {
  "name": "How Does a URL Shortener Work?",
  "seconds": 404,
  "cuts": {
   "34": [
    65,
    "How many URLs do you need",
    false
   ]
  }
 },
 "BYUy1yvjHxE": {
  "name": "Create Your Resume for Google: Tips and Advice",
  "seconds": 531,
  "cuts": {
   "38": [
    93,
    "General resume formatting",
    false
   ],
   "93": [
    125,
    "Technical candidate tips",
    false
   ],
   "125": [
    154,
    "Structuring your resume",
    false
   ],
   "210": [
    301,
    "Showcasing your experience",
    false
   ],
   "301": [
    413,
    "Focusing on impact and data",
    false
   ]
  }
 },
 "U8XENwh8Oy8": {
  "name": "Search in rotated sorted array - Leetcode 33 - Python",
  "seconds": 808,
  "cuts": {
   "535": [
    808,
    "Coding solution",
    false
   ]
  }
 },
 "G_RE4PFly-o": {
  "name": "System Design: Search Autocomplete | Typeahead Explained",
  "seconds": 2002,
  "cuts": {
   "845": [
    1415,
    "Trie data structure design",
    false
   ]
  }
 },
 "aYqYMIqZx5s": {
  "name": "Minimum Size Subarray Sum - Leetcode 209 - Python",
  "seconds": 749,
  "cuts": {
   "86": [
    513,
    "Drawing Explanation",
    false
   ]
  }
 },
 "T25I2FQ9Mok": {
  "name": "Top 10 Behavioral Software Engineering Interview Questions",
  "seconds": 361,
  "cuts": {
   "8": [
    57,
    "Tell me about yourself",
    false
   ],
   "32": [
    115,
    "Tell me about a project that you have worked on",
    false
   ],
   "115": [
    157,
    "Technical fluency",
    false
   ],
   "157": [
    196,
    "Handling constraints",
    false
   ],
   "233": [
    317,
    "Career goals",
    false
   ],
   "317": [
    346,
    "What are you looking for in your next role?",
    false
   ]
  }
 },
 "XVuQxVej6y8": {
  "name": "Remove Nth Node from End of List - Oracle Interview Question - Leetcode 19",
  "seconds": 429,
  "cuts": {
   "70": [
    260,
    "Drawing solution",
    false
   ]
  }
 },
 "VPq5dlxaeP8": {
  "name": "LRU Cache | LeetCode 146 (Medium) Explained",
  "seconds": 1376,
  "cuts": {
   "214": [
    598,
    "Data structure design",
    false
   ]
  }
 },
 "bkxqA8Rfv04": {
  "name": "Diameter of a Binary Tree - Leetcode 543 - Python",
  "seconds": 934,
  "cuts": {
   "95": [
    765,
    "Drawing Explanation",
    false
   ]
  }
 },
 "lWX5mk2adrg": {
  "name": "From Idea to Production-Ready Database Design (No More Mistakes!)",
  "seconds": 1362,
  "cuts": {
   "600": [
    690,
    "Foreign Keys",
    false
   ]
  }
 },
 "mQeF6bN8hMk": {
  "name": "Clone Graph - Depth First Search - Leetcode 133",
  "seconds": 708,
  "cuts": {
   "90": [
    482,
    "Drawing Explanation",
    false
   ]
  }
 },
 "rI2EBUEMfTk": {
  "name": "K Closest Points to Origin - Heap / Priority Queue - Leetcode 973 - Python",
  "seconds": 568,
  "cuts": {
   "263": [
    420,
    "Drawing Explanation",
    false
   ]
  }
 },
 "P6RZZMu_maU": {
  "name": "Leetcode 128 - LONGEST CONSECUTIVE SEQUENCE",
  "seconds": 563,
  "cuts": {
   "62": [
    443,
    "Conceptual optimal solution",
    false
   ]
  }
 },
 "CAda15Tawlg": {
  "name": "Behavioral Interview: Common Questions Broken Down by Ex-Meta & Amazon Senior Managers",
  "seconds": 4008,
  "cuts": {
   "129": [
    949,
    "Tell me about a time you had a conflict with a coworker. How did you resolve it?”",
    false
   ],
   "1677": [
    2879,
    "What project are you most proud of?\"",
    false
   ],
   "2879": [
    3389,
    "Tell me about a project where you failed.\"",
    false
   ]
  }
 },
 "iu0082c4HDE": {
  "name": "Evaluate Reverse Polish Notation - Leetcode 150 - Python",
  "seconds": 559,
  "cuts": {
   "85": [
    347,
    "Drawing Explanation",
    false
   ]
  }
 },
 "d4zLyf32e3I": {
  "name": "Binary Tree Right Side View - Breadth First Search - Leetcode 199",
  "seconds": 616,
  "cuts": {
   "110": [
    390,
    "Drawing Explanation",
    false
   ]
  }
 },
 "s-VkcjHqkGI": {
  "name": "Pacific Atlantic Water Flow - Leetcode 417 - Python",
  "seconds": 987,
  "cuts": {
   "68": [
    525,
    "Drawing Explanation",
    false
   ]
  }
 },
 "IsvocB5BJhw": {
  "name": "Partition Equal Subset Sum - Dynamic Programming - Leetcode 416 - Python",
  "seconds": 851,
  "cuts": {
   "87": [
    647,
    "Drawing Explanation",
    false
   ]
  }
 },
 "A8NUOmlwOlM": {
  "name": "Insert Interval - Leetcode 57 - Python",
  "seconds": 710,
  "cuts": {
   "137": [
    451,
    "Drawing Explanation",
    false
   ]
  }
 },
 "s8p8ukTyA2I": {
  "name": "Task Scheduler - Leetcode 621 - Python",
  "seconds": 1026,
  "cuts": {
   "245": [
    412,
    "Intuition",
    false
   ]
  }
 },
 "fFVZt-6sgyo": {
  "name": "Subarray Sum Equals K - Prefix Sums - Leetcode 560 - Python",
  "seconds": 918,
  "cuts": {
   "147": [
    791,
    "Drawing Explanation",
    false
   ]
  }
 },
 "Lt54CX9DmS4": {
  "name": "How to Study for Exams - An Evidence-Based Masterclass",
  "seconds": 10177,
  "cuts": {
   "286": [
    400,
    "Understand Anything with The Feynman Technique ",
    false
   ],
   "400": [
    524,
    "The Science of Active Recall",
    false
   ],
   "524": [
    625,
    "How to Learn New Content with Active Recall",
    false
   ],
   "765": [
    1060,
    "Taking Notes After Class",
    false
   ],
   "1866": [
    2111,
    "The Magic of Spaced Repetition",
    false
   ],
   "2111": [
    2227,
    "The Retrospective Revision Timetable",
    false
   ],
   "2227": [
    2453,
    "The Spaced Repetition Journal",
    false
   ],
   "2453": [
    2590,
    "The Power of Interleaved Practice",
    false
   ],
   "9988": [
    10115,
    "How to Study Effectively with Friends",
    false
   ]
  }
 },
 "S5bfdUTrKLM": {
  "name": "Linkedin Interview Question - Reorder List - Leetcode 143 - Python",
  "seconds": 827,
  "cuts": {
   "180": [
    563,
    "Drawing Explanation",
    false
   ]
  }
 },
 "6aEyTjOwlJU": {
  "name": "Decode Ways - Dynamic Programming - Leetcode 91 - Python",
  "seconds": 925,
  "cuts": {
   "143": [
    614,
    "Drawing Explanation",
    false
   ]
  }
 },
 "7ABFKPK2hD4": {
  "name": "LRU Cache - Twitch Interview Question - Leetcode 146",
  "seconds": 1069,
  "cuts": {
   "120": [
    450,
    "Drawing solution",
    false
   ]
  }
 },
 "6ZZX9iIgFoo": {
  "name": "Prepare for Your Google Interview: Coding",
  "seconds": 347,
  "cuts": {
   "197": [
    243,
    "Coding ",
    false
   ]
  }
 },
 "qhJMox7HV5Y": {
  "name": "Lowest Common Ancestor of a Binary Tree - LeetCode 236 - Binary Trees (Python)",
  "seconds": 569,
  "cuts": {
   "128": [
    317,
    "Algorithmic approach",
    false
   ]
  }
 },
 "7yF-U1hLEqQ": {
  "name": "Isomorphic Strings - Leetcode 205 - Python",
  "seconds": 606,
  "cuts": {
   "45": [
    392,
    "Drawing Explanation",
    false
   ]
  }
 },
 "WnPLSRLSANE": {
  "name": "Missing Number - Blind 75 - Leetcode 268 - Python",
  "seconds": 731,
  "cuts": {
   "162": [
    482,
    "XOR Explanation",
    false
   ]
  }
 },
 "4xbWSRZHqac": {
  "name": "Sort Colors - Quicksort Partition - Leetcode 75 - Python",
  "seconds": 947,
  "cuts": {
   "254": [
    780,
    "Drawing Explanation",
    false
   ]
  }
 },
 "TjFXEUCMqI8": {
  "name": "Valid Sudoku - Amazon Interview Question - Leetcode 36 - Python",
  "seconds": 808,
  "cuts": {
   "289": [
    530,
    "Drawing Explanation",
    false
   ],
   "530": [
    808,
    "Coding Explanation",
    false
   ]
  }
 }
}
const bonus={"77":{"title":"Isomorphic Strings","walk":["7yF-U1hLEqQ",45],"practice":"https://leetcode.com/problems/isomorphic-strings/","alt":"https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0205.Isomorphic%20Strings/README_EN.md"},"84":{"title":"Missing Number","walk":["WnPLSRLSANE",162],"practice":"https://leetcode.com/problems/missing-number/","alt":"https://github.com/doocs/leetcode/blob/main/solution/0200-0299/0268.Missing%20Number/README_EN.md"},"90":{"title":"Sort Colors","walk":["4xbWSRZHqac",254],"practice":"https://leetcode.com/problems/sort-colors/","alt":"https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0075.Sort%20Colors/README_EN.md"}}
