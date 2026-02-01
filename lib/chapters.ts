export interface Chapter {
  slug: string;
  title: string;
  description: string;
  number: number;
  tags?: string[];
  lastUpdated?: string;
}

const tagsByChapter: Record<number, string[]> = {
  1: ['Intro', 'History', 'Setup'],
  2: ['Deployment', 'Production', 'Tools'],
  3: ['Ethics', 'Bias', 'Society'],
  4: ['MNIST', 'SGD', 'Foundations'],
  5: ['Vision', 'Classification', 'CNN'],
  6: ['Vision', 'Multi-label', 'Regression'],
  7: ['Vision', 'Advanced', 'Augmentation'],
  8: ['Tabular', 'Collaborative Filtering', 'Embeddings'],
  9: ['Tabular', 'Random Forests', 'Ensembling'],
  10: ['NLP', 'RNN', 'LSTM'],
  11: ['Data API', 'Mid-level', 'Custom'],
  12: ['NLP', 'Language Models', 'Scratch'],
  13: ['CNN', 'Convolutions', 'Pooling'],
  14: ['CNN', 'ResNet', 'Skip Connections'],
  15: ['Architecture', 'U-Net', 'GAN'],
  16: ['Training', 'Optimizers', 'Callbacks'],
  17: ['Foundations', 'Backprop', 'Layers'],
  18: ['Interpretabilty', 'CAM', 'Grad-CAM'],
  19: ['Fastai Internals', 'Learner', 'API'],
  20: ['Conclusion', 'Next Steps'],
};

export const chapters: Chapter[] = [
  {
    slug: '01_intro',
    title: 'Chapter 1: Your Deep Learning Journey',
    description: 'Introduction to deep learning, neural networks, and the fastai library.',
    number: 1,
    tags: tagsByChapter[1],
    lastUpdated: 'Oct 24, 2023',
  },
  {
    slug: '02_production',
    title: 'Chapter 2: From Model to Production',
    description: 'Learn how to deploy deep learning models in production environments.',
    number: 2,
    tags: tagsByChapter[2],
    lastUpdated: 'Oct 25, 2023',
  },
  {
    slug: '03_ethics',
    title: 'Chapter 3: Data Ethics',
    description: 'Exploring ethical considerations in AI and machine learning.',
    number: 3,
  },
  {
    slug: '04_mnist_basics',
    title: 'Chapter 4: Under the Hood: Training a Digit Classifier',
    description: 'Building a digit classifier from scratch using MNIST dataset.',
    number: 4,
  },
  {
    slug: '05_pet_breeds',
    title: 'Chapter 5: Image Classification',
    description: 'Pet breed classification and image classification techniques.',
    number: 5,
  },
  {
    slug: '06_multicat',
    title: 'Chapter 6: Other Computer Vision Problems',
    description: 'Multi-label classification and regression in computer vision.',
    number: 6,
  },
  {
    slug: '07_sizing_and_tta',
    title: 'Chapter 7: Training a State-of-the-Art Model',
    description: 'Progressive resizing, test time augmentation, and mixup.',
    number: 7,
  },
  {
    slug: '08_collab',
    title: 'Chapter 8: Collaborative Filtering Deep Dive',
    description: 'Building recommendation systems using collaborative filtering.',
    number: 8,
  },
  {
    slug: '09_tabular',
    title: 'Chapter 9: Tabular Modeling Deep Dive',
    description: 'Deep learning for tabular data and structured data analysis.',
    number: 9,
  },
  {
    slug: '10_nlp',
    title: 'Chapter 10: NLP Deep Dive: RNNs',
    description: 'Natural language processing with recurrent neural networks.',
    number: 10,
  },
  {
    slug: '11_midlevel_data',
    title: 'Chapter 11: Data Munging with fastai\'s Mid-Level API',
    description: 'Advanced data processing using fastai\'s mid-level API.',
    number: 11,
  },
  {
    slug: '12_nlp_dive',
    title: 'Chapter 12: A Language Model from Scratch',
    description: 'Building a language model from the ground up.',
    number: 12,
  },
  {
    slug: '13_convolutions',
    title: 'Chapter 13: Convolutional Neural Networks',
    description: 'Understanding CNNs and how they process images.',
    number: 13,
  },
  {
    slug: '14_resnet',
    title: 'Chapter 14: ResNets',
    description: 'Deep dive into residual networks and skip connections.',
    number: 14,
  },
  {
    slug: '15_arch_details',
    title: 'Chapter 15: Application Architectures Deep Dive',
    description: 'Exploring various neural network architectures in detail.',
    number: 15,
  },
  {
    slug: '16_accel_sgd',
    title: 'Chapter 16: The Training Process',
    description: 'Optimizers, learning rate scheduling, and training techniques.',
    number: 16,
  },
  {
    slug: '17_foundations',
    title: 'Chapter 17: A Neural Net from the Foundations',
    description: 'Building neural networks from scratch with pure Python.',
    number: 17,
  },
  {
    slug: '18_CAM',
    title: 'Chapter 18: CNN Interpretation with CAM',
    description: 'Class Activation Maps and interpreting CNN predictions.',
    number: 18,
  },
  {
    slug: '19_learner',
    title: 'Chapter 19: A fastai Learner from Scratch',
    description: 'Understanding the Learner class by building it yourself.',
    number: 19,
  },
  {
    slug: '20_conclusion',
    title: 'Chapter 20: Concluding Thoughts',
    description: 'Wrapping up and next steps in your deep learning journey.',
    number: 20,
  },
];

export function getChapterBySlug(slug: string): Chapter | undefined {
  return chapters.find((chapter) => chapter.slug === slug);
}

export function searchChapters(query: string): Chapter[] {
  const lowerQuery = query.toLowerCase();
  return chapters.filter(
    (chapter) =>
      chapter.title.toLowerCase().includes(lowerQuery) ||
      chapter.description.toLowerCase().includes(lowerQuery)
  );
}
