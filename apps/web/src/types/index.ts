
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export interface HealthMetric {
  id: string;
  type: "weight" | "calories" | "water" | "activity";
  value: number;
  unit: string;
  date: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  duration: number;
  calories: number;
  date: string;
}

export interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  deadline: string;
  completed: boolean;
}

export interface StatCardData {
  title: string;
  value: string;
  unit: string;
  note: string;
}
