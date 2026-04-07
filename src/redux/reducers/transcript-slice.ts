import { localStorage } from '@/lib/utils'
import { createSlice } from '@reduxjs/toolkit'
import dayjs from 'dayjs'

interface Action {
  type: string
  payload: string
}

export interface TranscriptStateType {
  transcript: {
    timestamp: string
    content: string
  }[]
}

const [_, setLocalVal] = localStorage()

const demoTranscript = [
  {
    timestamp: dayjs().format(),
    content: "K Hi. Hi. How are you? Fine. Thanks. Yourself? Good. Thank you. I am the technician here at the veterinary hospital. Welcome Hi. I'm working with Doctor Scales, and we'll be seeing peanut today. Right? I'm Pina. How are you? How's he been? Well, he just seemed a little quiet lately. Okay. No. Okay. Alright. So what I'm gonna do is I'm gonna go through some questions first. About him, and then I'm gonna go get doctor skills and we're gonna come in and she's gonna do a complete a co exam, but first, I wanted to ask you how his ears were doing last time he was here. A few months ago when he had an ear infection. Oh, yeah. Alright. Much better. I mean, he, was really uncomfortable, but after the drops and everything, it it it subsided. Oh, great. And he hasn't been scratching at it at all? No. No. No. Doesn't, you know, rub on it or anything. Oh, perfect. Yay. That's so good. Peanut. Yeah. Good boy. Alright. So just some general questions. In how her his how has his, energy levels been? Well, seems to be well, it was the other reason when I said he was, like, oh, quiet lately. He generally is a little more active like barking when the bell rings and things, but he hasn't been like a And do you know how long that's been going on for? Like about a month. Okay. And, what about like coughing or sneezing? No. No. Not so much. I mean, he doesn't like cards cost. So when we come out from the garage, she sneezes all the time, but, you know, any vomiting or diarrhea? He only gets that. Honestly, if we have, like, a dinner general party people come over and we feed them a lot of table scraps and then the vomit sum up sometimes if it's too rich. Okay. Okay? And he hasn't vomited anything up that wasn't, like, just food that he just ate. No. And it hasn't been recent at all. Okay. And what about his appetite? How is his appetite? It's about the same. He eats a wet food in the morning. I cook for him. And then because the stomach is a little sensitive, we give him a dries food for sensitive stomach in the night. Okay. No. Leads a lot of oatmeal. Eleven, zucchini with brown rice, things like that. Oh, a healthy diet. Good boy. And what about drinking water and urinating? Is are those Have those stayed the same or have those changed at all recently? Honestly, I seem to feel like I'm filling up the water bowl more. So there's no other dog in the house, so I'm guessing he's drinking more. I do I used to not even change it every day, but it's got, you know, emptied by the middle of the day. Okay. And do you know since when that's been happening? Not a month. Okay. And you said he's the only dog at home. Are there any other pets at home? Birds. Okay. Alright. We used to have another dog, but she died about 2 months ago. I'm so sorry. Thanks. You know, it was really hard for him because they grew up together from birth. So 1st week, the what? You know, maybe that's why it's so quiet, but we're not we wanna sure. Okay. So she passed away about a month ago. Little more about 2 months. Okay. 2 months ago. Okay. And so he's you said he's not scratching at his ears or checking his head that much. Is he fighting anywhere else on himself, like, biting his fur, like, looking anywhere, like, pause or anywhere in his body? He likes to chew on his claws, but he's always done that. Okay. Okay. Give himself a manicure. Yeah. Yeah. That's what we say. I'm teasing about it. And is he ever groomed or boarded, or does he ever go to the dog park the zipper in an environment where there are lots of dogs coming in and out. Well, we used to have a lot of jobs. This was a couple of years ago. Now we don't And he's not that sociable, so he's not around a dogs, to be honest with you, and he doesn't like the dog part. Looking, So no. Actually, He's not around a lot of talks. Okay. And as he traveled outside of Brooklyn or New York City, He took them upstate. My daughter did Okay. To go camping. A couple of times this summer. And we let him off leash, and he liked it a lot. Okay. And is he on any flea and tick prevention? No. Sorry. That's okay. Is he on any heartworm prevention? Or parasite prevention that you know of? No. Also saw No. That's totally Yeah. Of course. And apart from him not being on it right now, has he ever been on it? Yes, okay. About a year ago, I think we gained windows. Okay. Of the heartworm or the flea and tick, do you remember? If not, it's okay. I think it was the tick. Okay. Because we found a tick on it. Okay. And is he on any medication right now taking anything mini supplements? Nothing. No. Just eats a lot of snacks. You just like snacks? Okay. And has he had any reactions to back scenes that we wouldn't know about of this clinic before he came here, you know, in between coming here? No. We used to live overseas, and he was vaccinated there, and wasn't any problem with any of the vaccinations. Are there any other issues you want me to forward on to the doctor? No. I just just because his energy was lower, he was drinking a lot of water. He doesn't like to call for long walks anymore. Okay. We're worried about that. Of. Alright. So, no, one more thing. Sure. Also, when you pick him up, and you hold him in yelps, and he never used to do that. Okay. You know? Do you notice if it's a certain part of him that hurts? You pick by the stomach area, and we're still trying not to press even, but he still helps a lot. Okay. And is that a new thing or Yes. Yes. Like, around 2 weeks or so. Okay. As we try to get a minute out of the car as Okay. Alright. We'll have that checked out then. So I'm just gonna take a set of vinyls so it's temperature on his heart rate and his respiratory rate. And he's already on the scale, which is great, so I can see how much he weighs. So he's £86. Oh, Okay. That's okay. And let me take a temperature. Have you ever been in the room with him while he said his temperature taken? He doesn't like. He doesn't? Okay. So, instead of asking you to help me in, I'm gonna ask someone help also, we'll do that in a bit. Just my hands are good anymore to hold them down. Okay. Yeah. Sure. And he also a bigger guy. So he might need he might two people to hold him. And let me take his heart rate in this respite. I'm just gonna put on my stuck as boo. Pina, can you stand up? Okay now. Good boy. Very good. Okay. Okay. Alright. And it's rust free. It's like a cock. Okay. Alright. Good boy. You look down now. Hey, pretty good. Alright. Well, thank you so much. Oh, you're welcome. Thank you for helping. Yeah. I'll be right back at the back. Okeydoke, Okeydoke"
  }
]

