export const lectureBlueprint = {
  title: "Introduction to Machine Learning",
  sections: [
    {
      id: "section-1",
      title: "1. Fundamentals of ML",
      subsections: [
        { id: "sub-1-1", title: "What is Machine Learning?", timestamp: "00:00" },
        { id: "sub-1-2", title: "Types of Learning", timestamp: "03:45" },
        { id: "sub-1-3", title: "Supervised vs Unsupervised", timestamp: "07:20" },
      ],
    },
    {
      id: "section-2",
      title: "2. Key Algorithms",
      subsections: [
        { id: "sub-2-1", title: "Linear Regression", timestamp: "12:00" },
        { id: "sub-2-2", title: "Decision Trees", timestamp: "18:30" },
        { id: "sub-2-3", title: "Neural Networks Intro", timestamp: "24:15" },
      ],
    },
    {
      id: "section-3",
      title: "3. Practical Applications",
      subsections: [
        { id: "sub-3-1", title: "Image Recognition", timestamp: "32:00" },
        { id: "sub-3-2", title: "Natural Language Processing", timestamp: "38:45" },
        { id: "sub-3-3", title: "Recommendation Systems", timestamp: "45:20" },
      ],
    },
    {
      id: "section-4",
      title: "4. Best Practices",
      subsections: [
        { id: "sub-4-1", title: "Data Preprocessing", timestamp: "52:00" },
        { id: "sub-4-2", title: "Model Evaluation", timestamp: "58:30" },
        { id: "sub-4-3", title: "Avoiding Overfitting", timestamp: "64:15" },
      ],
    },
  ],
}

export const flashcardsData = [
  {
    id: 1,
    frontHTML: "<div class='flex items-center justify-center h-full p-6 text-center'><h3 class='text-xl font-semibold'>What is Machine Learning?</h3></div>",
    backHTML: "<div class='flex items-center justify-center h-full p-6 text-center'><p>A subset of AI that enables systems to learn and improve from experience without being explicitly programmed.</p></div>",
  },
  {
    id: 2,
    frontHTML: "<div class='flex items-center justify-center h-full p-6 text-center'><h3 class='text-xl font-semibold'>Supervised Learning</h3></div>",
    backHTML: "<div class='flex items-center justify-center h-full p-6 text-center'><p>Learning from labeled data where the algorithm learns to map inputs to known outputs.</p></div>",
  },
  {
    id: 3,
    frontHTML: "<div class='flex items-center justify-center h-full p-6 text-center'><h3 class='text-xl font-semibold'>What is Overfitting?</h3></div>",
    backHTML: "<div class='flex items-center justify-center h-full p-6 text-center'><p>When a model learns the training data too well, including noise, and performs poorly on new data.</p></div>",
  },
  {
    id: 4,
    frontHTML: "<div class='flex items-center justify-center h-full p-6 text-center'><h3 class='text-xl font-semibold'>Neural Network</h3></div>",
    backHTML: "<div class='flex items-center justify-center h-full p-6 text-center'><p>Computing systems inspired by biological neural networks, consisting of interconnected nodes (neurons) organized in layers.</p></div>",
  },
  {
    id: 5,
    frontHTML: "<div class='flex items-center justify-center h-full p-6 text-center'><h3 class='text-xl font-semibold'>Feature Engineering</h3></div>",
    backHTML: "<div class='flex items-center justify-center h-full p-6 text-center'><p>The process of using domain knowledge to select and transform variables to improve model performance.</p></div>",
  },
]

export const knowledgeMapNodes = [
  { id: "1", position: { x: 400, y: 0 }, data: { label: "Machine Learning" }, type: "input" },
  { id: "2", position: { x: 150, y: 100 }, data: { label: "Supervised" } },
  { id: "3", position: { x: 400, y: 100 }, data: { label: "Unsupervised" } },
  { id: "4", position: { x: 650, y: 100 }, data: { label: "Reinfortic" } },
  { id: "5", position: { x: 50, y: 200 }, data: { label: "Regression" } },
  { id: "6", position: { x: 200, y: 200 }, data: { label: "Classification" } },
  { id: "7", position: { x: 350, y: 200 }, data: { label: "Clustering" } },
  { id: "8", position: { x: 500, y: 200 }, data: { label: "Dimensionality Reduction" } },
  { id: "9", position: { x: 650, y: 200 }, data: { label: "Q-Learning" } },
  { id: "10", position: { x: 50, y: 300 }, data: { label: "Linear Regression" } },
  { id: "11", position: { x: 200, y: 300 }, data: { label: "Decision Trees" } },
  { id: "12", position: { x: 350, y: 300 }, data: { label: "K-Means" } },
]

export const knowledgeMapEdges = [
  { id: "e1-2", source: "1", target: "2", animated: true },
  { id: "e1-3", source: "1", target: "3", animated: true },
  { id: "e1-4", source: "1", target: "4", animated: true },
  { id: "e2-5", source: "2", target: "5" },
  { id: "e2-6", source: "2", target: "6" },
  { id: "e3-7", source: "3", target: "7" },
  { id: "e3-8", source: "3", target: "8" },
  { id: "e4-9", source: "4", target: "9" },
  { id: "e5-10", source: "5", target: "10" },
  { id: "e6-11", source: "6", target: "11" },
  { id: "e7-12", source: "7", target: "12" },
]

export const mockChatResponses = [
  {
    text: "Great question! Machine Learning is introduced at the beginning of this lecture. The professor explains that it's a subset of AI that enables computers to learn from data. You can find this explanation at ",
    timestamp: "00:00",
    timestampText: "00:00",
  },
  {
    text: "The difference between supervised and unsupervised learning is covered in detail. In supervised learning, we train with labeled data, while unsupervised learning finds patterns in unlabeled data. Check out ",
    timestamp: "07:20",
    timestampText: "07:20",
  },
  {
    text: "Neural networks are discussed in the Key Algorithms section. They're computing systems inspired by biological neural networks. The professor gives a great visual explanation at ",
    timestamp: "24:15",
    timestampText: "24:15",
  },
]
