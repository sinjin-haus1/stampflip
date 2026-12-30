import { Injectable } from '@nestjs/common';

@Injectable()
export class TtsService {
  private readonly CONCRETE_HOOKS = {
    patioReveal: [
      'This slab was cracked and stained. Watch what it is now.',
      'Same patio. Brand new stamped concrete. Here it is.',
      'From bare dirt to a finished ashlar patio in one install.',
      'This is what a stamped concrete patio looks like when it is done right.',
    ],
    droneTransform: [
      'Watch this backyard from above.',
      'Straight down, dirt and weeds to a finished patio.',
      'Drone reveal of a full backyard concrete build-out.',
      'From the air you can see the whole transformation.',
    ],
    stampDetail: [
      'This is the part nobody else does.',
      'Every mat line rolled, every joint cut clean.',
      'Look at that stamp pattern up close.',
      'Stamped, edged, and cured right. That is how it is done.',
    ],
    colorSeal: [
      'One coat of color and a whole new patio.',
      'The old gray is gone. The color is locked in.',
      'This surface was faded. Now look at it.',
      'Color seal that survives the weather, not the bucket.',
    ],
    beforeAfter: [
      'Same patio. Different concrete. Let us show you.',
      'This transformation took two days.',
      'Cracked and weeds in, stamped and clean out.',
      'The neighbors will ask who did this.',
    ],
    fullProjectReveal: [
      'Full project reveal. Here it is.',
      'Every square foot, one job.',
      'This is what a concrete build looks like from start to finish.',
      'Full walkthrough of a yard that was brought back to life.',
    ],
  };

  async generateStampNarration(script: string, style: string): Promise<string> {
    const styleKey = style.toLowerCase().replace(/-/g, '');
    const hooks = this.CONCRETE_HOOKS[styleKey] || this.CONCRETE_HOOKS.beforeAfter;

    const narrationText = script || hooks[Math.floor(Math.random() * hooks.length)];

    console.log(`[TTS] Generating narration: ${narrationText}`);

    // In production this calls the ElevenLabs / OpenAI TTS API and returns an audio URL.
    return `https://stampflip-assets.com/narrations/${Date.now()}.mp3`;
  }

  getHookForStyle(style: string): string {
    const hooks =
      this.CONCRETE_HOOKS[style as keyof typeof this.CONCRETE_HOOKS] ||
      this.CONCRETE_HOOKS.beforeAfter;
    return hooks[Math.floor(Math.random() * hooks.length)];
  }
}
