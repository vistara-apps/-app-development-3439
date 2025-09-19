import React, { useEffect, useRef } from 'react';

const WaveformVisualizer = ({ audioLevel, isRecording, audioUrl }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const barsRef = useRef([]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const barCount = 32;
    const barWidth = canvas.width / barCount;

    // Initialize bars array
    if (barsRef.current.length === 0) {
      barsRef.current = new Array(barCount).fill(0);
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Create gradient
      const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
      gradient.addColorStop(0, 'hsl(170, 70%, 45%)');
      gradient.addColorStop(1, 'hsl(210, 90%, 50%)');

      for (let i = 0; i < barCount; i++) {
        if (isRecording) {
          // Animate based on audio level with some randomness
          const targetHeight = audioLevel * canvas.height * 0.8 + Math.random() * 20;
          barsRef.current[i] = barsRef.current[i] * 0.8 + targetHeight * 0.2;
        } else {
          // Static visualization for uploaded audio
          const staticHeight = Math.sin(Date.now() * 0.001 + i * 0.5) * 20 + 30;
          barsRef.current[i] = staticHeight;
        }

        const barHeight = Math.max(2, barsRef.current[i]);
        const x = i * barWidth + barWidth * 0.1;
        const y = (canvas.height - barHeight) / 2;

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth * 0.8, barHeight);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [audioLevel, isRecording]);

  return (
    <div className="bg-gray-900 rounded-lg p-4 overflow-hidden">
      <canvas
        ref={canvasRef}
        width={400}
        height={100}
        className="w-full h-16 sm:h-20"
        style={{ maxHeight: '80px' }}
      />
      <div className="text-center mt-2">
        <span className="text-gray-400 text-xs">
          {isRecording ? 'Live Audio Input' : 'Audio Waveform'}
        </span>
      </div>
    </div>
  );
};

export default WaveformVisualizer;