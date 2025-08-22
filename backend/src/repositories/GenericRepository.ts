import { Model, Document, FilterQuery } from 'mongoose';

export class GenericRepository<T extends Document> {
  constructor(protected model: Model<T>) {}

  async findOne(filter: FilterQuery<T>): Promise<T | null> {
    return this.model.findOne(filter).exec();
  }

  async findAll(filter: FilterQuery<T> = {}): Promise<T[]> {
    return this.model.find(filter).exec();
  }

  async create(data: Partial<T>): Promise<T> {
    const newItem = new this.model(data);
    return newItem.save();
  }

  async update(filter: FilterQuery<T>, updateData: Partial<T>): Promise<T | null> {
    return this.model.findOneAndUpdate(filter, updateData, { new: true }).exec();
  }

  async delete(filter: FilterQuery<T>): Promise<T | null> {
    return this.model.findOneAndDelete(filter).exec();
  }
}
