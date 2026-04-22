// Lesson Data
const lessons = {
    html: [
        {
            id: 'html-1',
            title: 'What is HTML?',
            explanation: 'HTML (HyperText Markup Language) builds the structure of a website. It uses "tags" to tell the browser what content is a heading, a paragraph, or a button.',
            code: '<h1>Welcome to Coding!</h1>\n<p>This is a paragraph.</p>',
            instructions: [
                'Copy the code above',
                'Save it as index.html',
                'Open it in your browser'
            ]
        },
        {
            id: 'html-2',
            title: 'Adding Buttons',
            explanation: 'Buttons allow users to interact with your site. You use the <button> tag to create one. You can put text inside the tag.',
            code: '<button>Click Me!</button>',
            instructions: [
                'Add this code inside your body tag',
                'Save the file',
                'Refresh your browser page'
            ]
        },
        {
            id: 'html-3',
            title: 'Lists and Items',
            explanation: 'Lists are used to group related items. <ul> is for a bulleted list, and <li> is for each item in that list.',
            code: '<ul>\n  <li>Apples</li>\n  <li>Bananas</li>\n</ul>',
            instructions: [
                'Add this list to your page',
                'Save and refresh',
                'See the bullet points!'
            ]
        },
        {
            id: 'html-4',
            title: 'Links and Images',
            explanation: 'Links connect pages together using the <a> tag. Images are added using the <img> tag with a source (src) attribute.',
            code: '<a href="https://google.com">Visit Google</a>\n<img src="https://picsum.photos/200" alt="Random Image">',
            instructions: [
                'Add a link to your favorite site',
                'Add an image using the code above',
                'Refresh to see them!'
            ]
        },
        {
            id: 'html-5',
            title: 'Forms and Inputs',
            explanation: 'Forms are how you get information from users. Use <input> for text boxes and <label> to describe them.',
            code: '<form>\n  <label>Your Name:</label>\n  <input type="text" placeholder="Enter name...">\n  <button type="submit">Submit</button>\n</form>',
            instructions: [
                'Build a small contact form',
                'Try typing in the text box',
                'Click submit and see it refresh!'
            ]
        }
    ],
    css: [
        {
            id: 'css-1',
            title: 'What is CSS?',
            explanation: 'CSS (Cascading Style Sheets) is the "paint" of your website. While HTML builds the skeleton, CSS adds colors, beautiful fonts, and professional layouts.',
            code: 'body {\n  font-family: sans-serif;\n  color: #333;\n}',
            instructions: [
                'Create a new file named style.css',
                'Paste the code into it',
                'Link it in your HTML using <link rel="stylesheet" href="style.css">'
            ]
        },
        {
            id: 'css-2',
            title: 'Selectors & Colors',
            explanation: 'Selectors tell CSS *which* element to style (like h1). Properties (like color) tell it *what* to change.',
            code: 'h1 {\n  color: #6366f1;\n  text-align: center;\n}',
            instructions: [
                'Add this to your style.css',
                'Save the file',
                'Refresh your browser'
            ]
        },
        {
            id: 'css-3',
            title: 'Changing Backgrounds',
            explanation: 'The background-color property can change the mood of your entire page instantly.',
            code: 'body {\n  background-color: #f0f9ff;\n}',
            instructions: [
                'Try this background color',
                'Save and refresh',
                'Notice how the whole page changes!'
            ]
        },
        {
            id: 'css-4',
            title: 'Flexbox Layouts',
            explanation: 'Flexbox is the easiest way to align items in a row or column. Use "display: flex" on a container.',
            code: '.container {\n  display: flex;\n  justify-content: space-between;\n  gap: 20px;\n}',
            instructions: [
                'Create a div with class "container"',
                'Put three boxes inside it',
                'Apply flexbox to see them align!'
            ]
        },
        {
            id: 'css-5',
            title: 'Rounded Corners & Shadows',
            explanation: 'Border-radius makes things round, and box-shadow adds depth. These make your site look modern.',
            code: '.card {\n  border-radius: 15px;\n  box-shadow: 0 4px 10px rgba(0,0,0,0.1);\n  padding: 20px;\n}',
            instructions: [
                'Apply this to a card element',
                'Try changing the shadow color',
                'See how it pops off the page!'
            ]
        }
    ],
    js: [
        {
            id: 'js-1',
            title: 'What is JavaScript?',
            explanation: 'JavaScript (JS) is a programming language that adds "brain" to your site. It handles user clicks, mathematical calculations, and dynamic changes.',
            code: 'alert("Welcome to JS!");\nconfirm("Are you ready to learn?");',
            instructions: [
                'Create a file named script.js',
                'Paste the code into it',
                'Link it in your HTML with <script src="script.js"></script>'
            ]
        },
        {
            id: 'js-2',
            title: 'Variables & Logic',
            explanation: 'Variables are like boxes that store information. "let" is used to create a variable that can change later.',
            code: 'let name = "Coder";\nalert("Hello " + name);',
            instructions: [
                'Replace the old JS with this',
                'Save and refresh',
                'See your message personalized!'
            ]
        },
        {
            id: 'js-3',
            title: 'Showing Messages',
            explanation: 'Use console.log to print "secret" messages for developers. It\'s the best tool for debugging your code.',
            code: 'console.log("JavaScript is working!");',
            instructions: [
                'Add this to your script.js',
                'Right-click -> Inspect -> Console',
                'Find your hidden message there!'
            ]
        },
        {
            id: 'js-4',
            title: 'Functions',
            explanation: 'Functions are reusable blocks of code. You define them once and call them whenever you need them.',
            code: 'function sayHello() {\n  console.log("Hello from a function!");\n}\n\nsayHello();',
            instructions: [
                'Write your first function',
                'Call it in your script',
                'Check the console for the output!'
            ]
        },
        {
            id: 'js-5',
            title: 'Click Events',
            explanation: 'Events allow JS to respond to user actions, like clicking a button.',
            code: 'const btn = document.querySelector("button");\nbtn.onclick = () => {\n  alert("Button clicked!");\n};',
            instructions: [
                'Select a button from your HTML',
                'Add a click event to it',
                'Click the button to see the magic!'
            ]
        }
    ],
    python: [
        {
            id: 'py-1',
            title: 'Intro to Python',
            explanation: 'Python is a very friendly language. It doesn\'t use many symbols and reads almost like English.',
            code: 'print("Hello Python!")',
            instructions: [
                'Install Python on your computer',
                'Create a file named hello.py',
                'Run it in your terminal with "python hello.py"'
            ]
        },
        {
            id: 'py-2',
            title: 'Doing Math',
            explanation: 'Python is amazing at math. You can use it as a super-powered calculator.',
            code: 'result = 5 + 10\nprint(result)',
            instructions: [
                'Add this to your hello.py',
                'Run the file again',
                'See the answer in your terminal!'
            ]
        },
        {
            id: 'py-3',
            title: 'Conditional Logic',
            explanation: 'Use "if" statements to make decisions in your code based on certain conditions.',
            code: 'age = 18\nif age >= 18:\n    print("You can vote!")\nelse:\n    print("Too young!")',
            instructions: [
                'Change the age variable',
                'Run the script',
                'See how the output changes!'
            ]
        },
        {
            id: 'py-4',
            title: 'Lists and Loops',
            explanation: 'Lists store multiple items, and "for" loops let you go through them one by one.',
            code: 'fruits = ["Apple", "Banana", "Cherry"]\nfor f in fruits:\n    print("I love " + f)',
            instructions: [
                'Create your own list',
                'Loop through it and print a message',
                'Run your script to see the list!'
            ]
        }
    ],
    godot: [
        {
            id: 'gd-1',
            title: 'Welcome to Godot 4',
            explanation: 'Godot is a game engine. You use "Nodes" to build your game world and "GDScript" to make it move.',
            code: 'extends Sprite2D\n\nfunc _ready():\n    print("Game Started!")',
            instructions: [
                'Download Godot 4 Engine',
                'Create a new Project',
                'Attach a script to a Sprite and paste this code'
            ]
        },
        {
            id: 'gd-2',
            title: 'Moving a Player',
            explanation: 'To move things, you change their "position" every time the game updates (the process).',
            code: 'func _process(delta):\n    position.x += 100 * delta',
            instructions: [
                'Add this inside your script',
                'Press Play (F5)',
                'Watch your character move right!'
            ]
        },
        {
            id: 'gd-3',
            title: 'Collision Detection',
            explanation: 'Signals tell you when something happens, like when two objects touch.',
            code: 'func _on_body_entered(body):\n    print("Ouch! I hit something.")\n    queue_free() # Destroy this object',
            instructions: [
                'Add an Area2D node',
                'Connect the "body_entered" signal',
                'Watch the console when things touch!'
            ]
        },
        {
            id: 'gd-4',
            title: 'UI and Labels',
            explanation: 'Labels are used to show text to the player, like scores or health.',
            code: 'func update_score(new_score):\n    $Label.text = "Score: " + str(new_score)',
            instructions: [
                'Add a Label node to your scene',
                'Reference it using $Label',
                'Update its text from your script!'
            ]
        },
        {
            id: 'gd-5',
            title: 'Master Class',
            explanation: 'Ready for a full game? Check out this amazing Godot 4 beginner tutorial by Clear Code on YouTube.',
            code: '# Follow the video for a full project!',
            instructions: [
                'Click the button below to open the tutorial',
                'Follow along step by step',
                'Build your first RPG game!'
            ],
            tutorialUrl: 'https://www.youtube.com/watch?v=nAh_Kx5Zh5Q'
        }
    ],
    sql: [
        {
            id: 'sql-1',
            title: 'What is SQL?',
            explanation: 'SQL (Structured Query Language) is the language used to talk to databases. It allows you to create, read, update, and delete data.',
            code: 'SELECT * FROM users;',
            instructions: [
                'Install a database like SQLite',
                'Create a table named users',
                'Run the code to see all users'
            ]
        },
        {
            id: 'sql-2',
            title: 'Creating Tables',
            explanation: 'Tables are where data is stored. You define the columns and the type of data they hold.',
            code: 'CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT,\n  grade INTEGER\n);',
            instructions: [
                'Paste this into your SQL editor',
                'Run the command',
                'Now you have a place to store students!'
            ]
        },
        {
            id: 'sql-3',
            title: 'Inserting Data',
            explanation: 'Use the INSERT command to add new records to your tables.',
            code: 'INSERT INTO students (name, grade) \nVALUES ("Alex", 95);',
            instructions: [
                'Add Alex to your students table',
                'Check the table to see him there',
                'Try adding your own name!'
            ]
        }
    ]
};

