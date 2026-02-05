import { Budget } from "@/app/generated/prisma/client";
import prisma from "@/lib/prisma";

export class BudgetRepository {
  async findByBudget(id: number): Promise<Budget | null> {
    return prisma.budget.findUnique({ where: { id } })
  }

  async findBudgetByOwner(ownerId: number): Promise<Budget[]> {
    return prisma.budget.findMany({ where: {ownerId} })
  }

  async create(data: {
    description: string;
    value: number;
    ownerId: number;
  }): Promise<Budget> {
    return prisma.budget.create({ data });
  }
}
