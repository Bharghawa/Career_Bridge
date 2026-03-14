const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const Test = require('../models/Test');
const Question = require('../models/Question');
const Career = require('../models/Career');
const Course = require('../models/Course');
const Placement = require('../models/Placement');

const tests = [
  { testId: 'python', name: 'Python Programming', category: 'Technical', description: 'Test your Python skills including syntax, OOP, data structures, and libraries.', duration: 25, totalQuestions: 20, icon: '🐍', skills: ['Python', 'OOP', 'Data Structures'] },
  { testId: 'javascript', name: 'JavaScript & Web Dev', category: 'Technical', description: 'Evaluate your JavaScript, ES6+, DOM, async programming and React basics.', duration: 25, totalQuestions: 20, icon: '🌐', skills: ['JavaScript', 'React', 'Web Development'] },
  { testId: 'dsa', name: 'Data Structures & Algorithms', category: 'Technical', description: 'Test your knowledge of arrays, trees, graphs, sorting, and dynamic programming.', duration: 30, totalQuestions: 20, icon: '🧮', skills: ['DSA', 'Problem Solving', 'Algorithms'] },
  { testId: 'sql', name: 'SQL & Databases', category: 'Technical', description: 'Assess your database skills including queries, joins, normalization, and indexing.', duration: 20, totalQuestions: 15, icon: '🗄️', skills: ['SQL', 'Database Design', 'Normalization'] },
  { testId: 'datascience', name: 'Data Science & ML Basics', category: 'Technical', description: 'Evaluate your knowledge of statistics, Pandas, Scikit-learn, and ML models.', duration: 20, totalQuestions: 15, icon: '📊', skills: ['Data Science', 'Machine Learning', 'Statistics'] },
  { testId: 'logical', name: 'Logical Reasoning', category: 'Aptitude', description: 'Test your logical thinking with patterns, puzzles, and deductive reasoning.', duration: 25, totalQuestions: 20, icon: '🧠', skills: ['Logic', 'Critical Thinking', 'Pattern Recognition'] },
  { testId: 'quantitative', name: 'Quantitative Aptitude', category: 'Aptitude', description: 'Assess your mathematical skills including percentages, probability, and algebra.', duration: 30, totalQuestions: 20, icon: '📐', skills: ['Mathematics', 'Quantitative Analysis'] },
  { testId: 'verbal', name: 'Verbal Ability', category: 'Aptitude', description: 'Test your English grammar, comprehension, and vocabulary skills.', duration: 20, totalQuestions: 15, icon: '📖', skills: ['English', 'Communication', 'Vocabulary'] },
  { testId: 'networks', name: 'Computer Networks & OS', category: 'Technical', description: 'Evaluate your knowledge of TCP/IP, OSI model, process scheduling, and memory management.', duration: 20, totalQuestions: 15, icon: '🌍', skills: ['Networking', 'Operating Systems'] },
  { testId: 'softskills', name: 'Soft Skills & Communication', category: 'Behavioral', description: 'Scenario-based assessment of leadership, teamwork, and problem-solving abilities.', duration: 15, totalQuestions: 15, icon: '🤝', skills: ['Leadership', 'Teamwork', 'Communication'] }
];