// State Management
let currentCategory = 'home';
let currentLessonIndex = 0;

// DOM Elements
const mainContent = document.getElementById('main-content');
const homeSection = document.getElementById('home-section');
const lessonSection = document.getElementById('lesson-section');
const lessonList = document.getElementById('lesson-list');
const activeLessonContent = document.getElementById('active-lesson');
const lessonTitle = document.getElementById('lesson-title');
const navBtns = document.querySelectorAll('.nav-btn');
const chatWindow = document.querySelector('.chat-window');
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');

// Navigation Logic
function switchCategory(category) {
    currentCategory = category;
    
    // Update Nav UI
    navBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });

    if (category === 'home') {
        homeSection.classList.add('active');
        lessonSection.classList.remove('active');
    } else {
        homeSection.classList.remove('active');
        lessonSection.classList.add('active');
        renderLessonSidebar(category);
        renderLesson(category, 0);
        lessonTitle.innerText = category.toUpperCase() + ' Lessons';
    }
}

// Lesson Rendering
function renderLessonSidebar(category) {
    const categoryLessons = lessons[category];
    lessonList.innerHTML = categoryLessons.map((lesson, index) => `
        <div class="lesson-item ${index === 0 ? 'active' : ''}" 
             onclick="renderLesson('${category}', ${index})" 
             data-index="${index}">
            ${index + 1}. ${lesson.title}
        </div>
    `).join('');
}

