import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { prompt, duration, aspectRatio } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Simulate video generation with a delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // For demo purposes, return a sample video URL
    // In production, this would call the actual Kling AI API
    const sampleVideos = [
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    ];

    const randomVideo = sampleVideos[Math.floor(Math.random() * sampleVideos.length)];

    return NextResponse.json({
      videoUrl: randomVideo,
      prompt,
      duration,
      aspectRatio,
      message: 'Video generated successfully! (Demo mode - using sample videos)',
    });
  } catch (error) {
    console.error('Error generating video:', error);
    return NextResponse.json(
      { error: 'Failed to generate video' },
      { status: 500 }
    );
  }
}
