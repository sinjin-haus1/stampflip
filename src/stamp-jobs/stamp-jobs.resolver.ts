import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { StampJobsService } from './stamp-jobs.service';
import { StampJob } from './schemas/stamp-job.schema';
import { CreateStampJobInput } from './dto/create-stamp-job.input';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Resolver(() => StampJob)
export class StampJobsResolver {
  constructor(private stampJobsService: StampJobsService) {}

  @Mutation(() => StampJob)
  @UseGuards(GqlAuthGuard)
  async createStampJob(
    @Args('input') input: CreateStampJobInput,
    @CurrentUser() user,
  ): Promise<StampJob> {
    return this.stampJobsService.create(input, user._id);
  }

  @Query(() => [StampJob])
  @UseGuards(GqlAuthGuard)
  async myStampJobs(@CurrentUser() user): Promise<StampJob[]> {
    return this.stampJobsService.findAllByAccount(user._id);
  }

  @Query(() => StampJob, { nullable: true })
  @UseGuards(GqlAuthGuard)
  async stampJob(@Args('id', { type: () => ID }) id: string): Promise<StampJob> {
    return this.stampJobsService.findById(id);
  }
}