
export interface StudyPlan {
  year1: YearPlan;
  year2: YearPlan;
  dailyRoutine: Routine;
  tips: string[];
  mistakes: string[];
  books: Book[];
}

export interface YearPlan {
  goal: string;
  months: MonthSyllabus[];
}

export interface MonthSyllabus {
  month: string;
  subjects: {
    [key: string]: string;
  };
  focus: string;
}

export interface Routine {
  weekday: TimeSlot[];
  weekend: TimeSlot[];
}

export interface TimeSlot {
  time: string;
  activity: string;
}

export interface Book {
  subject: string;
  recommendations: string[];
}

export enum UserLevel {
  BEGINNER = 'Weak',
  AVERAGE = 'Average',
  ADVANCED = 'Strong'
}
