
import React from 'react';
import { Book, UserLevel } from './types';

export const INITIAL_PROMPT_TEMPLATE = (level: string) => `
Role: You are an expert academic planner and career mentor for Maharashtra State Board science students.
Task: Create a detailed 2-year integrated study planner for Class XI PCMB students targeting XII State Board + MHT-CET 2027.
The student considers themselves: ${level}.

Required structure (JSON format):
{
  "year1": {
    "goal": "Build foundation in PCMB",
    "months": [
      { "month": "June", "subjects": {"Physics": "Units & Meas.", "Maths": "Trig"}, "focus": "Basics" }
    ]
  },
  "year2": {
    "goal": "Score 95%+ Board, 99 percentile CET",
    "months": []
  },
  "dailyRoutine": {
    "weekday": [{ "time": "6:00 AM", "activity": "Wake up" }],
    "weekend": []
  },
  "tips": [],
  "mistakes": [],
  "books": [
    { "subject": "Physics", "recommendations": ["State Board", "Target Pub", "Marvel"] }
  ]
}
Return ONLY valid JSON.
`;

export const RECOMMENDED_BOOKS: Book[] = [
  { subject: 'Physics', recommendations: ['Std XII State Board Textbook', 'Target Publications - Triumph Series', 'Navneet Digest', 'H.C. Verma (for concepts)'] },
  { subject: 'Chemistry', recommendations: ['Std XII State Board Textbook', 'Target Publications - Triumph Series', 'Arihant MHT-CET Series'] },
  { subject: 'Mathematics', recommendations: ['Std XII State Board Textbook', 'Target Publications - Triumph Series', 'Target Solutions for Board Problems'] },
  { subject: 'Biology', recommendations: ['Std XII State Board Textbook', 'Navneet / Target Publications'] },
];
