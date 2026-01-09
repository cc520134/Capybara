"use client";

import { motion } from "framer-motion";
import { Code, Database, Layout, Server, Smartphone, Palette, Terminal, Cloud, Shield, Gamepad } from "lucide-react";

const skills = [
  {
    category: "前端开发",
    icon: <Layout size={24} />,
    items: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "Vue.js", level: 85 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
    ],
  },
  {
    category: "后端开发",
    icon: <Server size={24} />,
    items: [
      { name: "Node.js", level: 90 },
      { name: "Python", level: 85 },
      { name: "Express", level: 85 },
      { name: "FastAPI", level: 80 },
      { name: "GraphQL", level: 75 },
    ],
  },
  {
    category: "数据库",
    icon: <Database size={24} />,
    items: [
      { name: "MongoDB", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "Redis", level: 85 },
      { name: "Firebase", level: 80 },
    ],
  },
  {
    category: "网络维护",
    icon: <Shield size={24} />,
    items: [
      { name: "TCP/IP 协议", level: 90 },
      { name: "HTTP/HTTPS", level: 95 },
      { name: "网络设备配置", level: 85 },
      { name: "Wireshark", level: 80 },
      { name: "网络安全防护", level: 85 },
      { name: "防火墙配置", level: 80 },
      { name: "Linux 网络管理", level: 85 },
    ],
  },
  {
    category: "游戏开发",
    icon: <Gamepad size={24} />,
    items: [
      { name: "Unreal Engine 5", level: 95 },
      { name: "C++", level: 90 },
      { name: "Unity 引擎", level: 80 },
      { name: "C#", level: 80 },
      { name: "Python", level: 85 },
      { name: "Git", level: 95 },
      { name: "游戏测试流程", level: 85 },
    ],
  },
  {
    category: "移动开发",
    icon: <Smartphone size={24} />,
    items: [
      { name: "React Native", level: 85 },
      { name: "Flutter", level: 75 },
      { name: "iOS (Swift)", level: 70 },
      { name: "Android (Kotlin)", level: 70 },
    ],
  },
  {
    category: "UI/UX 设计",
    icon: <Palette size={24} />,
    items: [
      { name: "Figma", level: 90 },
      { name: "Adobe XD", level: 80 },
      { name: "Sketch", level: 75 },
      { name: "Photoshop", level: 70 },
    ],
  },
  {
    category: "DevOps & 工具",
    icon: <Terminal size={24} />,
    items: [
      { name: "Git", level: 95 },
      { name: "Docker", level: 85 },
      { name: "AWS", level: 80 },
      { name: "CI/CD", level: 85 },
      { name: "Linux", level: 80 },
    ],
  },
];

const tools = [
  { name: "VS Code", icon: <Code size={24} /> },
  { name: "Git", icon: <Terminal size={24} /> },
  { name: "Figma", icon: <Palette size={24} /> },
  { name: "Docker", icon: <Cloud size={24} /> },
  { name: "Postman", icon: <Database size={24} /> },
  { name: "Chrome DevTools", icon: <Layout size={24} /> },
  { name: "Wireshark", icon: <Shield size={24} /> },
  { name: "Visual Studio", icon: <Terminal size={24} /> },
  { name: "Blender", icon: <Palette size={24} /> },
  { name: "Jira", icon: <Terminal size={24} /> },
  { name: "Unreal Editor", icon: <Gamepad size={24} /> }
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            技能<span className="gradient-text">展示</span>
          </h2>
          <p className="text-xl text-white max-w-2xl mx-auto">
            多年积累的技术栈和工具使用经验
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skills.map((skillGroup, groupIndex) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
              className="glass rounded-2xl p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                  {skillGroup.icon}
                </div>
                <h3 className="text-xl font-bold">{skillGroup.category}</h3>
              </div>
              
              <div className="space-y-4">
                {skillGroup.items.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-white">
                        {skill.name}
                      </span>
                      <span className="text-sm text-white">
                        {skill.level}%
                      </span>
                    </div>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: groupIndex * 0.1 + index * 0.05 }}
                      className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
                    >
                      <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold mb-6 text-center gradient-text">常用工具</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex flex-col items-center justify-center p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 hover:from-purple-500/20 hover:to-pink-500/20 dark:hover:from-purple-500/30 dark:hover:to-pink-500/30 transition-all cursor-pointer"
              >
                <div className="text-white mb-2">
                  {tool.icon}
                </div>
                <span className="text-sm font-medium text-white">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}