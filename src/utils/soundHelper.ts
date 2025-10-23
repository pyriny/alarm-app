/**
 * 알람 소리 생성 및 재생
 */

// 알람 소리 생성 (beep 소리)
export function createAlarmSound(): AudioBuffer | null {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const sampleRate = audioContext.sampleRate;
    const duration = 0.5; // 0.5초
    const buffer = audioContext.createBuffer(1, sampleRate * duration, sampleRate);
    const data = buffer.getChannelData(0);
    
    // 비프음 생성 (800Hz)
    for (let i = 0; i < buffer.length; i++) {
      const t = i / sampleRate;
      data[i] = Math.sin(2 * Math.PI * 800 * t) * Math.exp(-t * 3);
    }
    
    return buffer;
  } catch (error) {
    console.error('Failed to create alarm sound:', error);
    return null;
  }
}

// 알람 소리 재생
export function playAlarmSound(repeat: number = 3): void {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const buffer = createAlarmSound();
    
    if (!buffer) {
      // 소리 생성 실패 시 기본 비프음
      for (let i = 0; i < repeat; i++) {
        setTimeout(() => {
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.frequency.value = 800;
          oscillator.type = 'sine';
          
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
          
          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + 0.5);
        }, i * 600);
      }
      return;
    }
    
    // 버퍼를 사용한 소리 재생
    for (let i = 0; i < repeat; i++) {
      setTimeout(() => {
        const source = audioContext.createBufferSource();
        source.buffer = buffer;
        source.connect(audioContext.destination);
        source.start(0);
      }, i * 600);
    }
  } catch (error) {
    console.error('Failed to play alarm sound:', error);
  }
}

// 알람 소리 테스트
export function testAlarmSound(): void {
  playAlarmSound(2);
}

