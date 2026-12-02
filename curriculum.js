// The Odin Project Curriculum Data
// Structured around official paths on theodinproject.com
// Hours are calibrated to typical beginner completion times (~100h Foundations, ~850-950h Full Stack at 1.0x).

const TOP_PATHS = {
  foundations: {
    id: 'foundations',
    name: 'Foundations Only',
    description: 'Core prerequisite course covering web basics, Git, HTML, CSS, Flexbox, and JavaScript fundamentals.',
    courseIds: ['foundations']
  },
  'full-stack-javascript': {
    id: 'full-stack-javascript',
    name: 'Full Stack JavaScript (incl. Foundations)',
    description: 'Foundations plus Intermediate/Advanced HTML & CSS, JavaScript, React, Databases, NodeJS, and Getting Hired.',
    courseIds: [
      'foundations',
      'intermediate-html-css',
      'javascript-fsj',
      'advanced-html-css',
      'react',
      'databases',
      'nodejs',
      'getting-hired'
    ]
  },
  'full-stack-rails': {
    id: 'full-stack-rails',
    name: 'Full Stack Ruby on Rails (incl. Foundations)',
    description: 'Foundations plus Ruby, Intermediate HTML & CSS, Databases, Ruby on Rails, Advanced HTML & CSS, JavaScript, React, and Getting Hired.',
    courseIds: [
      'foundations',
      'ruby',
      'intermediate-html-css',
      'databases',
      'ruby-on-rails',
      'advanced-html-css',
      'javascript-rails',
      'react-rails',
      'getting-hired'
    ]
  }
};

