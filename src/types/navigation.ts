export type Screen = 'home' | 'letters' | 'numbers'

export type LearningSection = Exclude<Screen, 'home'>

export type ActivityMode = 'levels' | 'practice'
