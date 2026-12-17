import React, { useEffect, useRef, useState } from 'react';
import { IconVolume2 as Volume2, IconVolumeOff as VolumeX, IconRadio as Radio } from '@tabler/icons-react';

export const AudioAtmosphere: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const noiseNodeRef = useRef<AudioNode | null>(null);

  const startAudio = async () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      // Master Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 3);
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      // 1. Deep Warm Cedar & Rose Drone (Fundamental 55Hz - A1 & 110Hz - A2 harmonic)
      const freqs = [55, 110, 164.81, 220];
      const gains = [0.4, 0.25, 0.15, 0.08];

      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Lowpass filter for warm woody softness
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(320, ctx.currentTime);

        const oscGain = ctx.createGain();
        oscGain.gain.setValueAtTime(gains[idx], ctx.currentTime);

        // Subtle slow LFO vibrato
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.1 + idx * 0.05, ctx.currentTime);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(1.5, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start();

        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start();

        oscillatorsRef.current.push(osc);
      });

      // 2. Whispering Wind & Film Grain Vinyl Noise
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Bandpass filter for gentle wind whisper
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime(450, ctx.currentTime);
      noiseFilter.Q.setValueAtTime(1.2, ctx.currentTime);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.04, ctx.currentTime);

      whiteNoise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(masterGain);
      whiteNoise.start();

      noiseNodeRef.current = whiteNoise;
      setIsPlaying(true);
    } catch (err) {
      console.warn('AudioContext prevented by browser policy:', err);
    }
  };

  const stopAudio = () => {
    if (audioCtxRef.current && masterGainRef.current) {
      masterGainRef.current.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 1.2);
      setTimeout(() => {
        audioCtxRef.current?.close();
        audioCtxRef.current = null;
        oscillatorsRef.current = [];
        setIsPlaying(false);
      }, 1200);
    } else {
      setIsPlaying(false);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <button
      onClick={toggleSound}
      type="button"
      id="soundscape-toggle-btn"
      aria-label={isPlaying ? 'Mute ambient soundscape' : 'Enable atmospheric soundscape'}
      className={`group flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E8E0D5] bg-white/90 hover:bg-[#FAF4EC] hover:border-[#C9A86A] transition-all duration-300 backdrop-blur-md text-[11px] tracking-wider uppercase font-mono text-[#6B6358] shadow-xs cursor-pointer ${className}`}
    >
      <div className="relative flex items-center justify-center w-3 h-3">
        {isPlaying ? (
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9F7E44] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9F7E44]"></span>
          </span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-[#8C827A] group-hover:bg-[#9F7E44]"></span>
        )}
      </div>

      <span className="text-[#4A4238] font-medium group-hover:text-[#1C1917] transition-colors">
        {isPlaying ? 'Soundscape On' : 'Boutique Sound'}
      </span>

      {isPlaying ? (
        <Volume2 className="w-3.5 h-3.5 text-[#9F7E44] animate-pulse" />
      ) : (
        <VolumeX className="w-3.5 h-3.5 text-[#8C827A] group-hover:text-[#4A4238]" />
      )}
    </button>
  );
};

