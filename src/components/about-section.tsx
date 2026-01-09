"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Code, Users } from "lucide-react";

const stats = [
  { value: "N+", label: "年工作经验" },
  { value: "N+", label: "完成项目" },
  { value: "N+", label: "满意客户" },
  { value: "N+", label: "技术栈" },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            关于<span className="gradient-text">我</span>
          </h2>
          <p className="text-xl text-white max-w-2xl mx-auto">
            热爱技术，追求卓越，致力于创造有价值的产品
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6 gradient-text">个人简介</h3>
            <p className="text-white leading-relaxed mb-4">
            我是一名技术全面的开发者，拥有丰富的网络系统维护、全栈开发及游戏开发经验。致力于构建高性能、可靠的数字产品，具备跨领域技术整合能力。
          </p>
          <p className="text-white leading-relaxed mb-4">
            具备扎实的网络系统维护经验，擅长网络故障排查、系统性能优化及安全维护，确保基础设施稳定运行。掌握完整的全栈开发技术栈，包括现代化前端界面开发、高性能后端服务搭建及高效数据库设计。
          </p>
          <p className="text-white leading-relaxed">
            拥有游戏开发相关经验，熟悉游戏架构设计、核心逻辑开发及性能优化，能够打造流畅的游戏体验。注重代码质量和最佳实践，保持对新技术的持续学习和探索。
          </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6 gradient-text">统计数据</h3>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20"
                >
                  <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-sm text-white">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}