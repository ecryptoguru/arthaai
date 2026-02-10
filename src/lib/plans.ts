export const PLAN_CONFIG = {
  FREE: { name: "Free", price: 0, monthlyLimit: 3, features: ["3 AI stock analyses", "Basic chat interface", "Email support"] },
  PRO: { name: "Pro", price: 499, monthlyLimit: 100, features: ["100 AI analyses/month", "Full chat history", "Priority support", "Advanced insights"] },
  ELITE: { name: "Elite", price: 999, monthlyLimit: 250, features: ["250 AI analyses/month", "Full chat history", "Dedicated support", "Advanced insights", "Early access to features"] },
} as const;

export type PlanKey = keyof typeof PLAN_CONFIG;
