const fs = require('fs');
const path = require('path');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
}

const dbPath = path.join(dataDir, 'db.json');

// Initial Data
const initialData = {
    contacts: [
        {
            id: 1,
            name: "Sarah Jenkins",
            role: "HR Manager",
            department: "Human Resources",
            email: "sarah.j@icolleague.com",
            phone: "+1 (555) 123-4567",
            keywords: ["hr", "human resources", "recruitment", "onboarding", "hiring"]
        },
        {
            id: 2,
            name: "Michael Chen",
            role: "IT Support Lead",
            department: "Information Technology",
            email: "support@icolleague.com",
            phone: "+1 (555) 987-6543",
            keywords: ["it", "support", "technical", "computer", "wifi", "access", "software", "hardware"]
        },
        {
            id: 3,
            name: "Jessica Alverez",
            role: "Payroll Specialist",
            department: "Finance",
            email: "payroll@icolleague.com",
            phone: "+1 (555) 456-7890",
            keywords: ["payroll", "salary", "finance", "tax", "wages", "deposit", "bank"]
        },
        {
            id: 4,
            name: "David Ross",
            role: "Facilities Manager",
            department: "Operations",
            email: "facilities@icolleague.com",
            phone: "+1 (555) 234-5678",
            keywords: ["facilities", "building", "maintenance", "security", "parking", "cleaning", "ac", "air"]
        },
        // Execs
        {
            id: 5,
            name: "Elena Rodriguez",
            role: "Chief Executive Officer (CEO)",
            department: "Executive Office",
            email: "elena.r@icolleague.com",
            phone: "+1 (555) 111-2222",
            keywords: ["ceo", "executive", "chief", "leader", "elena"]
        },
        {
            id: 6,
            name: "Marcus Thorne",
            role: "Chief Technology Officer (CTO)",
            department: "Technology",
            email: "marcus.t@icolleague.com",
            phone: "+1 (555) 333-4444",
            keywords: ["cto", "technology", "tech", "marcus"]
        },
        // Marketing
        {
            id: 7,
            name: "Sophie Clark",
            role: "Marketing Director",
            department: "Marketing",
            email: "sophie.c@icolleague.com",
            phone: "+1 (555) 555-6666",
            keywords: ["marketing", "brand", "pr", "social media", "campaign"]
        },
        // Sales
        {
            id: 8,
            name: "James Wilson",
            role: "Head of Sales",
            department: "Sales",
            email: "james.w@icolleague.com",
            phone: "+1 (555) 777-8888",
            keywords: ["sales", "revenue", "clients", "deals"]
        },
        // Legal
        {
            id: 9,
            name: "Amanda Lee",
            role: "Legal Counsel",
            department: "Legal",
            email: "legal@icolleague.com",
            phone: "+1 (555) 999-0000",
            keywords: ["legal", "compliance", "law", "contracts", "nda"]
        }
    ],
    processes: [
        {
            id: "leave-policy",
            title: "Leave Policy",
            content: "Employees are entitled to 20 days of paid annual leave per year. Sick leave is allocated separately at 10 days per year. Requests should be submitted via the HR portal (WorkDay) at least 1 week in advance for planned absence. Emergency leave can be approved retrospectively.",
            keywords: ["leave", "holiday", "vacation", "sick", "time off", "annual", "absence"]
        },
        {
            id: "expense-reimbursement",
            title: "Expense Reimbursement",
            content: "All business-related expenses must be submitted within 30 days of the receipt date. Use the 'Concur' system to upload receipts. Approval is required from your direct manager for amounts over $50. Reimbursements are processed on the 15th and 30th of each month.",
            keywords: ["expense", "reimbursement", "money", "cost", "receipt", "spend", "concur"]
        },
        {
            id: "vpn-access",
            title: "VPN Access",
            content: "To access internal systems remotely, you need to use the corporate VPN. Download the Cisco AnyConnect client from the IT portal. Your username is your employee ID. For password resets, contact IT support at ext 4321.",
            keywords: ["vpn", "remote", "access", "connection", "network", "work from home", "wfh"]
        },
        {
            id: "performance-review",
            title: "Performance Review Process",
            content: "Performance reviews are conducted semi-annually in June and December. Employees must complete a self-assessment form two weeks prior to the review meeting. Goals are set at the beginning of the year in the 'SuccessFactors' portal.",
            keywords: ["performance", "review", "appraisal", "rating", "goals", "feedback", "promotion"]
        },
        {
            id: "travel-policy",
            title: "Corporate Travel Policy",
            content: "All business travel must be booked through the corporate travel portal (Egencia). Economy class is standard for flights under 6 hours. Business class is permitted for flights over 6 hours. Daily meal allowance is $75.",
            keywords: ["travel", "flight", "hotel", "booking", "trip", "allowance", "per diem"]
        },
        {
            id: "probation-period",
            title: "Probation Period",
            content: "New employees are subject to a 3-month probation period. During this time, notice period is 1 week. After successful completion, the notice period extends to 1 month.",
            keywords: ["probation", "new joiner", "notice period", "confirmation"]
        },
        {
            id: "dress-code",
            title: "Office Dress Code",
            content: "Our dress code is Business Casual active Monday through Thursday. Fridays are Casual Dress days (jeans allowed, no ripped clothing or offensive slogans).",
            keywords: ["dress", "code", "wear", "clothing", "attire", "uniform", "casual"]
        },
        {
            id: "referral-program",
            title: "Employee Referral Program",
            content: "We encourage referrals! If you refer a candidate who is hired and completes their probation, you are eligible for a bonus: $1000 for junior roles, $2000 for senior roles. Submit referrals via the Career Portal.",
            keywords: ["referral", "bonus", "refer", "friend", "hiring bonus"]
        }
    ],
    faqs: [
        {
            question: "How do I reset my password?",
            answer: "You can reset your password by visiting the Identity Management Portal (idm.icolleague.com) and clicking on 'Forgot Password'. You'll need your employee ID and answers to your security questions.",
            keywords: ["password", "reset", "login", "account", "unlock"]
        },
        {
            question: "What is the guest Wi-Fi password?",
            answer: "The guest Wi-Fi network is 'iColleague-Guest'. The current password is 'Welcome2026!'. This password rotates monthly.",
            keywords: ["wifi", "internet", "connect", "guest", "wireless"]
        },
        {
            question: "How do I request a new monitor or keyboard?",
            answer: "Hardware requests can be made through the IT Service Desk portal under 'Hardware Request'. Approval from your line manager is automatically requested upon submission.",
            keywords: ["monitor", "keyboard", "mouse", "laptop", "hardware", "equipment"]
        },
        {
            question: "How do I add a shared mailbox?",
            answer: "To add a shared mailbox in Outlook: File > Account Settings > Change > More Settings > Advanced > Add. Type the mailbox name and click OK.",
            keywords: ["mailbox", "email", "shared", "outlook"]
        },
        {
            question: "What are the office hours?",
            answer: "Standard office hours are Monday to Friday, 9:00 AM to 5:00 PM. The building is accessible 24/7 with your security badge.",
            keywords: ["hours", "time", "working", "open", "building", "access"]
        },
        {
            question: "How do I book a meeting room?",
            answer: "Meeting rooms can be booked directly through Outlook Calendar. Add the room as a 'Location' or 'Attendee' to check availability and book.",
            keywords: ["meeting", "room", "book", "reserve", "conference"]
        },
        {
            question: "Where is the cafeteria?",
            answer: "The cafeteria is located on the 2nd floor. It serves breakfast from 8-10 AM and lunch from 12-2 PM.",
            keywords: ["cafeteria", "food", "lunch", "breakfast", "eat", "dining"]
        },
        {
            question: "Is there a gym?",
            answer: "Yes, the corporate gym is on the ground floor. It is free for all employees. You need to sign a waiver form at reception to activate your badge access.",
            keywords: ["gym", "fitness", "workout", "exercise"]
        },
        {
            question: "Where can I park?",
            answer: "Employee parking is available in the underground garage (Levels B1 and B2). You need a parking sticker, which can be obtained from Facilities on Level 1.",
            keywords: ["parking", "car", "garage", "park"]
        },
        {
            question: "When is payday?",
            answer: "Salaries are deposited on the 25th of each month. If the 25th falls on a weekend or holiday, payment is made on the preceding business day.",
            keywords: ["payday", "paid", "salary", "money", "deposit"]
        },
        {
            question: "Where can I find my payslips?",
            answer: "Payslips are available digitally on the ADP Portal. You can download them as PDFs for your records.",
            keywords: ["payslip", "paystub", "stub", "adp"]
        },
        {
            question: "How do I update my bank details?",
            answer: "Log in to the Finance/Payroll portal. Go to 'My Profile' > 'Banking Information' to update your account number or routing info.",
            keywords: ["bank", "recruit", "account", "deposit", "change bank"]
        },
        {
            question: "What are the company holidays?",
            answer: "We observe all major federal holidays including New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving, and Christmas. Check the HR intranet for the specific dates for this year.",
            keywords: ["holiday", "calendar", "off", "closed"]
        },
        {
            question: "Do we have medical insurance?",
            answer: "Yes, all full-time employees are eligible for medical, dental, and vision insurance. Coverage begins on your first day of employment. Visit the Benefits Portal for plan details.",
            keywords: ["insurance", "medical", "dental", "vision", "health", "benefits"]
        },
        {
            question: "What is the 401k match?",
            answer: "The company matches 50% of your contributions up to 6% of your salary. Vesting is immediate.",
            keywords: ["401k", "retirement", "pension", "match", "invest"]
        },
        {
            question: "What is the company mission?",
            answer: "Our mission is to empower businesses with innovative technology solutions that drive growth and efficiency.",
            keywords: ["mission", "vision", "values", "goal"]
        },
        {
            question: "Who do I contact for press inquiries?",
            answer: "Please direct all press and media inquiries to Sophie Clark in Marketing (sophie.c@icolleague.com).",
            keywords: ["press", "media", "news", "interview"]
        }
    ],
    tasks: [],
    documents: [
        {
            id: 1,
            name: "Employee Handbook 2026.pdf",
            type: "pdf",
            size: "2.4 MB",
            date: "2026-01-10"
        },
        {
            id: 2,
            name: "Q4 2025 All Hands Presentation.pptx",
            type: "pptx",
            size: "15.8 MB",
            date: "2025-12-20"
        },
        {
            id: 3,
            name: "Holiday Schedule 2026.png",
            type: "image",
            size: "450 KB",
            date: "2026-01-05"
        },
        {
            id: 4,
            name: "Remote Work Agreement.docx",
            type: "doc",
            size: "120 KB",
            date: "2026-02-01"
        }
    ]
};

// Initialize DB if empty
if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
}

function getDb() {
    return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
}

function saveDb(data) {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

module.exports = { getDb, saveDb };