function renderLesson(category, index) {
    const lesson = lessons[category][index];
    currentLessonIndex = index;

    // Update Sidebar Active State
    const items = lessonList.querySelectorAll('.lesson-item');
    items.forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });

    // Update Content
    activeLessonContent.innerHTML = `
        <h3>${lesson.title}</h3>
        <p class="lesson-explanation">${lesson.explanation}</p>
        
        <div class="code-example">
            <span class="copy-hint">Copy this code</span>
            <pre><code>${escapeHtml(lesson.code)}</code></pre>
        </div>

        <div class="instructions">
            <h4><i class="fas fa-list-check"></i> What to do:</h4>
            <ul>
                ${lesson.instructions.map((step, i) => `
                    <li>
                        <span class="step-num">${i + 1}</span>
                        ${step}
                    </li>
                `).join('')}
            </ul>
        </div>

        ${lesson.tutorialUrl ? `
            <div class="tutorial-link">
                <a href="${lesson.tutorialUrl}" target="_blank" class="btn btn-primary tutorial-btn">
                    <i class="fab fa-youtube"></i> Watch Video Tutorial
                </a>
            </div>
        ` : ''}
    `;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
}

// AI Assistant Logic (Simulated)
function toggleChat() {
    chatWindow.classList.toggle('open');
    if (chatWindow.classList.contains('open')) {
        document.querySelector('.notification').style.display = 'none';
        userInput.focus();
    }
}

