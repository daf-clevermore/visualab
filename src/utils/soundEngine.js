let sharedAudioContext = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === 'suspended') {
    sharedAudioContext.resume().catch(() => {});
  }
  return sharedAudioContext;
}

function playTone({
  frequency = 440,
  duration = 0.09,
  type = 'sine',
  volume = 0.12,
  delay = 0,
  endFrequency = null,
}) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (endFrequency !== null) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(80, endFrequency),
      now + duration
    );
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function mapValueToFrequency(val) {
  const clamped = Math.max(5, Math.min(100, Number(val) || 40));
  // Rentang nada nyaman didengar di proyektor kelas (240 Hz - 740 Hz)
  return 240 + ((clamped - 5) / 95) * 500;
}

export function playSoundEffect(effectName, payload = {}) {
  switch (effectName) {
    case 'compare': {
      const freq = mapValueToFrequency(payload.value ?? 50);
      playTone({ frequency: freq, duration: 0.085, type: 'sine', volume: 0.11 });
      if (payload.secondaryValue !== undefined) {
        const freq2 = mapValueToFrequency(payload.secondaryValue);
        playTone({
          frequency: freq2,
          duration: 0.085,
          type: 'sine',
          volume: 0.09,
          delay: 0.06,
        });
      }
      break;
    }
    case 'swap': {
      const f1 = mapValueToFrequency(payload.value ?? 35);
      const f2 = mapValueToFrequency(payload.secondaryValue ?? 65);
      playTone({
        frequency: f1,
        endFrequency: f2,
        duration: 0.12,
        type: 'triangle',
        volume: 0.13,
      });
      break;
    }
    case 'lock': {
      const f = mapValueToFrequency(payload.value ?? 60);
      playTone({ frequency: f, duration: 0.09, type: 'sine', volume: 0.1 });
      playTone({
        frequency: f * 1.25,
        duration: 0.12,
        type: 'sine',
        volume: 0.09,
        delay: 0.06,
      });
      break;
    }
    case 'true': {
      playTone({ frequency: 523.25, duration: 0.09, type: 'sine', volume: 0.11 });
      playTone({
        frequency: 659.25,
        duration: 0.13,
        type: 'sine',
        volume: 0.11,
        delay: 0.07,
      });
      break;
    }
    case 'false': {
      playTone({
        frequency: 310,
        endFrequency: 220,
        duration: 0.14,
        type: 'triangle',
        volume: 0.11,
      });
      break;
    }
    case 'miss': {
      playTone({ frequency: 330, duration: 0.11, type: 'triangle', volume: 0.1 });
      playTone({
        frequency: 247,
        duration: 0.16,
        type: 'triangle',
        volume: 0.1,
        delay: 0.09,
      });
      break;
    }
    case 'push': {
      playTone({
        frequency: 340,
        endFrequency: 560,
        duration: 0.14,
        type: 'sine',
        volume: 0.12,
      });
      break;
    }
    case 'pop': {
      playTone({
        frequency: 560,
        endFrequency: 340,
        duration: 0.14,
        type: 'sine',
        volume: 0.12,
      });
      break;
    }
    case 'success': {
      playTone({ frequency: 523.25, duration: 0.11, type: 'sine', volume: 0.11 });
      playTone({
        frequency: 659.25,
        duration: 0.11,
        type: 'sine',
        volume: 0.11,
        delay: 0.08,
      });
      playTone({
        frequency: 783.99,
        duration: 0.2,
        type: 'sine',
        volume: 0.12,
        delay: 0.16,
      });
      break;
    }
    case 'tick':
    case 'step':
    default: {
      playTone({ frequency: 420, duration: 0.055, type: 'sine', volume: 0.065 });
      break;
    }
  }
}

export function playFrameSound(moduleId, frame, previousFrame = null) {
  if (!frame) return;

  // Jika frame sudah menyertakan soundCue eksplisit (seperti Sorting)
  if (frame.soundCue) {
    playSoundEffect(frame.soundCue.type, frame.soundCue);
    return;
  }

  const vs = frame.visualState || {};
  const prevVs = previousFrame?.visualState || {};

  if (moduleId === 'conditional') {
    if (vs.finished) {
      playSoundEffect('success');
    } else if (
      (vs.gate1Status === 'true' && prevVs.gate1Status !== 'true') ||
      (vs.gate2Status === 'true' && prevVs.gate2Status !== 'true')
    ) {
      playSoundEffect('true');
    } else if (
      (vs.gate1Status === 'false' && prevVs.gate1Status !== 'false') ||
      (vs.gate2Status === 'false' && prevVs.gate2Status !== 'false')
    ) {
      playSoundEffect('false');
    } else if (vs.gate1Status === 'checking' || vs.gate2Status === 'checking') {
      playSoundEffect('compare', { value: vs.nilai });
    } else {
      playSoundEffect('step');
    }
    return;
  }

  if (moduleId === 'looping') {
    if (vs.finished) {
      playSoundEffect('success');
    } else if (vs.activeStation === 'condition') {
      playSoundEffect(vs.conditionResult ? 'true' : 'false');
    } else if (vs.activeStation === 'action') {
      playSoundEffect('lock', { value: Math.min(95, (vs.i || 1) * 18) });
    } else {
      playSoundEffect('tick');
    }
    return;
  }

  if (moduleId === 'array') {
    const items = vs.items || [];
    if (items.some((item) => item.status === 'found')) {
      playSoundEffect('success');
    } else if (items.some((item) => item.status === 'swapping')) {
      playSoundEffect('swap', { value: 45, secondaryValue: 68 });
    } else if (
      items.some((item) => item.status === 'checking' || item.status === 'comparing')
    ) {
      playSoundEffect('compare', { value: 55 });
    } else {
      playSoundEffect('step');
    }
    return;
  }

  if (moduleId === 'searching') {
    if (vs.done && vs.foundIndex >= 0) {
      playSoundEffect('success');
    } else if (vs.done && vs.foundIndex === -1) {
      playSoundEffect('miss');
    } else {
      const activeCard = (vs.cards || []).find((c) => c.status === 'comparing');
      if (activeCard) {
        playSoundEffect('compare', { value: activeCard.value });
      } else {
        playSoundEffect('tick');
      }
    }
    return;
  }

  if (moduleId === 'function') {
    const currentDepth = (vs.stack || []).length;
    const prevDepth = (prevVs.stack || []).length;
    if (vs.outputMessage) {
      playSoundEffect('success');
    } else if (vs.returningValue !== null && vs.returningValue !== undefined) {
      playSoundEffect('true');
    } else if (prevDepth > 0 && currentDepth > prevDepth) {
      playSoundEffect('push');
    } else if (prevDepth > 0 && currentDepth < prevDepth) {
      playSoundEffect('pop');
    } else {
      playSoundEffect('step');
    }
    return;
  }

  playSoundEffect('step');
}