const TOP_COURSES = {
  foundations: {
    id: 'foundations',
    title: 'Foundations',
    url: 'https://www.theodinproject.com/paths/foundations/courses/foundations',
    sections: [
      {
        id: 'foundations-intro',
        title: 'Introduction',
        items: [
          { id: 'f-intro-1', title: 'How This Course Will Work', type: 'lesson', hours: 0.5 },
          { id: 'f-intro-2', title: 'Introduction to Web Development', type: 'lesson', hours: 0.75 },
          { id: 'f-intro-3', title: 'Motivation and Mindset', type: 'lesson', hours: 0.75 },
          { id: 'f-intro-4', title: 'Asking For Help', type: 'lesson', hours: 0.5 },
          { id: 'f-intro-5', title: 'Join the Odin Community', type: 'lesson', hours: 0.5 }
        ]
      },
      {
        id: 'foundations-prereq',
        title: 'Prerequisites',
        items: [
          { id: 'f-pre-1', title: 'Computer Basics', type: 'lesson', hours: 1 },
          { id: 'f-pre-2', title: 'How Does the Web Work?', type: 'lesson', hours: 1 },
          { id: 'f-pre-3', title: 'Installation Overview', type: 'lesson', hours: 0.5 },
          { id: 'f-pre-4', title: 'Installations', type: 'lesson', hours: 2 },
          { id: 'f-pre-5', title: 'Text Editors', type: 'lesson', hours: 1 },
          { id: 'f-pre-6', title: 'Command Line Basics', type: 'lesson', hours: 2 },
          { id: 'f-pre-7', title: 'Setting up Git', type: 'lesson', hours: 1 }
        ]
      },
      {
        id: 'foundations-git',
        title: 'Git Basics',
        items: [
          { id: 'f-git-1', title: 'Introduction to Git', type: 'lesson', hours: 1 },
          { id: 'f-git-2', title: 'Git Basics', type: 'lesson', hours: 2.5 }
        ]
      },
      {
        id: 'foundations-html',
        title: 'HTML Foundations',
        items: [
          { id: 'f-html-1', title: 'Introduction to HTML and CSS', type: 'lesson', hours: 0.75 },
          { id: 'f-html-2', title: 'Elements and Tags', type: 'lesson', hours: 1 },
          { id: 'f-html-3', title: 'HTML Boilerplate', type: 'lesson', hours: 1 },
          { id: 'f-html-4', title: 'Working with Text', type: 'lesson', hours: 1 },
          { id: 'f-html-5', title: 'Lists', type: 'lesson', hours: 0.75 },
          { id: 'f-html-6', title: 'Links and Images', type: 'lesson', hours: 1.5 },
          { id: 'f-html-7', title: 'Commit Messages', type: 'lesson', hours: 0.75 },
          { id: 'f-html-p1', title: 'Project: Recipes', type: 'project', hours: 5 }
        ]
      },
      {
        id: 'foundations-css',
        title: 'CSS Foundations',
        items: [
          { id: 'f-css-1', title: 'Intro to CSS', type: 'lesson', hours: 2 },
          { id: 'f-css-2', title: 'The Cascade', type: 'lesson', hours: 1.5 },
          { id: 'f-css-3', title: 'Inspecting HTML and CSS', type: 'lesson', hours: 1 },
          { id: 'f-css-4', title: 'The Box Model', type: 'lesson', hours: 2 },
          { id: 'f-css-5', title: 'Block and Inline', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'foundations-flexbox',
        title: 'Flexbox',
        items: [
          { id: 'f-flex-1', title: 'Introduction to Flexbox', type: 'lesson', hours: 1.5 },
          { id: 'f-flex-2', title: 'Growing and Shrinking', type: 'lesson', hours: 1.5 },
          { id: 'f-flex-3', title: 'Axes', type: 'lesson', hours: 1.5 },
          { id: 'f-flex-4', title: 'Alignment', type: 'lesson', hours: 2.5 },
          { id: 'f-flex-p1', title: 'Project: Landing Page', type: 'project', hours: 10 }
        ]
      },
      {
        id: 'foundations-js',
        title: 'JavaScript Basics',
        items: [
          { id: 'f-js-1', title: 'Variables and Operators', type: 'lesson', hours: 2 },
          { id: 'f-js-2', title: 'Installing Node.js', type: 'lesson', hours: 0.5 },
          { id: 'f-js-3', title: 'Data Types and Conditionals', type: 'lesson', hours: 2.5 },
          { id: 'f-js-4', title: 'JavaScript Developer Tools', type: 'lesson', hours: 1 },
          { id: 'f-js-5', title: 'Function Basics', type: 'lesson', hours: 2.5 },
          { id: 'f-js-6', title: 'Problem Solving', type: 'lesson', hours: 1.5 },
          { id: 'f-js-7', title: 'Understanding Errors', type: 'lesson', hours: 1 },
          { id: 'f-js-p1', title: 'Project: Rock Paper Scissors', type: 'project', hours: 6 },
          { id: 'f-js-8', title: 'Clean Code', type: 'lesson', hours: 1 },
          { id: 'f-js-9', title: 'Loops and Arrays', type: 'lesson', hours: 3 },
          { id: 'f-js-10', title: 'DOM Manipulation and Events', type: 'lesson', hours: 3 },
          { id: 'f-js-11', title: 'Revisiting Rock Paper Scissors', type: 'lesson', hours: 3 },
          { id: 'f-js-p2', title: 'Project: Etch-a-Sketch', type: 'project', hours: 10 },
          { id: 'f-js-12', title: 'Object Basics', type: 'lesson', hours: 3 },
          { id: 'f-js-p3', title: 'Project: Calculator', type: 'project', hours: 12 }
        ]
      },
      {
        id: 'foundations-conclusion',
        title: 'Conclusion',
        items: [
          { id: 'f-end-1', title: 'Choose Your Path Forward', type: 'lesson', hours: 0.5 }
        ]
      }
    ]
  },

  'intermediate-html-css': {
    id: 'intermediate-html-css',
    title: 'Intermediate HTML and CSS',
    url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/intermediate-html-and-css',
    sections: [
      {
        id: 'ihc-html',
        title: 'Intermediate HTML Concepts',
        items: [
          { id: 'ihc-1', title: 'Introduction', type: 'lesson', hours: 0.5 },
          { id: 'ihc-2', title: 'Emmet', type: 'lesson', hours: 1 },
          { id: 'ihc-3', title: 'SVG', type: 'lesson', hours: 1.5 },
          { id: 'ihc-4', title: 'Tables', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'ihc-css',
        title: 'Intermediate CSS Concepts',
        items: [
          { id: 'ihc-5', title: 'Default Styles', type: 'lesson', hours: 1 },
          { id: 'ihc-6', title: 'CSS Units', type: 'lesson', hours: 1.5 },
          { id: 'ihc-7', title: 'More Text Styles', type: 'lesson', hours: 1.5 },
          { id: 'ihc-8', title: 'More CSS Properties', type: 'lesson', hours: 1.5 },
          { id: 'ihc-9', title: 'Advanced Selectors', type: 'lesson', hours: 2 },
          { id: 'ihc-10', title: 'Positioning', type: 'lesson', hours: 2 },
          { id: 'ihc-11', title: 'CSS Functions', type: 'lesson', hours: 1.5 },
          { id: 'ihc-12', title: 'Custom Properties', type: 'lesson', hours: 1.5 },
          { id: 'ihc-13', title: 'Browser Compatibility', type: 'lesson', hours: 1 },
          { id: 'ihc-14', title: 'Frameworks and Preprocessors', type: 'lesson', hours: 1 }
        ]
      },
      {
        id: 'ihc-forms',
        title: 'Forms',
        items: [
          { id: 'ihc-15', title: 'Form Basics', type: 'lesson', hours: 2.5 },
          { id: 'ihc-16', title: 'Form Validation', type: 'lesson', hours: 2 },
          { id: 'ihc-p1', title: 'Project: Sign-up Form', type: 'project', hours: 10 }
        ]
      },
      {
        id: 'ihc-grid',
        title: 'Grid',
        items: [
          { id: 'ihc-17', title: 'Introduction to Grid', type: 'lesson', hours: 1.5 },
          { id: 'ihc-18', title: 'Creating a Grid', type: 'lesson', hours: 2 },
          { id: 'ihc-19', title: 'Positioning Grid Elements', type: 'lesson', hours: 2 },
          { id: 'ihc-20', title: 'Advanced Grid Properties', type: 'lesson', hours: 2 },
          { id: 'ihc-21', title: 'Using Flexbox and Grid', type: 'lesson', hours: 1.5 },
          { id: 'ihc-p2', title: 'Project: Admin Dashboard', type: 'project', hours: 12 }
        ]
      }
    ]
  },

  'javascript-fsj': {
    id: 'javascript-fsj',
    title: 'JavaScript',
    url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/javascript',
    sections: [
      {
        id: 'js-intro',
        title: 'Introduction',
        items: [
          { id: 'js-intro-1', title: 'How This Course Will Work', type: 'lesson', hours: 0.5 }
        ]
      },
      {
        id: 'js-org',
        title: 'Organizing Your JavaScript Code',
        items: [
          { id: 'js-org-1', title: 'Organizing Code with Objects', type: 'lesson', hours: 1.5 },
          { id: 'js-org-2', title: 'Object Constructors', type: 'lesson', hours: 2 },
          { id: 'js-org-p1', title: 'Project: Library', type: 'project', hours: 12 },
          { id: 'js-org-3', title: 'Factory Functions and the Module Pattern', type: 'lesson', hours: 2.5 },
          { id: 'js-org-p2', title: 'Project: Tic Tac Toe', type: 'project', hours: 14 },
          { id: 'js-org-4', title: 'Classes', type: 'lesson', hours: 2 },
          { id: 'js-org-5', title: 'ES6 Modules', type: 'lesson', hours: 1.5 },
          { id: 'js-org-6', title: 'npm', type: 'lesson', hours: 1.5 },
          { id: 'js-org-7', title: 'Webpack', type: 'lesson', hours: 2.5 },
          { id: 'js-org-p3', title: 'Project: Restaurant Page', type: 'project', hours: 12 },
          { id: 'js-org-8', title: 'Revisiting Webpack', type: 'lesson', hours: 1.5 },
          { id: 'js-org-9', title: 'JSON', type: 'lesson', hours: 1 },
          { id: 'js-org-10', title: 'OOP Principles', type: 'lesson', hours: 2 },
          { id: 'js-org-p4', title: 'Project: Todo List', type: 'project', hours: 22 }
        ]
      },
      {
        id: 'js-realworld',
        title: 'JavaScript in the Real World',
        items: [
          { id: 'js-rw-1', title: 'Linting', type: 'lesson', hours: 1.5 },
          { id: 'js-rw-2', title: 'Form Validation with JavaScript', type: 'lesson', hours: 2 },
          { id: 'js-rw-3', title: 'ECMAScript', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'js-async',
        title: 'Asynchronous JavaScript and APIs',
        items: [
          { id: 'js-as-1', title: 'Asynchronous Code', type: 'lesson', hours: 2.5 },
          { id: 'js-as-2', title: 'Working with APIs', type: 'lesson', hours: 2 },
          { id: 'js-as-3', title: 'Async and Await', type: 'lesson', hours: 2 },
          { id: 'js-as-p1', title: 'Project: Weather App', type: 'project', hours: 16 }
        ]
      },
      {
        id: 'js-test',
        title: 'Testing JavaScript',
        items: [
          { id: 'js-ts-1', title: 'Testing Basics', type: 'lesson', hours: 2.5 },
          { id: 'js-ts-p1', title: 'Project: Testing Practice', type: 'project', hours: 8 },
          { id: 'js-ts-2', title: 'More Testing', type: 'lesson', hours: 2 }
        ]
      },
      {
        id: 'js-cs',
        title: 'A Bit of Computer Science',
        items: [
          { id: 'cs-1', title: 'A Very Brief Intro to CS', type: 'lesson', hours: 1 },
          { id: 'cs-2', title: 'Recursive Methods', type: 'lesson', hours: 3 },
          { id: 'cs-p1', title: 'Project: Recursion', type: 'project', hours: 8 },
          { id: 'cs-3', title: 'Time Complexity', type: 'lesson', hours: 2 },
          { id: 'cs-4', title: 'Space Complexity', type: 'lesson', hours: 1.5 },
          { id: 'cs-5', title: 'Common Data Structures and Algorithms', type: 'lesson', hours: 2.5 },
          { id: 'cs-p2', title: 'Project: Linked Lists', type: 'project', hours: 10 },
          { id: 'cs-6', title: 'HashMap Data Structure', type: 'lesson', hours: 2 },
          { id: 'cs-p3', title: 'Project: HashMap', type: 'project', hours: 10 },
          { id: 'cs-7', title: 'Binary Search Trees', type: 'lesson', hours: 2 },
          { id: 'cs-p4', title: 'Project: Binary Search Trees', type: 'project', hours: 12 },
          { id: 'cs-p5', title: 'Project: Knights Travails', type: 'project', hours: 14 }
        ]
      },
      {
        id: 'js-git',
        title: 'Intermediate Git',
        items: [
          { id: 'ig-1', title: 'A Deeper Look at Git', type: 'lesson', hours: 2 },
          { id: 'ig-2', title: 'Working with Remotes', type: 'lesson', hours: 1.5 },
          { id: 'ig-3', title: 'Using Git in the Real World', type: 'lesson', hours: 2 }
        ]
      },
      {
        id: 'js-end',
        title: 'Finishing Up with JavaScript',
        items: [
          { id: 'js-end-p1', title: 'Project: Battleship', type: 'project', hours: 25 },
          { id: 'js-end-1', title: 'Conclusion', type: 'lesson', hours: 0.5 }
        ]
      }
    ]
  },

  'javascript-rails': {
    id: 'javascript-rails',
    title: 'JavaScript',
    url: 'https://www.theodinproject.com/paths/full-stack-ruby-on-rails/courses/javascript',
    sections: [
      {
        id: 'jsr-intro',
        title: 'Introduction',
        items: [
          { id: 'js-intro-1', title: 'How This Course Will Work', type: 'lesson', hours: 0.5 }
        ]
      },
      {
        id: 'jsr-org',
        title: 'Organizing Your JavaScript Code',
        items: [
          { id: 'js-org-1', title: 'Organizing Code with Objects', type: 'lesson', hours: 1.5 },
          { id: 'js-org-2', title: 'Object Constructors', type: 'lesson', hours: 2 },
          { id: 'js-org-p1', title: 'Project: Library', type: 'project', hours: 12 },
          { id: 'js-org-3', title: 'Factory Functions and the Module Pattern', type: 'lesson', hours: 2.5 },
          { id: 'js-org-p2', title: 'Project: Tic Tac Toe', type: 'project', hours: 14 },
          { id: 'js-org-4', title: 'Classes', type: 'lesson', hours: 2 },
          { id: 'js-org-5', title: 'ES6 Modules', type: 'lesson', hours: 1.5 },
          { id: 'js-org-6', title: 'npm', type: 'lesson', hours: 1.5 },
          { id: 'js-org-7', title: 'Webpack', type: 'lesson', hours: 2.5 },
          { id: 'js-org-p3', title: 'Project: Restaurant Page', type: 'project', hours: 12 },
          { id: 'js-org-8', title: 'Revisiting Webpack', type: 'lesson', hours: 1.5 },
          { id: 'js-org-9', title: 'JSON', type: 'lesson', hours: 1 },
          { id: 'js-org-10', title: 'OOP Principles', type: 'lesson', hours: 2 },
          { id: 'js-org-p4', title: 'Project: Todo List', type: 'project', hours: 22 }
        ]
      },
      {
        id: 'jsr-realworld',
        title: 'JavaScript in the Real World',
        items: [
          { id: 'js-rw-1', title: 'Linting', type: 'lesson', hours: 1.5 },
          { id: 'js-rw-2', title: 'Form Validation with JavaScript', type: 'lesson', hours: 2 },
          { id: 'js-rw-3', title: 'ECMAScript', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'jsr-async',
        title: 'Asynchronous JavaScript and APIs',
        items: [
          { id: 'js-as-1', title: 'Asynchronous Code', type: 'lesson', hours: 2.5 },
          { id: 'js-as-2', title: 'Working with APIs', type: 'lesson', hours: 2 },
          { id: 'js-as-3', title: 'Async and Await', type: 'lesson', hours: 2 },
          { id: 'js-as-p1', title: 'Project: Weather App', type: 'project', hours: 16 }
        ]
      },
      {
        id: 'jsr-test',
        title: 'Testing JavaScript',
        items: [
          { id: 'js-ts-1', title: 'Testing Basics', type: 'lesson', hours: 2.5 },
          { id: 'js-ts-p1', title: 'Project: Testing Practice', type: 'project', hours: 8 },
          { id: 'js-ts-2', title: 'More Testing', type: 'lesson', hours: 2 }
        ]
      },
      {
        id: 'jsr-end',
        title: 'Finishing Up with JavaScript',
        items: [
          { id: 'js-end-p1', title: 'Project: Battleship', type: 'project', hours: 25 },
          { id: 'js-end-1', title: 'Conclusion', type: 'lesson', hours: 0.5 }
        ]
      }
    ]
  },

  'advanced-html-css': {
    id: 'advanced-html-css',
    title: 'Advanced HTML and CSS',
    url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/advanced-html-and-css',
    sections: [
      {
        id: 'ahc-anim',
        title: 'Animation',
        items: [
          { id: 'ahc-1', title: 'Transforms', type: 'lesson', hours: 1.5 },
          { id: 'ahc-2', title: 'Transitions', type: 'lesson', hours: 1.5 },
          { id: 'ahc-3', title: 'Keyframes', type: 'lesson', hours: 2 }
        ]
      },
      {
        id: 'ahc-a11y',
        title: 'Accessibility',
        items: [
          { id: 'ahc-4', title: 'Introduction to Web Accessibility', type: 'lesson', hours: 1 },
          { id: 'ahc-5', title: 'The Web Content Accessibility Guidelines (WCAG)', type: 'lesson', hours: 1.5 },
          { id: 'ahc-6', title: 'Semantic HTML', type: 'lesson', hours: 1.5 },
          { id: 'ahc-7', title: 'Accessible Colors', type: 'lesson', hours: 1 },
          { id: 'ahc-8', title: 'Keyboard Navigation', type: 'lesson', hours: 1.5 },
          { id: 'ahc-9', title: 'Meaningful Text', type: 'lesson', hours: 1 },
          { id: 'ahc-10', title: 'WAI-ARIA', type: 'lesson', hours: 2 },
          { id: 'ahc-11', title: 'Accessibility Auditing', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'ahc-resp',
        title: 'Responsive Design',
        items: [
          { id: 'ahc-12', title: 'Introduction to Responsive Design', type: 'lesson', hours: 1 },
          { id: 'ahc-13', title: 'Natural Responsiveness', type: 'lesson', hours: 1.5 },
          { id: 'ahc-14', title: 'Responsive Images', type: 'lesson', hours: 1.5 },
          { id: 'ahc-15', title: 'Media Queries', type: 'lesson', hours: 2 },
          { id: 'ahc-p1', title: 'Project: Homepage', type: 'project', hours: 16 }
        ]
      }
    ]
  },

  react: {
    id: 'react',
    title: 'React',
    url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/react',
    sections: [
      {
        id: 'react-intro',
        title: 'Introduction',
        items: [
          { id: 're-1', title: 'How This Course Will Work', type: 'lesson', hours: 0.5 },
          { id: 're-2', title: 'Introduction To React', type: 'lesson', hours: 1.5 },
          { id: 're-3', title: 'Setting Up A React Environment', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'react-start',
        title: 'Getting Started With React',
        items: [
          { id: 're-4', title: 'React Components', type: 'lesson', hours: 1.5 },
          { id: 're-5', title: 'What Is JSX?', type: 'lesson', hours: 1.5 },
          { id: 're-6', title: 'Passing Data Between Components', type: 'lesson', hours: 2 },
          { id: 're-7', title: 'Rendering Techniques', type: 'lesson', hours: 1.5 },
          { id: 're-8', title: 'Keys In React', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'react-state',
        title: 'States And Effects',
        items: [
          { id: 're-9', title: 'Introduction To State', type: 'lesson', hours: 2 },
          { id: 're-10', title: 'More On State', type: 'lesson', hours: 2.5 },
          { id: 're-p1', title: 'Project: CV Application', type: 'project', hours: 16 },
          { id: 're-11', title: 'How To Deal With Side Effects', type: 'lesson', hours: 3 },
          { id: 're-p2', title: 'Project: Memory Card', type: 'project', hours: 16 }
        ]
      },
      {
        id: 'react-class',
        title: 'Class Components',
        items: [
          { id: 're-12', title: 'Class Based Components', type: 'lesson', hours: 1.5 },
          { id: 're-13', title: 'Component Lifecycle Methods', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'react-testing',
        title: 'React Testing',
        items: [
          { id: 're-14', title: 'Introduction To React Testing', type: 'lesson', hours: 2.5 },
          { id: 're-15', title: 'Mocking Callbacks And Components', type: 'lesson', hours: 2.5 }
        ]
      },
      {
        id: 'react-eco',
        title: 'The React Ecosystem',
        items: [
          { id: 're-17', title: 'React Router', type: 'lesson', hours: 2.5 },
          { id: 're-18', title: 'Fetching Data In React', type: 'lesson', hours: 2.5 },
          { id: 're-19', title: 'Styling React Applications', type: 'lesson', hours: 2 },
          { id: 're-p3', title: 'Project: Shopping Cart', type: 'project', hours: 24 }
        ]
      },
      {
        id: 'react-more',
        title: 'More React Concepts',
        items: [
          { id: 're-20', title: 'Managing State With The Context API', type: 'lesson', hours: 2 },
          { id: 're-21', title: 'Reducing State', type: 'lesson', hours: 2 },
          { id: 're-22', title: 'Refs And Memoization', type: 'lesson', hours: 2.5 }
        ]
      },
      {
        id: 'react-end',
        title: 'Conclusion',
        items: [
          { id: 're-23', title: 'Conclusion', type: 'lesson', hours: 0.5 }
        ]
      }
    ]
  },

  'react-rails': {
    id: 'react-rails',
    title: 'React',
    url: 'https://www.theodinproject.com/paths/full-stack-ruby-on-rails/courses/react',
    sections: [
      {
        id: 'rer-intro',
        title: 'Introduction',
        items: [
          { id: 're-1', title: 'How This Course Will Work', type: 'lesson', hours: 0.5 },
          { id: 're-2', title: 'Introduction To React', type: 'lesson', hours: 1.5 },
          { id: 're-3', title: 'Setting Up A React Environment', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'rer-start',
        title: 'Getting Started With React',
        items: [
          { id: 're-4', title: 'React Components', type: 'lesson', hours: 1.5 },
          { id: 're-5', title: 'What Is JSX?', type: 'lesson', hours: 1.5 },
          { id: 're-6', title: 'Passing Data Between Components', type: 'lesson', hours: 2 },
          { id: 're-7', title: 'Rendering Techniques', type: 'lesson', hours: 1.5 },
          { id: 're-8', title: 'Keys In React', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'rer-state',
        title: 'States And Effects',
        items: [
          { id: 're-9', title: 'Introduction To State', type: 'lesson', hours: 2 },
          { id: 're-10', title: 'More On State', type: 'lesson', hours: 2.5 },
          { id: 're-p1', title: 'Project: CV Application', type: 'project', hours: 16 },
          { id: 're-11', title: 'How To Deal With Side Effects', type: 'lesson', hours: 3 },
          { id: 're-p2', title: 'Project: Memory Card', type: 'project', hours: 16 }
        ]
      },
      {
        id: 'rer-class',
        title: 'Class Components',
        items: [
          { id: 're-12', title: 'Class Based Components', type: 'lesson', hours: 1.5 },
          { id: 're-13', title: 'Component Lifecycle Methods', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'rer-testing',
        title: 'React Testing',
        items: [
          { id: 're-14', title: 'Introduction To React Testing', type: 'lesson', hours: 2.5 },
          { id: 're-15', title: 'Mocking Callbacks And Components', type: 'lesson', hours: 2.5 }
        ]
      },
      {
        id: 'rer-eco',
        title: 'The React Ecosystem',
        items: [
          { id: 're-17', title: 'React Router', type: 'lesson', hours: 2.5 },
          { id: 're-18', title: 'Fetching Data In React', type: 'lesson', hours: 2.5 },
          { id: 're-19', title: 'Styling React Applications', type: 'lesson', hours: 2 },
          { id: 're-p3', title: 'Project: Shopping Cart', type: 'project', hours: 24 }
        ]
      },
      {
        id: 'rer-more',
        title: 'More React Concepts',
        items: [
          { id: 're-20', title: 'Managing State With The Context API', type: 'lesson', hours: 2 },
          { id: 're-21', title: 'Reducing State', type: 'lesson', hours: 2 },
          { id: 're-22', title: 'Refs And Memoization', type: 'lesson', hours: 2.5 }
        ]
      },
      {
        id: 'rer-backend',
        title: 'React And The Backend',
        items: [
          { id: 'rer-24', title: 'Using Ruby On Rails For Your Backend', type: 'lesson', hours: 2 },
          { id: 'nd-p7', title: "Project: Where's Waldo (A Photo Tagging App)", type: 'project', hours: 26 },
          { id: 'nd-p8', title: 'Project: Messaging App', type: 'project', hours: 30 }
        ]
      },
      {
        id: 'rer-end',
        title: 'Conclusion',
        items: [
          { id: 're-23', title: 'Conclusion', type: 'lesson', hours: 0.5 }
        ]
      }
    ]
  },

  databases: {
    id: 'databases',
    title: 'Databases',
    url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/databases',
    sections: [
      {
        id: 'db-main',
        title: 'Databases & SQL',
        items: [
          { id: 'db-1', title: 'Databases', type: 'lesson', hours: 1.5 },
          { id: 'db-2', title: 'Databases and SQL', type: 'lesson', hours: 3 },
          { id: 'db-p1', title: 'Project: SQL Zoo', type: 'project', hours: 10 }
        ]
      }
    ]
  },

  nodejs: {
    id: 'nodejs',
    title: 'NodeJS',
    url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs',
    sections: [
      {
        id: 'node-intro',
        title: 'Introduction to NodeJS',
        items: [
          { id: 'nd-1', title: 'Introduction to the Back End', type: 'lesson', hours: 1.5 },
          { id: 'nd-2', title: 'Introduction: What is NodeJS?', type: 'lesson', hours: 1.5 },
          { id: 'nd-3', title: 'Getting Started', type: 'lesson', hours: 2.5 },
          { id: 'nd-4', title: 'Debugging Node', type: 'lesson', hours: 1 },
          { id: 'nd-5', title: 'Environment Variables', type: 'lesson', hours: 1 },
          { id: 'nd-p1', title: 'Project: Basic Informational Site', type: 'project', hours: 6 }
        ]
      },
      {
        id: 'node-express',
        title: 'Express',
        items: [
          { id: 'nd-6', title: 'Introduction to Frameworks', type: 'lesson', hours: 1 },
          { id: 'nd-7', title: 'Introduction to Express', type: 'lesson', hours: 2 },
          { id: 'nd-8', title: 'Routes', type: 'lesson', hours: 2 },
          { id: 'nd-9', title: 'Controllers', type: 'lesson', hours: 2 },
          { id: 'nd-10', title: 'Views', type: 'lesson', hours: 2 },
          { id: 'nd-p2', title: 'Project: Mini Message Board', type: 'project', hours: 10 },
          { id: 'nd-11', title: 'Deployment', type: 'lesson', hours: 2 },
          { id: 'nd-12', title: 'Forms and Data Handling', type: 'lesson', hours: 2.5 },
          { id: 'nd-13', title: 'Installing PostgreSQL', type: 'lesson', hours: 1.5 },
          { id: 'nd-14', title: 'Using PostgreSQL', type: 'lesson', hours: 3 },
          { id: 'nd-p3', title: 'Project: Inventory Application', type: 'project', hours: 22 }
        ]
      },
      {
        id: 'node-auth',
        title: 'Authentication',
        items: [
          { id: 'nd-15', title: 'Authentication Basics', type: 'lesson', hours: 3 },
          { id: 'nd-p4', title: 'Project: Members Only', type: 'project', hours: 20 }
        ]
      },
      {
        id: 'node-orm',
        title: 'ORMs',
        items: [
          { id: 'nd-16', title: 'Prisma ORM', type: 'lesson', hours: 3 },
          { id: 'nd-p5', title: 'Project: File Uploader', type: 'project', hours: 22 }
        ]
      },
      {
        id: 'node-api',
        title: 'APIs',
        items: [
          { id: 'nd-17', title: 'API Basics', type: 'lesson', hours: 2 },
          { id: 'nd-18', title: 'API Security', type: 'lesson', hours: 2.5 },
          { id: 'nd-p6', title: 'Project: Blog API', type: 'project', hours: 26 }
        ]
      },
      {
        id: 'node-test',
        title: 'Testing Express',
        items: [
          { id: 'nd-19', title: 'Testing Routes and Controllers', type: 'lesson', hours: 2.5 },
          { id: 'nd-20', title: 'Testing Database Operations', type: 'lesson', hours: 2.5 }
        ]
      },
      {
        id: 'node-fullstack',
        title: 'Full Stack Projects',
        items: [
          { id: 'nd-p7', title: "Project: Where's Waldo (A Photo Tagging App)", type: 'project', hours: 26 },
          { id: 'nd-p8', title: 'Project: Messaging App', type: 'project', hours: 30 }
        ]
      },
      {
        id: 'node-final',
        title: 'Final Project',
        items: [
          { id: 'nd-p9', title: 'Project: Odin-Book', type: 'project', hours: 45 },
          { id: 'nd-21', title: 'Conclusion', type: 'lesson', hours: 0.5 }
        ]
      }
    ]
  },

  ruby: {
    id: 'ruby',
    title: 'Ruby',
    url: 'https://www.theodinproject.com/paths/full-stack-ruby-on-rails/courses/ruby',
    sections: [
      {
        id: 'rb-intro',
        title: 'Introduction',
        items: [
          { id: 'rb-1', title: 'How This Course Will Work', type: 'lesson', hours: 0.5 },
          { id: 'rb-2', title: 'Installing Ruby', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'rb-basic',
        title: 'Basic Ruby',
        items: [
          { id: 'rb-3', title: 'Basic Data Types', type: 'lesson', hours: 1.5 },
          { id: 'rb-4', title: 'Variables', type: 'lesson', hours: 1 },
          { id: 'rb-5', title: 'Input and Output', type: 'lesson', hours: 1 },
          { id: 'rb-6', title: 'Conditional Logic', type: 'lesson', hours: 1.5 },
          { id: 'rb-7', title: 'Loops', type: 'lesson', hours: 1.5 },
          { id: 'rb-8', title: 'Arrays', type: 'lesson', hours: 1.5 },
          { id: 'rb-9', title: 'Hashes', type: 'lesson', hours: 1.5 },
          { id: 'rb-10', title: 'Methods', type: 'lesson', hours: 1.5 },
          { id: 'rb-11', title: 'Debugging', type: 'lesson', hours: 1.5 },
          { id: 'rb-12', title: 'Basic Enumerable Methods', type: 'lesson', hours: 2 },
          { id: 'rb-13', title: 'Predicate Enumerable Methods', type: 'lesson', hours: 1.5 },
          { id: 'rb-14', title: 'Nested Collections', type: 'lesson', hours: 2 }
        ]
      },
      {
        id: 'rb-basic-proj',
        title: 'Basic Ruby Projects',
        items: [
          { id: 'rb-p1', title: 'Project: Caesar Cipher', type: 'project', hours: 4 },
          { id: 'rb-p2', title: 'Project: Sub Strings', type: 'project', hours: 4 },
          { id: 'rb-p3', title: 'Project: Stock Picker', type: 'project', hours: 5 },
          { id: 'rb-p4', title: 'Project: Bubble Sort', type: 'project', hours: 5 }
        ]
      },
      {
        id: 'rb-oop',
        title: 'Object Oriented Programming Basics',
        items: [
          { id: 'rb-15', title: 'Object Oriented Programming', type: 'lesson', hours: 3 },
          { id: 'rb-16', title: 'Project Management', type: 'lesson', hours: 1.5 },
          { id: 'rb-17', title: 'Linting and RuboCop', type: 'lesson', hours: 1 },
          { id: 'rb-p5', title: 'Project: Tic Tac Toe', type: 'project', hours: 12 },
          { id: 'rb-p6', title: 'Project: Mastermind', type: 'project', hours: 14 }
        ]
      },
      {
        id: 'rb-files',
        title: 'Files and Serialization',
        items: [
          { id: 'rb-18', title: 'Files and Serialization', type: 'lesson', hours: 2 },
          { id: 'rb-p7', title: 'Project: Hangman', type: 'project', hours: 12 }
        ]
      },
      {
        id: 'rb-adv',
        title: 'Advanced Ruby',
        items: [
          { id: 'rb-19', title: 'Pattern Matching', type: 'lesson', hours: 1.5 },
          { id: 'rb-20', title: 'Blocks', type: 'lesson', hours: 2 },
          { id: 'rb-p8', title: 'Project: Custom Enumerables', type: 'project', hours: 10 }
        ]
      },
      {
        id: 'rb-rspec',
        title: 'Testing Ruby with RSpec',
        items: [
          { id: 'rb-21', title: 'Test Driven Development', type: 'lesson', hours: 1.5 },
          { id: 'rb-22', title: 'Introduction to RSpec', type: 'lesson', hours: 2.5 },
          { id: 'rb-p9', title: 'Project: Connect Four', type: 'project', hours: 16 }
        ]
      },
      {
        id: 'rb-cs',
        title: 'A Bit of Computer Science',
        items: [
          { id: 'cs-1', title: 'A Very Brief Intro to CS', type: 'lesson', hours: 1 },
          { id: 'cs-2', title: 'Recursive Methods', type: 'lesson', hours: 3 },
          { id: 'cs-p1', title: 'Project: Recursion', type: 'project', hours: 8 },
          { id: 'cs-3', title: 'Time Complexity', type: 'lesson', hours: 2 },
          { id: 'cs-4', title: 'Space Complexity', type: 'lesson', hours: 1.5 },
          { id: 'cs-5', title: 'Common Data Structures and Algorithms', type: 'lesson', hours: 2.5 },
          { id: 'cs-p2', title: 'Project: Linked Lists', type: 'project', hours: 10 },
          { id: 'cs-6', title: 'HashMap Data Structure', type: 'lesson', hours: 2 },
          { id: 'cs-p3', title: 'Project: HashMap', type: 'project', hours: 10 },
          { id: 'cs-7', title: 'Binary Search Trees', type: 'lesson', hours: 2 },
          { id: 'cs-p4', title: 'Project: Binary Search Trees', type: 'project', hours: 12 },
          { id: 'cs-p5', title: 'Project: Knights Travails', type: 'project', hours: 14 }
        ]
      },
      {
        id: 'rb-git',
        title: 'Intermediate Git',
        items: [
          { id: 'ig-1', title: 'A Deeper Look at Git', type: 'lesson', hours: 2 },
          { id: 'ig-2', title: 'Working with Remotes', type: 'lesson', hours: 1.5 },
          { id: 'ig-3', title: 'Using Git in the Real World', type: 'lesson', hours: 2 }
        ]
      },
      {
        id: 'rb-end',
        title: 'Conclusion',
        items: [
          { id: 'rb-p10', title: 'Project: Chess', type: 'project', hours: 30 },
          { id: 'rb-23', title: 'Conclusion', type: 'lesson', hours: 0.5 }
        ]
      }
    ]
  },

  'ruby-on-rails': {
    id: 'ruby-on-rails',
    title: 'Ruby on Rails',
    url: 'https://www.theodinproject.com/paths/full-stack-ruby-on-rails/courses/ruby-on-rails',
    sections: [
      {
        id: 'ror-intro',
        title: 'Introduction',
        items: [
          { id: 'ror-1', title: 'How This Course Will Work', type: 'lesson', hours: 0.5 },
          { id: 'ror-2', title: 'Introduction to the Back End', type: 'lesson', hours: 1.5 },
          { id: 'ror-3', title: 'Introduction to Frameworks', type: 'lesson', hours: 1 },
          { id: 'ror-p1', title: 'Project: Installing Rails', type: 'project', hours: 3 },
          { id: 'ror-4', title: 'Installing PostgreSQL', type: 'lesson', hours: 1.5 },
          { id: 'ror-5', title: 'A Railsy Web Refresher', type: 'lesson', hours: 2 }
        ]
      },
      {
        id: 'ror-basics',
        title: 'Rails Basics',
        items: [
          { id: 'ror-6', title: 'Routing', type: 'lesson', hours: 2 },
          { id: 'ror-7', title: 'Controllers', type: 'lesson', hours: 2 },
          { id: 'ror-8', title: 'Views', type: 'lesson', hours: 2 },
          { id: 'ror-p2', title: 'Project: Store App', type: 'project', hours: 10 },
          { id: 'ror-9', title: 'Deployment', type: 'lesson', hours: 2 }
        ]
      },
      {
        id: 'ror-ar',
        title: 'Active Record Basics',
        items: [
          { id: 'ror-10', title: 'Active Record Basics', type: 'lesson', hours: 2.5 },
          { id: 'ror-11', title: 'Migrations', type: 'lesson', hours: 1.5 },
          { id: 'ror-12', title: 'Basic Validations', type: 'lesson', hours: 1.5 },
          { id: 'ror-13', title: 'Basic Associations', type: 'lesson', hours: 2 },
          { id: 'ror-p3', title: 'Project: Micro-Reddit', type: 'project', hours: 10 }
        ]
      },
      {
        id: 'ror-assets',
        title: 'Assets and Navigation',
        items: [
          { id: 'ror-14', title: 'The Asset Pipeline', type: 'lesson', hours: 1.5 },
          { id: 'ror-15', title: 'Importmaps', type: 'lesson', hours: 1 },
          { id: 'ror-16', title: 'Turbo Drive', type: 'lesson', hours: 1.5 }
        ]
      },
      {
        id: 'ror-forms',
        title: 'Forms and Authentication',
        items: [
          { id: 'ror-17', title: 'Form Basics', type: 'lesson', hours: 2.5 },
          { id: 'ror-p4', title: 'Project: Forms', type: 'project', hours: 10 },
          { id: 'ror-18', title: 'Sessions, Cookies and Authentication', type: 'lesson', hours: 2.5 },
          { id: 'ror-p5', title: 'Project: Members Only!', type: 'project', hours: 16 }
        ]
      },
      {
        id: 'ror-adv',
        title: 'Advanced Forms and Active Record',
        items: [
          { id: 'ror-19', title: 'Active Record Queries', type: 'lesson', hours: 2 },
          { id: 'ror-20', title: 'Active Record Associations', type: 'lesson', hours: 2.5 },
          { id: 'ror-p6', title: 'Project: Private Events', type: 'project', hours: 20 },
          { id: 'ror-21', title: 'Active Record Callbacks', type: 'lesson', hours: 1.5 },
          { id: 'ror-22', title: 'Advanced Forms', type: 'lesson', hours: 2.5 },
          { id: 'ror-p7', title: 'Project: Flight Booker', type: 'project', hours: 20 }
        ]
      },
      {
        id: 'ror-apis',
        title: 'APIs',
        items: [
          { id: 'ror-23', title: 'APIs and Building Your Own', type: 'lesson', hours: 2 },
          { id: 'ror-24', title: 'Working with External APIs', type: 'lesson', hours: 2 },
          { id: 'ror-p8', title: 'Project: Kittens API', type: 'project', hours: 8 },
          { id: 'ror-p9', title: 'Project: Pexels API', type: 'project', hours: 10 }
        ]
      },
      {
        id: 'ror-sprinkles',
        title: 'Rails Sprinkles',
        items: [
          { id: 'ror-25', title: 'CSS Bundling', type: 'lesson', hours: 1.5 },
          { id: 'ror-26', title: 'JS Bundling', type: 'lesson', hours: 1.5 },
          { id: 'ror-27', title: 'Turbo', type: 'lesson', hours: 2 },
          { id: 'ror-28', title: 'Stimulus', type: 'lesson', hours: 2 }
        ]
      },
      {
        id: 'ror-mail',
        title: 'Mailers and Advanced Topics',
        items: [
          { id: 'ror-29', title: 'Mailers', type: 'lesson', hours: 2 },
          { id: 'ror-p10', title: 'Project: Sending Confirmation Emails', type: 'project', hours: 8 },
          { id: 'ror-30', title: 'Advanced Topics', type: 'lesson', hours: 2 },
          { id: 'ror-31', title: 'Websockets and Action Cable', type: 'lesson', hours: 2.5 },
          { id: 'ror-p11', title: 'Project: Odin Book', type: 'project', hours: 45 },
          { id: 'ror-32', title: 'Conclusion', type: 'lesson', hours: 0.5 }
        ]
      }
    ]
  },

  'getting-hired': {
    id: 'getting-hired',
    title: 'Getting Hired',
    url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/getting-hired',
    sections: [
      {
        id: 'gh-prep',
        title: 'Preparing for Your Job Search',
        items: [
          { id: 'gh-1', title: 'How This Course Will Work', type: 'lesson', hours: 0.5 },
          { id: 'gh-2', title: 'Professional Networking', type: 'lesson', hours: 1.5 },
          { id: 'gh-3', title: 'Strategy', type: 'lesson', hours: 1 },
          { id: 'gh-4', title: 'It Starts with YOU', type: 'lesson', hours: 1 },
          { id: 'gh-5', title: 'What Companies Want', type: 'lesson', hours: 1 },
          { id: 'gh-6', title: 'What You Can Do to Prepare', type: 'lesson', hours: 1.5 },
          { id: 'gh-p1', title: 'Project: Building Your Personal Website', type: 'project', hours: 16 }
        ]
      },
      {
        id: 'gh-apply',
        title: 'Applying to and Interviewing for Jobs',
        items: [
          { id: 'gh-7', title: 'Collecting Job Leads', type: 'lesson', hours: 1.5 },
          { id: 'gh-8', title: 'Qualifying Job Leads', type: 'lesson', hours: 1 },
          { id: 'gh-p2', title: 'Project: Building Your Resume', type: 'project', hours: 8 },
          { id: 'gh-9', title: 'Applying for Web Development Jobs', type: 'lesson', hours: 1.5 },
          { id: 'gh-10', title: 'Preparing to Interview and Interviewing', type: 'lesson', hours: 3 },
          { id: 'gh-11', title: 'Handling a Job Offer', type: 'lesson', hours: 1 },
          { id: 'gh-12', title: 'Conclusion', type: 'lesson', hours: 0.5 }
        ]
      }
    ]
  }
};
