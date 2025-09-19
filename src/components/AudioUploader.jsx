import React, { useState, useRef } from 'react';
import { Upload, Mic, Play, Pause, Loader2 } from 'lucide-react';
import WaveformVisualizer from './WaveformVisualizer';

const AudioUploader = ({ onAudioUpload, isProcessing, error }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  
  const fileInputRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/wav' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error('Error accessing microphone:', err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('audio/')) {
      setUploadedFile(file);
      setAudioUrl(URL.createObjectURL(file));
      setAudioBlob(null);
    }
  };

  const handleTranslate = () => {
    const audioToProcess = audioBlob || uploadedFile;
    if (audioToProcess) {
      onAudioUpload(audioToProcess);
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

  return (
    <div className="space-y-lg">
      <div className="bg-surface rounded-xl p-lg shadow-card border border-gray-100">
        <div className="text-center space-y-lg">
          <h2 className="text-2xl font-semibold text-text-primary">
            Upload or Record Audio
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            {/* File Upload */}
            <div className="space-y-md">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg 
                         hover:border-primary transition-colors flex flex-col items-center 
                         justify-center space-y-2 text-text-secondary hover:text-primary"
              >
                <Upload className="w-8 h-8" />
                <span className="font-medium">Upload Audio File</span>
                <span className="text-sm">MP3, WAV, M4A</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {/* Voice Recording */}
            <div className="space-y-md">
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`w-full h-32 rounded-lg transition-all flex flex-col items-center 
                         justify-center space-y-2 ${
                  isRecording
                    ? 'bg-red-500 text-white'
                    : 'bg-primary text-white hover:bg-blue-600'
                }`}
              >
                <Mic className={`w-8 h-8 ${isRecording ? 'animate-pulse' : ''}`} />
                <span className="font-medium">
                  {isRecording ? 'Stop Recording' : 'Record Audio'}
                </span>
                <span className="text-sm opacity-90">
                  {isRecording ? 'Click to stop' : 'Click to start'}
                </span>
              </button>
            </div>
          </div>

          {/* Audio Preview */}
          {audioUrl && (
            <div className="space-y-md">
              <div className="bg-gray-50 rounded-lg p-md">
                <WaveformVisualizer audioUrl={audioUrl} />
                
                <div className="flex items-center justify-center space-x-4 mt-md">
                  <button
                    onClick={togglePlayback}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary 
                             text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                </div>

                <audio
                  ref={audioRef}
                  src={audioUrl}
                  onEnded={() => setIsPlaying(false)}
                  className="hidden"
                />
              </div>

              <button
                onClick={handleTranslate}
                disabled={isProcessing}
                className="w-full px-lg py-md bg-accent text-white rounded-lg 
                         hover:bg-teal-600 transition-colors disabled:opacity-50 
                         disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <span>Translate Audio</span>
                )}
              </button>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-md">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AudioUploader;