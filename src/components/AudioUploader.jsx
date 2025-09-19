import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Upload, Play, Pause } from 'lucide-react';
import WaveformVisualizer from './WaveformVisualizer';

const AudioUploader = ({ onAudioTranslation, isTranslating, disabled }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  
  const mediaRecorderRef = useRef(null);
  const audioRef = useRef(null);
  const streamRef = useRef(null);
  const intervalRef = useRef(null);
  const analyserRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        } 
      });
      
      streamRef.current = stream;
      
      // Set up audio analysis
      const audioContext = new AudioContext();
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(stream);
      microphone.connect(analyser);
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      
      // Monitor audio level
      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const updateAudioLevel = () => {
        if (analyserRef.current) {
          analyserRef.current.getByteFrequencyData(dataArray);
          const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
          setAudioLevel(average / 255);
          requestAnimationFrame(updateAudioLevel);
        }
      };
      updateAudioLevel();

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const chunks = [];
      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data);
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        audioContext.close();
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      intervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setIsRecording(false);
    setAudioLevel(0);
    analyserRef.current = null;
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setAudioBlob(file);
      setAudioUrl(URL.createObjectURL(file));
    }
  };

  const togglePlayback = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTranslate = () => {
    if (audioBlob) {
      onAudioTranslation(audioBlob);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-surface rounded-xl shadow-card p-6 sm:p-8">
      <h2 className="text-xl sm:text-2xl font-semibold text-text-primary mb-6">
        Upload or Record Audio
      </h2>
      
      {/* Recording Section */}
      <div className="space-y-6">
        {/* Record Button */}
        <div className="flex flex-col items-center space-y-4">
          <button
            onClick={isRecording ? stopRecording : startRecording}
            disabled={disabled}
            className={`
              relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full
              transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
              ${isRecording 
                ? 'bg-red-500 hover:bg-red-600 recording-pulse' 
                : 'bg-accent hover:bg-teal-600'
              }
            `}
          >
            {isRecording ? (
              <MicOff className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
            ) : (
              <Mic className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
            )}
          </button>
          
          {isRecording && (
            <div className="text-center animate-fade-in">
              <div className="text-red-500 font-medium">Recording...</div>
              <div className="text-text-secondary text-sm">{formatTime(recordingTime)}</div>
            </div>
          )}
        </div>

        {/* Waveform Visualizer */}
        {(isRecording || audioBlob) && (
          <div className="mt-6">
            <WaveformVisualizer 
              audioLevel={audioLevel} 
              isRecording={isRecording}
              audioUrl={audioUrl}
            />
          </div>
        )}

        {/* File Upload */}
        <div className="text-center">
          <div className="text-text-secondary mb-4">or</div>
          <input
            type="file"
            accept="audio/*"
            onChange={handleFileUpload}
            ref={fileInputRef}
            className="hidden"
            disabled={disabled}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            className="flex items-center space-x-2 mx-auto px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Upload className="h-5 w-5 text-text-secondary" />
            <span className="text-text-secondary">Upload Audio File</span>
          </button>
        </div>

        {/* Audio Preview */}
        {audioUrl && (
          <div className="bg-gray-50 rounded-lg p-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={togglePlayback}
                  className="p-2 bg-primary text-white rounded-full hover:bg-blue-600 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                </button>
                <span className="text-text-secondary text-sm">Audio Preview</span>
              </div>
              
              <button
                onClick={handleTranslate}
                disabled={isTranslating || disabled}
                className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isTranslating ? 'Translating...' : 'Translate'}
              </button>
            </div>
            
            <audio
              ref={audioRef}
              src={audioUrl}
              onEnded={() => setIsPlaying(false)}
              className="hidden"
            />
          </div>
        )}

        {disabled && (
          <div className="text-center text-red-500 text-sm bg-red-50 p-3 rounded-lg">
            You have reached your usage limit. Please upgrade your plan to continue.
          </div>
        )}
      </div>
    </div>
  );
};

export default AudioUploader;