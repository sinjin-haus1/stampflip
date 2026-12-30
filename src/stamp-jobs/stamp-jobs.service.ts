import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { StampJob, StampJobDocument } from './schemas/stamp-job.schema';
import { CreateStampJobInput } from './dto/create-stamp-job.input';

@Injectable()
export class StampJobsService {
  constructor(
    @InjectModel(StampJob.name) private stampJobModel: Model<StampJobDocument>,
  ) {}

  async create(input: CreateStampJobInput, accountId: string): Promise<StampJob> {
    const job = new this.stampJobModel({
      ...input,
      accountId: accountId,
    });
    return job.save();
  }

  async findAllByAccount(accountId: string): Promise<StampJob[]> {
    return this.stampJobModel
      .find({ accountId: accountId })
      .sort({ createdAt: -1 })
      .exec();
  }

  async findById(id: string): Promise<StampJob> {
    const result: any = await this.stampJobModel.findById(id).exec();
    return result;
  }
}
