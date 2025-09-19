import React, { useEffect, useRef, useState } from 'react';

const WaveformVisualizer = ({ audioUrl }) => {
  const canvasRef = useRef(null);
  const [audioData, setAudioData] = useState(null);

  useEffect(() => {
    if (audioUrl) {
      generateWaveform();
    }
  }, [audioUrl]);

  const generateWaveform = async () => {
    try {
      const response = await fetch(audioUrl);
      const arrayBuffer = await response.arrayBuffer();
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
      
      const channelData = audioBuffer.getChannelData(0);
      const samples = 200; // Number of bars in waveform
      const blockSize = Math.floor(channelData.length / samples);
      const filteredData = [];

      for (let i = 0; i < samples; i++) {
        let blockStart = blockSize * i;
        let sum = 0;
        for (let j = 0; j < blockSize; j++) {
          sum += Math.abs(channelData[blockStart + j]);
        }
        filteredData.push(sum / blockSize);
      }

      setAudioData(filteredData);
      drawWaveform(filteredData);
    } catch (error) {
      console.error('Error generating waveform:', error);
    }
  };

  const drawWaveform = (data) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);
    
    const barWidth = width / data.length;
    const maxHeight = height * 0.8;

    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, 'hsl(170, 70%, 45%)');
    gradient.addColorStop(1, 'hsl(170, 70%, 35%)');
    
    ctx.fillStyle = gradient;

    data.forEach((value, index) => {
      const barHeight = value * maxHeight;
      const x = index * barWidth;
      const y = (height - barHeight) / 2;
      
      ctx.fillRect(x, y, barWidth - 1, barHeight);
    });
  };

  return (
    <div className="w-full h-24 bg-gray-100 rounded-lg overflow-hidden">
      <canvas
        ref={canvasRef}
        width={800}
        height={96}
        className="w-full h-full"
      />
    </div>
  );
};

export default WaveformVisualizer;