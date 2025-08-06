const employees = [
  {
    "id": 1,
    "firstName": "Aarav",
    "email": "employee1@example.com",
    "password": "123",
    "taskStats": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Prepare sales report",
        "description": "Compile the monthly sales data for review.",
        "date": "2025-08-01",
        "category": "Reporting",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Team meeting",
        "description": "Weekly sync with the marketing team.",
        "date": "2025-08-02",
        "category": "Meeting",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Fix invoice discrepancy",
        "description": "Resolve mismatch in invoice #3472",
        "date": "2025-07-28",
        "category": "Finance",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Bhavya",
    "email": "employee2@example.com",
    "password": "123",
    "taskStats": {
      "active": 2,
      "newTask": 2,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Client onboarding call",
        "description": "Introductory call with new client.",
        "date": "2025-08-03",
        "category": "Client Relations",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Submit tax documents",
        "description": "Upload all Q1 tax reports.",
        "date": "2025-08-01",
        "category": "Compliance",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Review partner contract",
        "description": "Check terms in contract draft V3.",
        "date": "2025-07-30",
        "category": "Legal",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      },
      {
        "title": "Design dashboard layout",
        "description": "Initial prototype for sales dashboard.",
        "date": "2025-08-05",
        "category": "Design",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Chirag",
    "email": "employee3@example.com",
    "password": "123",
    "taskStats": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Update pricing model",
        "description": "Incorporate new GST rules.",
        "date": "2025-08-01",
        "category": "Finance",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Plan Q3 marketing strategy",
        "description": "Outline target goals for campaigns.",
        "date": "2025-08-02",
        "category": "Marketing",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix report export bug",
        "description": "PDF export failing for large reports.",
        "date": "2025-07-29",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Divya",
    "email": "employee4@example.com",
    "password": "123",
    "taskStats": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Social media calendar",
        "description": "Schedule posts for August.",
        "date": "2025-08-03",
        "category": "Marketing",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "QA test new feature",
        "description": "Run tests on the lead gen module.",
        "date": "2025-08-02",
        "category": "Quality Assurance",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Resolve ticket #4231",
        "description": "Customer issue with data sync.",
        "date": "2025-07-31",
        "category": "Support",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Esha",
    "email": "employee5@example.com",
    "password": "123",
    "taskStats": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Optimize SEO content",
        "description": "Audit website for SEO improvements.",
        "date": "2025-08-04",
        "category": "SEO",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Build user feedback form",
        "description": "Form should work across devices.",
        "date": "2025-08-01",
        "category": "Frontend",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Sync CRM contacts",
        "description": "Ensure no duplicates in Salesforce.",
        "date": "2025-07-30",
        "category": "CRM",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  }
]

const admin = [
  {
    "id": 100,
    "firstName": "Farhan",
    "email": "admin@example.com",
    "password": "123"
  }
]




export const setLocalStorage=()=>{
    
    // localStorage.clear();
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("admin", JSON.stringify(admin));
}

export const getLocalStorage=()=>{
    const employees = JSON.parse(localStorage.getItem("employees")) || [];
    const admin = JSON.parse(localStorage.getItem("admin")) || [];
    return { employees, admin };
}