const initialState: TranscriptStateType = {
  transcript: demoTranscript
}

const transcriptSlice = createSlice({
  initialState,
  name: 'transcript',
  reducers: {
    addTranscript(state, action: Action) {
      if (action.payload.length === 0) return state
      const stateClone = { ...state }
      let prevSpeech = stateClone.transcript[stateClone.transcript.length - 1] || null

      // Declare current time and get time prevEl timestamp
      const currentTime = dayjs().startOf('minute')
      const prevSpeechTime = prevSpeech ? dayjs(prevSpeech.timestamp) : null

      if (!prevSpeech || !currentTime.isSame(prevSpeechTime)) {
        // There is no prev speech or new minute started
        const newSpeech = { timestamp: currentTime.format(), content: action.payload }
        state.transcript = [...stateClone.transcript, newSpeech]
      } else {
        // There is a prevspeech and to be continued there
        const lastEl = stateClone.transcript.pop()
        if (!lastEl) return state
        lastEl.content = prevSpeech.content + ' ' + action.payload
        state.transcript = [...stateClone.transcript, lastEl]
      }

      setLocalVal('transcript', JSON.stringify(state))
    },
    replaceTranscript(state, action: Action) {
      
      let finalTransript
      try {
        finalTransript = JSON.parse(action.payload)
      } catch (e) {
        finalTransript = null
      }

      state.transcript = finalTransript?.transcript || initialState
    },
    clearTranscript(state) {
      state.transcript = initialState.transcript
    }
  }
})

export const { clearTranscript, addTranscript, replaceTranscript } = transcriptSlice.actions
export default transcriptSlice.reducer
