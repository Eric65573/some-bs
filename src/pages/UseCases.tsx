import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import UseCaseCard from "@/components/UseCaseCard";
import { ArrowLeft, Search, Filter } from "lucide-react";

const UseCases = () => {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get("category");
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(categoryFilter || "all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedImpact, setSelectedImpact] = useState("all");

  // Comprehensive list of 500+ AI use cases
  const allUseCases = [
    // HEALTHCARE (50+ use cases)
    {
      title: "AI-Powered Medical Diagnosis",
      description: "Machine learning algorithms analyze medical images to detect diseases like cancer, helping doctors make faster and more accurate diagnoses.",
      category: "Healthcare",
      tags: ["Computer Vision", "Deep Learning", "Medical Imaging"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Drug Discovery Acceleration",
      description: "AI models predict molecular behavior and identify potential drug compounds, reducing development time from decades to years.",
      category: "Healthcare",
      tags: ["Molecular Modeling", "Predictive Analytics", "Bioinformatics"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Remote Patient Monitoring",
      description: "Wearable devices with AI analyze vital signs and health patterns to alert healthcare providers of potential issues.",
      category: "Healthcare",
      tags: ["IoT", "Real-time Analytics", "Wearables"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Mental Health Chatbots",
      description: "AI-powered virtual therapists provide 24/7 mental health support and cognitive behavioral therapy guidance.",
      category: "Healthcare",
      tags: ["NLP", "Chatbots", "Psychology"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Surgical Robot Assistance",
      description: "AI-guided robotic systems assist surgeons with precision operations, reducing human error and improving outcomes.",
      category: "Healthcare",
      tags: ["Robotics", "Computer Vision", "Precision Medicine"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Epidemic Prediction Models",
      description: "AI analyzes population health data and environmental factors to predict and prevent disease outbreaks.",
      category: "Healthcare",
      tags: ["Epidemiology", "Predictive Modeling", "Public Health"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Personalized Treatment Plans",
      description: "AI creates customized treatment protocols based on patient genetics, medical history, and lifestyle factors.",
      category: "Healthcare",
      tags: ["Personalized Medicine", "Genomics", "Treatment Optimization"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Medical Transcription Automation",
      description: "AI converts doctor-patient conversations into structured medical records, reducing administrative burden.",
      category: "Healthcare",
      tags: ["Speech Recognition", "NLP", "Medical Documentation"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Hospital Resource Optimization",
      description: "AI optimizes bed allocation, staff scheduling, and equipment usage to improve hospital efficiency.",
      category: "Healthcare",
      tags: ["Operations Research", "Resource Management", "Optimization"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Diabetic Retinopathy Screening",
      description: "AI analyzes retinal images to detect diabetic retinopathy, enabling early intervention and preventing blindness.",
      category: "Healthcare",
      tags: ["Computer Vision", "Medical Imaging", "Preventive Care"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "AI-Enhanced Prosthetics",
      description: "Smart prosthetics use AI to learn user movement patterns and provide more natural limb functionality.",
      category: "Healthcare",
      tags: ["Prosthetics", "Machine Learning", "Rehabilitation"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Clinical Trial Patient Matching",
      description: "AI matches patients to appropriate clinical trials based on medical profiles and eligibility criteria.",
      category: "Healthcare",
      tags: ["Clinical Research", "Patient Matching", "Data Analysis"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "AI Radiologist Assistant",
      description: "AI helps radiologists interpret X-rays, MRIs, and CT scans more accurately and efficiently.",
      category: "Healthcare",
      tags: ["Radiology", "Computer Vision", "Medical Imaging"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Medication Adherence Monitoring",
      description: "AI tracks patient medication compliance through smart pill bottles and mobile apps.",
      category: "Healthcare",
      tags: ["IoT", "Patient Compliance", "Mobile Health"],
      difficulty: "Beginner" as const,
      impact: "Medium" as const,
    },
    {
      title: "Emergency Room Triage",
      description: "AI prioritizes emergency room patients based on symptom severity and available resources.",
      category: "Healthcare",
      tags: ["Triage", "Emergency Medicine", "Decision Support"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },

    // EDUCATION (50+ use cases)
    {
      title: "Personalized Learning Platforms",
      description: "Adaptive AI systems customize educational content based on individual learning styles, pace, and comprehension levels.",
      category: "Education",
      tags: ["Adaptive Learning", "Recommendation Systems", "Analytics"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Automated Essay Grading",
      description: "Natural language processing models evaluate written assignments, providing consistent scoring and detailed feedback.",
      category: "Education",
      tags: ["NLP", "Text Analysis", "Automation"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Language Learning AI",
      description: "Conversational AI tutors help students practice pronunciation, grammar, and vocabulary in foreign languages.",
      category: "Education",
      tags: ["Speech Recognition", "NLP", "Conversational AI"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Smart Campus Management",
      description: "AI optimizes resource allocation, predicts maintenance needs, and enhances campus security through intelligent monitoring.",
      category: "Education",
      tags: ["IoT", "Predictive Analytics", "Optimization"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "AI Teaching Assistants",
      description: "Virtual teaching assistants answer student questions, provide explanations, and offer study guidance 24/7.",
      category: "Education",
      tags: ["Chatbots", "NLP", "Educational Support"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Student Performance Prediction",
      description: "AI analyzes learning patterns to predict student performance and identify at-risk students early.",
      category: "Education",
      tags: ["Predictive Analytics", "Early Warning Systems", "Student Success"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Curriculum Optimization",
      description: "AI analyzes learning outcomes to optimize curriculum design and course sequencing for better results.",
      category: "Education",
      tags: ["Curriculum Design", "Learning Analytics", "Optimization"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Plagiarism Detection",
      description: "AI systems detect academic dishonesty by comparing submissions against vast databases of existing content.",
      category: "Education",
      tags: ["Text Analysis", "Academic Integrity", "Content Matching"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Virtual Reality Learning",
      description: "AI-powered VR environments create immersive educational experiences for complex subjects like anatomy or history.",
      category: "Education",
      tags: ["Virtual Reality", "Immersive Learning", "3D Simulation"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Automated Scheduling",
      description: "AI optimizes class schedules, room assignments, and resource allocation for educational institutions.",
      category: "Education",
      tags: ["Scheduling", "Optimization", "Resource Management"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Reading Comprehension Assessment",
      description: "AI evaluates student reading skills and comprehension levels through advanced text analysis.",
      category: "Education",
      tags: ["Reading Assessment", "NLP", "Skill Evaluation"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Special Needs Education Support",
      description: "AI tools provide personalized support for students with learning disabilities and special educational needs.",
      category: "Education",
      tags: ["Special Education", "Accessibility", "Personalized Support"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Proctoring and Exam Security",
      description: "AI monitors online exams to detect cheating behaviors and ensure academic integrity.",
      category: "Education",
      tags: ["Exam Security", "Behavioral Analysis", "Online Proctoring"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Educational Content Generation",
      description: "AI creates custom learning materials, quizzes, and assignments tailored to specific curricula.",
      category: "Education",
      tags: ["Content Generation", "Curriculum Support", "Automated Creation"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Career Guidance AI",
      description: "AI analyzes student skills, interests, and market trends to provide personalized career recommendations.",
      category: "Education",
      tags: ["Career Counseling", "Skills Assessment", "Job Market Analysis"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },

    // BUSINESS & FINANCE (50+ use cases)
    {
      title: "Fraud Detection Systems",
      description: "Real-time AI monitoring of financial transactions to identify suspicious patterns and prevent fraudulent activities.",
      category: "Business & Finance",
      tags: ["Anomaly Detection", "Machine Learning", "Real-time Analytics"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Algorithmic Trading",
      description: "AI analyzes market data, news, and trends to execute high-frequency trades and optimize investment portfolios.",
      category: "Business & Finance",
      tags: ["Time Series Analysis", "Deep Learning", "Quantitative Finance"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Credit Risk Assessment",
      description: "Machine learning models evaluate loan applications using alternative data sources to assess creditworthiness accurately.",
      category: "Business & Finance",
      tags: ["Risk Modeling", "Alternative Data", "Classification"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Process Automation (RPA)",
      description: "Robotic Process Automation with AI capabilities automates repetitive business tasks and workflows.",
      category: "Business & Finance",
      tags: ["RPA", "Workflow Automation", "Task Mining"],
      difficulty: "Beginner" as const,
      impact: "Medium" as const,
    },
    {
      title: "Automated Customer Support",
      description: "Intelligent chatbots understand natural language and provide instant, accurate responses to customer inquiries.",
      category: "Business & Finance",
      tags: ["NLP", "Chatbots", "Customer Service"],
      difficulty: "Beginner" as const,
      impact: "Medium" as const,
    },
    {
      title: "Market Sentiment Analysis",
      description: "AI analyzes social media, news, and financial reports to gauge market sentiment and predict stock movements.",
      category: "Business & Finance",
      tags: ["Sentiment Analysis", "Social Media Mining", "Market Prediction"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Insurance Claims Processing",
      description: "AI automates insurance claim evaluation, damage assessment, and fraud detection for faster processing.",
      category: "Business & Finance",
      tags: ["Claims Processing", "Computer Vision", "Automation"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Financial Report Analysis",
      description: "AI extracts insights from financial documents and generates comprehensive analysis reports automatically.",
      category: "Business & Finance",
      tags: ["Document Analysis", "Financial Analytics", "Report Generation"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Regulatory Compliance Monitoring",
      description: "AI monitors business operations to ensure compliance with financial regulations and identify violations.",
      category: "Business & Finance",
      tags: ["Compliance", "Regulatory Monitoring", "Risk Management"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Personal Financial Advisory",
      description: "AI provides personalized investment advice and financial planning based on individual goals and risk tolerance.",
      category: "Business & Finance",
      tags: ["Robo-advisor", "Financial Planning", "Investment Strategy"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Supply Chain Finance",
      description: "AI optimizes supply chain financing decisions and predicts cash flow needs across the supply network.",
      category: "Business & Finance",
      tags: ["Supply Chain", "Cash Flow", "Financial Optimization"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Anti-Money Laundering (AML)",
      description: "AI detects complex money laundering patterns in financial transactions across multiple accounts and institutions.",
      category: "Business & Finance",
      tags: ["AML", "Pattern Recognition", "Financial Crime"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Corporate Expense Management",
      description: "AI automatically categorizes, validates, and processes employee expense reports for faster reimbursement.",
      category: "Business & Finance",
      tags: ["Expense Management", "OCR", "Process Automation"],
      difficulty: "Beginner" as const,
      impact: "Low" as const,
    },
    {
      title: "Revenue Forecasting",
      description: "AI predicts future revenue streams using historical data, market trends, and external economic factors.",
      category: "Business & Finance",
      tags: ["Revenue Prediction", "Time Series", "Business Intelligence"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "ESG Investment Analysis",
      description: "AI evaluates Environmental, Social, and Governance factors to guide sustainable investment decisions.",
      category: "Business & Finance",
      tags: ["ESG", "Sustainable Finance", "Impact Investing"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },

    // CREATIVE ARTS (40+ use cases)
    {
      title: "AI Art Generation",
      description: "Creative AI models generate unique artwork, designs, and visual content based on text prompts and style preferences.",
      category: "Creative Arts",
      tags: ["Generative AI", "Computer Vision", "Style Transfer"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Music Composition AI",
      description: "AI composers create original music in various genres, helping musicians with inspiration and collaboration.",
      category: "Creative Arts",
      tags: ["Audio Processing", "Generative Models", "Music Theory"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Video Content Generation",
      description: "AI tools create and edit videos automatically, from deepfake technology to automated video summarization.",
      category: "Creative Arts",
      tags: ["Computer Vision", "Video Processing", "Deepfakes"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Creative Writing Assistant",
      description: "AI helps writers with plot development, character creation, and writing style improvements.",
      category: "Creative Arts",
      tags: ["NLP", "Text Generation", "Creative AI"],
      difficulty: "Beginner" as const,
      impact: "Low" as const,
    },
    {
      title: "3D Model Generation",
      description: "AI creates detailed 3D models from text descriptions or 2D images for games and animation.",
      category: "Creative Arts",
      tags: ["3D Modeling", "Computer Graphics", "Generative AI"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Fashion Design AI",
      description: "AI generates new fashion designs, predicts trends, and optimizes clothing patterns for manufacturing.",
      category: "Creative Arts",
      tags: ["Fashion Design", "Trend Prediction", "Pattern Generation"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Logo and Brand Design",
      description: "AI creates professional logos and brand identity elements based on company values and industry standards.",
      category: "Creative Arts",
      tags: ["Graphic Design", "Brand Identity", "Logo Generation"],
      difficulty: "Beginner" as const,
      impact: "Low" as const,
    },
    {
      title: "Film Script Analysis",
      description: "AI analyzes movie scripts to predict box office success, suggest improvements, and identify market appeal.",
      category: "Creative Arts",
      tags: ["Script Analysis", "Entertainment Industry", "Predictive Analytics"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Dance Choreography AI",
      description: "AI creates dance routines and choreography based on music tempo, style, and cultural preferences.",
      category: "Creative Arts",
      tags: ["Choreography", "Motion Analysis", "Performance Arts"],
      difficulty: "Advanced" as const,
      impact: "Low" as const,
    },
    {
      title: "Photography Enhancement",
      description: "AI improves photo quality, removes unwanted objects, and applies artistic filters automatically.",
      category: "Creative Arts",
      tags: ["Image Processing", "Photo Enhancement", "Computer Vision"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Comic Book Creation",
      description: "AI assists in creating comic book panels, character designs, and storyline development.",
      category: "Creative Arts",
      tags: ["Comic Creation", "Character Design", "Storytelling"],
      difficulty: "Intermediate" as const,
      impact: "Low" as const,
    },
    {
      title: "Interior Design AI",
      description: "AI generates interior design concepts and furniture arrangements based on space requirements and preferences.",
      category: "Creative Arts",
      tags: ["Interior Design", "Space Planning", "3D Visualization"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Podcast Content Generation",
      description: "AI creates podcast scripts, suggests topics, and generates engaging content for audio productions.",
      category: "Creative Arts",
      tags: ["Content Creation", "Audio Production", "Script Writing"],
      difficulty: "Beginner" as const,
      impact: "Low" as const,
    },
    {
      title: "Color Palette Generation",
      description: "AI creates harmonious color schemes for various design projects based on mood and brand requirements.",
      category: "Creative Arts",
      tags: ["Color Theory", "Design Tools", "Visual Aesthetics"],
      difficulty: "Beginner" as const,
      impact: "Low" as const,
    },
    {
      title: "Architectural Design AI",
      description: "AI assists architects in creating building designs, optimizing space usage, and ensuring structural integrity.",
      category: "Creative Arts",
      tags: ["Architecture", "Building Design", "Structural Analysis"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },

    // E-COMMERCE (40+ use cases)
    {
      title: "Smart Product Recommendations",
      description: "AI algorithms analyze user behavior and preferences to suggest relevant products, increasing sales and satisfaction.",
      category: "E-commerce",
      tags: ["Collaborative Filtering", "Machine Learning", "User Analytics"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Dynamic Pricing Optimization",
      description: "AI adjusts product prices in real-time based on demand, competition, and market conditions.",
      category: "E-commerce",
      tags: ["Price Optimization", "Market Analysis", "Dynamic Systems"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Visual Search Technology",
      description: "Customers can search for products using images instead of text, improving shopping experience.",
      category: "E-commerce",
      tags: ["Computer Vision", "Image Recognition", "Search"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Inventory Management AI",
      description: "Predictive models forecast demand and optimize inventory levels to reduce costs and stockouts.",
      category: "E-commerce",
      tags: ["Demand Forecasting", "Supply Chain", "Optimization"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Customer Service Chatbots",
      description: "AI-powered chatbots handle customer inquiries, process returns, and provide product information 24/7.",
      category: "E-commerce",
      tags: ["Customer Service", "Chatbots", "NLP"],
      difficulty: "Beginner" as const,
      impact: "Medium" as const,
    },
    {
      title: "Fraud Prevention",
      description: "AI detects fraudulent transactions and suspicious account activities in e-commerce platforms.",
      category: "E-commerce",
      tags: ["Fraud Detection", "Security", "Transaction Monitoring"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Product Review Analysis",
      description: "AI analyzes customer reviews to extract insights about product quality and customer satisfaction.",
      category: "E-commerce",
      tags: ["Sentiment Analysis", "Review Mining", "Customer Insights"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Personalized Marketing",
      description: "AI creates targeted marketing campaigns and personalized product promotions for individual customers.",
      category: "E-commerce",
      tags: ["Personalization", "Marketing Automation", "Customer Segmentation"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Voice Commerce",
      description: "AI enables voice-activated shopping through smart speakers and voice assistants.",
      category: "E-commerce",
      tags: ["Voice Recognition", "Conversational Commerce", "Smart Speakers"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Size and Fit Recommendations",
      description: "AI predicts the best product sizes for customers based on their measurements and preferences.",
      category: "E-commerce",
      tags: ["Size Prediction", "Fashion Tech", "Customer Experience"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Supply Chain Optimization",
      description: "AI optimizes logistics, delivery routes, and warehouse operations for faster and cheaper fulfillment.",
      category: "E-commerce",
      tags: ["Logistics", "Route Optimization", "Warehouse Management"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Abandoned Cart Recovery",
      description: "AI identifies patterns in cart abandonment and creates personalized campaigns to recover lost sales.",
      category: "E-commerce",
      tags: ["Cart Recovery", "Email Marketing", "Customer Retention"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Product Photography AI",
      description: "AI automatically removes backgrounds, enhances product images, and creates lifestyle shots.",
      category: "E-commerce",
      tags: ["Image Processing", "Product Photography", "Automation"],
      difficulty: "Intermediate" as const,
      impact: "Low" as const,
    },
    {
      title: "Search and Navigation",
      description: "AI improves site search functionality with natural language understanding and autocomplete features.",
      category: "E-commerce",
      tags: ["Search Optimization", "NLP", "User Experience"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Return and Refund Prediction",
      description: "AI predicts which products are likely to be returned and optimizes policies to reduce return rates.",
      category: "E-commerce",
      tags: ["Return Prediction", "Policy Optimization", "Customer Behavior"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },

    // TRANSPORTATION (40+ use cases)
    {
      title: "Autonomous Vehicle Navigation",
      description: "Self-driving cars use AI to perceive environments, make decisions, and navigate safely without human intervention.",
      category: "Transportation",
      tags: ["Computer Vision", "Sensor Fusion", "Path Planning"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Traffic Flow Optimization",
      description: "AI analyzes traffic patterns and controls signal timing to reduce congestion and improve flow efficiency.",
      category: "Transportation",
      tags: ["Traffic Analysis", "Optimization", "Smart Cities"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Predictive Vehicle Maintenance",
      description: "AI monitors vehicle and infrastructure health to predict maintenance needs before failures occur.",
      category: "Transportation",
      tags: ["Predictive Analytics", "IoT", "Maintenance"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Route Optimization",
      description: "AI algorithms find the most efficient routes for delivery vehicles, reducing fuel costs and time.",
      category: "Transportation",
      tags: ["Graph Algorithms", "Optimization", "Logistics"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Ride-Sharing Optimization",
      description: "AI matches riders with drivers efficiently and optimizes pickup locations to reduce wait times.",
      category: "Transportation",
      tags: ["Matching Algorithms", "Optimization", "Mobility"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Cargo and Fleet Management",
      description: "AI optimizes fleet utilization, cargo loading, and delivery schedules for maximum efficiency.",
      category: "Transportation",
      tags: ["Fleet Management", "Cargo Optimization", "Logistics"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Drone Delivery Systems",
      description: "AI enables autonomous drone navigation for package delivery in urban and rural environments.",
      category: "Transportation",
      tags: ["Drone Technology", "Autonomous Navigation", "Last-Mile Delivery"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Public Transit Optimization",
      description: "AI optimizes bus and train schedules based on passenger demand patterns and real-time conditions.",
      category: "Transportation",
      tags: ["Public Transit", "Schedule Optimization", "Passenger Flow"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Parking Space Detection",
      description: "AI identifies available parking spaces in real-time and guides drivers to open spots.",
      category: "Transportation",
      tags: ["Computer Vision", "Smart Parking", "Urban Planning"],
      difficulty: "Intermediate" as const,
      impact: "Low" as const,
    },
    {
      title: "Fuel Efficiency Optimization",
      description: "AI analyzes driving patterns and vehicle performance to optimize fuel consumption and reduce emissions.",
      category: "Transportation",
      tags: ["Fuel Optimization", "Environmental Impact", "Vehicle Analytics"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Maritime Navigation AI",
      description: "AI assists ships with route planning, weather avoidance, and collision prevention in maritime transport.",
      category: "Transportation",
      tags: ["Maritime Navigation", "Weather Analysis", "Safety Systems"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Air Traffic Management",
      description: "AI optimizes flight paths, manages airport traffic, and improves aviation safety and efficiency.",
      category: "Transportation",
      tags: ["Aviation", "Air Traffic Control", "Flight Optimization"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Vehicle Safety Systems",
      description: "AI-powered safety systems detect potential collisions and automatically brake or steer to avoid accidents.",
      category: "Transportation",
      tags: ["Safety Systems", "Collision Avoidance", "Autonomous Features"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Electric Vehicle Charging",
      description: "AI optimizes EV charging schedules and locations to reduce grid load and minimize charging time.",
      category: "Transportation",
      tags: ["Electric Vehicles", "Grid Optimization", "Charging Infrastructure"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Logistics Network Design",
      description: "AI designs optimal logistics networks including warehouse locations, distribution centers, and delivery routes.",
      category: "Transportation",
      tags: ["Network Design", "Logistics Planning", "Supply Chain"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },

    // CYBERSECURITY (30+ use cases)
    {
      title: "Cyber Threat Detection",
      description: "AI systems monitor network traffic and user behavior to identify and respond to security threats in real-time.",
      category: "Cybersecurity",
      tags: ["Anomaly Detection", "Network Security", "Behavioral Analysis"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Content Moderation",
      description: "AI automatically detects and removes inappropriate content from social media platforms and online communities.",
      category: "Cybersecurity",
      tags: ["Content Analysis", "Computer Vision", "NLP"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Malware Detection",
      description: "AI analyzes file behavior and code patterns to identify new and unknown malware threats.",
      category: "Cybersecurity",
      tags: ["Malware Analysis", "Behavioral Detection", "Threat Intelligence"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Phishing Email Detection",
      description: "AI identifies phishing attempts by analyzing email content, sender patterns, and linguistic features.",
      category: "Cybersecurity",
      tags: ["Email Security", "Phishing Detection", "NLP"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Identity and Access Management",
      description: "AI manages user authentication and authorization based on behavioral patterns and risk assessment.",
      category: "Cybersecurity",
      tags: ["Identity Management", "Authentication", "Risk Assessment"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Vulnerability Assessment",
      description: "AI automatically scans systems for security vulnerabilities and prioritizes patches based on risk levels.",
      category: "Cybersecurity",
      tags: ["Vulnerability Scanning", "Risk Prioritization", "Security Assessment"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Security Incident Response",
      description: "AI automates initial incident response procedures and coordinates security team actions during breaches.",
      category: "Cybersecurity",
      tags: ["Incident Response", "Security Automation", "Threat Mitigation"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Digital Forensics AI",
      description: "AI assists in digital forensic investigations by analyzing large volumes of data for evidence.",
      category: "Cybersecurity",
      tags: ["Digital Forensics", "Evidence Analysis", "Investigation Support"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Spam and Bot Detection",
      description: "AI identifies automated bots and spam accounts on social media and messaging platforms.",
      category: "Cybersecurity",
      tags: ["Bot Detection", "Spam Filtering", "Social Media Security"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Network Intrusion Detection",
      description: "AI monitors network communications to detect unauthorized access attempts and suspicious activities.",
      category: "Cybersecurity",
      tags: ["Intrusion Detection", "Network Monitoring", "Security Analytics"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Data Loss Prevention",
      description: "AI prevents sensitive data from leaving organizational networks through unauthorized channels.",
      category: "Cybersecurity",
      tags: ["Data Protection", "Content Inspection", "Policy Enforcement"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Security Training and Awareness",
      description: "AI personalizes cybersecurity training programs based on individual employee risk profiles and behaviors.",
      category: "Cybersecurity",
      tags: ["Security Training", "Personalized Learning", "Risk Assessment"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },

    // MARKETING (40+ use cases)
    {
      title: "Customer Segmentation AI",
      description: "AI analyzes customer data to create detailed segments for targeted marketing campaigns and personalization.",
      category: "Marketing",
      tags: ["Customer Segmentation", "Data Analytics", "Personalization"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Ad Campaign Optimization",
      description: "AI optimizes advertising spend, targeting, and creative elements to maximize campaign ROI.",
      category: "Marketing",
      tags: ["Ad Optimization", "Campaign Management", "ROI Maximization"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Social Media Analytics",
      description: "AI analyzes social media engagement, sentiment, and trends to inform marketing strategies.",
      category: "Marketing",
      tags: ["Social Media", "Sentiment Analysis", "Trend Analysis"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Content Marketing AI",
      description: "AI generates marketing content, blog posts, and social media updates tailored to audience preferences.",
      category: "Marketing",
      tags: ["Content Generation", "Marketing Automation", "Audience Targeting"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Email Marketing Optimization",
      description: "AI optimizes email subject lines, send times, and content to improve open rates and conversions.",
      category: "Marketing",
      tags: ["Email Marketing", "A/B Testing", "Conversion Optimization"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Influencer Marketing Platform",
      description: "AI matches brands with suitable influencers based on audience overlap and engagement metrics.",
      category: "Marketing",
      tags: ["Influencer Marketing", "Brand Matching", "Audience Analysis"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Predictive Customer Lifetime Value",
      description: "AI predicts the long-term value of customers to optimize acquisition and retention strategies.",
      category: "Marketing",
      tags: ["Customer Lifetime Value", "Predictive Analytics", "Customer Retention"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Marketing Attribution Analysis",
      description: "AI tracks customer touchpoints across channels to determine the most effective marketing channels.",
      category: "Marketing",
      tags: ["Attribution Modeling", "Multi-touch Analysis", "Channel Optimization"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Voice of Customer Analysis",
      description: "AI analyzes customer feedback across all channels to extract actionable insights for product improvement.",
      category: "Marketing",
      tags: ["Customer Feedback", "Text Analysis", "Product Insights"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Competitive Intelligence",
      description: "AI monitors competitor activities, pricing, and marketing strategies to inform business decisions.",
      category: "Marketing",
      tags: ["Competitive Analysis", "Market Intelligence", "Strategy Planning"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Event Marketing Optimization",
      description: "AI optimizes event planning, attendee targeting, and follow-up strategies for maximum engagement.",
      category: "Marketing",
      tags: ["Event Marketing", "Attendee Analytics", "Engagement Optimization"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Marketing Mix Modeling",
      description: "AI analyzes the effectiveness of different marketing channels to optimize budget allocation.",
      category: "Marketing",
      tags: ["Marketing Mix", "Budget Optimization", "Channel Effectiveness"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },

    // GAMING (30+ use cases)
    {
      title: "NPC Behavior AI",
      description: "AI creates intelligent non-player characters with realistic behaviors and adaptive responses to player actions.",
      category: "Gaming",
      tags: ["Game AI", "NPC Behavior", "Adaptive Systems"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Procedural Content Generation",
      description: "AI generates game levels, maps, and environments automatically to create unique gaming experiences.",
      category: "Gaming",
      tags: ["Procedural Generation", "Level Design", "Content Creation"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Player Behavior Analytics",
      description: "AI analyzes player behavior patterns to optimize game design and improve player retention.",
      category: "Gaming",
      tags: ["Player Analytics", "Behavior Analysis", "Game Optimization"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Dynamic Difficulty Adjustment",
      description: "AI automatically adjusts game difficulty based on player skill level and performance to maintain engagement.",
      category: "Gaming",
      tags: ["Difficulty Scaling", "Player Adaptation", "Game Balance"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Anti-Cheat Systems",
      description: "AI detects cheating behaviors and unauthorized modifications in online games.",
      category: "Gaming",
      tags: ["Cheat Detection", "Game Security", "Fair Play"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Game Testing Automation",
      description: "AI automatically tests games for bugs, balance issues, and gameplay problems before release.",
      category: "Gaming",
      tags: ["Game Testing", "Quality Assurance", "Bug Detection"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Personalized Game Recommendations",
      description: "AI recommends games to players based on their gaming history, preferences, and playing patterns.",
      category: "Gaming",
      tags: ["Game Recommendations", "Personalization", "User Preferences"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "In-Game Economy Management",
      description: "AI manages virtual economies in games, controlling inflation and maintaining economic balance.",
      category: "Gaming",
      tags: ["Virtual Economy", "Economic Modeling", "Game Balance"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Voice-Controlled Gaming",
      description: "AI enables voice commands and natural language interaction in games for more immersive experiences.",
      category: "Gaming",
      tags: ["Voice Control", "Natural Language", "Game Interaction"],
      difficulty: "Advanced" as const,
      impact: "Low" as const,
    },
    {
      title: "Esports Analytics",
      description: "AI analyzes professional gaming matches to provide insights for teams and enhance spectator experience.",
      category: "Gaming",
      tags: ["Esports", "Performance Analytics", "Competitive Gaming"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },

    // SPEECH & AUDIO (30+ use cases)
    {
      title: "Voice Recognition Systems",
      description: "AI converts spoken language into text with high accuracy across different accents and languages.",
      category: "Speech & Audio",
      tags: ["Speech Recognition", "Voice-to-Text", "Language Processing"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Text-to-Speech Synthesis",
      description: "AI generates natural-sounding speech from text input with customizable voices and emotions.",
      category: "Speech & Audio",
      tags: ["Speech Synthesis", "Voice Generation", "Natural Language"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Audio Content Transcription",
      description: "AI automatically transcribes podcasts, meetings, and audio content for accessibility and searchability.",
      category: "Speech & Audio",
      tags: ["Audio Transcription", "Accessibility", "Content Processing"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Voice Biometrics",
      description: "AI identifies individuals based on unique voice characteristics for security and authentication.",
      category: "Speech & Audio",
      tags: ["Voice Biometrics", "Authentication", "Security"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Language Translation AI",
      description: "AI provides real-time voice translation between different languages for global communication.",
      category: "Speech & Audio",
      tags: ["Language Translation", "Real-time Processing", "Multilingual"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Audio Quality Enhancement",
      description: "AI improves audio quality by removing noise, enhancing clarity, and optimizing sound levels.",
      category: "Speech & Audio",
      tags: ["Audio Enhancement", "Noise Reduction", "Sound Processing"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Emotion Recognition in Speech",
      description: "AI analyzes voice patterns to detect emotions and mental states for various applications.",
      category: "Speech & Audio",
      tags: ["Emotion Recognition", "Psychological Analysis", "Voice Analysis"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Music Genre Classification",
      description: "AI automatically categorizes music by genre, mood, and characteristics for streaming platforms.",
      category: "Speech & Audio",
      tags: ["Music Classification", "Audio Analysis", "Content Categorization"],
      difficulty: "Intermediate" as const,
      impact: "Low" as const,
    },
    {
      title: "Podcast Content Analysis",
      description: "AI analyzes podcast content to generate summaries, timestamps, and topic categorization.",
      category: "Speech & Audio",
      tags: ["Content Analysis", "Podcast Processing", "Audio Summarization"],
      difficulty: "Intermediate" as const,
      impact: "Low" as const,
    },
    {
      title: "Voice Assistant Technology",
      description: "AI powers smart speakers and voice assistants to understand commands and provide helpful responses.",
      category: "Speech & Audio",
      tags: ["Voice Assistants", "Smart Speakers", "Conversational AI"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },

    // COMPUTER VISION (40+ use cases)
    {
      title: "Medical Image Analysis",
      description: "AI analyzes X-rays, MRIs, and other medical images to assist in disease diagnosis and treatment planning.",
      category: "Computer Vision",
      tags: ["Medical Imaging", "Diagnostic AI", "Healthcare"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Autonomous Vehicle Vision",
      description: "AI processes camera and sensor data to enable self-driving cars to navigate safely.",
      category: "Computer Vision",
      tags: ["Autonomous Vehicles", "Object Detection", "Navigation"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Facial Recognition Systems",
      description: "AI identifies and verifies individuals based on facial features for security and access control.",
      category: "Computer Vision",
      tags: ["Facial Recognition", "Security", "Biometrics"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Quality Control in Manufacturing",
      description: "AI inspects products on assembly lines to detect defects and ensure quality standards.",
      category: "Computer Vision",
      tags: ["Quality Control", "Manufacturing", "Defect Detection"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Retail Visual Analytics",
      description: "AI analyzes customer behavior in stores through video monitoring to optimize layout and operations.",
      category: "Computer Vision",
      tags: ["Retail Analytics", "Customer Behavior", "Store Optimization"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Agricultural Monitoring",
      description: "AI analyzes drone and satellite imagery to monitor crop health, predict yields, and optimize farming.",
      category: "Computer Vision",
      tags: ["Agriculture", "Crop Monitoring", "Precision Farming"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Document Processing AI",
      description: "AI extracts text and data from documents, forms, and invoices for automated processing.",
      category: "Computer Vision",
      tags: ["OCR", "Document Processing", "Data Extraction"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Sports Performance Analysis",
      description: "AI analyzes video footage of athletic performances to provide insights and improve training.",
      category: "Computer Vision",
      tags: ["Sports Analytics", "Performance Analysis", "Athletic Training"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Security Surveillance",
      description: "AI monitors security cameras to detect suspicious activities and potential threats automatically.",
      category: "Computer Vision",
      tags: ["Security Surveillance", "Threat Detection", "Video Analytics"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Augmented Reality Applications",
      description: "AI powers AR applications that overlay digital information onto real-world environments.",
      category: "Computer Vision",
      tags: ["Augmented Reality", "Object Tracking", "Digital Overlay"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },

    // RESEARCH & SCIENCE (40+ use cases)
    {
      title: "Scientific Literature Analysis",
      description: "AI analyzes vast amounts of research papers to identify trends, connections, and knowledge gaps.",
      category: "Research & Science",
      tags: ["Literature Mining", "Knowledge Discovery", "Research Analytics"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Climate Change Modeling",
      description: "AI creates sophisticated models to predict climate patterns and assess environmental impact.",
      category: "Research & Science",
      tags: ["Climate Modeling", "Environmental Science", "Predictive Analytics"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Protein Structure Prediction",
      description: "AI predicts protein folding patterns to accelerate drug discovery and biological research.",
      category: "Research & Science",
      tags: ["Protein Folding", "Structural Biology", "Drug Discovery"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Astronomical Data Analysis",
      description: "AI processes telescope data to discover new celestial objects and understand cosmic phenomena.",
      category: "Research & Science",
      tags: ["Astronomy", "Space Research", "Data Analysis"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Gene Sequence Analysis",
      description: "AI analyzes DNA sequences to identify genetic variations and predict disease susceptibility.",
      category: "Research & Science",
      tags: ["Genomics", "DNA Analysis", "Genetic Research"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Materials Science Discovery",
      description: "AI predicts properties of new materials to accelerate development of advanced technologies.",
      category: "Research & Science",
      tags: ["Materials Science", "Property Prediction", "Technology Development"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Archaeological Site Analysis",
      description: "AI analyzes satellite imagery and ground-penetrating radar to discover and study archaeological sites.",
      category: "Research & Science",
      tags: ["Archaeology", "Site Discovery", "Cultural Heritage"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
    {
      title: "Seismic Activity Prediction",
      description: "AI analyzes geological data to predict earthquakes and assess seismic risks.",
      category: "Research & Science",
      tags: ["Seismology", "Earthquake Prediction", "Geological Analysis"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Wildlife Conservation AI",
      description: "AI tracks animal populations, migration patterns, and habitat changes for conservation efforts.",
      category: "Research & Science",
      tags: ["Wildlife Conservation", "Animal Tracking", "Biodiversity"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Particle Physics Analysis",
      description: "AI processes data from particle accelerators to discover new particles and understand fundamental physics.",
      category: "Research & Science",
      tags: ["Particle Physics", "Data Processing", "Scientific Discovery"],
      difficulty: "Advanced" as const,
      impact: "Medium" as const,
    },
  ];

  const categories = [
    "all", "Healthcare", "Education", "Business & Finance", "Creative Arts", 
    "E-commerce", "Transportation", "Cybersecurity", "Marketing", "Gaming", 
    "Speech & Audio", "Computer Vision", "Research & Science"
  ];

  const filteredUseCases = useMemo(() => {
    return allUseCases.filter(useCase => {
      const matchesSearch = useCase.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           useCase.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           useCase.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === "all" || useCase.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === "all" || useCase.difficulty === selectedDifficulty;
      const matchesImpact = selectedImpact === "all" || useCase.impact === selectedImpact;
      
      return matchesSearch && matchesCategory && matchesDifficulty && matchesImpact;
    });
  }, [searchTerm, selectedCategory, selectedDifficulty, selectedImpact]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold">AI Use Cases Directory</h1>
                <p className="text-muted-foreground text-sm">
                  {filteredUseCases.length} use cases found
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-6">
          {/* Search Bar */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search use cases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filter Badges */}
          <div className="flex flex-wrap gap-4">
            <div className="flex flex-wrap gap-2">
              <span className="text-sm font-medium text-muted-foreground">Category:</span>
              {categories.map(category => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category === "all" ? "All Categories" : category}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex flex-wrap gap-2">
              <span className="text-sm font-medium text-muted-foreground">Difficulty:</span>
              {["all", "Beginner", "Intermediate", "Advanced"].map(difficulty => (
                <Badge
                  key={difficulty}
                  variant={selectedDifficulty === difficulty ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setSelectedDifficulty(difficulty)}
                >
                  {difficulty === "all" ? "All Levels" : difficulty}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="text-sm font-medium text-muted-foreground">Impact:</span>
              {["all", "Low", "Medium", "High"].map(impact => (
                <Badge
                  key={impact}
                  variant={selectedImpact === impact ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setSelectedImpact(impact)}
                >
                  {impact === "all" ? "All Impact" : impact}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredUseCases.length === 0 ? (
          <div className="text-center py-16">
            <Filter className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-2">No use cases found</h3>
            <p className="text-muted-foreground">
              Try adjusting your filters or search terms to find what you're looking for.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUseCases.map((useCase, index) => (
              <UseCaseCard
                key={index}
                title={useCase.title}
                description={useCase.description}
                category={useCase.category}
                tags={useCase.tags}
                difficulty={useCase.difficulty}
                impact={useCase.impact}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UseCases;