function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    // Add User Message
    addMessage(text, 'user');
    userInput.value = '';

    // Simulate AI thinking
    setTimeout(() => {
        const response = getAIResponse(text);
        addMessage(response, 'ai');
    }, 600);
}

function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender);
    
    const p = document.createElement('p');
    p.textContent = text;
    
    msgDiv.appendChild(p);
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAIResponse(query) {
    query = query.toLowerCase();
    
    // Web Core & Advanced
    if (query.includes('html')) return "HTML (HyperText Markup Language) is the structure of the web. It uses tags to define content. Modern HTML5 also supports video, audio, and drawing on canvas!";
    if (query.includes('css') || query.includes('sass')) return "CSS styles your site. Advanced CSS includes Flexbox, Grid for layouts, and SASS/SCSS for better organization and variables in your styles.";
    if (query.includes('js') || query.includes('javascript') || query.includes('typescript')) return "JavaScript adds interactivity. TypeScript is a version of JS that adds 'types', helping developers catch errors before they happen in large apps.";

    // Backend & Cloud
    if (query.includes('backend') || query.includes('node')) return "Backend development handles data and servers. Node.js is popular for JS, while Go and Rust are modern choices for super-fast backend systems.";
    if (query.includes('cloud') || query.includes('aws') || query.includes('azure')) return "Cloud computing (like AWS, Azure, Google Cloud) lets you rent powerful servers over the internet to host your apps and scale them to millions of users.";
    if (query.includes('docker') || query.includes('kubernetes')) return "Docker packages your app into a 'container' so it runs the same everywhere. Kubernetes manages thousands of these containers automatically.";

    // Languages (Broad)
    if (query.includes('python')) return "Python is the king of AI and Data Science. It's also great for web backend (Django) and simple scripts. It's known for its clean 'zen' syntax.";
    if (query.includes('java') && !query.includes('script')) return "Java is a robust language for enterprise apps. It runs on billions of devices via the JVM (Java Virtual Machine).";
    if (query.includes('c#') || query.includes('csharp') || query.includes('.net')) return "C# (C-Sharp) is Microsoft's language for building Windows apps, web services with .NET, and games with the Unity engine.";
    if (query.includes('swift') || query.includes('kotlin') || query.includes('mobile')) return "Mobile apps are built with Swift (iOS) or Kotlin (Android). You can also use Flutter or React Native to build for both at once!";
    if (query.includes('sql') || query.includes('database') || query.includes('nosql')) return "Databases store data. SQL (like MySQL) is for structured data, while NoSQL (like MongoDB) is for flexible, document-based data.";

    // Security & Data
    if (query.includes('security') || query.includes('hack') || query.includes('cyber')) return "Cybersecurity is about protecting apps from attacks. Key concepts include encryption, SQL injection prevention, and using HTTPS to keep data safe.";
    if (query.includes('data science') || query.includes('machine learning') || query.includes('ai')) return "AI and Data Science involve training computers to find patterns. Machine Learning uses libraries like TensorFlow or PyTorch to 'teach' computers from data.";

    // Concepts & Workflow
    if (query.includes('variable')) return "A variable stores data. Example: let age = 25; Variables can be numbers, strings (text), booleans (true/false), or complex objects.";
    if (query.includes('loop') || query.includes('iteration')) return "Loops repeat code. 'For' loops are great when you know how many times to repeat, 'While' loops run until a condition changes.";
    if (query.includes('api') || query.includes('rest') || query.includes('json')) return "APIs let apps talk. Most modern APIs use JSON (JavaScript Object Notation) to send data back and forth in a simple text format.";
    if (query.includes('git') || query.includes('devops')) return "DevOps is the bridge between writing code (Dev) and running it (Ops). Git and CI/CD tools automate the testing and deployment of your apps.";

    // General
    if (query.includes('how to start') || query.includes('learn')) return "Start with the web basics (HTML/CSS/JS). Then, pick a specialty: Frontend (React), Backend (Python/Node), or Mobile (Flutter).";
    if (query.includes('job') || query.includes('career')) return "Tech is booming! Focus on 'Full Stack' development to understand both frontend and backend, which makes you highly employable.";
    if (query.includes('hello') || query.includes('hi')) return "Hi! I'm CodeBot. I've been updated with knowledge about Cloud, Security, Mobile, AI, and much more. What's your question?";

    // Fallback for everything else
    return "That's a deep coding topic! While I'm still learning the specifics of '" + query + "', I can tell you that in programming, everything is built from small, logical steps. Want to try a lesson on those steps instead?";
}

