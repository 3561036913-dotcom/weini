// 导入必要的类型和组件
import type { Metadata } from "next";            // Metadata类型，用于定义页面标题、描述等SEO信息
import { Inter } from "next/font/google";        // 从next/font导入Inter字体（Google Fonts的一种）
import "./globals.css";                           // 导入全局CSS文件，这里面已经包含了Tailwind的基础样式
import Navbar from "@/app/components/Navbar";     // 导入导航栏组件（@/ 是别名，指向src目录）
import Footer from "@/app/components/Footer";     // 导入页脚组件

// 配置Inter字体（next/font会自动优化字体加载）
const inter = Inter({ subsets: ["latin"] });      // subsets指定需要的字符集，这里用latin（英文字符）

// 定义页面的元数据（会显示在浏览器标签页、搜索引擎结果中）
export const metadata: Metadata = {
  title: "我的设计作品集",                       // 网站标题
  description: "交互设计 + AI 设计的探索",          // 网站描述
};

// 根布局组件（必须默认导出）
export default function RootLayout({
  children,   // children 是一个特殊的prop，代表当前页面内容（会被自动注入）
}: Readonly<{
  children: React.ReactNode;   // 定义children的类型为ReactNode，可以是任何React可渲染内容
}>) {
  return (
    // html标签，lang="zh" 表示页面主要语言为中文
    <html lang="zh">
      {/*
        body标签：应用Inter字体的className，同时使用Tailwind工具类设置flex布局
        flex flex-col：垂直排列子元素
        min-h-screen：最小高度占满整个视口
      */}
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        {/* 导航栏组件，始终显示在顶部 */}
        <Navbar />
        
        {/*
          主要内容区域：
          flex-grow 会让这个元素尽可能占据剩余空间，从而把页脚推到底部
          这里包裹children，意味着当前页面的内容会渲染在这里
        */}
        <main className="flex-grow">
          {children}
        </main>
        
        {/* 页脚组件，始终显示在底部 */}
        <Footer />
      </body>
    </html>
  );
}