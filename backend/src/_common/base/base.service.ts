// base.service.ts
import type { FindOneOptions, ObjectLiteral, Repository } from "typeorm";

export abstract class BaseService<T extends ObjectLiteral> {
  constructor(protected readonly repository: Repository<T>) {}

  async findOne(id: string, options?: FindOneOptions<T>): Promise<T | null> {
    return this.repository.findOne({
      where: { id } as any,
      ...options,
    });
  }
  async findOneOrFail(id: string, options?: FindOneOptions<T>): Promise<T> {
    return this.repository.findOneOrFail({
      where: { id } as any,
      ...options,
    });
  }

  async findAll(options?: FindOneOptions<T>): Promise<T[]> {
    return this.repository.find(options);
  }
}
