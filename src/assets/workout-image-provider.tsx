import { Workout } from '../providers/workouts'
import buildandburn from '../assets/buildandburn.png'
import spinning from '../assets/spinning.png'
import opengym from '../assets/opengym.png'
import circletraining from '../assets/circletraining.png'
import gym from '../assets/gym.png'
import running from '../assets/running.png'
import bodypump from '../assets/bodypump.png'

export const GetImage = (workout: Workout) => {  
      switch (workout.type) {
        case 'buildandburn':
              return buildandburn
        case 'bodypump':
              return bodypump
        case 'circletraining':
              return circletraining
        case 'gym':
              return gym
        case 'opengym':
              return opengym
        case 'running':
              return running
        case 'spinning':
              return spinning
        default:
              return circletraining
      }
}