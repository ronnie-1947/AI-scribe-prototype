import { LiveClient } from '@deepgram/sdk'

export interface MicrophoneType {
  microphone: MediaRecorder | null
  connectMicToDeepgram: (
    connection: LiveClient,
    microphone: MediaRecorder,
    setTime: React.Dispatch<React.SetStateAction<number>>
  ) => Promise<MediaRecorder>
  setMicrophone: React.Dispatch<React.SetStateAction<MediaRecorder | null>>
  setupMicrophone: () => Promise<MediaRecorder>
  analyserNode ?: AnalyserNode | null
}

export enum MicrophoneEvents {
  DataAvailable = 'dataavailable',
  Error = 'error',
  Pause = 'pause',
  Resume = 'resume',
  Start = 'start',
  Stop = 'stop'
}

export enum MicrophoneState {
  NotSetup = -1,
  SettingUp = 0,
  Ready = 1,
  Opening = 2,
  Open = 3,
  Error = 4,
  Pausing = 5,
  Paused = 6,
  Stopped = 7
}