const questions = [
  // ===== PYTHON (20 questions) =====
  { testId: 'python', questionNumber: 1, text: 'What is the output of print(type([]) is list)?', options: ['True', 'False', 'Error', 'None'], correctAnswer: 0, difficulty: 'Easy', explanation: '[] creates a list, so type([]) returns <class \'list\'> which is the same as list.', skill: 'Python Basics' },
  { testId: 'python', questionNumber: 2, text: 'Which keyword is used to create a generator in Python?', options: ['return', 'yield', 'generate', 'async'], correctAnswer: 1, difficulty: 'Easy', explanation: 'The yield keyword is used to create generator functions.', skill: 'Python Basics' },
  { testId: 'python', questionNumber: 3, text: 'What does [::-1] do when applied to a string?', options: ['Creates a copy', 'Reverses the string', 'Slices first character', 'Raises an error'], correctAnswer: 1, difficulty: 'Easy', explanation: '[::-1] creates a reversed copy by stepping backwards through the sequence.', skill: 'Python Basics' },
  { testId: 'python', questionNumber: 4, text: 'What is the output of print(0.1 + 0.2 == 0.3)?', options: ['True', 'False', 'Error', 'None'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Due to floating-point precision, 0.1 + 0.2 equals 0.30000000000000004, not exactly 0.3.', skill: 'Python Basics' },
  { testId: 'python', questionNumber: 5, text: 'Which of the following is NOT a built-in Python data structure?', options: ['set', 'dict', 'array', 'tuple'], correctAnswer: 2, difficulty: 'Easy', explanation: 'array is not a built-in data structure; it requires importing the array module.', skill: 'Data Structures' },
  { testId: 'python', questionNumber: 6, text: 'What is a decorator in Python?', options: ['A loop modifier', 'A function that wraps another function', 'A class method', 'A variable type'], correctAnswer: 1, difficulty: 'Medium', explanation: 'A decorator is a function that takes another function and extends its behavior without modifying it.', skill: 'OOP' },
  { testId: 'python', questionNumber: 7, text: 'What is the time complexity of the "in" operator on a Python list?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctAnswer: 2, difficulty: 'Medium', explanation: 'The "in" operator performs a linear search on lists, making it O(n).', skill: 'Data Structures' },
  { testId: 'python', questionNumber: 8, text: 'What does *args do in a function definition?', options: ['Creates named arguments', 'Collects positional arguments as a tuple', 'Creates a dictionary of arguments', 'Raises an error'], correctAnswer: 1, difficulty: 'Easy', explanation: '*args collects extra positional arguments into a tuple.', skill: 'Python Basics' },
  { testId: 'python', questionNumber: 9, text: 'What is the output of [x**2 for x in range(5) if x%2==0]?', options: ['[0, 4, 16]', '[0, 2, 4]', '[1, 9, 25]', 'Error'], correctAnswer: 0, difficulty: 'Medium', explanation: 'Even numbers in range(5) are 0,2,4. Their squares are 0,4,16.', skill: 'Python Basics' },
  { testId: 'python', questionNumber: 10, text: 'Which module is used for regular expressions in Python?', options: ['regex', 're', 'match', 'pattern'], correctAnswer: 1, difficulty: 'Easy', explanation: 'The re module provides regular expression support in Python.', skill: 'Libraries' },
  { testId: 'python', questionNumber: 11, text: 'What is the difference between __init__ and __new__ in Python?', options: ['__init__ creates the instance, __new__ initializes it', '__new__ creates the instance, __init__ initializes it', 'They are the same', '__new__ is not a valid method'], correctAnswer: 1, difficulty: 'Hard', explanation: '__new__ is called first to create the instance, then __init__ initializes it.', skill: 'OOP' },
  { testId: 'python', questionNumber: 12, text: 'What does the walrus operator (:=) do?', options: ['Comparison', 'Assignment within expression', 'Floor division', 'Type checking'], correctAnswer: 1, difficulty: 'Medium', explanation: 'The walrus operator (:=) assigns a value to a variable as part of an expression.', skill: 'Python Basics' },
  { testId: 'python', questionNumber: 13, text: 'Which of the following creates a virtual environment?', options: ['pip install venv', 'python -m venv myenv', 'virtualenv --create', 'conda env'], correctAnswer: 1, difficulty: 'Easy', explanation: 'python -m venv myenv creates a virtual environment named myenv.', skill: 'Libraries' },
  { testId: 'python', questionNumber: 14, text: 'What is the output of print(bool(""))?', options: ['True', 'False', 'None', 'Error'], correctAnswer: 1, difficulty: 'Easy', explanation: 'An empty string is falsy in Python, so bool("") returns False.', skill: 'Python Basics' },
  { testId: 'python', questionNumber: 15, text: 'What is a lambda function?', options: ['A named function', 'An anonymous single-expression function', 'A class constructor', 'A module import'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Lambda creates small anonymous functions with a single expression.', skill: 'Python Basics' },
  { testId: 'python', questionNumber: 16, text: 'What does map(func, iterable) return in Python 3?', options: ['A list', 'A map object (iterator)', 'A tuple', 'A dictionary'], correctAnswer: 1, difficulty: 'Medium', explanation: 'In Python 3, map() returns a map object which is an iterator.', skill: 'Python Basics' },
  { testId: 'python', questionNumber: 17, text: 'What is the GIL in Python?', options: ['Global Import Lock', 'Global Interpreter Lock', 'General Input Layer', 'Global Instance Loader'], correctAnswer: 1, difficulty: 'Hard', explanation: 'The GIL is a mutex that protects access to Python objects, preventing multiple threads from executing Python bytecodes simultaneously.', skill: 'Advanced' },
  { testId: 'python', questionNumber: 18, text: 'Which method is used to handle exceptions in Python?', options: ['try/catch', 'try/except', 'try/handle', 'catch/throw'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Python uses try/except blocks for exception handling.', skill: 'Python Basics' },
  { testId: 'python', questionNumber: 19, text: 'What does the @staticmethod decorator do?', options: ['Creates an instance method', 'Creates a method that does not receive self or cls', 'Creates a class method', 'Creates a private method'], correctAnswer: 1, difficulty: 'Medium', explanation: 'A static method belongs to the class but does not receive the instance (self) or class (cls) as first argument.', skill: 'OOP' },
  { testId: 'python', questionNumber: 20, text: 'What is the output of print({1, 2, 3} & {2, 3, 4})?', options: ['{2, 3}', '{1, 2, 3, 4}', '{1, 4}', 'Error'], correctAnswer: 0, difficulty: 'Hard', explanation: 'The & operator performs set intersection, returning common elements {2, 3}.', skill: 'Data Structures' },

  // ===== JAVASCRIPT (20 questions) =====
  { testId: 'javascript', questionNumber: 1, text: 'What does === check in JavaScript?', options: ['Value only', 'Type only', 'Value and type', 'Reference'], correctAnswer: 2, difficulty: 'Easy', explanation: '=== is the strict equality operator that checks both value and type.', skill: 'JavaScript Basics' },
  { testId: 'javascript', questionNumber: 2, text: 'What is the output of typeof null?', options: ['null', 'undefined', 'object', 'boolean'], correctAnswer: 2, difficulty: 'Medium', explanation: 'typeof null returns "object" - this is a well-known JavaScript quirk.', skill: 'JavaScript Basics' },
  { testId: 'javascript', questionNumber: 3, text: 'Which method converts a JSON string to an object?', options: ['JSON.stringify()', 'JSON.parse()', 'JSON.convert()', 'JSON.object()'], correctAnswer: 1, difficulty: 'Easy', explanation: 'JSON.parse() parses a JSON string and returns a JavaScript object.', skill: 'JavaScript Basics' },
  { testId: 'javascript', questionNumber: 4, text: 'What is a closure in JavaScript?', options: ['A loop construct', 'A function with access to its outer scope', 'A class definition', 'An event handler'], correctAnswer: 1, difficulty: 'Medium', explanation: 'A closure is a function that retains access to variables from its outer (enclosing) scope.', skill: 'JavaScript Advanced' },
  { testId: 'javascript', questionNumber: 5, text: 'What is the key difference between let and var?', options: ['Speed', 'Block scope vs function scope', 'No difference', 'Type safety'], correctAnswer: 1, difficulty: 'Easy', explanation: 'let is block-scoped while var is function-scoped.', skill: 'JavaScript Basics' },
  { testId: 'javascript', questionNumber: 6, text: 'What does async/await replace?', options: ['Loops', 'Callbacks and Promises', 'Variables', 'Classes'], correctAnswer: 1, difficulty: 'Medium', explanation: 'async/await provides a cleaner syntax for working with Promises and asynchronous code.', skill: 'Async Programming' },
  { testId: 'javascript', questionNumber: 7, text: 'Which is NOT a valid React hook?', options: ['useState', 'useEffect', 'useClass', 'useRef'], correctAnswer: 2, difficulty: 'Easy', explanation: 'useClass is not a React hook. React does not have a hook by that name.', skill: 'React' },
  { testId: 'javascript', questionNumber: 8, text: 'What is the output of console.log([] == false)?', options: ['true', 'false', 'error', 'undefined'], correctAnswer: 0, difficulty: 'Hard', explanation: 'Due to type coercion, [] is converted to an empty string, then to 0, and false is also 0.', skill: 'JavaScript Advanced' },
  { testId: 'javascript', questionNumber: 9, text: 'What does the spread operator (...) do?', options: ['Multiplies values', 'Expands an iterable', 'Compresses data', 'Deletes properties'], correctAnswer: 1, difficulty: 'Easy', explanation: 'The spread operator expands an iterable (array, object) into individual elements.', skill: 'JavaScript Basics' },
  { testId: 'javascript', questionNumber: 10, text: 'What is the purpose of useEffect in React?', options: ['State management', 'Handle side effects', 'Routing', 'Styling'], correctAnswer: 1, difficulty: 'Medium', explanation: 'useEffect is used to perform side effects like data fetching, subscriptions, or DOM manipulation.', skill: 'React' },
  { testId: 'javascript', questionNumber: 11, text: 'What is event delegation?', options: ['Removing events', 'Attaching event to parent to handle children', 'Creating custom events', 'Preventing default behavior'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Event delegation uses event bubbling to handle events at a higher level in the DOM.', skill: 'DOM' },
  { testId: 'javascript', questionNumber: 12, text: 'What does Promise.all() do?', options: ['Runs promises sequentially', 'Waits for all promises to resolve', 'Cancels all promises', 'Returns the first resolved promise'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Promise.all() takes an array of promises and resolves when all of them are fulfilled.', skill: 'Async Programming' },
  { testId: 'javascript', questionNumber: 13, text: 'What is the output of console.log(1 + "2" + 3)?', options: ['6', '123', '15', '33'], correctAnswer: 1, difficulty: 'Easy', explanation: '1 + "2" concatenates to "12", then "12" + 3 concatenates to "123".', skill: 'JavaScript Basics' },
  { testId: 'javascript', questionNumber: 14, text: 'Which method adds an element to the end of an array?', options: ['push()', 'pop()', 'shift()', 'unshift()'], correctAnswer: 0, difficulty: 'Easy', explanation: 'push() adds elements to the end of an array.', skill: 'JavaScript Basics' },
  { testId: 'javascript', questionNumber: 15, text: 'What is the Virtual DOM in React?', options: ['A browser API', 'A lightweight copy of the real DOM', 'A CSS framework', 'A database'], correctAnswer: 1, difficulty: 'Medium', explanation: 'The Virtual DOM is a lightweight JavaScript representation of the real DOM used for efficient updates.', skill: 'React' },
  { testId: 'javascript', questionNumber: 16, text: 'What does localStorage.setItem() do?', options: ['Creates a cookie', 'Stores data in the browser', 'Sends data to server', 'Creates a session'], correctAnswer: 1, difficulty: 'Easy', explanation: 'localStorage.setItem() stores key-value pairs in the browser with no expiration.', skill: 'Web APIs' },
  { testId: 'javascript', questionNumber: 17, text: 'What is hoisting in JavaScript?', options: ['Moving code to bottom', 'Declarations moved to top of scope', 'Importing modules', 'Error handling'], correctAnswer: 1, difficulty: 'Hard', explanation: 'Hoisting moves variable and function declarations to the top of their scope during compilation.', skill: 'JavaScript Advanced' },
  { testId: 'javascript', questionNumber: 18, text: 'What does the fetch API return?', options: ['A string', 'A Promise', 'An object', 'An array'], correctAnswer: 1, difficulty: 'Medium', explanation: 'The fetch API returns a Promise that resolves to the Response object.', skill: 'Async Programming' },
  { testId: 'javascript', questionNumber: 19, text: 'What is the purpose of React.memo()?', options: ['State management', 'Prevents unnecessary re-renders', 'Error handling', 'Routing'], correctAnswer: 1, difficulty: 'Hard', explanation: 'React.memo() is a higher-order component that memoizes a component to prevent re-renders if props haven\'t changed.', skill: 'React' },
  { testId: 'javascript', questionNumber: 20, text: 'Which CSS property makes a flex container?', options: ['display: block', 'display: flex', 'display: grid', 'display: inline'], correctAnswer: 1, difficulty: 'Easy', explanation: 'display: flex creates a flex container for flexible box layout.', skill: 'CSS' },

  // ===== DSA (20 questions) =====
  { testId: 'dsa', questionNumber: 1, text: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Binary search divides the search space in half each time, giving O(log n).', skill: 'Searching' },
  { testId: 'dsa', questionNumber: 2, text: 'Which data structure uses FIFO (First In, First Out)?', options: ['Stack', 'Queue', 'Tree', 'Graph'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Queue follows FIFO - elements are removed in the order they were added.', skill: 'Basic Data Structures' },
  { testId: 'dsa', questionNumber: 3, text: 'What is the best case time complexity of QuickSort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correctAnswer: 1, difficulty: 'Medium', explanation: 'QuickSort\'s best case is O(n log n) when the pivot divides the array evenly.', skill: 'Sorting' },
  { testId: 'dsa', questionNumber: 4, text: 'What is the height of a balanced BST with n nodes?', options: ['n', 'log n', 'n/2', '√n'], correctAnswer: 1, difficulty: 'Medium', explanation: 'A balanced BST has height O(log n) as each level roughly doubles the nodes.', skill: 'Trees' },
  { testId: 'dsa', questionNumber: 5, text: 'Which approach does dynamic programming use?', options: ['Divide and Conquer only', 'Overlapping subproblems + optimal substructure', 'Brute force', 'Random selection'], correctAnswer: 1, difficulty: 'Medium', explanation: 'DP solves problems with overlapping subproblems and optimal substructure by caching results.', skill: 'Dynamic Programming' },
  { testId: 'dsa', questionNumber: 6, text: 'What is the space complexity of merge sort?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correctAnswer: 1, difficulty: 'Hard', explanation: 'Merge sort requires O(n) extra space for the temporary arrays during merging.', skill: 'Sorting' },
  { testId: 'dsa', questionNumber: 7, text: 'Which data structure is used for BFS traversal?', options: ['Stack', 'Queue', 'Heap', 'Array'], correctAnswer: 1, difficulty: 'Easy', explanation: 'BFS uses a queue to explore nodes level by level.', skill: 'Graph Algorithms' },
  { testId: 'dsa', questionNumber: 8, text: 'What is the worst case time complexity of inserting into a hash table?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctAnswer: 2, difficulty: 'Medium', explanation: 'In the worst case (all keys hash to the same bucket), insertion is O(n).', skill: 'Hash Maps' },
  { testId: 'dsa', questionNumber: 9, text: 'A linked list node contains:', options: ['Only data', 'Data and a pointer to the next node', 'Only pointers', 'An index and data'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Each linked list node contains data and a reference (pointer) to the next node.', skill: 'Basic Data Structures' },
  { testId: 'dsa', questionNumber: 10, text: 'Which algorithm finds the shortest path in a weighted graph?', options: ['BFS', 'DFS', 'Dijkstra\'s Algorithm', 'Prim\'s Algorithm'], correctAnswer: 2, difficulty: 'Medium', explanation: 'Dijkstra\'s algorithm finds the shortest path from a source to all vertices in a weighted graph.', skill: 'Graph Algorithms' },
  { testId: 'dsa', questionNumber: 11, text: 'What is the time complexity of accessing an element in an array by index?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctAnswer: 0, difficulty: 'Easy', explanation: 'Arrays provide O(1) random access by index.', skill: 'Arrays' },
  { testId: 'dsa', questionNumber: 12, text: 'What data structure implements a priority queue efficiently?', options: ['Array', 'Linked List', 'Heap', 'Stack'], correctAnswer: 2, difficulty: 'Medium', explanation: 'A heap (binary heap) efficiently implements a priority queue with O(log n) insert and extract.', skill: 'Heaps' },
  { testId: 'dsa', questionNumber: 13, text: 'What is the two-pointer technique used for?', options: ['Tree traversal', 'Solving array/string problems efficiently', 'Graph coloring', 'Hashing'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Two pointers move through an array from different positions to solve problems in O(n).', skill: 'Problem Solving' },
  { testId: 'dsa', questionNumber: 14, text: 'What is a stack\'s time complexity for push and pop?', options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Stack push and pop operations are O(1) as they operate on the top element.', skill: 'Basic Data Structures' },
  { testId: 'dsa', questionNumber: 15, text: 'Which traversal of a BST gives sorted output?', options: ['Preorder', 'Inorder', 'Postorder', 'Level order'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Inorder traversal (Left-Root-Right) of a BST produces elements in sorted order.', skill: 'Trees' },
  { testId: 'dsa', questionNumber: 16, text: 'What is the sliding window technique?', options: ['A sorting algorithm', 'Maintaining a subset of elements in a window', 'A tree balancing method', 'A graph algorithm'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Sliding window maintains a subset (window) of elements and slides it across the data to find optimal solutions.', skill: 'Problem Solving' },
  { testId: 'dsa', questionNumber: 17, text: 'What is the recurrence relation for merge sort?', options: ['T(n) = T(n-1) + O(1)', 'T(n) = 2T(n/2) + O(n)', 'T(n) = T(n/2) + O(1)', 'T(n) = 2T(n-1) + O(n)'], correctAnswer: 1, difficulty: 'Hard', explanation: 'Merge sort splits the array in half (2T(n/2)) and merges in O(n).', skill: 'Sorting' },
  { testId: 'dsa', questionNumber: 18, text: 'Which data structure is best for implementing autocomplete?', options: ['Array', 'Hash Map', 'Trie', 'Queue'], correctAnswer: 2, difficulty: 'Hard', explanation: 'A trie (prefix tree) is ideal for autocomplete as it efficiently stores and retrieves strings by prefix.', skill: 'Advanced Data Structures' },
  { testId: 'dsa', questionNumber: 19, text: 'What is topological sorting used for?', options: ['Sorting numbers', 'Ordering tasks with dependencies (DAG)', 'Balancing trees', 'Finding shortest path'], correctAnswer: 1, difficulty: 'Hard', explanation: 'Topological sort orders vertices of a DAG such that for every edge (u,v), u comes before v.', skill: 'Graph Algorithms' },
  { testId: 'dsa', questionNumber: 20, text: 'What is the time complexity of finding an element in a balanced BST?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], correctAnswer: 1, difficulty: 'Medium', explanation: 'A balanced BST provides O(log n) search by eliminating half the tree at each step.', skill: 'Trees' },

  // ===== SQL (15 questions) =====
  { testId: 'sql', questionNumber: 1, text: 'Which SQL clause is used to filter rows?', options: ['SELECT', 'WHERE', 'FROM', 'ORDER BY'], correctAnswer: 1, difficulty: 'Easy', explanation: 'WHERE clause filters rows based on specified conditions.', skill: 'SQL Basics' },
  { testId: 'sql', questionNumber: 2, text: 'What does JOIN do in SQL?', options: ['Deletes rows', 'Combines rows from two or more tables', 'Creates a table', 'Sorts data'], correctAnswer: 1, difficulty: 'Easy', explanation: 'JOIN combines rows from two or more tables based on a related column.', skill: 'Joins' },
  { testId: 'sql', questionNumber: 3, text: 'What is the difference between WHERE and HAVING?', options: ['No difference', 'WHERE filters rows, HAVING filters groups', 'HAVING is faster', 'WHERE works on groups'], correctAnswer: 1, difficulty: 'Medium', explanation: 'WHERE filters individual rows before grouping, HAVING filters groups after GROUP BY.', skill: 'SQL Advanced' },
  { testId: 'sql', questionNumber: 4, text: 'Which type of JOIN returns all rows from the left table?', options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'CROSS JOIN'], correctAnswer: 1, difficulty: 'Easy', explanation: 'LEFT JOIN returns all rows from the left table and matched rows from the right table.', skill: 'Joins' },
  { testId: 'sql', questionNumber: 5, text: 'What is normalization in databases?', options: ['Making data bigger', 'Organizing data to reduce redundancy', 'Deleting duplicates', 'Indexing tables'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Normalization organizes database tables to minimize data redundancy and dependency.', skill: 'Database Design' },
  { testId: 'sql', questionNumber: 6, text: 'What does GROUP BY do?', options: ['Sorts data', 'Groups rows sharing a property for aggregate functions', 'Joins tables', 'Filters rows'], correctAnswer: 1, difficulty: 'Easy', explanation: 'GROUP BY groups rows that have the same values, often used with COUNT, SUM, AVG.', skill: 'SQL Basics' },
  { testId: 'sql', questionNumber: 7, text: 'What are ACID properties?', options: ['A programming language', 'Atomicity, Consistency, Isolation, Durability', 'A type of index', 'A join method'], correctAnswer: 1, difficulty: 'Medium', explanation: 'ACID properties ensure reliable processing of database transactions.', skill: 'Database Design' },
  { testId: 'sql', questionNumber: 8, text: 'What is a PRIMARY KEY?', options: ['Any column', 'A unique identifier for each row', 'A foreign table reference', 'An index'], correctAnswer: 1, difficulty: 'Easy', explanation: 'A PRIMARY KEY uniquely identifies each record in a table.', skill: 'SQL Basics' },
  { testId: 'sql', questionNumber: 9, text: 'What does a subquery do?', options: ['Replaces a table', 'A query nested inside another query', 'Deletes data', 'Creates an index'], correctAnswer: 1, difficulty: 'Medium', explanation: 'A subquery is a query nested within another SQL query, used for complex filtering.', skill: 'SQL Advanced' },
  { testId: 'sql', questionNumber: 10, text: 'Which function counts the number of rows?', options: ['SUM()', 'COUNT()', 'AVG()', 'MAX()'], correctAnswer: 1, difficulty: 'Easy', explanation: 'COUNT() returns the number of rows matching specified criteria.', skill: 'SQL Basics' },
  { testId: 'sql', questionNumber: 11, text: 'What is an INDEX used for?', options: ['Deleting data', 'Speeding up data retrieval', 'Creating tables', 'Joining tables'], correctAnswer: 1, difficulty: 'Medium', explanation: 'An index improves the speed of data retrieval operations on a database table.', skill: 'Database Design' },
  { testId: 'sql', questionNumber: 12, text: 'What is a FOREIGN KEY?', options: ['A primary key in another table', 'A column referencing a primary key in another table', 'A unique constraint', 'An auto-increment field'], correctAnswer: 1, difficulty: 'Easy', explanation: 'A FOREIGN KEY is a column that creates a link between data in two tables.', skill: 'Database Design' },
  { testId: 'sql', questionNumber: 13, text: 'What does DISTINCT do in a SELECT statement?', options: ['Sorts results', 'Removes duplicate rows from results', 'Limits results', 'Groups results'], correctAnswer: 1, difficulty: 'Easy', explanation: 'DISTINCT removes duplicate rows from the result set.', skill: 'SQL Basics' },
  { testId: 'sql', questionNumber: 14, text: 'What is a stored procedure?', options: ['A saved query', 'A precompiled set of SQL statements', 'A table type', 'A view'], correctAnswer: 1, difficulty: 'Hard', explanation: 'A stored procedure is a precompiled collection of SQL statements stored in the database.', skill: 'SQL Advanced' },
  { testId: 'sql', questionNumber: 15, text: 'What is 3NF (Third Normal Form)?', options: ['A database type', 'No transitive dependencies on the primary key', 'Having three tables', 'Three levels of indexing'], correctAnswer: 1, difficulty: 'Hard', explanation: '3NF requires that no non-key column depends on another non-key column (no transitive dependencies).', skill: 'Database Design' },

  // ===== DATA SCIENCE (15 questions) =====
  { testId: 'datascience', questionNumber: 1, text: 'What is the mean of the dataset [2, 4, 6, 8, 10]?', options: ['5', '6', '7', '8'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Mean = (2+4+6+8+10)/5 = 30/5 = 6.', skill: 'Statistics' },
  { testId: 'datascience', questionNumber: 2, text: 'What does Pandas DataFrame.head() return?', options: ['Last 5 rows', 'First 5 rows', 'Random 5 rows', 'All rows'], correctAnswer: 1, difficulty: 'Easy', explanation: 'head() returns the first 5 rows of the DataFrame by default.', skill: 'Pandas' },
  { testId: 'datascience', questionNumber: 3, text: 'What is overfitting in machine learning?', options: ['Model is too simple', 'Model performs well on training but poorly on test data', 'Model has no parameters', 'Model trains too fast'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Overfitting means the model learned noise in training data and fails to generalize.', skill: 'Machine Learning' },
  { testId: 'datascience', questionNumber: 4, text: 'What is the purpose of train-test split?', options: ['Make data bigger', 'Evaluate model on unseen data', 'Speed up training', 'Remove outliers'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Train-test split separates data so the model can be evaluated on data it has not seen during training.', skill: 'Machine Learning' },
  { testId: 'datascience', questionNumber: 5, text: 'What does a confusion matrix show?', options: ['Feature correlations', 'True/False Positives and Negatives', 'Data distribution', 'Model parameters'], correctAnswer: 1, difficulty: 'Medium', explanation: 'A confusion matrix shows TP, TN, FP, FN to evaluate classification performance.', skill: 'Machine Learning' },
  { testId: 'datascience', questionNumber: 6, text: 'What is linear regression used for?', options: ['Classification', 'Predicting continuous values', 'Clustering', 'Dimensionality reduction'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Linear regression predicts a continuous target variable based on input features.', skill: 'Machine Learning' },
  { testId: 'datascience', questionNumber: 7, text: 'What is feature scaling?', options: ['Adding new features', 'Normalizing feature values to a similar range', 'Removing features', 'Sorting features'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Feature scaling normalizes the range of features so they contribute equally to the model.', skill: 'Data Preprocessing' },
  { testId: 'datascience', questionNumber: 8, text: 'What is the standard deviation a measure of?', options: ['Central tendency', 'Spread/dispersion of data', 'Correlation', 'Probability'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Standard deviation measures how spread out the data values are from the mean.', skill: 'Statistics' },
  { testId: 'datascience', questionNumber: 9, text: 'What algorithm is used for classification with a decision boundary?', options: ['Linear Regression', 'Logistic Regression', 'K-Means', 'PCA'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Logistic Regression is used for binary classification by learning a decision boundary.', skill: 'Machine Learning' },
  { testId: 'datascience', questionNumber: 10, text: 'What is K-Means used for?', options: ['Regression', 'Classification', 'Clustering', 'Feature selection'], correctAnswer: 2, difficulty: 'Medium', explanation: 'K-Means is an unsupervised learning algorithm used to cluster data into K groups.', skill: 'Machine Learning' },
  { testId: 'datascience', questionNumber: 11, text: 'What does pd.read_csv() do?', options: ['Writes CSV', 'Reads CSV file into DataFrame', 'Deletes CSV', 'Converts CSV to JSON'], correctAnswer: 1, difficulty: 'Easy', explanation: 'pd.read_csv() reads a CSV file and returns a Pandas DataFrame.', skill: 'Pandas' },
  { testId: 'datascience', questionNumber: 12, text: 'What is cross-validation?', options: ['A testing method', 'A technique to evaluate model by splitting data multiple ways', 'A data cleaning method', 'An optimization algorithm'], correctAnswer: 1, difficulty: 'Hard', explanation: 'Cross-validation splits data into K folds and trains/tests K times to get a robust performance estimate.', skill: 'Machine Learning' },
  { testId: 'datascience', questionNumber: 13, text: 'What is the bias-variance tradeoff?', options: ['A database concept', 'Balancing simple vs complex models', 'A sorting algorithm', 'A data type'], correctAnswer: 1, difficulty: 'Hard', explanation: 'HIGH bias = underfitting, HIGH variance = overfitting. We need to balance both.', skill: 'Machine Learning' },
  { testId: 'datascience', questionNumber: 14, text: 'What does Random Forest do?', options: ['Single decision tree', 'Ensemble of multiple decision trees', 'Linear model', 'Neural network'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Random Forest combines multiple decision trees to improve accuracy and reduce overfitting.', skill: 'Machine Learning' },
  { testId: 'datascience', questionNumber: 15, text: 'What is precision in classification?', options: ['TP / (TP+FN)', 'TP / (TP+FP)', 'TN / (TN+FP)', '(TP+TN) / Total'], correctAnswer: 1, difficulty: 'Hard', explanation: 'Precision = True Positives / (True Positives + False Positives).', skill: 'Machine Learning' },

  // ===== LOGICAL REASONING (20 questions) =====
  { testId: 'logical', questionNumber: 1, text: 'What comes next in the series: 2, 6, 12, 20, 30, ?', options: ['42', '40', '36', '44'], correctAnswer: 0, difficulty: 'Easy', explanation: 'Differences: 4, 6, 8, 10, 12. So 30 + 12 = 42.', skill: 'Number Series' },
  { testId: 'logical', questionNumber: 2, text: 'If all roses are flowers, and some flowers are red, which is true?', options: ['All roses are red', 'Some roses may be red', 'No roses are red', 'All flowers are roses'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Since some flowers are red and all roses are flowers, some roses may be red.', skill: 'Syllogisms' },
  { testId: 'logical', questionNumber: 3, text: 'A is B\'s father. B is C\'s sister. D is C\'s mother. How is A related to D?', options: ['Father', 'Husband', 'Brother', 'Son'], correctAnswer: 1, difficulty: 'Medium', explanation: 'A is father of B, B is sister of C, D is mother of C. So A and D are parents of B and C. A is D\'s husband.', skill: 'Blood Relations' },
  { testId: 'logical', questionNumber: 4, text: 'If COMPUTER is coded as DPNQVUFS, how is PROGRAM coded?', options: ['QSPHSBN', 'QSPHSBO', 'RSPHSBN', 'QRPHSBN'], correctAnswer: 0, difficulty: 'Medium', explanation: 'Each letter is shifted by +1. P→Q, R→S, O→P, G→H, R→S, A→B, M→N.', skill: 'Coding-Decoding' },
  { testId: 'logical', questionNumber: 5, text: 'Find the odd one out: 3, 5, 11, 14, 17, 21', options: ['21', '14', '__(3)', '__(5)'], correctAnswer: 1, difficulty: 'Easy', explanation: '3, 5, 11, 17 are prime numbers. 14 and 21 are not, but 14 is the only even non-prime.', skill: 'Pattern Recognition' },
  { testId: 'logical', questionNumber: 6, text: 'A man walks 5km North, turns right and walks 3km, then turns right and walks 5km. Which direction is he facing?', options: ['North', 'South', 'East', 'West'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Starting North, turn right = East, turn right = South. He is facing South.', skill: 'Direction Sense' },
  { testId: 'logical', questionNumber: 7, text: 'If the day before yesterday was Thursday, what day will it be the day after tomorrow?', options: ['Sunday', 'Monday', 'Saturday', 'Tuesday'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Day before yesterday = Thursday, so yesterday = Friday, today = Saturday, tomorrow = Sunday, day after tomorrow = Monday.', skill: 'Calendar' },
  { testId: 'logical', questionNumber: 8, text: 'In a row of 40 students, Ravi is 7th from the left and Mohan is 12th from the right. How many students are between them?', options: ['21', '22', '20', '19'], correctAnswer: 0, difficulty: 'Medium', explanation: 'Ravi is at position 7, Mohan is at position 40-12+1=29. Students between = 29-7-1 = 21.', skill: 'Linear Arrangement' },
  { testId: 'logical', questionNumber: 9, text: 'If A > B, B > C, C > D, which must be true?', options: ['D > A', 'A > D', 'B > D and D > A', 'C > A'], correctAnswer: 1, difficulty: 'Easy', explanation: 'By transitivity: A > B > C > D, so A > D.', skill: 'Logical Deduction' },
  { testId: 'logical', questionNumber: 10, text: 'A clock shows 3:15. What is the angle between the hour and minute hands?', options: ['0°', '7.5°', '15°', '22.5°'], correctAnswer: 1, difficulty: 'Hard', explanation: 'Hour hand at 3:15 = 90° + 7.5° = 97.5°. Minute hand at 15 min = 90°. Angle = 7.5°.', skill: 'Clock Problems' },
  { testId: 'logical', questionNumber: 11, text: 'Complete the pattern: AZ, BY, CX, DW, ?', options: ['EV', 'EU', 'FV', 'EW'], correctAnswer: 0, difficulty: 'Easy', explanation: 'First letter goes forward (A,B,C,D,E), second goes backward (Z,Y,X,W,V). Answer: EV.', skill: 'Pattern Recognition' },
  { testId: 'logical', questionNumber: 12, text: 'If some doctors are teachers and all teachers are students, then:', options: ['All doctors are students', 'Some doctors are students', 'No doctors are students', 'All students are doctors'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Some doctors are teachers, and all teachers are students, so those doctors who are teachers are also students.', skill: 'Syllogisms' },
  { testId: 'logical', questionNumber: 13, text: 'What is the missing number? 1, 1, 2, 3, 5, 8, 13, ?', options: ['18', '20', '21', '26'], correctAnswer: 2, difficulty: 'Easy', explanation: 'This is the Fibonacci sequence. 8 + 13 = 21.', skill: 'Number Series' },
  { testId: 'logical', questionNumber: 14, text: 'Six friends sit in a circle. A is between B and C. D is opposite A. E is to the right of B. Where is F?', options: ['Between D and E', 'Between C and D', 'Opposite B', 'Between D and C'], correctAnswer: 1, difficulty: 'Hard', explanation: 'Arranging in circle: B-A-C with D opposite A. E is to right of B. F fills remaining seat between C and D.', skill: 'Seating Arrangement' },
  { testId: 'logical', questionNumber: 15, text: 'If 2 = 6, 3 = 12, 4 = 20, 5 = 30, then 6 = ?', options: ['36', '42', '40', '48'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Pattern: n × (n+1). So 6 × 7 = 42.', skill: 'Pattern Recognition' },
  { testId: 'logical', questionNumber: 16, text: 'How many triangles are there in a triangle divided by 3 lines from each vertex to the opposite side?', options: ['8', '10', '13', '16'], correctAnswer: 2, difficulty: 'Hard', explanation: 'A triangle with all three medians creates 13 visible triangles of various sizes.', skill: 'Visual Reasoning' },
  { testId: 'logical', questionNumber: 17, text: 'Statement: All mangoes are golden. All golden things are expensive. Conclusion:', options: ['All mangoes are expensive', 'Some expensive things are golden', 'Both', 'Neither'], correctAnswer: 2, difficulty: 'Medium', explanation: 'From the statements: All mangoes are golden → expensive. Also, all golden things are indeed expensive.', skill: 'Syllogisms' },
  { testId: 'logical', questionNumber: 18, text: 'If you rearrange "CIFAIPC", you get the name of a:', options: ['City', 'Ocean', 'Country', 'Animal'], correctAnswer: 1, difficulty: 'Medium', explanation: 'CIFAIPC rearranges to PACIFIC, which is an ocean.', skill: 'Word Puzzles' },
  { testId: 'logical', questionNumber: 19, text: 'A farmer has 17 sheep. All but 9 die. How many sheep are alive?', options: ['8', '9', '17', '0'], correctAnswer: 1, difficulty: 'Easy', explanation: '"All but 9 die" means 9 survive.', skill: 'Logical Deduction' },
  { testId: 'logical', questionNumber: 20, text: 'If SEND + MORE = MONEY, what digit does M represent?', options: ['0', '1', '2', '3'], correctAnswer: 1, difficulty: 'Hard', explanation: 'In this classic cryptarithmetic puzzle, M = 1 because the maximum carry from adding two 4-digit numbers is 1.', skill: 'Puzzles' },

  // ===== QUANTITATIVE APTITUDE (20 questions) =====
  { testId: 'quantitative', questionNumber: 1, text: 'What is 25% of 400?', options: ['80', '100', '120', '150'], correctAnswer: 1, difficulty: 'Easy', explanation: '25% of 400 = 0.25 × 400 = 100.', skill: 'Percentages' },
  { testId: 'quantitative', questionNumber: 2, text: 'A shopkeeper sells an item for ₹450 with 50% profit. What was the cost price?', options: ['₹200', '₹250', '₹300', '₹350'], correctAnswer: 2, difficulty: 'Easy', explanation: 'SP = CP + 50% of CP = 1.5 × CP. So CP = 450/1.5 = ₹300.', skill: 'Profit & Loss' },
  { testId: 'quantitative', questionNumber: 3, text: 'A train 200m long crosses a pole in 10 seconds. What is its speed?', options: ['72 km/h', '20 km/h', '36 km/h', '54 km/h'], correctAnswer: 0, difficulty: 'Medium', explanation: 'Speed = 200/10 = 20 m/s = 20 × 3.6 = 72 km/h.', skill: 'Speed & Distance' },
  { testId: 'quantitative', questionNumber: 4, text: 'If A can do a job in 12 days and B in 18 days, how many days will they take together?', options: ['6.2', '7.2', '8', '9'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Combined rate = 1/12 + 1/18 = 5/36. Time = 36/5 = 7.2 days.', skill: 'Time & Work' },
  { testId: 'quantitative', questionNumber: 5, text: 'What is the simple interest on ₹5000 at 10% for 2 years?', options: ['₹500', '₹1000', '₹1500', '₹2000'], correctAnswer: 1, difficulty: 'Easy', explanation: 'SI = P × R × T / 100 = 5000 × 10 × 2 / 100 = ₹1000.', skill: 'Interest' },
  { testId: 'quantitative', questionNumber: 6, text: 'The ratio of boys to girls is 3:2. If there are 30 boys, how many girls are there?', options: ['15', '20', '25', '12'], correctAnswer: 1, difficulty: 'Easy', explanation: '3:2 means for every 3 boys there are 2 girls. 30/3 × 2 = 20 girls.', skill: 'Ratio & Proportion' },
  { testId: 'quantitative', questionNumber: 7, text: 'In how many ways can 5 people be arranged in a row?', options: ['25', '60', '120', '720'], correctAnswer: 2, difficulty: 'Medium', explanation: '5! = 5 × 4 × 3 × 2 × 1 = 120.', skill: 'Permutations' },
  { testId: 'quantitative', questionNumber: 8, text: 'A dice is thrown. What is the probability of getting an even number?', options: ['1/6', '1/3', '1/2', '2/3'], correctAnswer: 2, difficulty: 'Easy', explanation: 'Even numbers on dice: 2, 4, 6. Probability = 3/6 = 1/2.', skill: 'Probability' },
  { testId: 'quantitative', questionNumber: 9, text: 'Find the average of first 10 natural numbers.', options: ['5', '5.5', '6', '10'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Sum = 10 × 11/2 = 55. Average = 55/10 = 5.5.', skill: 'Averages' },
  { testId: 'quantitative', questionNumber: 10, text: 'What is the compound interest on ₹10000 at 10% for 2 years?', options: ['₹2000', '₹2100', '₹2200', '₹2500'], correctAnswer: 1, difficulty: 'Medium', explanation: 'CI = P(1+R/100)^T - P = 10000(1.1)² - 10000 = 12100 - 10000 = ₹2100.', skill: 'Interest' },
  { testId: 'quantitative', questionNumber: 11, text: 'A car depreciates by 20% each year. If it costs ₹500000 now, what is its value after 2 years?', options: ['₹300000', '₹320000', '₹350000', '₹400000'], correctAnswer: 1, difficulty: 'Medium', explanation: 'After 1 year: 500000 × 0.8 = 400000. After 2 years: 400000 × 0.8 = 320000.', skill: 'Percentages' },
  { testId: 'quantitative', questionNumber: 12, text: 'Two pipes fill a tank in 6 and 8 hours respectively. A drain empties it in 12 hours. How long to fill with all three open?', options: ['4.8 hours', '5.2 hours', '6 hours', '7 hours'], correctAnswer: 0, difficulty: 'Hard', explanation: 'Rate = 1/6 + 1/8 - 1/12 = (4+3-2)/24 = 5/24. Time = 24/5 = 4.8 hours.', skill: 'Time & Work' },
  { testId: 'quantitative', questionNumber: 13, text: 'If the HCF and LCM of two numbers are 4 and 60, and one number is 12, find the other.', options: ['15', '20', '24', '30'], correctAnswer: 1, difficulty: 'Medium', explanation: 'HCF × LCM = Product of numbers. 4 × 60 = 12 × x. x = 240/12 = 20.', skill: 'Number Systems' },
  { testId: 'quantitative', questionNumber: 14, text: 'In how many ways can a committee of 3 be selected from 7 people?', options: ['21', '35', '42', '210'], correctAnswer: 1, difficulty: 'Medium', explanation: '7C3 = 7!/(3!×4!) = 35.', skill: 'Combinations' },
  { testId: 'quantitative', questionNumber: 15, text: 'A boat goes 20 km upstream in 4 hours and 20 km downstream in 2 hours. Find the speed of the stream.', options: ['2.5 km/h', '5 km/h', '3 km/h', '7.5 km/h'], correctAnswer: 0, difficulty: 'Hard', explanation: 'Upstream speed = 5 km/h, downstream = 10 km/h. Stream speed = (10-5)/2 = 2.5 km/h.', skill: 'Speed & Distance' },
  { testId: 'quantitative', questionNumber: 16, text: 'What is the value of √(144 × 25)?', options: ['50', '60', '70', '80'], correctAnswer: 1, difficulty: 'Easy', explanation: '√(144 × 25) = √144 × √25 = 12 × 5 = 60.', skill: 'Mathematics' },
  { testId: 'quantitative', questionNumber: 17, text: '3 men or 5 women can do a work in 20 days. How many days will 6 men and 5 women take?', options: ['8 days', '20/3 days', '10 days', '12 days'], correctAnswer: 1, difficulty: 'Hard', explanation: '3M = 5W for 20 days. 1M = 5W/3. 6M = 10W. 6M+5W = 15W. 5W do in 20 days, 15W do in 20/3 days.', skill: 'Time & Work' },
  { testId: 'quantitative', questionNumber: 18, text: 'Two cards are drawn from a pack of 52. What is the probability both are kings?', options: ['1/221', '1/169', '1/13', '4/52'], correctAnswer: 0, difficulty: 'Hard', explanation: 'P = 4/52 × 3/51 = 12/2652 = 1/221.', skill: 'Probability' },
  { testId: 'quantitative', questionNumber: 19, text: 'A sum doubles in 5 years at simple interest. What is the rate?', options: ['10%', '15%', '20%', '25%'], correctAnswer: 2, difficulty: 'Medium', explanation: 'SI = Principal (doubles means SI = P). R = (P × 100)/(P × 5) = 20%.', skill: 'Interest' },
  { testId: 'quantitative', questionNumber: 20, text: 'The diagonal of a rectangle is 10 cm and one side is 6 cm. Find the area.', options: ['48 cm²', '60 cm²', '36 cm²', '80 cm²'], correctAnswer: 0, difficulty: 'Medium', explanation: 'Other side = √(10²-6²) = √64 = 8. Area = 6 × 8 = 48 cm².', skill: 'Geometry' },

  // ===== VERBAL ABILITY (15 questions) =====
  { testId: 'verbal', questionNumber: 1, text: 'Choose the correct sentence:', options: ['He don\'t like coffee.', 'He doesn\'t likes coffee.', 'He doesn\'t like coffee.', 'He not like coffee.'], correctAnswer: 2, difficulty: 'Easy', explanation: 'With "doesn\'t", the main verb stays in base form: "doesn\'t like".', skill: 'Grammar' },
  { testId: 'verbal', questionNumber: 2, text: 'What is the synonym of "Eloquent"?', options: ['Silent', 'Articulate', 'Confused', 'Boring'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Eloquent means fluent and persuasive in speaking. Articulate is a close synonym.', skill: 'Vocabulary' },
  { testId: 'verbal', questionNumber: 3, text: 'Fill in the blank: She has been working here ___ 2015.', options: ['from', 'since', 'for', 'at'], correctAnswer: 1, difficulty: 'Easy', explanation: '"Since" is used with a specific point in time (2015).', skill: 'Grammar' },
  { testId: 'verbal', questionNumber: 4, text: 'What is the antonym of "Benevolent"?', options: ['Kind', 'Malevolent', 'Generous', 'Caring'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Benevolent means well-meaning. Malevolent means having evil intentions.', skill: 'Vocabulary' },
  { testId: 'verbal', questionNumber: 5, text: 'Convert to passive voice: "The cat chased the mouse."', options: ['The mouse was chased by the cat.', 'The mouse chased by the cat.', 'The mouse is chasing by the cat.', 'The cat was chased by the mouse.'], correctAnswer: 0, difficulty: 'Easy', explanation: 'Passive: Object + was/were + past participle + by + subject.', skill: 'Grammar' },
  { testId: 'verbal', questionNumber: 6, text: '"To burn the midnight oil" means:', options: ['To waste oil', 'To work or study late into the night', 'To cook at night', 'To start a fire'], correctAnswer: 1, difficulty: 'Medium', explanation: 'This idiom means to work or study late at night.', skill: 'Idioms' },
  { testId: 'verbal', questionNumber: 7, text: 'Choose the correctly spelled word:', options: ['Accomodate', 'Accommodate', 'Acomodate', 'Accomadate'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Accommodate has two c\'s and two m\'s.', skill: 'Spelling' },
  { testId: 'verbal', questionNumber: 8, text: 'One word for "A person who speaks two languages":', options: ['Polyglot', 'Bilingual', 'Linguist', 'Translator'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Bilingual specifically means speaking two languages.', skill: 'Vocabulary' },
  { testId: 'verbal', questionNumber: 9, text: 'Rearrange to form a sentence: "the / quickly / fox / brown / jumps"', options: ['The fox brown quickly jumps', 'The brown fox jumps quickly', 'Quickly the fox brown jumps', 'The brown quickly fox jumps'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Correct order: "The brown fox jumps quickly."', skill: 'Sentence Formation' },
  { testId: 'verbal', questionNumber: 10, text: 'What type of sentence is: "What a beautiful painting!"', options: ['Declarative', 'Interrogative', 'Exclamatory', 'Imperative'], correctAnswer: 2, difficulty: 'Easy', explanation: 'A sentence expressing strong emotion with "!" is exclamatory.', skill: 'Grammar' },
  { testId: 'verbal', questionNumber: 11, text: 'Choose the correct preposition: "She is good ___ mathematics."', options: ['in', 'at', 'on', 'with'], correctAnswer: 1, difficulty: 'Medium', explanation: '"Good at" is the correct collocation for ability in a subject.', skill: 'Grammar' },
  { testId: 'verbal', questionNumber: 12, text: 'What does "ubiquitous" mean?', options: ['Rare', 'Present everywhere', 'Ancient', 'Unique'], correctAnswer: 1, difficulty: 'Hard', explanation: 'Ubiquitous means present, appearing, or found everywhere.', skill: 'Vocabulary' },
  { testId: 'verbal', questionNumber: 13, text: 'Convert to indirect speech: He said, "I am happy."', options: ['He said that he is happy.', 'He said that he was happy.', 'He said I am happy.', 'He told that he is happy.'], correctAnswer: 1, difficulty: 'Medium', explanation: 'In indirect speech, present tense changes to past: "am" → "was".', skill: 'Grammar' },
  { testId: 'verbal', questionNumber: 14, text: 'Which word is a conjunction?', options: ['Beautiful', 'However', 'Quickly', 'Under'], correctAnswer: 1, difficulty: 'Easy', explanation: '"However" is a conjunctive adverb that connects clauses.', skill: 'Grammar' },
  { testId: 'verbal', questionNumber: 15, text: 'What is the meaning of the phrase "a piece of cake"?', options: ['A bakery item', 'Something very easy', 'A gift', 'A celebration'], correctAnswer: 1, difficulty: 'Medium', explanation: '"A piece of cake" is an idiom meaning something that is very easy to do.', skill: 'Idioms' },

  // ===== COMPUTER NETWORKS & OS (15 questions) =====
  { testId: 'networks', questionNumber: 1, text: 'How many layers does the OSI model have?', options: ['4', '5', '6', '7'], correctAnswer: 3, difficulty: 'Easy', explanation: 'The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.', skill: 'Networking' },
  { testId: 'networks', questionNumber: 2, text: 'Which protocol is connection-oriented?', options: ['UDP', 'TCP', 'ICMP', 'ARP'], correctAnswer: 1, difficulty: 'Easy', explanation: 'TCP is connection-oriented, establishing a connection before data transfer.', skill: 'Networking' },
  { testId: 'networks', questionNumber: 3, text: 'What does DNS stand for?', options: ['Data Network System', 'Domain Name System', 'Digital Network Service', 'Dynamic Name Server'], correctAnswer: 1, difficulty: 'Easy', explanation: 'DNS (Domain Name System) translates domain names to IP addresses.', skill: 'Networking' },
  { testId: 'networks', questionNumber: 4, text: 'Which layer of OSI is responsible for routing?', options: ['Transport', 'Network', 'Data Link', 'Session'], correctAnswer: 1, difficulty: 'Medium', explanation: 'The Network layer (Layer 3) handles routing and forwarding of packets.', skill: 'Networking' },
  { testId: 'networks', questionNumber: 5, text: 'What is a deadlock in operating systems?', options: ['Fast process', 'Processes waiting indefinitely for resources held by each other', 'Memory overflow', 'CPU overload'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Deadlock occurs when processes are blocked, each waiting for a resource held by another.', skill: 'Operating Systems' },
  { testId: 'networks', questionNumber: 6, text: 'Which scheduling algorithm gives the minimum average waiting time?', options: ['FCFS', 'SJF', 'Round Robin', 'Priority'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Shortest Job First (SJF) gives the minimum average waiting time for a set of processes.', skill: 'Operating Systems' },
  { testId: 'networks', questionNumber: 7, text: 'What is the default port for HTTP?', options: ['21', '443', '80', '8080'], correctAnswer: 2, difficulty: 'Easy', explanation: 'HTTP uses port 80 by default. HTTPS uses port 443.', skill: 'Networking' },
  { testId: 'networks', questionNumber: 8, text: 'What is virtual memory?', options: ['Extra RAM', 'Using disk space as an extension of RAM', 'Cloud storage', 'Cache memory'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Virtual memory uses disk space to extend the apparent size of physical memory.', skill: 'Operating Systems' },
  { testId: 'networks', questionNumber: 9, text: 'What is the difference between TCP and UDP?', options: ['Same protocol', 'TCP is reliable and connection-oriented; UDP is unreliable and connectionless', 'UDP is slower', 'TCP has no error checking'], correctAnswer: 1, difficulty: 'Medium', explanation: 'TCP provides reliable, ordered delivery with connection setup. UDP is faster but unreliable.', skill: 'Networking' },
  { testId: 'networks', questionNumber: 10, text: 'What is paging in OS?', options: ['Printing pages', 'Dividing memory into fixed-size blocks', 'Sorting data', 'Network packet division'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Paging divides memory into fixed-size blocks (pages) to manage memory efficiently.', skill: 'Operating Systems' },
  { testId: 'networks', questionNumber: 11, text: 'What does HTTPS provide over HTTP?', options: ['Speed', 'Encryption and security', 'More bandwidth', 'Better routing'], correctAnswer: 1, difficulty: 'Easy', explanation: 'HTTPS adds SSL/TLS encryption to HTTP for secure communication.', skill: 'Networking' },
  { testId: 'networks', questionNumber: 12, text: 'What is a mutex?', options: ['A programming language', 'A synchronization primitive for mutual exclusion', 'A memory type', 'A network protocol'], correctAnswer: 1, difficulty: 'Hard', explanation: 'A mutex ensures mutual exclusion, allowing only one thread to access a resource at a time.', skill: 'Operating Systems' },
  { testId: 'networks', questionNumber: 13, text: 'What is the purpose of ARP?', options: ['Routing', 'Mapping IP addresses to MAC addresses', 'DNS resolution', 'Encryption'], correctAnswer: 1, difficulty: 'Hard', explanation: 'ARP (Address Resolution Protocol) maps IP addresses to physical MAC addresses on a LAN.', skill: 'Networking' },
  { testId: 'networks', questionNumber: 14, text: 'What are the four conditions for deadlock?', options: ['Speed, Memory, CPU, Disk', 'Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait', 'Read, Write, Execute, Delete', 'Input, Output, Process, Store'], correctAnswer: 1, difficulty: 'Hard', explanation: 'The four necessary conditions for deadlock are known as the Coffman conditions.', skill: 'Operating Systems' },
  { testId: 'networks', questionNumber: 15, text: 'What is Round Robin scheduling?', options: ['Priority-based scheduling', 'Each process gets equal time quantum in circular order', 'Shortest job first', 'Random scheduling'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Round Robin gives each process a fixed time quantum and cycles through them in order.', skill: 'Operating Systems' },

  // ===== SOFT SKILLS (15 questions) =====
  { testId: 'softskills', questionNumber: 1, text: 'Your teammate misses a critical deadline. What is the best approach?', options: ['Report them to the manager immediately', 'Offer to help them complete the task', 'Ignore the situation', 'Do their work yourself without saying anything'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Offering help shows teamwork and problem-solving while maintaining a positive relationship.', skill: 'Teamwork' },
  { testId: 'softskills', questionNumber: 2, text: 'You disagree with a senior colleague\'s technical approach. What should you do?', options: ['Stay quiet and follow orders', 'Argue publicly in a meeting', 'Discuss privately with clear reasoning and alternatives', 'Complain about it to other colleagues'], correctAnswer: 2, difficulty: 'Easy', explanation: 'Discussing privately shows respect while still contributing your perspective constructively.', skill: 'Communication' },
  { testId: 'softskills', questionNumber: 3, text: 'You are assigned a task you have never done before. What\'s the best response?', options: ['Refuse the task', 'Research, learn, and attempt it', 'Pass it to someone else', 'Panic and do nothing'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Taking initiative to learn shows growth mindset and adaptability.', skill: 'Problem Solving' },
  { testId: 'softskills', questionNumber: 4, text: 'Two team members are in conflict about a design decision. As a team member, you should:', options: ['Take sides with whoever is senior', 'Mediate by focusing the discussion on project goals', 'Ignore the conflict', 'Escalate to management immediately'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Focusing on project goals and facilitating objective discussion helps resolve conflicts constructively.', skill: 'Conflict Resolution' },
  { testId: 'softskills', questionNumber: 5, text: 'You receive critical feedback on your code review. What\'s the best response?', options: ['Get defensive and argue', 'Thank them, understand the feedback, and improve', 'Ignore the feedback', 'Complain to HR'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Accepting feedback gracefully and using it to improve is a sign of professional maturity.', skill: 'Adaptability' },
  { testId: 'softskills', questionNumber: 6, text: 'You have 3 urgent tasks due at the same time. How do you prioritize?', options: ['Do them randomly', 'Assess impact and deadlines, then prioritize accordingly', 'Do the easiest one first', 'Ask someone else to do all of them'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Assessing impact and deadlines helps make informed prioritization decisions.', skill: 'Time Management' },
  { testId: 'softskills', questionNumber: 7, text: 'During a presentation, you\'re asked a question you don\'t know the answer to. What do you do?', options: ['Make up an answer', 'Admit you don\'t know and promise to follow up', 'Change the topic', 'Blame someone else for not providing info'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Honesty builds trust. Promising to follow up shows responsibility and professionalism.', skill: 'Communication' },
  { testId: 'softskills', questionNumber: 8, text: 'A new team member is struggling to understand the codebase. You should:', options: ['Let them figure it out alone', 'Offer to pair program and guide them', 'Tell them to read documentation', 'Report their slow progress'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Offering to pair program demonstrates mentorship and strengthens team capability.', skill: 'Leadership' },
  { testId: 'softskills', questionNumber: 9, text: 'Your project scope keeps changing. How do you handle it?', options: ['Complain about it', 'Document changes, communicate impact, and adapt', 'Refuse to make changes', 'Work overtime without saying anything'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Documenting changes and communicating their impact ensures transparent project management.', skill: 'Adaptability' },
  { testId: 'softskills', questionNumber: 10, text: 'You notice a colleague taking credit for your work. What do you do?', options: ['Confront them aggressively', 'Have a private, calm conversation about it', 'Start taking credit for their work', 'Do nothing and stay resentful'], correctAnswer: 1, difficulty: 'Medium', explanation: 'A private, calm conversation addresses the issue directly without escalating conflict.', skill: 'Conflict Resolution' },
  { testId: 'softskills', questionNumber: 11, text: 'You\'re leading a project and the deadline seems unrealistic. What\'s your approach?', options: ['Promise to meet it anyway', 'Communicate concerns early with data and propose alternatives', 'Miss the deadline without warning', 'Blame the team for being slow'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Early communication with data allows stakeholders to make informed decisions.', skill: 'Leadership' },
  { testId: 'softskills', questionNumber: 12, text: 'How do you typically approach learning a new technology?', options: ['Avoid it as long as possible', 'Start with documentation, build small projects, then apply it', 'Wait for someone to teach you', 'Copy code without understanding'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Self-directed learning through documentation and practice is the most effective approach.', skill: 'Self Development' },
  { testId: 'softskills', questionNumber: 13, text: 'Your team is working remotely and communication is breaking down. What do you suggest?', options: ['Switch to all in-person work', 'Propose regular stand-ups and clear async communication channels', 'Let everyone work independently', 'Complain in the group chat'], correctAnswer: 1, difficulty: 'Medium', explanation: 'Structured communication with stand-ups and clear channels improves remote collaboration.', skill: 'Communication' },
  { testId: 'softskills', questionNumber: 14, text: 'You find a critical bug just before a product launch. What do you do?', options: ['Hide it and hope no one notices', 'Report it immediately with impact analysis', 'Fix it silently without telling anyone', 'Blame the tester for missing it'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Immediately reporting with impact analysis allows the team to make informed decisions about the launch.', skill: 'Decision Making' },
  { testId: 'softskills', questionNumber: 15, text: 'What is the most important quality for a successful team?', options: ['Everyone having the same skills', 'Trust and open communication', 'A single strong leader', 'Avoiding all disagreements'], correctAnswer: 1, difficulty: 'Easy', explanation: 'Trust and open communication are foundational for effective collaboration and team success.', skill: 'Teamwork' }
];

const careers = [
  {
    careerId: 'fullstack', title: 'Full Stack Developer', icon: '💻',
    description: 'Build complete web applications from frontend to backend. Full Stack Developers are proficient in both client-side and server-side technologies, making them versatile and in high demand.',
    requiredSkills: [
      { skill: 'JavaScript', minScore: 80, testId: 'javascript' },
      { skill: 'Python', minScore: 65, testId: 'python' },
      { skill: 'SQL', minScore: 70, testId: 'sql' },
      { skill: 'DSA', minScore: 60, testId: 'dsa' }
    ],
    salaryRange: { min: 600000, max: 2500000, currency: 'INR' },
    demandLevel: 'High',
    companies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'Razorpay'],
    roadmap: [
      { step: 1, title: 'Learn HTML/CSS/JS', description: 'Master the fundamentals of web development' },
      { step: 2, title: 'Learn React/Node.js', description: 'Build dynamic frontends and RESTful APIs' },
      { step: 3, title: 'Database & SQL', description: 'Master SQL and NoSQL databases' },
      { step: 4, title: 'Build Projects', description: 'Create 3-5 full-stack projects for portfolio' },
      { step: 5, title: 'DSA Practice', description: 'Solve 200+ problems on LeetCode' },
      { step: 6, title: 'Apply & Interview', description: 'Apply to companies and crack interviews' }
    ]
  },
  {
    careerId: 'frontend', title: 'Frontend Developer', icon: '🎨',
    description: 'Create beautiful, responsive, and interactive user interfaces. Frontend developers focus on what users see and interact with.',
    requiredSkills: [
      { skill: 'JavaScript', minScore: 85, testId: 'javascript' },
      { skill: 'DSA', minScore: 50, testId: 'dsa' },
      { skill: 'Soft Skills', minScore: 65, testId: 'softskills' }
    ],
    salaryRange: { min: 500000, max: 2000000, currency: 'INR' },
    demandLevel: 'High',
    companies: ['Google', 'Meta', 'Swiggy', 'Cred', 'Razorpay'],
    roadmap: [
      { step: 1, title: 'Master HTML/CSS', description: 'Build pixel-perfect responsive layouts' },
      { step: 2, title: 'JavaScript Deep Dive', description: 'Understand closures, async, DOM manipulation' },
      { step: 3, title: 'React Ecosystem', description: 'Learn React, Redux, React Router' },
      { step: 4, title: 'UI/UX Principles', description: 'Study design systems, accessibility, performance' },
      { step: 5, title: 'Portfolio Projects', description: 'Build stunning web apps for your portfolio' }
    ]
  },
  {
    careerId: 'backend', title: 'Backend Developer', icon: '⚙️',
    description: 'Design and build server-side logic, databases, and APIs that power web applications.',
    requiredSkills: [
      { skill: 'Python', minScore: 80, testId: 'python' },
      { skill: 'SQL', minScore: 80, testId: 'sql' },
      { skill: 'DSA', minScore: 65, testId: 'dsa' },
      { skill: 'Networks', minScore: 55, testId: 'networks' }
    ],
    salaryRange: { min: 600000, max: 2200000, currency: 'INR' },
    demandLevel: 'High',
    companies: ['Amazon', 'Microsoft', 'Uber', 'PhonePe', 'Zerodha'],
    roadmap: [
      { step: 1, title: 'Python/Node.js', description: 'Master a backend language and its frameworks' },
      { step: 2, title: 'Database Design', description: 'Learn SQL, MongoDB, Redis, database optimization' },
      { step: 3, title: 'API Development', description: 'Build RESTful APIs, learn GraphQL' },
      { step: 4, title: 'System Design', description: 'Learn scalability, caching, load balancing' },
      { step: 5, title: 'DevOps Basics', description: 'Docker, CI/CD, cloud deployment' }
    ]
  },
  {
    careerId: 'data-analyst', title: 'Data Analyst', icon: '📈',
    description: 'Transform raw data into meaningful insights to help businesses make data-driven decisions.',
    requiredSkills: [
      { skill: 'SQL', minScore: 80, testId: 'sql' },
      { skill: 'Python', minScore: 65, testId: 'python' },
      { skill: 'Data Science', minScore: 70, testId: 'datascience' },
      { skill: 'Quantitative', minScore: 65, testId: 'quantitative' }
    ],
    salaryRange: { min: 400000, max: 1500000, currency: 'INR' },
    demandLevel: 'High',
    companies: ['Deloitte', 'EY', 'Amazon', 'Goldman Sachs', 'Tiger Analytics'],
    roadmap: [
      { step: 1, title: 'Excel & SQL', description: 'Master data manipulation and querying' },
      { step: 2, title: 'Python (Pandas)', description: 'Learn data analysis with Python' },
      { step: 3, title: 'Visualization', description: 'Tableau, Power BI, Matplotlib' },
      { step: 4, title: 'Statistics', description: 'Probability, hypothesis testing, regression' },
      { step: 5, title: 'Domain Knowledge', description: 'Understand the industry you want to work in' }
    ]
  },
  {
    careerId: 'ml-engineer', title: 'Machine Learning Engineer', icon: '🤖',
    description: 'Design and deploy machine learning models that solve real-world problems at scale.',
    requiredSkills: [
      { skill: 'Python', minScore: 85, testId: 'python' },
      { skill: 'Data Science', minScore: 80, testId: 'datascience' },
      { skill: 'DSA', minScore: 65, testId: 'dsa' },
      { skill: 'Quantitative', minScore: 70, testId: 'quantitative' }
    ],
    salaryRange: { min: 800000, max: 3500000, currency: 'INR' },
    demandLevel: 'High',
    companies: ['Google', 'DeepMind', 'OpenAI', 'Microsoft', 'NVIDIA'],
    roadmap: [
      { step: 1, title: 'Python & Math', description: 'Strong foundation in Python, linear algebra, calculus' },
      { step: 2, title: 'ML Fundamentals', description: 'Supervised, unsupervised, reinforcement learning' },
      { step: 3, title: 'Deep Learning', description: 'Neural networks, CNNs, RNNs, Transformers' },
      { step: 4, title: 'MLOps', description: 'Model deployment, monitoring, CI/CD for ML' },
      { step: 5, title: 'Research & Projects', description: 'Kaggle competitions, research papers' }
    ]
  },
  {
    careerId: 'data-scientist', title: 'Data Scientist', icon: '🔬',
    description: 'Combine statistics, programming, and domain expertise to extract insights and build predictive models.',
    requiredSkills: [
      { skill: 'Data Science', minScore: 85, testId: 'datascience' },
      { skill: 'Python', minScore: 80, testId: 'python' },
      { skill: 'SQL', minScore: 65, testId: 'sql' },
      { skill: 'Quantitative', minScore: 75, testId: 'quantitative' }
    ],
    salaryRange: { min: 700000, max: 3000000, currency: 'INR' },
    demandLevel: 'High',
    companies: ['Amazon', 'Netflix', 'Flipkart', 'Walmart', 'American Express'],
    roadmap: [
      { step: 1, title: 'Statistics & Probability', description: 'Strong mathematical foundation' },
      { step: 2, title: 'Python (NumPy, Pandas)', description: 'Data manipulation and analysis' },
      { step: 3, title: 'ML Algorithms', description: 'Learn and implement from scratch' },
      { step: 4, title: 'Visualization & Storytelling', description: 'Communicate insights effectively' },
      { step: 5, title: 'Big Data Tools', description: 'Spark, Hadoop for large-scale data' }
    ]
  },
  {
    careerId: 'devops', title: 'DevOps Engineer', icon: '🔧',
    description: 'Bridge development and operations, automating infrastructure and deployment pipelines.',
    requiredSkills: [
      { skill: 'Networks', minScore: 75, testId: 'networks' },
      { skill: 'Python', minScore: 65, testId: 'python' },
      { skill: 'Logical', minScore: 60, testId: 'logical' }
    ],
    salaryRange: { min: 700000, max: 2500000, currency: 'INR' },
    demandLevel: 'High',
    companies: ['AWS', 'Google Cloud', 'Microsoft Azure', 'Hashicorp', 'Atlassian'],
    roadmap: [
      { step: 1, title: 'Linux & Networking', description: 'Master Linux commands, networking concepts' },
      { step: 2, title: 'Scripting', description: 'Python, Bash scripting for automation' },
      { step: 3, title: 'Containers', description: 'Docker, Kubernetes' },
      { step: 4, title: 'CI/CD', description: 'Jenkins, GitHub Actions, GitLab CI' },
      { step: 5, title: 'Cloud Platforms', description: 'AWS, GCP, or Azure certification' }
    ]
  },
  {
    careerId: 'cybersecurity', title: 'Cybersecurity Analyst', icon: '🛡️',
    description: 'Protect organizations from cyber threats, vulnerabilities, and attacks.',
    requiredSkills: [
      { skill: 'Networks', minScore: 80, testId: 'networks' },
      { skill: 'Python', minScore: 55, testId: 'python' },
      { skill: 'Logical', minScore: 70, testId: 'logical' }
    ],
    salaryRange: { min: 500000, max: 2000000, currency: 'INR' },
    demandLevel: 'High',
    companies: ['Palo Alto', 'CrowdStrike', 'Deloitte', 'IBM', 'Cisco'],
    roadmap: [
      { step: 1, title: 'Networking Fundamentals', description: 'TCP/IP, firewalls, VPNs' },
      { step: 2, title: 'Security Concepts', description: 'Encryption, authentication, threats' },
      { step: 3, title: 'Tools & Techniques', description: 'Wireshark, Metasploit, Nmap' },
      { step: 4, title: 'Certifications', description: 'CompTIA Security+, CEH, OSCP' },
      { step: 5, title: 'CTF Competitions', description: 'Practice with Capture The Flag challenges' }
    ]
  },
  {
    careerId: 'product-manager', title: 'Product Manager', icon: '📋',
    description: 'Drive product strategy, work with cross-functional teams, and deliver user-centric products.',
    requiredSkills: [
      { skill: 'Soft Skills', minScore: 85, testId: 'softskills' },
      { skill: 'Logical', minScore: 75, testId: 'logical' },
      { skill: 'Verbal', minScore: 70, testId: 'verbal' }
    ],
    salaryRange: { min: 800000, max: 3500000, currency: 'INR' },
    demandLevel: 'Medium',
    companies: ['Google', 'Microsoft', 'Flipkart', 'Swiggy', 'Razorpay'],
    roadmap: [
      { step: 1, title: 'Understand Product Basics', description: 'Learn product lifecycle, market research' },
      { step: 2, title: 'Technical Foundation', description: 'Basic understanding of technology stack' },
      { step: 3, title: 'Analytics', description: 'SQL, data analysis, metrics-driven thinking' },
      { step: 4, title: 'User Research', description: 'User interviews, A/B testing, personas' },
      { step: 5, title: 'Strategy & Roadmapping', description: 'Product strategy, prioritization frameworks' }
    ]
  },
  {
    careerId: 'qa-engineer', title: 'QA Engineer', icon: '🧪',
    description: 'Ensure software quality through testing strategies, automation, and quality processes.',
    requiredSkills: [
      { skill: 'Python', minScore: 55, testId: 'python' },
      { skill: 'DSA', minScore: 45, testId: 'dsa' },
      { skill: 'Logical', minScore: 70, testId: 'logical' },
      { skill: 'SQL', minScore: 55, testId: 'sql' }
    ],
    salaryRange: { min: 400000, max: 1500000, currency: 'INR' },
    demandLevel: 'Medium',
    companies: ['Google', 'Microsoft', 'Infosys', 'TCS', 'Wipro'],
    roadmap: [
      { step: 1, title: 'Testing Fundamentals', description: 'Manual testing, test cases, bug tracking' },
      { step: 2, title: 'Automation Tools', description: 'Selenium, Cypress, Jest' },
      { step: 3, title: 'API Testing', description: 'Postman, REST API testing' },
      { step: 4, title: 'Performance Testing', description: 'JMeter, load testing concepts' },
      { step: 5, title: 'CI/CD Pipeline', description: 'Integrate testing in deployment pipelines' }
    ]
  },
  {
    careerId: 'mobile-dev', title: 'Mobile App Developer', icon: '📱',
    description: 'Build native and cross-platform mobile applications for iOS and Android.',
    requiredSkills: [
      { skill: 'JavaScript', minScore: 75, testId: 'javascript' },
      { skill: 'DSA', minScore: 55, testId: 'dsa' },
      { skill: 'SQL', minScore: 50, testId: 'sql' }
    ],
    salaryRange: { min: 500000, max: 2200000, currency: 'INR' },
    demandLevel: 'High',
    companies: ['Google', 'Apple', 'Uber', 'Swiggy', 'PhonePe'],
    roadmap: [
      { step: 1, title: 'Choose Platform', description: 'React Native, Flutter, or Native (Swift/Kotlin)' },
      { step: 2, title: 'Learn Framework', description: 'Deep dive into chosen mobile framework' },
      { step: 3, title: 'State Management', description: 'Redux, Provider, MobX' },
      { step: 4, title: 'APIs & Storage', description: 'REST APIs, SQLite, Firebase' },
      { step: 5, title: 'Publish Apps', description: 'Deploy to Play Store / App Store' }
    ]
  },
  {
    careerId: 'cloud-architect', title: 'Cloud Architect', icon: '☁️',
    description: 'Design and manage cloud infrastructure, ensuring scalability, security, and cost efficiency.',
    requiredSkills: [
      { skill: 'Networks', minScore: 80, testId: 'networks' },
      { skill: 'Python', minScore: 70, testId: 'python' },
      { skill: 'Logical', minScore: 65, testId: 'logical' }
    ],
    salaryRange: { min: 1000000, max: 4000000, currency: 'INR' },
    demandLevel: 'High',
    companies: ['AWS', 'Google Cloud', 'Microsoft', 'Oracle', 'Salesforce'],
    roadmap: [
      { step: 1, title: 'Cloud Fundamentals', description: 'Learn AWS/GCP/Azure basics' },
      { step: 2, title: 'Networking & Security', description: 'VPCs, IAM, encryption' },
      { step: 3, title: 'Infrastructure as Code', description: 'Terraform, CloudFormation' },
      { step: 4, title: 'Architecture Patterns', description: 'Microservices, serverless, event-driven' },
      { step: 5, title: 'Certifications', description: 'AWS SA, GCP Cloud Architect' }
    ]
  }
];

const courses = [
  // Python courses
  { courseId: 'py1', title: 'Python for Everybody', platform: 'Coursera', url: 'https://www.coursera.org/specializations/python', skill: 'Python', level: 'Beginner', duration: '8 weeks', isFree: false, rating: 4.8, icon: '🐍' },
  { courseId: 'py2', title: 'Automate the Boring Stuff with Python', platform: 'Udemy', url: 'https://www.udemy.com/course/automate/', skill: 'Python', level: 'Beginner', duration: '10 hours', isFree: false, rating: 4.7, icon: '🐍' },
  { courseId: 'py3', title: 'Python OOP Tutorial', platform: 'YouTube (Corey Schafer)', url: 'https://www.youtube.com/watch?v=ZDa-Z5JzLYM', skill: 'Python', level: 'Intermediate', duration: '2 hours', isFree: true, rating: 4.9, icon: '🐍' },
  { courseId: 'py4', title: 'Advanced Python Programming', platform: 'Udemy', url: 'https://www.udemy.com/course/advanced-python/', skill: 'Python', level: 'Advanced', duration: '12 hours', isFree: false, rating: 4.6, icon: '🐍' },

  // JavaScript courses
  { courseId: 'js1', title: 'The Complete JavaScript Course', platform: 'Udemy', url: 'https://www.udemy.com/course/the-complete-javascript-course/', skill: 'JavaScript', level: 'Beginner', duration: '69 hours', isFree: false, rating: 4.7, icon: '🌐' },
  { courseId: 'js2', title: 'JavaScript30', platform: 'JavaScript30.com', url: 'https://javascript30.com/', skill: 'JavaScript', level: 'Intermediate', duration: '30 days', isFree: true, rating: 4.8, icon: '🌐' },
  { courseId: 'js3', title: 'React - The Complete Guide', platform: 'Udemy', url: 'https://www.udemy.com/course/react-the-complete-guide/', skill: 'JavaScript', level: 'Intermediate', duration: '48 hours', isFree: false, rating: 4.7, icon: '⚛️' },
  { courseId: 'js4', title: 'The Odin Project', platform: 'TheOdinProject.com', url: 'https://www.theodinproject.com/', skill: 'JavaScript', level: 'Beginner', duration: 'Self-paced', isFree: true, rating: 4.9, icon: '🌐' },

  // DSA courses
  { courseId: 'dsa1', title: "Striver's A2Z DSA Sheet", platform: 'TakeUForward', url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/', skill: 'DSA', level: 'Beginner', duration: 'Self-paced', isFree: true, rating: 4.9, icon: '🧮' },
  { courseId: 'dsa2', title: 'NeetCode 150', platform: 'NeetCode.io', url: 'https://neetcode.io/', skill: 'DSA', level: 'Intermediate', duration: 'Self-paced', isFree: true, rating: 4.8, icon: '🧮' },
  { courseId: 'dsa3', title: 'Algorithms Specialization', platform: 'Coursera (Stanford)', url: 'https://www.coursera.org/specializations/algorithms', skill: 'DSA', level: 'Advanced', duration: '16 weeks', isFree: false, rating: 4.8, icon: '🧮' },
  { courseId: 'dsa4', title: 'Data Structures Easy to Advanced', platform: 'YouTube (William Fiset)', url: 'https://www.youtube.com/watch?v=RBSGKlAvoiM', skill: 'DSA', level: 'Beginner', duration: '8 hours', isFree: true, rating: 4.7, icon: '🧮' },

  // SQL courses
  { courseId: 'sql1', title: 'SQL Bootcamp', platform: 'Udemy', url: 'https://www.udemy.com/course/the-complete-sql-bootcamp/', skill: 'SQL', level: 'Beginner', duration: '9 hours', isFree: false, rating: 4.7, icon: '🗄️' },
  { courseId: 'sql2', title: 'Mode SQL Tutorial', platform: 'Mode Analytics', url: 'https://mode.com/sql-tutorial/', skill: 'SQL', level: 'Beginner', duration: 'Self-paced', isFree: true, rating: 4.5, icon: '🗄️' },
  { courseId: 'sql3', title: 'SQL for Data Science', platform: 'Coursera', url: 'https://www.coursera.org/learn/sql-for-data-science', skill: 'SQL', level: 'Intermediate', duration: '4 weeks', isFree: false, rating: 4.6, icon: '🗄️' },
  { courseId: 'sql4', title: 'Advanced SQL (Window Functions)', platform: 'YouTube', url: 'https://www.youtube.com/results?search_query=advanced+sql+window+functions', skill: 'SQL', level: 'Advanced', duration: '3 hours', isFree: true, rating: 4.5, icon: '🗄️' },

  // Data Science courses
  { courseId: 'ds1', title: 'Data Science Specialization', platform: 'Coursera (Johns Hopkins)', url: 'https://www.coursera.org/specializations/jhu-data-science', skill: 'Data Science', level: 'Beginner', duration: '11 months', isFree: false, rating: 4.6, icon: '📊' },
  { courseId: 'ds2', title: 'Kaggle Learn', platform: 'Kaggle', url: 'https://www.kaggle.com/learn', skill: 'Data Science', level: 'Beginner', duration: 'Self-paced', isFree: true, rating: 4.7, icon: '📊' },
  { courseId: 'ds3', title: 'Machine Learning by Andrew Ng', platform: 'Coursera (Stanford)', url: 'https://www.coursera.org/learn/machine-learning', skill: 'Data Science', level: 'Intermediate', duration: '11 weeks', isFree: false, rating: 4.9, icon: '🤖' },
  { courseId: 'ds4', title: 'Fast.ai Practical Deep Learning', platform: 'Fast.ai', url: 'https://www.fast.ai/', skill: 'Data Science', level: 'Advanced', duration: '7 weeks', isFree: true, rating: 4.8, icon: '🤖' },

  // Networking / OS courses
  { courseId: 'net1', title: 'Computer Networking (Kurose & Ross)', platform: 'YouTube', url: 'https://www.youtube.com/results?search_query=computer+networking+kurose', skill: 'Networks', level: 'Beginner', duration: '12 hours', isFree: true, rating: 4.6, icon: '🌍' },
  { courseId: 'net2', title: 'CompTIA Network+ Certification', platform: 'Udemy', url: 'https://www.udemy.com/course/comptia-network-cert/', skill: 'Networks', level: 'Intermediate', duration: '22 hours', isFree: false, rating: 4.7, icon: '🌍' },
  { courseId: 'os1', title: 'Operating Systems (Gate Smashers)', platform: 'YouTube', url: 'https://www.youtube.com/c/GateSmashers', skill: 'Networks', level: 'Beginner', duration: '15 hours', isFree: true, rating: 4.8, icon: '🖥️' },
  { courseId: 'os2', title: 'Introduction to Operating Systems', platform: 'Udacity', url: 'https://www.udacity.com/course/introduction-to-operating-systems--ud923', skill: 'Networks', level: 'Intermediate', duration: '8 weeks', isFree: true, rating: 4.5, icon: '🖥️' },

  // Logical Reasoning
  { courseId: 'lr1', title: 'Logical Reasoning Masterclass', platform: 'Udemy', url: 'https://www.udemy.com/course/logical-reasoning/', skill: 'Logical', level: 'Beginner', duration: '6 hours', isFree: false, rating: 4.4, icon: '🧠' },
  { courseId: 'lr2', title: 'Aptitude Preparation', platform: 'IndiaBix', url: 'https://www.indiabix.com/logical-reasoning/questions-and-answers/', skill: 'Logical', level: 'Beginner', duration: 'Self-paced', isFree: true, rating: 4.3, icon: '🧠' },

  // Quantitative
  { courseId: 'qa1', title: 'Quantitative Aptitude by RS Aggarwal', platform: 'YouTube', url: 'https://www.youtube.com/results?search_query=quantitative+aptitude', skill: 'Quantitative', level: 'Beginner', duration: 'Self-paced', isFree: true, rating: 4.4, icon: '📐' },
  { courseId: 'qa2', title: 'Aptitude & Reasoning Course', platform: 'Udemy', url: 'https://www.udemy.com/course/aptitude-reasoning/', skill: 'Quantitative', level: 'Intermediate', duration: '10 hours', isFree: false, rating: 4.3, icon: '📐' },

  // Verbal
  { courseId: 'vb1', title: 'English Grammar & Composition', platform: 'Coursera', url: 'https://www.coursera.org/learn/grammar-punctuation', skill: 'Verbal', level: 'Beginner', duration: '4 weeks', isFree: false, rating: 4.6, icon: '📖' },
  { courseId: 'vb2', title: 'Vocabulary Building', platform: 'YouTube', url: 'https://www.youtube.com/results?search_query=vocabulary+building', skill: 'Verbal', level: 'Beginner', duration: 'Self-paced', isFree: true, rating: 4.3, icon: '📖' },

  // Soft Skills
  { courseId: 'ss1', title: 'Communication Skills for Engineers', platform: 'Coursera', url: 'https://www.coursera.org/learn/communication-skills', skill: 'Soft Skills', level: 'Beginner', duration: '4 weeks', isFree: false, rating: 4.5, icon: '🤝' },
  { courseId: 'ss2', title: 'Leadership Foundations', platform: 'LinkedIn Learning', url: 'https://www.linkedin.com/learning/topics/leadership', skill: 'Soft Skills', level: 'Intermediate', duration: '3 hours', isFree: false, rating: 4.6, icon: '🤝' },

  // General
  { courseId: 'gen1', title: 'CS50: Introduction to Computer Science', platform: 'edX (Harvard)', url: 'https://cs50.harvard.edu/', skill: 'General CS', level: 'Beginner', duration: '12 weeks', isFree: true, rating: 4.9, icon: '🎓' },
  { courseId: 'gen2', title: 'Git & GitHub Crash Course', platform: 'YouTube (Traversy Media)', url: 'https://www.youtube.com/watch?v=SWYqp7iY_Tc', skill: 'Git', level: 'Beginner', duration: '1 hour', isFree: true, rating: 4.7, icon: '🔀' }
];

const placements = [
  {
    placementId: 'google', company: 'Google', logo: '🟢',
    roles: [
      { title: 'Software Engineer', skills: ['DSA', 'System Design', 'Python', 'JavaScript'], package: '₹25-45 LPA' },
      { title: 'Data Scientist', skills: ['Python', 'ML', 'Statistics', 'SQL'], package: '₹28-50 LPA' },
      { title: 'Frontend Engineer', skills: ['JavaScript', 'React', 'CSS', 'Performance'], package: '₹22-40 LPA' }
    ],
    type: 'Product', location: ['Bangalore', 'Hyderabad'], description: 'Global technology leader known for search, cloud, and AI products.',
    hiringProcess: ['Online Assessment', 'Phone Screening', 'Technical Interviews (4-5)', 'Hiring Committee Review']
  },
  {
    placementId: 'microsoft', company: 'Microsoft', logo: '🔵',
    roles: [
      { title: 'Software Development Engineer', skills: ['DSA', 'C++', 'System Design'], package: '₹20-40 LPA' },
      { title: 'Cloud Solutions Architect', skills: ['Azure', 'Networking', 'Python'], package: '₹25-45 LPA' }
    ],
    type: 'Product', location: ['Bangalore', 'Hyderabad', 'Noida'], description: 'Cloud computing, software, and AI company.',
    hiringProcess: ['Online Coding Test', 'Group Discussion (campus)', 'Technical Interviews (3)', 'HR Interview']
  },
  {
    placementId: 'amazon', company: 'Amazon', logo: '🟠',
    roles: [
      { title: 'SDE-1', skills: ['DSA', 'Java/Python', 'System Design', 'Leadership Principles'], package: '₹18-35 LPA' },
      { title: 'Data Analyst', skills: ['SQL', 'Python', 'Excel', 'Statistics'], package: '₹12-22 LPA' },
      { title: 'DevOps Engineer', skills: ['AWS', 'Python', 'Docker', 'Kubernetes'], package: '₹15-30 LPA' }
    ],
    type: 'Product', location: ['Bangalore', 'Hyderabad', 'Chennai'], description: 'E-commerce and cloud computing giant with Amazon Web Services.',
    hiringProcess: ['Online Assessment (3 rounds)', 'Technical Interview (3)', 'Bar Raiser Interview', 'HR']
  },
  {
    placementId: 'flipkart', company: 'Flipkart', logo: '🟡',
    roles: [
      { title: 'SDE-1', skills: ['DSA', 'Java', 'System Design'], package: '₹16-28 LPA' },
      { title: 'Data Scientist', skills: ['Python', 'ML', 'SQL', 'Statistics'], package: '₹18-30 LPA' }
    ],
    type: 'Product', location: ['Bangalore'], description: "India's leading e-commerce platform.",
    hiringProcess: ['Online Coding Test', 'Machine Coding Round', 'Technical Interviews (2-3)', 'HR']
  },
  {
    placementId: 'razorpay', company: 'Razorpay', logo: '🔷',
    roles: [
      { title: 'Full Stack Developer', skills: ['JavaScript', 'React', 'Node.js', 'SQL'], package: '₹14-25 LPA' },
      { title: 'Backend Engineer', skills: ['Go/Python', 'Microservices', 'SQL'], package: '₹16-28 LPA' }
    ],
    type: 'Startup', location: ['Bangalore'], description: 'Leading fintech payment gateway company.',
    hiringProcess: ['Online Test', 'System Design Round', 'Technical Interviews (2)', 'Culture Fit']
  },
  {
    placementId: 'tcs', company: 'TCS', logo: '⬛',
    roles: [
      { title: 'Systems Engineer', skills: ['Java/Python', 'SQL', 'Basic DSA'], package: '₹3.5-7 LPA' },
      { title: 'Digital Analyst', skills: ['SQL', 'Python', 'Analytics'], package: '₹3.5-7 LPA' }
    ],
    type: 'Service', location: ['Pan India'], description: 'Largest IT services company in India.',
    hiringProcess: ['TCS NQT (National Qualifier Test)', 'Technical Interview', 'Managerial Interview', 'HR']
  },
  {
    placementId: 'infosys', company: 'Infosys', logo: '🔷',
    roles: [
      { title: 'Systems Engineer', skills: ['Java', 'SQL', 'Software Engineering'], package: '₹3.6-6.5 LPA' },
      { title: 'Power Programmer', skills: ['DSA', 'Full Stack', 'System Design'], package: '₹6.5-9 LPA' }
    ],
    type: 'Service', location: ['Mysore', 'Bangalore', 'Pune'], description: 'Global IT services and consulting company.',
    hiringProcess: ['Infosys Certified Software Engineer Test', 'Technical Interview', 'HR Interview']
  },
  {
    placementId: 'wipro', company: 'Wipro', logo: '🌸',
    roles: [
      { title: 'Project Engineer', skills: ['Java/Python', 'SQL', 'Testing'], package: '₹3.5-6 LPA' },
      { title: 'Cloud Engineer', skills: ['AWS/Azure', 'Python', 'Networking'], package: '₹5-8 LPA' }
    ],
    type: 'Service', location: ['Pan India'], description: 'Global IT services company with a focus on digital transformation.',
    hiringProcess: ['Wipro NLTH (National Level Test)', 'Technical Round', 'HR Round']
  },
  {
    placementId: 'deloitte', company: 'Deloitte', logo: '🟢',
    roles: [
      { title: 'Analyst', skills: ['SQL', 'Python', 'Excel', 'Communication'], package: '₹6-12 LPA' },
      { title: 'Technology Consultant', skills: ['Cloud', 'Full Stack', 'Problem Solving'], package: '₹8-15 LPA' }
    ],
    type: 'MNC', location: ['Mumbai', 'Bangalore', 'Hyderabad'], description: 'Big Four professional services firm.',
    hiringProcess: ['Aptitude Test', 'Group Discussion', 'Technical Interview', 'Partner Interview']
  },
  {
    placementId: 'goldman', company: 'Goldman Sachs', logo: '🏦',
    roles: [
      { title: 'Engineering Analyst', skills: ['DSA', 'Java/Python', 'System Design', 'SQL'], package: '₹15-25 LPA' },
      { title: 'Quantitative Analyst', skills: ['Mathematics', 'Python', 'Statistics', 'ML'], package: '₹18-30 LPA' }
    ],
    type: 'MNC', location: ['Bangalore'], description: 'Leading global investment banking and financial services company.',
    hiringProcess: ['HackerRank Test', 'Coderpad Interview', 'Technical Interviews (2-3)', 'HR']
  },
  {
    placementId: 'swiggy', company: 'Swiggy', logo: '🧡',
    roles: [
      { title: 'SDE-1', skills: ['DSA', 'Java/Go', 'System Design'], package: '₹15-25 LPA' },
      { title: 'Frontend Developer', skills: ['React', 'JavaScript', 'CSS'], package: '₹12-22 LPA' }
    ],
    type: 'Startup', location: ['Bangalore'], description: "India's leading food delivery and quick commerce platform.",
    hiringProcess: ['Online Coding Round', 'Machine Coding', 'Technical Interviews (2)', 'HR']
  },
  {
    placementId: 'phonepe', company: 'PhonePe', logo: '💜',
    roles: [
      { title: 'Software Engineer', skills: ['Java', 'DSA', 'Microservices', 'SQL'], package: '₹16-28 LPA' },
      { title: 'Data Engineer', skills: ['Python', 'Spark', 'SQL', 'Kafka'], package: '₹18-30 LPA' }
    ],
    type: 'Startup', location: ['Bangalore'], description: "India's largest digital payments platform.",
    hiringProcess: ['Online Assessment', 'Technical Interviews (3)', 'Hiring Manager Round']
  },
  {
    placementId: 'uber', company: 'Uber', logo: '⚫',
    roles: [
      { title: 'Software Engineer', skills: ['DSA', 'Go/Java', 'System Design', 'Distributed Systems'], package: '₹25-45 LPA' },
      { title: 'ML Engineer', skills: ['Python', 'ML', 'Deep Learning', 'Statistics'], package: '₹28-50 LPA' }
    ],
    type: 'Product', location: ['Bangalore', 'Hyderabad'], description: 'Global ride-hailing and transportation technology company.',
    hiringProcess: ['Phone Screen', 'Coding Interviews (2)', 'System Design', 'Behavioral']
  },
  {
    placementId: 'zomato', company: 'Zomato', logo: '🔴',
    roles: [
      { title: 'Backend Developer', skills: ['Python/Go', 'SQL', 'Microservices', 'Redis'], package: '₹14-24 LPA' },
      { title: 'Product Manager', skills: ['Analytics', 'Communication', 'SQL', 'Strategy'], package: '₹18-35 LPA' }
    ],
    type: 'Startup', location: ['Gurugram'], description: "India's leading food delivery and restaurant discovery platform.",
    hiringProcess: ['Coding Round', 'Problem Solving Round', 'Technical Interviews (2)', 'Culture Fit']
  },
  {
    placementId: 'cred', company: 'CRED', logo: '⬜',
    roles: [
      { title: 'Frontend Engineer', skills: ['React', 'JavaScript', 'CSS', 'Animations'], package: '₹18-30 LPA' },
      { title: 'Backend Engineer', skills: ['Java/Kotlin', 'System Design', 'Microservices'], package: '₹20-35 LPA' }
    ],
    type: 'Startup', location: ['Bangalore'], description: 'Fintech company focused on credit card payments and rewards.',
    hiringProcess: ['Coding Test', 'Machine Coding', 'System Design', 'Cultural Interview']
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Promise.all([
      Test.deleteMany({}),
      Question.deleteMany({}),
      Career.deleteMany({}),
      Course.deleteMany({}),
      Placement.deleteMany({})
    ]);
    console.log('Cleared existing data');

    // Insert all data
    await Test.insertMany(tests);
    console.log(`Inserted ${tests.length} tests`);

    await Question.insertMany(questions);
    console.log(`Inserted ${questions.length} questions`);

    await Career.insertMany(careers);
    console.log(`Inserted ${careers.length} careers`);

    await Course.insertMany(courses);
    console.log(`Inserted ${courses.length} courses`);

    await Placement.insertMany(placements);
    console.log(`Inserted ${placements.length} placements`);

    console.log('\nSeed completed successfully!');
    console.log(`Total: ${tests.length} tests, ${questions.length} questions, ${careers.length} careers, ${courses.length} courses, ${placements.length} placements`);
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seedDatabase();
