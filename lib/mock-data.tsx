export const lectureBlueprint = {
  title: "Introduction to Machine Learning",
  sections: [
    {
      id: "section-1",
      title: "1. Fundamentals of ML",
      subsections: [
        { 
          id: "sub-1-1", 
          title: "What is Machine Learning?", 
          timestamp: "00:00",
          summary: "Machine learning is a subset of artificial intelligence that involves training algorithms to learn from data and make predictions. It focuses on enabling computers to learn without being explicitly programmed for specific tasks. Key components include data, algorithms, and models. The goal is to generalize and perform well on unseen data. This section introduces the core concepts and importance of ML."
        },
        { 
          id: "sub-1-2", 
          title: "Types of Learning", 
          timestamp: "03:45",
          summary: "There are three main types of learning: supervised, unsupervised, and reinforcement learning. Supervised learning involves labeled data, while unsupervised deals with unlabeled data patterns. Reinforcement learning is about agents learning through rewards and penalties. Each type has specific use cases and algorithms. Understanding these distinctions is crucial for selecting the right approach."
        },
        { 
          id: "sub-1-3", 
          title: "Supervised vs Unsupervised", 
          timestamp: "07:20",
          summary: "This subsection delves deeper into the comparison between supervised and unsupervised learning. It contrasts their input data requirements and output goals. Examples like classification for supervised and clustering for unsupervised are discussed. The trade-offs between data labeling costs and model capabilities are highlighted. Real-world scenarios for each are provided." 
        },
      ],
    },
    {
      id: "section-2",
      title: "2. Key Algorithms",
      subsections: [
        { 
          id: "sub-2-1", 
          title: "Linear Regression", 
          timestamp: "12:00",
          summary: "Linear regression is a foundational algorithm used for predicting continuous values. It models the relationship between dependent and independent variables with a straight line. The concept of minimizing the sum of squared errors is explained. It is simple, interpretable, and widely used for forecasting. Limitations regarding non-linear relationships are also noted." 
        },
        { 
          id: "sub-2-2", 
          title: "Decision Trees", 
          timestamp: "18:30",
          summary: "Decision trees are versatile algorithms used for both classification and regression tasks. They split data into subsets based on feature values, creating a tree-like structure. Concepts like root nodes, branches, and leaf nodes are defined. They are easy to visualize and interpret but can be prone to overfitting. Pruning techniques are mentioned to improve generalization." 
        },
        { 
          id: "sub-2-3", 
          title: "Neural Networks Intro", 
          timestamp: "24:15",
          summary: "This section introduces neural networks, inspired by the biological neurons in the human brain. It explains the structure of input, hidden, and output layers. The role of weights, biases, and activation functions is described. Neural networks are powerful for complex tasks like image and speech recognition. The concept of deep learning is briefly touched upon." 
        },
      ],
    },
    {
      id: "section-3",
      title: "3. Practical Applications",
      subsections: [
        { 
          id: "sub-3-1", 
          title: "Image Recognition", 
          timestamp: "32:00",
          summary: "Image recognition is a prominent application of machine learning, particularly using Convolutional Neural Networks (CNNs). It involves identifying objects, people, or text within images. Applications range from facial recognition to medical imaging analysis. The process of feature extraction and classification in images is outlined. Challenges like varying lighting and occlusion are discussed." 
        },
        { 
          id: "sub-3-2", 
          title: "Natural Language Processing", 
          timestamp: "38:45",
          summary: "Natural Language Processing (NLP) enables computers to understand, interpret, and generate human language. Techniques include tokenization, sentiment analysis, and machine translation. Recent advancements with transformers and large language models are highlighted. NLP is used in chatbots, virtual assistants, and text summarization. The complexity of ambiguity/context in language is a key challenge." 
        },
        { 
          id: "sub-3-3", 
          title: "Recommendation Systems", 
          timestamp: "45:20",
          summary: "Recommendation systems predict user preferences to suggest relevant items like movies or products. They utilize techniques like collaborative filtering and content-based filtering. The importance of personalization in user experience is emphasized. Major platforms like Netflix and Amazon rely heavily on these systems. The 'cold start' problem for new users or items is mentioned." 
        },
      ],
    },
    {
      id: "section-4",
      title: "4. Best Practices",
      subsections: [
        { 
          id: "sub-4-1", 
          title: "Data Preprocessing", 
          timestamp: "52:00",
          summary: "Data preprocessing is a critical step to clean and format raw data for modeling. Steps include handling missing values, scaling features, and encoding categorical variables. Good data quality directly correlates with better model performance. Techniques like normalization and standardization are explained. The phrase 'garbage in, garbage out' encapsulates the importance of this phase." 
        },
        { 
          id: "sub-4-2", 
          title: "Model Evaluation", 
          timestamp: "58:30",
          summary: "Model evaluation involves assessing how well a model performs on unseen data. diverse metrics are used depending on the task, such as accuracy, precision, recall, and F1-score. The concept of splitting data into training, validation, and test sets is vital. Cross-validation is introduced as a robust method for estimation. Understanding these metrics helps in selecting the best model." 
        },
        { 
          id: "sub-4-3", 
          title: "Avoiding Overfitting", 
          timestamp: "64:15",
          summary: "Overfitting occurs when a model learns noise instead of the underlying pattern, performing poorly on new data. Techniques to prevent this include regularization (L1, L2), dropout, and early stopping. Use of more training data and simpler models can also help. The bias-variance trade-off is discussed in this context. Balancing model complexity is key to generalizability." 
        },
      ],
    },
  ],
}

export const flashcardsData = [
  {
    id: 1,
    question: "What is Machine Learning?",
    answer: "A subset of AI that enables systems to learn and improve from experience without being explicitly programmed.",
  },
  {
    id: 2,
    question: "Supervised Learning",
    answer: "Learning from labeled data where the algorithm learns to map inputs to known outputs.",
  },
  {
    id: 3,
    question: "What is Overfitting?",
    answer: "When a model learns the training data too well, including noise, and performs poorly on new data.",
  },
  {
    id: 4,
    question: "Neural Network",
    answer: "Computing systems inspired by biological neural networks, consisting of interconnected nodes (neurons) organized in layers.",
  },
  {
    id: 5,
    question: "Feature Engineering",
    answer: "The process of using domain knowledge to select and transform variables to improve model performance.",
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
