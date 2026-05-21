export interface BilingualText {
  en: string;
  ur: string;
}

export interface LearningOutcome {
  en: string;
  ur: string;
}

export interface TimelineEntry {
  period: string;
  civilization: BilingualText;
  contribution: BilingualText;
}

export interface Formula {
  expression_en: string;  // نئی کی (English Expression)
  expression_ur: string;
  expression: string;
  note_en: string;
  note_ur: string;
}

export interface Step {
  en: string;
  ur: string;
}

export interface Example {
  problem: BilingualText;
  steps: Step[];
}

export interface ApplicationSubtopic {
  id: string;
  section: string;
  title: BilingualText;
  explanation: BilingualText;
  formulas: Formula[];
  example: Example;
}

export interface Property {
  name: BilingualText;
  formula: string;
  example: string;
}

export interface PropertyGroup {
  additive?: Property[];
  multiplicative?: Property[];
  distributive?: Property[];
  equality?: Property[];
  order?: Property[];
}

export interface KeyPoint {
  en: string;
  ur: string;
}

export interface RadicalLaw {
  law: string;
  note_en: string;
  note_ur: string;
}

export interface TopicLaws {
  radical?: RadicalLaw[];
  indices?: RadicalLaw[];
}

export interface Topic {
  id: string;
  section: string;
  title: BilingualText;
  explanation: BilingualText;
  key_points?: KeyPoint[];
  properties?: PropertyGroup;
  laws?: TopicLaws;        // ← add karo
  notes?: BilingualText[]; // ← yeh bhi JSON mein tha
  textbook_example?: {
    number: string;
    problem: BilingualText;
    hint?: BilingualText;
    steps: Step[];
  };
  textbook_example_2?: {
    number: string;
    problem: BilingualText;
    steps: Step[];
  };
}

export interface Exercise {
  id: number;
  question: BilingualText;
  answer: BilingualText;
}

export interface Resource {
  type: string;
  platform: string;
  title: BilingualText;
  url: string;
  description: BilingualText;
  search_query?: string;
}

export interface Definition {
  id: number;
  topic: BilingualText;
  definition: BilingualText;
  explanation: BilingualText;
  example: BilingualText;
  exam_priority: string;   // e.g. "high" | "medium" | "low"
  category: string;
}

export interface Chapter {
  grade: number;
  unit_number: number;
  title: BilingualText;
  intro: {
    en: string;
    ur: string;
    learning_outcomes: LearningOutcome[];
  };
  history: {
    summary: BilingualText;
    timeline: TimelineEntry[];
  };
  applications: {
    title: BilingualText;
    overview: BilingualText;
    fields: BilingualText[];
    subtopics: ApplicationSubtopic[];
  };
  topics: Topic[];
  definations: Definition[];
  exercises: Exercise[];
  resources: Resource[];
  quick_revision: {
    points: BilingualText[];
  };
  review_exercise?: ReviewExercise;  // ← add kiya
  faqs?: Faq[];                      // ← add kiya
}

export interface ChapterFile {
  chapter: Chapter;
}

export interface ChapterMeta {
  id: number;
  number: number;
  title: string;
  titleUr: string;
  available: boolean;
  color: string;
  icon: string;
}

export interface ReviewPart {
  part: string;
  number?: string;
  answer?: string;
  verified?: boolean;
  steps: {
    step: BilingualText;
    reason: BilingualText;
    deep_reasoning?: BilingualText;
  }[];
}

export interface ReviewQuestion {
  q_no: number;
  problem: BilingualText;
  parts: ReviewPart[];
  steps?: Step[];      // ← add
  answer?: string;     // ← add
}

export interface ReviewExercise {
  exercise: string;
  questions: ReviewQuestion[];

}

export interface Faq {
  id: number;
  question: BilingualText;
  answer: BilingualText;
}
