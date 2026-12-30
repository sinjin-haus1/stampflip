import { VideoGeneratorService } from './video-generator.service';
import { VideoStyle, AspectRatio } from './schemas/video.schema';

describe('VideoGeneratorService', () => {
  let service: VideoGeneratorService;

  beforeEach(() => {
    service = new VideoGeneratorService();
  });

  it('produces a trending caption with concrete hashtags', () => {
    const caption = service.getTrendingCaption(
      VideoStyle.DRONE_TRANSFORM,
      'INSTALL',
      'ASHLAR',
    );
    expect(caption).toMatch(/#stampedconcrete|#concretepatio|#patiodesign/);
  });

  it('produces a caption for every video style', () => {
    for (const style of Object.values(VideoStyle)) {
      const caption = service.getTrendingCaption(style, 'INSTALL', 'ASHLAR');
      expect(caption.length).toBeGreaterThan(10);
      expect(caption).toContain('#');
    }
  });

  it('never emits cabinet refinishing hashtags', () => {
    for (const style of Object.values(VideoStyle)) {
      const caption = service.getTrendingCaption(style, 'INSTALL', 'ASHLAR');
      expect(caption).not.toMatch(/#concreterefinishing|#concretepainting|#kitchenconcrete/i);
    }
  });

  it('accepts every aspect ratio used by short-form platforms', () => {
    expect(Object.values(AspectRatio)).toEqual(
      expect.arrayContaining(['R9_16', 'R1_1', 'R16_9']),
    );
  });
});
