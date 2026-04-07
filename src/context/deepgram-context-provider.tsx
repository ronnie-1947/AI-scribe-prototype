'use client'

import {LiveClient, LiveConnectionState, LiveTranscriptionEvents, type LiveTranscriptionEvent} from '@deepgram/sdk'

import {createContext, useContext, ReactNode, FunctionComponent, useReducer} from 'react'

interface DeepgramContextProviderProps {
  children: ReactNode
}

interface DeepgramContextType {
  state: {
    connection: LiveClient | null
    connectionState: LiveConnectionState
  }
  dispatch: React.Dispatch<ActionType>
}

interface StateType {
  connection: LiveClient | null
  connectionState: LiveConnectionState
}

interface ActionType {
  type: string
  payload?: {
    connection?: LiveClient
    connectionState?: LiveConnectionState
  }
}

const initialState: StateType = {
  connection: null,
  connectionState: LiveConnectionState.CLOSED
}

const reducer = (state: StateType = initialState, action: ActionType): StateType => {
  
  switch (action.type) {
    case 'deepgram/init':
      return {...initialState}
    case 'deepgram/setConnStatus':
      if (action?.payload?.connectionState) {
        console.log('changing conn status to ', {...state, connectionState: action.payload?.connectionState});
        return {...state, connectionState: action.payload?.connectionState}
      }
      return state
      case 'deepgram/setConn':
        if (action.payload?.connection && action.payload?.connectionState) {
        console.log('changing connection to ', {...state, connection: action.payload.connection, connectionState: action.payload.connectionState});
        return {...state, connection: action.payload.connection, connectionState: action.payload.connectionState}
      }
      return state
    default:
      return state
  }
}

const DeepgramContext = createContext<DeepgramContextType | undefined>(undefined)

const DeepgramContextProvider: FunctionComponent<DeepgramContextProviderProps> = ({children}) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  return <DeepgramContext.Provider value={{state, dispatch}}>{children}</DeepgramContext.Provider>
}

function useDeepgramContext(): DeepgramContextType {
  const context = useContext(DeepgramContext)
  if (context === undefined) {
    throw new Error('useDeepgram must be used within a DeepgramContextProvider')
  }
  return context
}

export {
  DeepgramContextProvider,
  useDeepgramContext,
  LiveConnectionState,
  LiveTranscriptionEvents,
  type LiveTranscriptionEvent
}
