import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { StampJobsService } from './stamp-jobs.service';
import { StampJobsResolver } from './stamp-jobs.resolver';
import { StampJob, StampJobSchema } from './schemas/stamp-job.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: StampJob.name, schema: StampJobSchema }]),
  ],
  providers: [StampJobsService, StampJobsResolver],
  exports: [StampJobsService],
})
export class StampJobsModule {}