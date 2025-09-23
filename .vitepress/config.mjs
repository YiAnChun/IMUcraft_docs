import { defineConfig } from 'vitepress'
import nav from './nav.mjs'
import AutoSidebarPlugin from 'vitepress-auto-sidebar-plugin'
// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "IMUCraft",
  description: "内蒙古大学似社非社Minecraft分部",
  srcDir: "docs",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: {light: "logo.png", dark: "logo_w.png"},
    siteTitle: "文档中心",
    footer:{
      message: '<a href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=15010402000657" style="display:inline-block;text-decoration:none;height:20px;line-height:20px;"><img src="/beian.png" style="float:left;"><p style="float:left;height:20px;line-height:20px;margin: 0px 0px 0px 5px;">蒙公网安备 15010402000657号</p></a><a href="https://beian.miit.gov.cn/" style="display:inline-block;text-decoration:none;height:20px;line-height:20px;"><p style="float:left;height:20px;line-height:20px;margin: 0px 0px 0px 5px;">             ICP备案号：鲁ICP备2023015906号</p></a>',
      copyright: 'Copyright © 2024 IMUCraft技术运维部'
      
    },
    lastUpdated: "最后更新于",
    nav:nav,

    sidebar: [
      {
        text: 'Examples',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' }
        ]
      }
    ],


  },
  vite:{
    plugins:[
      AutoSidebarPlugin({
        srcDir: "docs",
        title: {
          mode: false,
        },
      })
    ]
  },
})
