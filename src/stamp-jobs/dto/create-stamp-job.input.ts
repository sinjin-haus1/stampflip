import { InputType, Field } from '@nestjs/graphql';
import { JobType, StampPattern, ProjectStyle } from '../schemas/stamp-job.schema';

@InputType()
export class CreateStampJobInput {
  @Field({ nullable: true })
  beforeImageUrl?: string;

  @Field({ nullable: true })
  afterImageUrl?: string;

  @Field(() => JobType)
  jobType: JobType;

  @Field(() => StampPattern)
  stampPattern: StampPattern;

  @Field(() => ProjectStyle)
  projectStyle: ProjectStyle;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  location?: string;
}
