'use client';

import { useState, useRef } from 'react';

interface Props {
  onResult: (text: string) => void;
}

export default function VoiceInput({ onResult }: Props) {
  const [recording, setRecording] = useState(false);
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  async function startRecording() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    chunksRef.current = [];
    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
    recorder.onstop = async () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      const form = new FormData();
      form.append('audio', blob);
      const res = await fetch('/api/voice', { method: 'POST', body: form });
      const { transcript } = await res.json();
      if (transcript) onResult(transcript);
      stream.getTracks().forEach(t => t.stop());
    };
    recorder.start();
    mediaRef.current = recorder;
    setRecording(true);
  }

  function stopRecording() {
    mediaRef.current?.stop();
    setRecording(false);
  }

  return (
    <button
      onPointerDown={startRecording}
      onPointerUp={stopRecording}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
        recording
          ? 'bg-red-500/10 border-red-500/30 text-red-400'
          : 'bg-[#0F0F1E] border-[#1A1A2E] text-[#E8E8F0]'
      }`}
    >
      <span className={`w-2 h-2 rounded-full ${recording ? 'bg-red-500 animate-pulse' : 'bg-[#555]'}`} />
      {recording ? 'Listening...' : 'Hold to speak'}
    </button>
  );
}
