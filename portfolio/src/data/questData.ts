import type { PlayerProfile, Project, World } from '../types/portfolio';

export const PLAYER_PROFILE: PlayerProfile = {
  name: 'Suvam',
  handle: 'Suvamatha',
  roleTitle: 'Python & Data Science Explorer',
  githubUrl: 'https://github.com/Suvamatha',
  repoUrl: 'https://github.com/Suvamatha/data_science',
  gameTitle: 'DATA SCIENCE QUEST',
  gameSubtitle: 'My Journey from Python to Data Science',
  intro:
    'Welcome to my interactive learning quest. Each world represents a milestone in my programming journey—from building clean object-oriented Python systems to implementing machine learning algorithms from scratch with NumPy.',
};

export const WORLDS: World[] = [
  {
    id: 'world-01-python',
    code: 'WORLD 01',
    title: 'PYTHON',
    theme: 'Python Programming & OOP Architecture',
    description:
      'My journey learning Python fundamentals, Object-Oriented Programming, layered architecture, JSON persistence, and building full-stack Flask applications.',
    accent: 'cyan',
    environmentTag: 'CORE_SECTOR // OOP_ENGINE',
    subcategories: [],
  },
  {
    id: 'world-02-data-science',
    code: 'WORLD 02',
    title: 'DATA SCIENCE',
    theme: 'Numerical Computing & Machine Learning',
    description:
      'My journey learning NumPy and building data science projects from scratch using vectorized numerical computing, distance metrics, and model evaluation.',
    accent: 'purple',
    environmentTag: 'NEURAL_SECTOR // MATRIX_LAB',
    subcategories: [
      {
        id: 'numpy',
        name: 'NumPy',
        description: 'Vectorized array operations, matrix math, and from-scratch ML algorithms.',
        badge: 'SUB-ZONE 01',
      },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'student-management-system',
    code: 'PRJ-01',
    worldId: 'world-01-python',
    name: 'Student Management System',
    tagline: 'Dual-Interface OOP & Flask REST Application',
    shortDescription:
      'A student management app built with Python and OOP, running both as an interactive terminal menu and a web page backed by a Flask REST API with JSON persistence.',
    overview:
      'Built with a clean three-layer architecture separating domain models (abstract User, Student, Teacher), business logic (StudentService), and presentation interfaces (CLI menu and Flask web API). Both interfaces share the exact same models and service layer while persisting student records to students.json.',
    whyBuilt:
      'I built this project to practice applying Object-Oriented Programming principles—such as abstract base classes, inheritance, and property validation—to a real application with both a terminal interface and a web API.',
    whatLearned: [
      'Designing abstract base classes (ABC) and @property getters/setters for email validation in Python',
      'Separating data models (models.py) from collection management (service.py) and UI/API layers',
      'Building RESTful endpoints in Flask (GET, POST, PUT, DELETE) with JSON input validation and proper HTTP status codes',
      'Persisting application state to JSON files and writing unit tests with unittest',
    ],
    technologies: ['Python', 'OOP', 'Flask', 'JSON', 'HTML/CSS', 'JavaScript', 'unittest'],
    mainFeatures: [
      'Terminal app (main.py): register, display, search, update email, and delete students',
      'Course enrollment & grading: enroll students in multiple courses and compute average and letter grades',
      'Duplicate ID prevention and safe handling of invalid numeric inputs',
      'Flask REST API (api.py) & web interface: view, add, update, and delete students with JSON persistence in students.json',
    ],
    difficulty: 'Intermediate',
    status: 'Completed',
    githubUrl:
      'https://github.com/Suvamatha/data_science/tree/main/01_python/student_management_system',
    visualType: 'student-system',
    visualCaption: 'Interactive architecture & API preview (illustration based on project structure)',
    screenshots: [
      {
        src: '/screenshots/student-management-web.png',
        title: 'Class Register — Live Flask Web Interface',
        caption:
          'Captured from the running Flask app (01_python/student_management_system/api.py) showing the Class register form, student table, and Edit/Delete actions.',
      },
    ],
    templates: [
      {
        name: 'templates/index.html',
        sourcePath: '01_python/student_management_system/templates/index.html',
        publicUrl: '/templates/student-management-index.html',
      },
    ],
    flaskBackend: {
      defaultUrl: 'http://127.0.0.1:5001',
      startCommand:
        'cd 01_python/student_management_system && python3 -c "import api; api.app.run(host=\'127.0.0.1\', port=5001)"',
    },
  },
  {
    id: 'handwritten-digit-recognition',
    code: 'PRJ-02',
    worldId: 'world-02-data-science',
    subcategoryId: 'numpy',
    name: 'Handwritten Digit Recognition',
    tagline: 'From-Scratch NumPy KNN Classifier & Web Canvas',
    shortDescription:
      'A handwritten digit recognizer implementing K-Nearest Neighbors (KNN) from scratch using NumPy, paired with an interactive Flask drawing canvas and evaluation dashboard.',
    overview:
      'Instead of calling a black-box classifier, the K-Nearest Neighbors algorithm is implemented directly in NumPy using vectorized Euclidean distance and majority voting on the 8x8 digits dataset (1,797 samples). A Flask backend preprocesses 280x280 canvas drawings into centered 8x8 ink blocks, predicts the digit, and lets users teach new samples saved to own.npz.',
    whyBuilt:
      'I wanted to understand how a machine learning classifier actually works under the hood using pure NumPy array operations—from distance calculation and neighbor sorting to image preprocessing and confusion matrix evaluation.',
    whatLearned: [
      'Implementing K-Nearest Neighbors (k=1, 3, 5) from scratch with NumPy broadcasting, argsort, and bincount',
      'Preprocessing raw 280x280 HTML canvas pixels by cropping, centering, resizing, and pooling into 8x8 feature vectors',
      'Evaluating model accuracy and building a 10x10 confusion matrix to inspect misclassified digits',
      'Adding a live "Teach" loop that appends user-drawn digits and persists the updated dataset to own.npz',
    ],
    technologies: ['Python', 'NumPy', 'KNN', 'Flask', 'HTML/CSS', 'scikit-learn', 'Matplotlib'],
    mainFeatures: [
      'From-scratch NumPy KNN classifier (model.py) returning predictions and nearest-neighbor votes',
      'Interactive 280x280 drawing canvas (app.py + index.html) with real-time digit prediction',
      'Live Teach mode that saves user-labeled drawings into own.npz to expand the training set',
      'Evaluation dashboard (dashboard.html & evaluate.py) displaying 98.32% test accuracy and a 10x10 confusion matrix',
    ],
    difficulty: 'Intermediate',
    status: 'Completed',
    githubUrl:
      'https://github.com/Suvamatha/data_science/tree/main/02_data_science/numpy/digit_recognition',
    visualType: 'digit-recognition',
    visualCaption: '8x8 NumPy KNN pipeline & confusion matrix preview (illustration based on model.py & app.py)',
    screenshots: [
      {
        src: '/screenshots/digit-recognition-canvas.png',
        title: 'Digit Recognizer — Drawing Canvas & Teach Mode',
        caption:
          'Captured from the running Flask app (02_data_science/numpy/digit_recognition/app.py) showing the 280x280 drawing canvas, Read my digit button, and 0–9 Teach buttons.',
      },
      {
        src: '/screenshots/digit-recognition-dashboard.png',
        title: 'Model Dashboard — 98.32% Accuracy & Confusion Matrix',
        caption:
          'Captured from /dashboard showing 1,505 training pictures (5 taught by user), 297 test pictures, K=3, 98.32% accuracy (292/297), and the 10x10 confusion matrix.',
      },
    ],
    templates: [
      {
        name: 'templates/index.html',
        sourcePath: '02_data_science/numpy/digit_recognition/templates/index.html',
        publicUrl: '/templates/digit-recognition-index.html',
      },
      {
        name: 'templates/dashboard.html',
        sourcePath: '02_data_science/numpy/digit_recognition/templates/dashboard.html',
        publicUrl: '/templates/digit-recognition-dashboard.html',
      },
    ],
    flaskBackend: {
      defaultUrl: 'http://127.0.0.1:5002',
      secondaryUrl: 'http://127.0.0.1:5002/dashboard',
      startCommand:
        'cd 02_data_science/numpy/digit_recognition && python3 -c "import app; app.app.run(host=\'127.0.0.1\', port=5002)"',
    },
  },
];
