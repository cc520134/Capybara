"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "电商平台",
    description: "全功能电商平台，包含商品展示、购物车、支付等功能",
    category: "Web",
    image: "🛒",
    tags: ["React", "Next.js", "Node.js", "MongoDB"],
    github: "https://github.com",
    demo: "https://capybarafcg.netlify.app/",
  },
  {
    id: 2,
    title: "任务管理应用",
    description: "团队协作任务管理工具，支持实时同步和团队协作",
    category: "Web",
    image: "📋",
    tags: ["Vue", "Firebase", "Tailwind CSS"],
    github: "https://github.com",
    demo: "https://rwgl.netlify.app/",
  },
  {
    id: 3,
    title: "移动端社交应用",
    description: "跨平台社交应用，支持即时通讯、动态分享等功能",
    category: "Mobile",
    image: "📱",
    tags: ["React Native", "Expo", "Redux"],
    github: "https://github.com",
    demo: "https://shejiao.netlify.app/",
  },
  {
    id: 4,
    title: "数据可视化仪表盘",
    description: "企业级数据可视化平台，支持多种图表和实时数据更新",
    category: "Web",
    image: "📊",
    tags: ["D3.js", "TypeScript", "WebSocket"],
    github: "https://github.com",
    demo: "https://ybpsj.netlify.app/",
  },
  {
    id: 5,
    title: "AI 聊天助手",
    description: "基于大语言模型的智能对话助手，支持多轮对话",
    category: "AI",
    image: "🤖",
    tags: ["Python", "FastAPI", "OpenAI"],
    github: "https://github.com",
    demo: "https://chatgpt.com/zh-CN/",
  },
  {
    id: 6,
    title: "在线教育平台",
    description: "完整的在线学习平台，包含课程管理、视频播放、作业系统",
    category: "Web",
    image: "🎓",
    tags: ["Next.js", "PostgreSQL", "AWS"],
    github: "https://github.com",
    demo: "https://zxjy.netlify.app/",
  },
  {
    id: 7,
    title: "3D动作冒险游戏",
    description: "沉浸式3D动作冒险游戏，包含丰富的剧情和流畅的战斗系统",
    category: "Game",
    image: "⚔️",
    tags: ["Unity", "C#", "3D Modeling", "Animation"],
    github: "https://github.com",
    demo: "/games/action-game.html",
  },
  {
    id: 8,
    title: "2D休闲益智游戏",
    description: "轻松有趣的2D休闲益智游戏，适合所有年龄段玩家",
    category: "Game",
    image: "🎯",
    tags: ["Unity", "C#", "2D Art", "Game Design"],
    github: "https://github.com",
    demo: "/games/casual-game.html",
  },
  {
    id: 9,
    title: "VR虚拟现实游戏",
    description: "沉浸式VR虚拟现实游戏，提供身临其境的游戏体验",
    category: "Game",
    image: "🥽",
    tags: ["Unity", "C#", "VR Development", "3D Audio"],
    github: "https://github.com",
    demo: "/games/vr-game.html",
  },
  {
    id: 10,
    title: "大型多人在线角色扮演游戏",
    description: "史诗级MMORPG游戏，包含广阔的开放世界和丰富的社交系统",
    category: "Game",
    image: "👥",
    tags: ["Unity", "C#", "MMO", "Backend Development", "Game Design"],
    github: "https://github.com",
    demo: "/games/mmorpg-game.html",
  },
  {
    id: 11,
    title: "回合制策略游戏",
    description: "深度策略型回合制游戏，考验玩家的战术思维和决策能力",
    category: "Game",
    image: "♟️",
    tags: ["Unity", "C#", "Strategy", "Game AI", "UI Design"],
    github: "https://github.com",
    demo: "/games/strategy-game.html",
  },
  {
    id: 12,
    title: "城市模拟经营游戏",
    description: "自由度极高的城市模拟经营游戏，打造属于你的理想城市",
    category: "Game",
    image: "🏙️",
    tags: ["Unity", "C#", "Simulation", "Economy", "Management"],
    github: "https://github.com",
    demo: "/games/simulation-game.html",
  },
  {
    id: 13,
    title: "3D竞速游戏",
    description: "刺激的3D竞速游戏，包含多种赛道和高性能赛车",
    category: "Game",
    image: "🏎️",
    tags: ["Unity", "C#", "Physics", "3D Modeling", "Animation"],
    github: "https://github.com",
    demo: "/games/racing-game.html",
  },
  {
    id: 14,
    title: "恐怖生存游戏",
    description: "紧张刺激的恐怖生存游戏，体验心跳加速的冒险",
    category: "Game",
    image: "👻",
    tags: ["Unity", "C#", "Horror", "Audio Design", "Atmosphere"],
    github: "https://github.com",
    demo: "/games/horror-game.html",
  },
  {
    id: 15,
    title: "音乐节奏游戏",
    description: "动感十足的音乐节奏游戏，跟随节拍享受游戏乐趣",
    category: "Game",
    image: "🎵",
    tags: ["Unity", "C#", "Audio", "Rhythm", "Visual Effects"],
    github: "https://github.com",
    demo: "/games/rhythm-game.html",
  },
   {
    id: 16,
    title: "打宝肉鸽游戏",
    description: "沉浸式打宝肉鸽游戏，体验江湖恩怨和武功绝学",
    category: "Game",
    image: "🗡️",
    tags: ["Unity", "C#", "2D Art", "Game Design", "Action"],
    github: "https://github.com",
    demo: "/games/poker-game.html",
  }, 
   {
    id: 17,
    title: "休闲放置游戏",
    description: "简单有趣的休闲放置游戏，适合所有年龄段玩家",
    category: "Game",
    image: "🎯",
    tags: ["Unity", "C#", "2D Art", "Game Design"],
    github: "https://github.com",
    demo: "https://rsck.netlify.app/",
  }, 
];

const categories = ["全部", "Web", "Mobile", "AI", "Game"];

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects =
    selectedCategory === "全部"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            作品<span className="gradient-text">集</span>
          </h2>
          <p className="text-xl text-white max-w-2xl mx-auto">
            精选项目展示，展现我的技术能力和创意
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === category
                  ? "gradient-bg text-black shadow-lg"
                  : "glass hover:bg-gray-200 dark:hover:bg-gray-800"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
                className="glass rounded-2xl overflow-hidden group"
              >
                <div className="relative h-48 bg-gradient-to-br from-purple-500/20 to-pink-500/20 dark:from-purple-500/10 dark:to-pink-500/10 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: hoveredProject === project.id ? 1.2 : 1,
                      rotate: hoveredProject === project.id ? 5 : 0,
                    }}
                    className="text-8xl"
                  >
                    {project.image}
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                    >
                      <Github size={24} className="text-white" />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                    >
                      <ExternalLink size={24} className="text-white" />
                    </motion.a>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-white text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-full bg-gray-800 text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}