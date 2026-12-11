export const contactSectionCopy = {
  connectHeading: "Connect With Me",
  heading: "Get In Touch",
  formHeading: "Send a Message",
  sendLabel: "Send Message",
  sendingLabel: "Sending...",
  sentLabel: "Message Sent!",
  failedLabel: "Failed to send",
}

export const contactFormFields = {
  name: { label: "Name", placeholder: "John Doe" },
  email: { label: "Email", placeholder: "john@example.com", type: "email" },
  subject: { label: "Subject", placeholder: "What's this about?" },
  message: { label: "Message", placeholder: "Tell me about your project, idea, or just say hi..." },
} as const

export const contactApiEndpoint = "/api/contact"

export const workflowSteps = ["Question", "Collect", "Clean", "Model", "Validate", "Ship"] as const

export const contactFaqs = [
  {
    question: "What roles are you open to?",
    answer: "Data Analyst, Research Assistant, and AI/ML Engineer roles.",
  },
  {
    question: "What is your educational background?",
    answer:
      "B.Sc. in Computer Science & Engineering from United International University, graduated November 2026 with a CGPA of 3.79 out of 4.00.",
  },
  {
    question: "Which tools do you work with most?",
    answer:
      "Python with pandas, scikit-learn, and PyTorch for data and ML work. SQL, Next.js, React, Java, and PHP for the software around it.",
  },
  {
    question: "Can I read your research?",
    answer:
      "Summaries are on the research page. The manuscripts are not published yet, so send me a message if you would like to discuss one.",
  },
  {
    question: "Is this site's code open source?",
    answer:
      "No, this portfolio is proprietary. The code for most of my other projects is on my GitHub.",
  },
]
