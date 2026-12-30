import { InputType, Field, ID } from '@nestjs/graphql';
import { VideoStyle, AspectRatio } from '../schemas/video.schema';

@InputType()
export class GenerateVideoInput {
  @Field({ nullable: true })
  stampJobId?: string;

  @Field()
  beforeImageUrl: string;

  @Field()
  afterImageUrl: string;

  @Field(() => VideoStyle)
  style: VideoStyle;

  @Field(() => AspectRatio)
  aspectRatio: AspectRatio;

  @Field({ nullable: true })
  narrationScript?: string;
}