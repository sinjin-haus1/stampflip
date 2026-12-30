import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { VideoStyle } from './schemas/video.schema';

@Injectable()
export class VideoGeneratorService {
  private readonly OUTPUT_DIR = path.join(process.cwd(), 'public', 'videos');

  constructor() {
    if (!fs.existsSync(this.OUTPUT_DIR)) {
      fs.mkdirSync(this.OUTPUT_DIR, { recursive: true });
    }
  }

  async generateVideo(
    beforeImageUrl: string,
    afterImageUrl: string,
    style: VideoStyle,
    aspectRatio: string,
    narrationUrl?: string,
  ): Promise<string> {
    console.log(`[VideoGenerator] Starting generation:
      Style: ${style}
      Aspect Ratio: ${aspectRatio}
      Before: ${beforeImageUrl}
      After: ${afterImageUrl}
      Narration: ${narrationUrl || 'none'}
    `);

    // Simulated video generation - in production, this would use FFmpeg
    // to stitch together images with text overlays and narration

    const outputFilename = `video_${Date.now()}.mp4`;
    const outputPath = path.join(this.OUTPUT_DIR, outputFilename);

    // Create a placeholder file to simulate video output
    fs.writeFileSync(outputPath, Buffer.from('placeholder-video'));

    // In production, FFmpeg command would look like:
    // ffmpeg -framerate 1/3 -i before.jpg -framerate 1/3 -i after.jpg \
    //   -i narration.mp3 -vf "scale=1080:1920" \
    //   -shortest -pix_fmt yuv420p output.mp4

    const videoUrl = `/videos/${outputFilename}`;
    console.log(`[VideoGenerator] Video generated: ${videoUrl}`);

    return videoUrl;
  }

  getTrendingCaption(style: VideoStyle, jobType: string, stampPattern: string): string {
    const captionTemplates = {
      [VideoStyle.PATIO_REVEAL]: [
        `From bare dirt to a stamped patio in one day 🪨 #stampedconcrete #concretepatio`,
        `This slab was cracked. Now look at it 👀 #stampedconcrete #beforeandafter`,
        `Watch the whole patio come together 🔥 #concretepatio #satisfyingprocess`,
      ],
      [VideoStyle.DRONE_TRANSFORM]: [
        `Straight down, dirt yard to finished patio 🚁 #stampedconcrete #patiodesign`,
        `Drone reveal of a full backyard concrete build-out 🔥 #concretepatio #stampedconcrete`,
        `From the air you can see the whole transformation 👀 #patiodesign #beforeandafter`,
      ],
      [VideoStyle.STAMP_DETAIL]: [
        `Close-up on that stamp pattern ✨ #stampedconcrete #satisfyingprocess`,
        `Nobody else lays mats like this 👀 #stampedconcrete #beforeandafter`,
        `Every mat rolled and every joint cut 🪨 #stampedconcrete #concretepatio`,
      ],
      [VideoStyle.COLOR_SEAL]: [
        `One coat of color, whole new patio 🎨 #stampedconcrete #concretepatio`,
        `Faded gray to rich color 👀 #stampedconcrete #patiodesign`,
        `This surface was tired. Now look at it ✨ #concretepatio #beforeandafter`,
      ],
      [VideoStyle.BEFORE_AFTER]: [
        `Same patio. Brand new concrete 👇 #beforeandafter #stampedconcrete`,
        `This one hit different 🔥 #concretepatio #beforeandafter`,
        `Wait for it… 😏 #stampedconcrete #patiodesign`,
      ],
      [VideoStyle.FULL_PROJECT_REVEAL]: [
        `Full project reveal ✨ #stampedconcrete #concretepatio`,
        `From dirt and weeds to a finished patio 🔥 #patiodesign #beforeandafter`,
        `Every square foot, one job 🌟 #stampedconcrete #homeimprovement`,
      ],
    };

    const templates = captionTemplates[style] || captionTemplates[VideoStyle.BEFORE_AFTER];
    return templates[Math.floor(Math.random() * templates.length)];
  }
}