function handleChatInput(e) {
    if (e.key === 'Enter') sendMessage();
}

// Event Listeners
navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.dataset.category) {
            switchCategory(btn.dataset.category);
        }
    });
});

document.getElementById('home-btn').addEventListener('click', () => switchCategory('home'));

// Pricing & Payment Logic
function scrollToPricing() {
    const pricingSection = document.getElementById('pricing-section');
    pricingSection.scrollIntoView({ behavior: 'smooth' });
}

function openPaymentModal() {
    document.getElementById('payment-modal').style.display = 'flex';
}

function closePaymentModal() {
    document.getElementById('payment-modal').style.display = 'none';
}

function simulatePayment() {
    const btn = document.querySelector('.payment-form .btn');
    const originalText = btn.innerText;
    
    btn.innerText = 'Processing...';
    btn.disabled = true;

    setTimeout(() => {
        btn.innerText = 'Success! 🎉';
        btn.style.background = '#10b981';
        
        setTimeout(() => {
            alert('Payment successful! Welcome to CodeStart Pro.');
            closePaymentModal();
            btn.innerText = originalText;
            btn.style.background = '';
            btn.disabled = false;
        }, 1000);
    }, 2000);
}

// Initialize
switchCategory('home');
console.log('CodeStart Initialized 🚀');
