interface ElectronApi {
  sendMessage: (message: string) => void
}

interface Window {
  electronApi: ElectronApi
}

declare module 'splitpanes' {
  import { DefineComponent } from 'vue'
  export const Splitpanes: DefineComponent<any, any, any>
  export const Pane: DefineComponent<any, any, any>
}