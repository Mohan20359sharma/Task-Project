const employees = [
  {
    id: 1,
    firstName: "Aman",
    email: "emp1@emp.com",
    password: "123",
    taskCounts: { active: 1, newTask: 1, completed: 5, failed: 1 },
    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Create Login Page",
        description: "Design and implement login UI",
        date: "2026-01-20",
        category: "Frontend"
      },
      {
        taskNo: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Fix Navbar Bug",
        description: "Resolve responsive navbar issue",
        date: "2026-01-15",
        category: "Bug Fix"
      }
    ]
  },

  {
    id: 2,
    firstName: "Rohit",
    email: "emp2@emp.com",
    password: "123",
    taskCounts: { active: 1, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Dashboard UI",
        description: "Create dashboard layout",
        date: "2026-01-22",
        category: "Frontend"
      },
      {
        taskNo: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "User Validation",
        description: "Add form validations",
        date: "2026-01-14",
        category: "Logic"
      }
    ]
  },

  {
    id: 3,
    firstName: "Neha",
    email: "emp3@emp.com",
    password: "123",
    taskCounts: { active: 0, newTask: 0, completed: 3, failed: 0 },
    tasks: [
      {
        taskNo: 1,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "API Testing",
        description: "Test REST APIs",
        date: "2026-01-12",
        category: "Backend"
      }
    ]
  },

  {
    id: 4,
    firstName: "Vikas",
    email: "emp4@emp.com",
    password: "123",
    taskCounts: { active: 1, newTask: 0, completed: 2, failed: 1 },
    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "JWT Auth",
        description: "Implement JWT authentication",
        date: "2026-01-25",
        category: "Security"
      }
    ]
  },

  {
    id: 5,
    firstName: "Pooja",
    email: "emp5@emp.com",
    password: "123",
    taskCounts: { active: 0, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      {
        taskNo: 1,
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        title: "Wireframe Design",
        description: "Create app wireframes",
        date: "2026-01-28",
        category: "Design"
      }
    ]
  },

  {
    id: 6,
    firstName: "Sahil",
    email: "emp6@emp.com",
    password: "123",
    taskCounts: { active: 1, newTask: 1, completed: 0, failed: 0 },
    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Redux Setup",
        description: "Configure Redux store",
        date: "2026-01-30",
        category: "State Management"
      }
    ]
  },

  {
    id: 7,
    firstName: "Ankit",
    email: "emp7@emp.com",
    password: "123",
    taskCounts: { active: 0, newTask: 0, completed: 2, failed: 1 },
    tasks: [
      {
        taskNo: 1,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Server Crash Fix",
        description: "Resolve server crash issue",
        date: "2026-01-11",
        category: "Backend"
      }
    ]
  },

  {
    id: 8,
    firstName: "Kiran",
    email: "emp8@emp.com",
    password: "123",
    taskCounts: { active: 1, newTask: 0, completed: 1, failed: 0 },
    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "SEO Optimization",
        description: "Improve SEO score",
        date: "2026-01-26",
        category: "Marketing"
      }
    ]
  },

  {
    id: 9,
    firstName: "Riya",
    email: "emp9@emp.com",
    password: "123",
    taskCounts: { active: 0, newTask: 1, completed: 0, failed: 0 },
    tasks: [
      {
        taskNo: 1,
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        title: "Content Writing",
        description: "Write landing page content",
        date: "2026-01-29",
        category: "Content"
      }
    ]
  },

  {
    id: 10,
    firstName: "Mohit",
    email: "emp10@emp.com",
    password: "123",
    taskCounts: { active: 1, newTask: 1, completed: 2, failed: 0 },
    tasks: [
      {
        taskNo: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Payment Gateway",
        description: "Integrate Razorpay",
        date: "2026-01-31",
        category: "Backend"
      }
    ]
  }
];



const admin = [{
    "id": 101,
    "email": "admin@example.com",
    "password": "123"
  }
];

export const setLocalStorage = ()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin));
}
export const getLocalStorage = ()=>{
    const employees =JSON.parse( localStorage.getItem('employees'))
    const admin =JSON.parse( localStorage.getItem('admin'));
    return{employees,admin}
}