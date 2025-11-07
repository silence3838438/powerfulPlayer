import { DefineComponent } from 'vue'

export interface VideoPlayerProps {
  /** 视频源地址 */
  videoSrc: string
  /** 视频标题 */
  videoTitle?: string
  /** 视频封面图 */
  poster?: string
  /** 是否显示小屏按钮 */
  showSmallScreenBtn?: boolean
  /** 是否显示全屏按钮 */
  showFullScreenBtn?: boolean
  /** 是否显示快进/快退按钮 */
  showSeekButtons?: boolean
  /** 快进/快退的步长（秒） */
  seekStep?: number
  /** 是否自动播放 */
  autoplay?: boolean
}

export interface VideoPlayerEmits {
  (e: 'videoEnded'): void
  (e: 'play'): void
  (e: 'pause'): void
  (e: 'timeUpdate', currentTime: number): void
  (e: 'error', error: Event): void
  (e: 'loaded', duration: number): void
}

export interface VideoPlayerMethods {
  /** 播放视频 */
  play(): void
  /** 暂停视频 */
  pause(): void
  /** 重新加载视频 */
  load(): void
}

export type VideoPlayerComponent = DefineComponent<
  VideoPlayerProps,
  {},
  {},
  {},
  VideoPlayerMethods,
  {},
  {},
  VideoPlayerEmits
>

declare const VideoPlayer: VideoPlayerComponent

export default VideoPlayer


