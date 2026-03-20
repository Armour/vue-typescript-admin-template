import { ElementUIComponentSize } from 'element-ui/types/component'
import { EditorManager } from 'tinymce'

declare module '*.vue' {
  import Vue from 'vue'
  export default Vue
}

declare module 'vue/types/vue' {
  interface Vue {
    $ELEMENT: { size: ElementUIComponentSize }
  }
}

declare global {
  interface Window {
    tinymce: EditorManager
  }
}

declare module 'element-ui/lib/locale/lang/*' {
  const elementLocale: any
  export default elementLocale
}

declare module 'element-ui/lib/locale/lang/en' {
  const en: any
  export default en
}
declare module 'element-ui/lib/locale/lang/zh-CN' {
  const zhCN: any
  export default zhCN
}
declare module 'element-ui/lib/locale/lang/es' {
  const es: any
  export default es
}
declare module 'element-ui/lib/locale/lang/ja' {
  const ja: any
  export default ja
}
declare module 'element-ui/lib/locale/lang/ko' {
  const ko: any
  export default ko
}
declare module 'element-ui/lib/locale/lang/it' {
  const it: any
  export default it
}

declare module '*.gif' {
  export const gif: any
}

// TODO: remove this part after vue-count-to has its typescript file
declare module 'vue-count-to'

// TODO: remove this part after vue2-dropzone has its typescript file
declare module 'vue2-dropzone'

// TODO: remove this part after vue-image-crop-upload has its typescript file
declare module 'vue-image-crop-upload'
