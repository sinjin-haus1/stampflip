import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';

export enum JobType {
  INSTALL = 'INSTALL',
  REPLACE = 'REPLACE',
  RESURFACE = 'RESURFACE',
  SEAL = 'SEAL',
  STAMP = 'STAMP',
  REPAIR = 'REPAIR',
}

export enum StampPattern {
  ASHLAR = 'ASHLAR',
  BRICK = 'BRICK',
  FLAGSTONE = 'FLAGSTONE',
  FISH_SCALE = 'FISH_SCALE',
  WOOD_GRAIN = 'WOOD_GRAIN',
  STONE = 'STONE',
  PAVER = 'PAVER',
  SLAB = 'SLAB',
}

export enum ProjectStyle {
  PATIO = 'PATIO',
  DRIVEWAY = 'DRIVEWAY',
  WALKWAY = 'WALKWAY',
  ENTRYWAY = 'ENTRYWAY',
  COURTYARD = 'COURTYARD',
  POOL_DECK = 'POOL_DECK',
  COMMERCIAL = 'COMMERCIAL',
}

registerEnumType(JobType, { name: 'JobType' });
registerEnumType(StampPattern, { name: 'StampPattern' });
registerEnumType(ProjectStyle, { name: 'ProjectStyle' });

export type StampJobDocument = StampJob & Document;

@ObjectType()
@Schema({ timestamps: true })
export class StampJob {
  @Field(() => ID)
  _id: string;

  @Field()
  @Prop({ type: Types.ObjectId, ref: 'Account', required: true })
  accountId: string;

  @Field({ nullable: true })
  @Prop()
  beforeImageUrl: string;

  @Field({ nullable: true })
  @Prop()
  afterImageUrl: string;

  @Field(() => JobType)
  @Prop({ required: true, enum: JobType })
  jobType: JobType;

  @Field(() => StampPattern)
  @Prop({ required: true, enum: StampPattern })
  stampPattern: StampPattern;

  @Field(() => ProjectStyle)
  @Prop({ required: true, enum: ProjectStyle })
  projectStyle: ProjectStyle;

  @Field({ nullable: true })
  @Prop()
  description: string;

  @Field({ nullable: true })
  @Prop()
  location: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

export const StampJobSchema = SchemaFactory.createForClass(StampJob);
